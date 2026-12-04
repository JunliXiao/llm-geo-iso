import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.nio.file.attribute.BasicFileAttributes;
import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Stream;

/**
 * Idempotent Java 25 slice-and-scan utility that collects steering experiment outputs
 * ({@code steering_*.json} and {@code steering_*.csv}) from all {@code run_*} directories
 * into {@code stats/<model_name>/}, maintains {@code stats/stats_metadata.csv},
 * and generates {@code stats/steering_data.js} for offline {@code file://} viewing in
 * {@code stats/steering_viewer.html}.
 *
 * <p>Usage:
 * <pre>
 *   java tools/slice-and-scan/SyncSteeringStats.java
 *   java tools/slice-and-scan/SyncSteeringStats.java --root . --stats-dir stats --dry-run
 * </pre>
 */
public class SyncSteeringStats {

    private static final Set<String> TARGET_EXTENSIONS = Set.of("json", "csv");
    private static final String TARGET_PREFIX = "steering_";
    private static final String DEFAULT_STATS_DIR = "stats";
    private static final String METADATA_CSV_NAME = "stats_metadata.csv";
    private static final String DATA_JS_NAME = "steering_data.js";

    private static final DateTimeFormatter ISO_LOCAL_OFFSET =
            DateTimeFormatter.ISO_OFFSET_DATE_TIME.withZone(ZoneId.systemDefault());

    private static final Pattern BATCH_NAME_PATTERN =
            Pattern.compile("^(run_\\d{8}_\\d{6})(?:_(.+))?$");
    private static final Pattern RUN_CONFIG_ID_PATTERN =
            Pattern.compile("\"run_id\"\\s*:\\s*\"([^\"]+)\"");

    record Config(Path rootDir, Path dataDir, Path statsDir, boolean dryRun) {}

    record BatchInfo(String batchFolder, String batchId, String batchTag) {}

    record FileMetadataRecord(
            String modelName,
            String axisName,
            String runBatchId,
            String runBatchTag,
            String runBatchFolder,
            String fileName,
            String sourceFileName,
            String fileType,
            long sizeBytes,
            String createdTime,
            String modifiedTime,
            String sourceRelPath,
            String statsRelPath
    ) {}

    static final class Stats {
        int batchDirsScanned = 0;
        int totalFilesScanned = 0;
        int matchedTargets = 0;
        int matchedJson = 0;
        int matchedCsv = 0;
        int nonTargetIgnored = 0;
        int copiedNew = 0;
        int skippedExisting = 0;
        int jsonRecordsExtracted = 0;
        int promptsLoaded = 0;
        int errors = 0;
    }

    public static void main(String[] args) {
        Config config = parseArgs(args);
        if (config == null) {
            return;
        }

        if (!Files.isDirectory(config.rootDir())) {
            System.err.println("ERROR: Root directory does not exist: " + config.rootDir());
            System.exit(1);
        }

        long startNanos = System.nanoTime();
        Stats stats = new Stats();
        List<FileMetadataRecord> fileRecords = new ArrayList<>();
        List<Map<String, Object>> steeringRecords = new ArrayList<>();

        List<Path> batchDirs = discoverBatchDirs(config.rootDir(), config.dataDir(), config.statsDir());
        stats.batchDirsScanned = batchDirs.size();

        if (!config.dryRun()) {
            try {
                Files.createDirectories(config.statsDir());
            } catch (IOException e) {
                System.err.println("ERROR: Cannot create stats directory " + config.statsDir() + ": " + e.getMessage());
                System.exit(1);
            }
        }

        for (Path batchDir : batchDirs) {
            processBatchDir(config, batchDir, stats, fileRecords, steeringRecords);
        }

        fileRecords.sort(Comparator.comparing(FileMetadataRecord::modelName)
                .thenComparing(FileMetadataRecord::axisName)
                .thenComparing(FileMetadataRecord::runBatchFolder)
                .thenComparing(FileMetadataRecord::fileType)
                .thenComparing(FileMetadataRecord::fileName));

        steeringRecords.sort(Comparator
                .comparing((Map<String, Object> m) -> strVal(m.get("model_name")))
                .thenComparing(m -> strVal(m.get("axis_name")))
                .thenComparing(m -> strVal(m.get("run_batch_folder")))
                .thenComparing(m -> strVal(m.get("prompt_id")))
                .thenComparingDouble(m -> numVal(m.get("steer_layer")))
                .thenComparing(m -> strVal(m.get("target_layer_role")))
                .thenComparingDouble(m -> numVal(m.get("alpha"))));

        Map<String, String> prompts = loadSteeringPrompts(config.rootDir());
        stats.promptsLoaded = prompts.size();

        Path csvPath = config.statsDir().resolve(METADATA_CSV_NAME);
        Path dataJsPath = config.statsDir().resolve(DATA_JS_NAME);
        if (!config.dryRun()) {
            try {
                writeMetadataCsv(csvPath, fileRecords);
                writeSteeringDataJs(dataJsPath, prompts, steeringRecords);
            } catch (IOException e) {
                System.err.println("ERROR: Failed to write derived stats files: " + e.getMessage());
                stats.errors++;
            }
        }

        long elapsedMs = (System.nanoTime() - startNanos) / 1_000_000L;
        printSummary(config, csvPath, dataJsPath, stats, fileRecords.size(), elapsedMs);

        if (stats.errors > 0) {
            System.exit(2);
        }
    }

    private static Config parseArgs(String[] args) {
        Path rootDir = Path.of("").toAbsolutePath().normalize();
        Path dataDir = null;
        Path statsDir = null;
        boolean dryRun = false;

        for (int i = 0; i < args.length; i++) {
            switch (args[i]) {
                case "--help", "-h" -> {
                    printUsage();
                    return null;
                }
                case "--dry-run" -> dryRun = true;
                case "--root" -> {
                    if (i + 1 >= args.length) {
                        System.err.println("ERROR: Missing value for --root");
                        System.exit(1);
                    }
                    rootDir = Path.of(args[++i]).toAbsolutePath().normalize();
                }
                case "--data-dir" -> {
                    if (i + 1 >= args.length) {
                        System.err.println("ERROR: Missing value for --data-dir");
                        System.exit(1);
                    }
                    dataDir = Path.of(args[++i]);
                }
                case "--stats-dir" -> {
                    if (i + 1 >= args.length) {
                        System.err.println("ERROR: Missing value for --stats-dir");
                        System.exit(1);
                    }
                    statsDir = Path.of(args[++i]);
                }
                default -> {
                    System.err.println("ERROR: Unknown argument: " + args[i]);
                    printUsage();
                    System.exit(1);
                }
            }
        }

        Path resolvedDataDir = (dataDir == null)
                ? null
                : (dataDir.isAbsolute() ? dataDir.normalize() : rootDir.resolve(dataDir).normalize());

        Path resolvedStatsDir = (statsDir == null)
                ? rootDir.resolve(DEFAULT_STATS_DIR)
                : (statsDir.isAbsolute() ? statsDir.normalize() : rootDir.resolve(statsDir).normalize());

        return new Config(rootDir, resolvedDataDir, resolvedStatsDir, dryRun);
    }

    private static void printUsage() {
        System.out.println("""
                SyncSteeringStats (Java 25)
                Copies steering_*.json and steering_*.csv from run_* batch directories into
                stats/<model_name>/ using filename <stem>_<run_batch_folder>.<ext> idempotently,
                maintains stats/stats_metadata.csv, and generates stats/steering_data.js.

                Options:
                  --root <dir>       Workspace root (default: current directory)
                  --data-dir <dir>   Directory containing run_* folders (default: auto-scan <root>/data and <root>)
                  --stats-dir <dir>  Target stats directory (default: <root>/stats)
                  --dry-run          Scan and report without copying files or writing outputs
                  -h, --help         Show this help message
                """);
    }

    private static List<Path> discoverBatchDirs(Path rootDir, Path explicitDataDir, Path statsDir) {
        List<Path> searchRoots = new ArrayList<>();
        if (explicitDataDir != null) {
            if (!Files.isDirectory(explicitDataDir)) {
                System.err.println("ERROR: Data directory does not exist: " + explicitDataDir);
                System.exit(1);
            }
            searchRoots.add(explicitDataDir);
        } else {
            Path defaultDataDir = rootDir.resolve("data");
            if (Files.isDirectory(defaultDataDir)) {
                searchRoots.add(defaultDataDir);
            }
            searchRoots.add(rootDir);
        }

        List<Path> batches = new ArrayList<>();
        for (Path searchRoot : searchRoots) {
            try (Stream<Path> entries = Files.list(searchRoot)) {
                entries.filter(Files::isDirectory)
                        .filter(p -> {
                            String name = p.getFileName().toString();
                            return name.startsWith("run_")
                                    && !p.toAbsolutePath().normalize().equals(statsDir)
                                    && !name.equals(".slice-scan-out");
                        })
                        .forEach(batches::add);
            } catch (IOException e) {
                System.err.println("ERROR: Failed to list directory " + searchRoot + ": " + e.getMessage());
                System.exit(1);
            }
        }
        batches.sort(Comparator.comparing(p -> p.getFileName().toString()));
        return batches;
    }

    private static BatchInfo parseBatchInfo(Path batchDir) {
        String folder = batchDir.getFileName().toString();
        Matcher m = BATCH_NAME_PATTERN.matcher(folder);
        if (m.matches()) {
            String id = m.group(1);
            String tag = m.group(2) != null ? m.group(2) : "";
            return new BatchInfo(folder, id, tag);
        }

        Path configPath = batchDir.resolve("run_config.json");
        if (Files.isRegularFile(configPath)) {
            try {
                String json = Files.readString(configPath, StandardCharsets.UTF_8);
                Matcher cfgMatcher = RUN_CONFIG_ID_PATTERN.matcher(json);
                if (cfgMatcher.find()) {
                    String id = cfgMatcher.group(1);
                    String tag = folder.startsWith(id + "_") ? folder.substring(id.length() + 1) : "";
                    return new BatchInfo(folder, id, tag);
                }
            } catch (IOException ignored) {
                // Fall through to heuristic split
            }
        }

        int lastUnderscore = folder.lastIndexOf('_');
        if (lastUnderscore > "run_".length()) {
            return new BatchInfo(folder, folder.substring(0, lastUnderscore), folder.substring(lastUnderscore + 1));
        }
        return new BatchInfo(folder, folder, "");
    }

    private static void processBatchDir(
            Config config,
            Path batchDir,
            Stats stats,
            List<FileMetadataRecord> fileRecords,
            List<Map<String, Object>> steeringRecords
    ) {
        BatchInfo batchInfo = parseBatchInfo(batchDir);
        List<Path> files;
        try (Stream<Path> walk = Files.walk(batchDir)) {
            files = walk.filter(Files::isRegularFile)
                    .sorted()
                    .toList();
        } catch (IOException e) {
            System.err.println("ERROR: Failed to walk batch directory " + batchDir + ": " + e.getMessage());
            stats.errors++;
            return;
        }

        for (Path srcFile : files) {
            stats.totalFilesScanned++;
            String sourceFileName = srcFile.getFileName().toString();
            String ext = extractExtension(sourceFileName);
            if (!sourceFileName.startsWith(TARGET_PREFIX) || !TARGET_EXTENSIONS.contains(ext)) {
                stats.nonTargetIgnored++;
                continue;
            }

            stats.matchedTargets++;
            if ("json".equals(ext)) {
                stats.matchedJson++;
            } else {
                stats.matchedCsv++;
            }

            Path relToBatch = batchDir.relativize(srcFile);
            String modelName = (relToBatch.getNameCount() >= 2)
                    ? relToBatch.getName(0).toString()
                    : "_batch_root";

            String rawStem = buildNestedStem(relToBatch, sourceFileName);
            String axisName = rawStem.startsWith(TARGET_PREFIX)
                    ? rawStem.substring(TARGET_PREFIX.length())
                    : rawStem;

            String targetFileName = rawStem + "_" + batchInfo.batchFolder() + "." + ext;
            Path destFile = config.statsDir().resolve(modelName).resolve(targetFileName);

            String sourceRelPath = toForwardSlash(config.rootDir().relativize(srcFile));
            String statsRelPath = toForwardSlash(config.rootDir().relativize(destFile));

            boolean alreadyExists = Files.exists(destFile);
            if (alreadyExists) {
                stats.skippedExisting++;
            } else if (!config.dryRun()) {
                try {
                    Files.createDirectories(destFile.getParent());
                    Files.copy(srcFile, destFile, StandardCopyOption.COPY_ATTRIBUTES);
                    stats.copiedNew++;
                } catch (IOException e) {
                    System.err.println("ERROR: Failed to copy " + sourceRelPath + " -> " + statsRelPath + ": " + e.getMessage());
                    stats.errors++;
                    continue;
                }
            } else {
                stats.copiedNew++;
            }

            try {
                BasicFileAttributes attrs = Files.readAttributes(srcFile, BasicFileAttributes.class);
                String createdTime = formatInstant(attrs.creationTime().toInstant());
                String modifiedTime = formatInstant(attrs.lastModifiedTime().toInstant());

                fileRecords.add(new FileMetadataRecord(
                        modelName,
                        axisName,
                        batchInfo.batchId(),
                        batchInfo.batchTag(),
                        batchInfo.batchFolder(),
                        targetFileName,
                        sourceFileName,
                        ext,
                        attrs.size(),
                        createdTime,
                        modifiedTime,
                        sourceRelPath,
                        statsRelPath
                ));

                if ("json".equals(ext)) {
                    extractSteeringJsonRecords(srcFile, modelName, axisName, batchInfo, statsRelPath, modifiedTime, stats, steeringRecords);
                }
            } catch (IOException e) {
                System.err.println("ERROR: Failed to read " + sourceRelPath + ": " + e.getMessage());
                stats.errors++;
            }
        }
    }

    @SuppressWarnings("unchecked")
    private static void extractSteeringJsonRecords(
            Path jsonFile,
            String modelName,
            String axisName,
            BatchInfo batchInfo,
            String statsRelPath,
            String modifiedTime,
            Stats stats,
            List<Map<String, Object>> outRecords
    ) {
        try {
            String content = Files.readString(jsonFile, StandardCharsets.UTF_8);
            Object parsed = new SimpleJsonParser(content).parse();
            if (!(parsed instanceof List<?> list)) {
                System.err.println("ERROR: Expected JSON array in " + jsonFile);
                stats.errors++;
                return;
            }
            for (Object item : list) {
                if (!(item instanceof Map<?, ?> rawMap)) {
                    continue;
                }
                Map<String, Object> enriched = new LinkedHashMap<>();
                enriched.put("model_name", modelName);
                enriched.put("run_batch_id", batchInfo.batchId());
                enriched.put("run_batch_tag", batchInfo.batchTag());
                enriched.put("run_batch_folder", batchInfo.batchFolder());
                enriched.put("stats_rel_path", statsRelPath);
                enriched.put("file_modified_time", modifiedTime);
                for (Map.Entry<?, ?> entry : rawMap.entrySet()) {
                    enriched.put(String.valueOf(entry.getKey()), entry.getValue());
                }
                enriched.putIfAbsent("axis_name", axisName);
                outRecords.add(enriched);
                stats.jsonRecordsExtracted++;
            }
        } catch (Exception e) {
            System.err.println("ERROR: Failed to parse JSON " + jsonFile + ": " + e.getMessage());
            stats.errors++;
        }
    }

    private static Map<String, String> loadSteeringPrompts(Path rootDir) {
        Map<String, String> prompts = new TreeMap<>();
        Path steeringCorpusDir = rootDir.resolve("corpus").resolve("steering");
        if (!Files.isDirectory(steeringCorpusDir)) {
            return prompts;
        }
        try (Stream<Path> axes = Files.list(steeringCorpusDir)) {
            axes.filter(Files::isDirectory).sorted().forEach(axisDir -> {
                String axisName = axisDir.getFileName().toString();
                Path promptDir = axisDir.resolve("target_prompts_java8");
                if (!Files.isDirectory(promptDir)) {
                    return;
                }
                try (Stream<Path> promptFiles = Files.list(promptDir)) {
                    promptFiles.filter(Files::isRegularFile)
                            .filter(p -> p.getFileName().toString().endsWith(".java"))
                            .sorted()
                            .forEach(p -> {
                                String promptId = stripExtension(p.getFileName().toString());
                                try {
                                    prompts.put(axisName + "/" + promptId, Files.readString(p, StandardCharsets.UTF_8));
                                } catch (IOException ignored) {
                                    // Optional helper context
                                }
                            });
                } catch (IOException ignored) {
                    // Optional helper context
                }
            });
        } catch (IOException ignored) {
            // Optional helper context
        }
        return prompts;
    }

    private static String buildNestedStem(Path relToBatch, String sourceFileName) {
        String fileStem = stripExtension(sourceFileName);
        int count = relToBatch.getNameCount();
        if (count <= 2) {
            return fileStem;
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i < count - 1; i++) {
            sb.append(relToBatch.getName(i).toString()).append('_');
        }
        sb.append(fileStem);
        return sb.toString();
    }

    private static String stripExtension(String fileName) {
        int dot = fileName.lastIndexOf('.');
        return (dot > 0) ? fileName.substring(0, dot) : fileName;
    }

    private static String extractExtension(String fileName) {
        int dot = fileName.lastIndexOf('.');
        if (dot < 0 || dot == fileName.length() - 1) {
            return "";
        }
        return fileName.substring(dot + 1).toLowerCase(Locale.ROOT);
    }

    private static String formatInstant(Instant instant) {
        return ISO_LOCAL_OFFSET.format(instant);
    }

    private static String toForwardSlash(Path path) {
        return path.toString().replace('\\', '/');
    }

    private static String strVal(Object val) {
        return val == null ? "" : String.valueOf(val);
    }

    private static double numVal(Object val) {
        if (val instanceof Number n) {
            return n.doubleValue();
        }
        if (val == null) {
            return 0.0;
        }
        try {
            return Double.parseDouble(String.valueOf(val));
        } catch (NumberFormatException e) {
            return 0.0;
        }
    }

    private static void writeMetadataCsv(Path csvPath, List<FileMetadataRecord> records) throws IOException {
        StringBuilder sb = new StringBuilder(8_192);
        sb.append("model_name,axis_name,run_batch_id,run_batch_tag,run_batch_folder,file_name,source_file_name,"
                + "file_type,size_bytes,created_time,modified_time,source_rel_path,stats_rel_path\n");
        for (FileMetadataRecord r : records) {
            sb.append(csvEscape(r.modelName())).append(',')
                    .append(csvEscape(r.axisName())).append(',')
                    .append(csvEscape(r.runBatchId())).append(',')
                    .append(csvEscape(r.runBatchTag())).append(',')
                    .append(csvEscape(r.runBatchFolder())).append(',')
                    .append(csvEscape(r.fileName())).append(',')
                    .append(csvEscape(r.sourceFileName())).append(',')
                    .append(csvEscape(r.fileType())).append(',')
                    .append(r.sizeBytes()).append(',')
                    .append(csvEscape(r.createdTime())).append(',')
                    .append(csvEscape(r.modifiedTime())).append(',')
                    .append(csvEscape(r.sourceRelPath())).append(',')
                    .append(csvEscape(r.statsRelPath())).append('\n');
        }
        writeIfChanged(csvPath, sb.toString());
    }

    private static void writeSteeringDataJs(
            Path dataJsPath,
            Map<String, String> prompts,
            List<Map<String, Object>> records
    ) throws IOException {
        StringBuilder sb = new StringBuilder(65_536);
        sb.append("// Auto-generated by tools/slice-and-scan/SyncSteeringStats.java. Do not edit manually.\n");
        sb.append("window.STEERING_DATA = ");
        Map<String, Object> root = new LinkedHashMap<>();
        root.put("prompts", prompts);
        root.put("records", records);
        appendJsonValue(sb, root);
        sb.append(";\n");
        writeIfChanged(dataJsPath, sb.toString());
    }

    private static void writeIfChanged(Path path, String content) throws IOException {
        if (Files.isRegularFile(path)) {
            String existing = Files.readString(path, StandardCharsets.UTF_8);
            if (existing.equals(content)) {
                return;
            }
        }
        Files.writeString(path, content, StandardCharsets.UTF_8);
    }

    private static void appendJsonValue(StringBuilder sb, Object value) {
        if (value == null) {
            sb.append("null");
        } else if (value instanceof Boolean || value instanceof Number) {
            sb.append(value);
        } else if (value instanceof String s) {
            sb.append('"');
            appendJsonEscaped(sb, s);
            sb.append('"');
        } else if (value instanceof Map<?, ?> map) {
            sb.append('{');
            boolean first = true;
            for (Map.Entry<?, ?> e : map.entrySet()) {
                if (!first) {
                    sb.append(',');
                }
                first = false;
                sb.append('"');
                appendJsonEscaped(sb, String.valueOf(e.getKey()));
                sb.append("\":");
                appendJsonValue(sb, e.getValue());
            }
            sb.append('}');
        } else if (value instanceof List<?> list) {
            sb.append('[');
            for (int i = 0; i < list.size(); i++) {
                if (i > 0) {
                    sb.append(',');
                }
                appendJsonValue(sb, list.get(i));
            }
            sb.append(']');
        } else {
            sb.append('"');
            appendJsonEscaped(sb, String.valueOf(value));
            sb.append('"');
        }
    }

    private static void appendJsonEscaped(StringBuilder sb, String s) {
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            switch (c) {
                case '"' -> sb.append("\\\"");
                case '\\' -> sb.append("\\\\");
                case '\b' -> sb.append("\\b");
                case '\f' -> sb.append("\\f");
                case '\n' -> sb.append("\\n");
                case '\r' -> sb.append("\\r");
                case '\t' -> sb.append("\\t");
                case '/' -> sb.append("\\/");
                default -> {
                    if (c < 0x20) {
                        sb.append(String.format("\\u%04x", (int) c));
                    } else {
                        sb.append(c);
                    }
                }
            }
        }
    }

    private static String csvEscape(String value) {
        if (value == null) {
            return "";
        }
        boolean needsQuotes = value.indexOf(',') >= 0
                || value.indexOf('"') >= 0
                || value.indexOf('\n') >= 0
                || value.indexOf('\r') >= 0;
        if (!needsQuotes) {
            return value;
        }
        return '"' + value.replace("\"", "\"\"") + '"';
    }

    private static void printSummary(
            Config config,
            Path csvPath,
            Path dataJsPath,
            Stats stats,
            int csvRows,
            long elapsedMs
    ) {
        int scanReconciled = stats.matchedTargets + stats.nonTargetIgnored;
        int copyReconciled = stats.copiedNew + stats.skippedExisting + stats.errors;

        System.out.println("=== SyncSteeringStats Summary ===");
        System.out.println("Mode               : " + (config.dryRun() ? "DRY-RUN" : "EXECUTE"));
        System.out.println("Root directory     : " + config.rootDir());
        System.out.println("Stats directory    : " + config.statsDir());
        System.out.println("run_* batches      : " + stats.batchDirsScanned);
        System.out.println("Total files scanned: " + stats.totalFilesScanned);
        System.out.println("  Matched targets  : " + stats.matchedTargets
                + " (json=" + stats.matchedJson + ", csv=" + stats.matchedCsv + ")");
        System.out.println("  Non-target files : " + stats.nonTargetIgnored);
        System.out.println("Copy breakdown     :");
        System.out.println("  Copied (new)     : " + stats.copiedNew);
        System.out.println("  Skipped (exists) : " + stats.skippedExisting);
        System.out.println("  Errors           : " + stats.errors);
        System.out.println("Reconciliation     : scanned(" + stats.totalFilesScanned + ") == matched+ignored(" + scanReconciled
                + "), matched(" + stats.matchedTargets + ") == copied+skipped+errors(" + copyReconciled + ")");
        System.out.println("Metadata CSV       : " + csvPath + " (" + csvRows + " rows)");
        System.out.println("Viewer Data JS     : " + dataJsPath
                + " (" + stats.jsonRecordsExtracted + " steering records, " + stats.promptsLoaded + " prompts)");
        System.out.println("Elapsed            : " + elapsedMs + " ms");
    }

    /**
     * Minimal dependency-free RFC-8259 JSON parser for Java 25 single-file execution.
     */
    private static final class SimpleJsonParser {
        private final String input;
        private int pos = 0;

        SimpleJsonParser(String input) {
            this.input = input;
        }

        Object parse() {
            skipWhitespace();
            Object val = parseValue();
            skipWhitespace();
            if (pos != input.length()) {
                throw new IllegalArgumentException("Unexpected trailing content at index " + pos);
            }
            return val;
        }

        private Object parseValue() {
            skipWhitespace();
            if (pos >= input.length()) {
                throw new IllegalArgumentException("Unexpected EOF");
            }
            char c = input.charAt(pos);
            return switch (c) {
                case '{' -> parseObject();
                case '[' -> parseArray();
                case '"' -> parseString();
                case 't' -> parseLiteral("true", Boolean.TRUE);
                case 'f' -> parseLiteral("false", Boolean.FALSE);
                case 'n' -> parseLiteral("null", null);
                default -> {
                    if (c == '-' || (c >= '0' && c <= '9')) {
                        yield parseNumber();
                    }
                    throw new IllegalArgumentException("Unexpected char '" + c + "' at index " + pos);
                }
            };
        }

        private Map<String, Object> parseObject() {
            pos++; // '{'
            Map<String, Object> map = new LinkedHashMap<>();
            skipWhitespace();
            if (peek('}')) {
                pos++;
                return map;
            }
            while (true) {
                skipWhitespace();
                String key = parseString();
                skipWhitespace();
                expect(':');
                Object val = parseValue();
                map.put(key, val);
                skipWhitespace();
                if (peek(',')) {
                    pos++;
                } else if (peek('}')) {
                    pos++;
                    return map;
                } else {
                    throw new IllegalArgumentException("Expected ',' or '}' at index " + pos);
                }
            }
        }

        private List<Object> parseArray() {
            pos++; // '['
            List<Object> list = new ArrayList<>();
            skipWhitespace();
            if (peek(']')) {
                pos++;
                return list;
            }
            while (true) {
                list.add(parseValue());
                skipWhitespace();
                if (peek(',')) {
                    pos++;
                } else if (peek(']')) {
                    pos++;
                    return list;
                } else {
                    throw new IllegalArgumentException("Expected ',' or ']' at index " + pos);
                }
            }
        }

        private String parseString() {
            expect('"');
            StringBuilder sb = new StringBuilder();
            while (pos < input.length()) {
                char c = input.charAt(pos++);
                if (c == '"') {
                    return sb.toString();
                }
                if (c == '\\') {
                    if (pos >= input.length()) {
                        throw new IllegalArgumentException("Unterminated escape sequence");
                    }
                    char esc = input.charAt(pos++);
                    switch (esc) {
                        case '"', '\\', '/' -> sb.append(esc);
                        case 'b' -> sb.append('\b');
                        case 'f' -> sb.append('\f');
                        case 'n' -> sb.append('\n');
                        case 'r' -> sb.append('\r');
                        case 't' -> sb.append('\t');
                        case 'u' -> {
                            if (pos + 4 > input.length()) {
                                throw new IllegalArgumentException("Invalid unicode escape at index " + pos);
                            }
                            int codePoint = Integer.parseInt(input.substring(pos, pos + 4), 16);
                            sb.append((char) codePoint);
                            pos += 4;
                        }
                        default -> throw new IllegalArgumentException("Invalid escape '\\" + esc + "' at index " + pos);
                    }
                } else {
                    sb.append(c);
                }
            }
            throw new IllegalArgumentException("Unterminated string literal");
        }

        private Number parseNumber() {
            int start = pos;
            if (peek('-')) pos++;
            while (pos < input.length() && Character.isDigit(input.charAt(pos))) pos++;
            boolean isFloat = false;
            if (peek('.')) {
                isFloat = true;
                pos++;
                while (pos < input.length() && Character.isDigit(input.charAt(pos))) pos++;
            }
            if (peek('e') || peek('E')) {
                isFloat = true;
                pos++;
                if (peek('+') || peek('-')) pos++;
                while (pos < input.length() && Character.isDigit(input.charAt(pos))) pos++;
            }
            String token = input.substring(start, pos);
            return isFloat ? Double.parseDouble(token) : Long.parseLong(token);
        }

        private Object parseLiteral(String literal, Object value) {
            if (!input.startsWith(literal, pos)) {
                throw new IllegalArgumentException("Expected '" + literal + "' at index " + pos);
            }
            pos += literal.length();
            return value;
        }

        private void expect(char expected) {
            if (pos >= input.length() || input.charAt(pos) != expected) {
                throw new IllegalArgumentException("Expected '" + expected + "' at index " + pos);
            }
            pos++;
        }

        private boolean peek(char ch) {
            return pos < input.length() && input.charAt(pos) == ch;
        }

        private void skipWhitespace() {
            while (pos < input.length()) {
                char c = input.charAt(pos);
                if (c == ' ' || c == '\t' || c == '\n' || c == '\r') {
                    pos++;
                } else {
                    break;
                }
            }
        }
    }
}
