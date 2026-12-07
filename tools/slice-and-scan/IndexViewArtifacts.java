import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.attribute.BasicFileAttributes;
import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Stream;

/**
 * Zero-copy Java 25 index builder for visual inspection artifacts (.png and .html)
 * under {@code data/run_*}. Keeps {@code data/} as the Single Source of Truth and writes
 * only lightweight metadata indexes: {@code view/view_metadata.csv} and {@code view/view_index.js}.
 *
 * <p>Supports OUTPUT_CONTRACT {@code schema_version} 1.x ({@code manifest.json}) with automatic
 * fallback to legacy directory scanning for historical batches without a manifest.
 *
 * <p>Usage:
 * <pre>
 *   java tools/slice-and-scan/IndexViewArtifacts.java
 *   java tools/slice-and-scan/IndexViewArtifacts.java --root . --view-dir view --dry-run
 * </pre>
 */
public class IndexViewArtifacts {

    private static final Set<String> TARGET_EXTENSIONS = Set.of("png", "html");
    private static final String DEFAULT_VIEW_DIR = "view";
    private static final String METADATA_CSV_NAME = "view_metadata.csv";
    private static final String INDEX_JS_NAME = "view_index.js";
    private static final String MANIFEST_FILE_NAME = "manifest.json";
    private static final int SUPPORTED_SCHEMA_MAJOR = 1;
    private static final DateTimeFormatter ISO_LOCAL_OFFSET =
            DateTimeFormatter.ISO_OFFSET_DATE_TIME.withZone(ZoneId.systemDefault());

    private static final Pattern BATCH_NAME_PATTERN =
            Pattern.compile("^(run_\\d{8}_\\d{6})(?:_(.+))?$");
    private static final Pattern RUN_CONFIG_ID_PATTERN =
            Pattern.compile("\"run_id\"\\s*:\\s*\"([^\"]+)\"");
    private static final Pattern SCHEMA_VERSION_PATTERN =
            Pattern.compile("\"schema_version\"\\s*:\\s*\"([^\"]+)\"");
    private static final Pattern TRAILING_LAYER_PATTERN =
            Pattern.compile("^(.*?)(?:_L(\\d+))$");

    record Config(Path rootDir, Path dataDir, Path viewDir, boolean dryRun) {}

    record BatchInfo(String batchFolder, String batchId, String batchTag) {}

    record ItemInfo(
            String sourceStem,
            String experimentItem,
            String experimentBase,
            String experimentGroup,
            String layer,
            String layerNum,
            boolean isDebiased
    ) {}

    record ArtifactRecord(
            String modelName,
            String experimentItem,
            String experimentBase,
            String experimentGroup,
            String layer,
            String layerNum,
            boolean isDebiased,
            String runBatchId,
            String runBatchTag,
            String runBatchFolder,
            String sourceFileName,
            String fileType,
            long sizeBytes,
            String createdTime,
            String modifiedTime,
            String sourceRelPath,
            String stemKey
    ) {}

    static final class Stats {
        int batchDirsScanned = 0;
        int manifestBatches = 0;
        int legacyScanBatches = 0;
        int totalFilesScanned = 0;
        int matchedTargets = 0;
        int matchedPng = 0;
        int matchedHtml = 0;
        int nonTargetIgnored = 0;
        int pngPairedWithHtml = 0;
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
        List<ArtifactRecord> records = new ArrayList<>();

        List<Path> batchDirs = discoverBatchDirs(config.rootDir(), config.dataDir(), config.viewDir());
        stats.batchDirsScanned = batchDirs.size();

        if (!config.dryRun()) {
            try {
                Files.createDirectories(config.viewDir());
            } catch (IOException e) {
                System.err.println("ERROR: Cannot create view directory " + config.viewDir() + ": " + e.getMessage());
                System.exit(1);
            }
        }

        for (Path batchDir : batchDirs) {
            processBatchDir(config, batchDir, stats, records);
        }

        records.sort(Comparator.comparing(ArtifactRecord::modelName)
                .thenComparing(ArtifactRecord::experimentItem)
                .thenComparing(ArtifactRecord::runBatchFolder)
                .thenComparing(ArtifactRecord::fileType)
                .thenComparing(ArtifactRecord::sourceFileName));

        // Build lookup from (batchFolder, modelName, stemKey) -> interactive .html sourceRelPath
        Map<String, String> htmlLookup = new HashMap<>();
        for (ArtifactRecord r : records) {
            if ("html".equals(r.fileType())) {
                htmlLookup.put(pairKey(r), r.sourceRelPath());
            }
        }

        int pngCount = 0;
        for (ArtifactRecord r : records) {
            if ("png".equals(r.fileType())) {
                pngCount++;
                if (htmlLookup.containsKey(pairKey(r))) {
                    stats.pngPairedWithHtml++;
                }
            }
        }

        Path csvPath = config.viewDir().resolve(METADATA_CSV_NAME);
        Path indexJsPath = config.viewDir().resolve(INDEX_JS_NAME);
        if (!config.dryRun()) {
            try {
                writeMetadataCsv(csvPath, records, htmlLookup);
                writeViewIndexJs(indexJsPath, records, htmlLookup);
            } catch (IOException e) {
                System.err.println("ERROR: Failed to write view index files: " + e.getMessage());
                stats.errors++;
            }
        }

        long elapsedMs = (System.nanoTime() - startNanos) / 1_000_000L;
        printSummary(config, csvPath, indexJsPath, stats, records.size(), pngCount, elapsedMs);

        if (stats.errors > 0) {
            System.exit(2);
        }
    }

    private static String pairKey(ArtifactRecord r) {
        return r.runBatchFolder() + "\0" + r.modelName() + "\0" + r.stemKey();
    }

    private static Config parseArgs(String[] args) {
        Path rootDir = Path.of("").toAbsolutePath().normalize();
        Path dataDir = null;
        Path viewDir = null;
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
                case "--view-dir" -> {
                    if (i + 1 >= args.length) {
                        System.err.println("ERROR: Missing value for --view-dir");
                        System.exit(1);
                    }
                    viewDir = Path.of(args[++i]);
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

        Path resolvedViewDir = (viewDir == null)
                ? rootDir.resolve(DEFAULT_VIEW_DIR)
                : (viewDir.isAbsolute() ? viewDir.normalize() : rootDir.resolve(viewDir).normalize());

        return new Config(rootDir, resolvedDataDir, resolvedViewDir, dryRun);
    }

    private static void printUsage() {
        System.out.println("""
                IndexViewArtifacts (Java 25, Zero-Copy)
                Indexes .png and .html visual artifacts from run_* batch directories (keeping data/ as
                Single Source of Truth) and writes view/view_metadata.csv + view/view_index.js.

                Options:
                  --root <dir>       Workspace root (default: current directory)
                  --data-dir <dir>   Directory containing run_* folders (default: auto-scan <root>/data and <root>)
                  --view-dir <dir>   Target view directory (default: <root>/view)
                  --dry-run          Scan and report without writing index files
                  -h, --help         Show this help message
                """);
    }

    private static List<Path> discoverBatchDirs(Path rootDir, Path explicitDataDir, Path viewDir) {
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
                                    && !p.toAbsolutePath().normalize().equals(viewDir)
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

    private static void processBatchDir(Config config, Path batchDir, Stats stats, List<ArtifactRecord> records) {
        BatchInfo batchInfo = parseBatchInfo(batchDir);
        Path manifestPath = batchDir.resolve(MANIFEST_FILE_NAME);
        if (Files.isRegularFile(manifestPath)) {
            processBatchWithManifest(config, batchDir, manifestPath, batchInfo, stats, records);
            return;
        }

        if (!validateRunConfigSchemaVersion(batchDir, stats)) {
            return;
        }

        stats.legacyScanBatches++;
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
            if (!TARGET_EXTENSIONS.contains(ext)) {
                stats.nonTargetIgnored++;
                continue;
            }

            Path relToBatch = batchDir.relativize(srcFile);
            String modelName = (relToBatch.getNameCount() >= 2)
                    ? relToBatch.getName(0).toString()
                    : "_batch_root";

            String rawStem = buildNestedStem(relToBatch, sourceFileName);
            ItemInfo itemInfo = parseItemInfo(rawStem);
            indexVisualArtifact(config, srcFile, modelName, rawStem, ext, itemInfo, batchInfo, stats, records);
        }
    }

    private static void processBatchWithManifest(
            Config config,
            Path batchDir,
            Path manifestPath,
            BatchInfo batchInfo,
            Stats stats,
            List<ArtifactRecord> records
    ) {
        try {
            String content = Files.readString(manifestPath, StandardCharsets.UTF_8);
            Object parsed = new SimpleJsonParser(content).parse();
            if (!(parsed instanceof Map<?, ?> manifestMap)) {
                System.err.println("ERROR: Expected JSON object in " + manifestPath);
                stats.errors++;
                return;
            }

            String schemaVersion = strVal(manifestMap.get("schema_version"));
            if (!isSchemaVersionCompatible(schemaVersion, manifestPath, stats)) {
                return;
            }

            Object artifactsObj = manifestMap.get("artifacts");
            if (!(artifactsObj instanceof List<?> artifacts)) {
                System.err.println("ERROR: Missing or invalid 'artifacts' array in " + manifestPath);
                stats.errors++;
                return;
            }

            stats.manifestBatches++;
            Path normalizedBatch = batchDir.toAbsolutePath().normalize();

            for (Object entryObj : artifacts) {
                if (!(entryObj instanceof Map<?, ?> entry)) {
                    continue;
                }
                stats.totalFilesScanned++;

                String category = strVal(entry.get("category"));
                String relPath = strVal(entry.get("rel_path"));
                String ext = strVal(entry.get("file_type")).toLowerCase(Locale.ROOT);
                if (ext.isEmpty() && !relPath.isEmpty()) {
                    ext = extractExtension(relPath);
                }

                boolean isVisual = "visual".equals(category)
                        || (category.isEmpty() && TARGET_EXTENSIONS.contains(ext));
                if (!isVisual || !TARGET_EXTENSIONS.contains(ext)) {
                    stats.nonTargetIgnored++;
                    continue;
                }

                if (relPath.isEmpty()) {
                    System.err.println("ERROR: Manifest entry missing rel_path in " + manifestPath);
                    stats.errors++;
                    continue;
                }

                Path srcFile = normalizedBatch.resolve(relPath).normalize();
                if (!srcFile.startsWith(normalizedBatch) || !Files.isRegularFile(srcFile)) {
                    System.err.println("ERROR: Manifest artifact not found: " + batchDir.resolve(relPath));
                    stats.errors++;
                    continue;
                }

                Path relToBatch = normalizedBatch.relativize(srcFile);
                String sourceFileName = srcFile.getFileName().toString();
                String rawStem = buildNestedStem(relToBatch, sourceFileName);
                String modelName = strVal(entry.get("model"));
                if (modelName.isEmpty()) {
                    modelName = (relToBatch.getNameCount() >= 2)
                            ? relToBatch.getName(0).toString()
                            : "_batch_root";
                }

                String experimentItem = strVal(entry.get("experiment_item"));
                String experimentBase = strVal(entry.get("experiment_base"));
                String experimentGroup = strVal(entry.get("experiment_group"));
                String layer = strVal(entry.get("layer"));
                String layerNum = strVal(entry.get("layer_num"));
                boolean isDebiased = boolVal(entry.get("is_debiased"));

                ItemInfo itemInfo = experimentItem.isEmpty()
                        ? parseItemInfo(rawStem)
                        : new ItemInfo(rawStem, experimentItem, experimentBase, experimentGroup, layer, layerNum, isDebiased);

                indexVisualArtifact(config, srcFile, modelName, rawStem, ext, itemInfo, batchInfo, stats, records);
            }
        } catch (Exception e) {
            System.err.println("ERROR: Failed to parse manifest " + manifestPath + ": " + e.getMessage());
            stats.errors++;
        }
    }

    private static void indexVisualArtifact(
            Config config,
            Path srcFile,
            String modelName,
            String rawStem,
            String ext,
            ItemInfo itemInfo,
            BatchInfo batchInfo,
            Stats stats,
            List<ArtifactRecord> records
    ) {
        stats.matchedTargets++;
        if ("png".equals(ext)) {
            stats.matchedPng++;
        } else {
            stats.matchedHtml++;
        }

        String sourceFileName = srcFile.getFileName().toString();
        String sourceRelPath = toForwardSlash(config.rootDir().relativize(srcFile));

        try {
            BasicFileAttributes attrs = Files.readAttributes(srcFile, BasicFileAttributes.class);
            records.add(new ArtifactRecord(
                    modelName,
                    itemInfo.experimentItem(),
                    itemInfo.experimentBase(),
                    itemInfo.experimentGroup(),
                    itemInfo.layer(),
                    itemInfo.layerNum(),
                    itemInfo.isDebiased(),
                    batchInfo.batchId(),
                    batchInfo.batchTag(),
                    batchInfo.batchFolder(),
                    sourceFileName,
                    ext,
                    attrs.size(),
                    formatInstant(attrs.creationTime().toInstant()),
                    formatInstant(attrs.lastModifiedTime().toInstant()),
                    sourceRelPath,
                    rawStem
            ));
        } catch (IOException e) {
            System.err.println("ERROR: Failed to read attributes for " + sourceRelPath + ": " + e.getMessage());
            stats.errors++;
        }
    }

    private static boolean validateRunConfigSchemaVersion(Path batchDir, Stats stats) {
        Path configPath = batchDir.resolve("run_config.json");
        if (!Files.isRegularFile(configPath)) {
            return true;
        }
        try {
            String json = Files.readString(configPath, StandardCharsets.UTF_8);
            Matcher m = SCHEMA_VERSION_PATTERN.matcher(json);
            if (!m.find()) {
                return true;
            }
            return isSchemaVersionCompatible(m.group(1), configPath, stats);
        } catch (IOException e) {
            System.err.println("ERROR: Failed to read " + configPath + ": " + e.getMessage());
            stats.errors++;
            return false;
        }
    }

    private static boolean isSchemaVersionCompatible(String version, Path sourcePath, Stats stats) {
        if (version == null || version.isBlank()) {
            return true;
        }
        String[] parts = version.trim().split("\\.");
        try {
            int major = Integer.parseInt(parts[0]);
            int minor = parts.length > 1 ? Integer.parseInt(parts[1]) : 0;
            if (major != SUPPORTED_SCHEMA_MAJOR) {
                System.err.println("ERROR: Unsupported schema_version '" + version + "' in " + sourcePath
                        + " (supported: " + SUPPORTED_SCHEMA_MAJOR + ".x or legacy)");
                stats.errors++;
                return false;
            }
            if (minor > 0) {
                System.err.println("WARN: Newer minor schema_version '" + version + "' in " + sourcePath
                        + "; proceeding with " + SUPPORTED_SCHEMA_MAJOR + ".0 parser.");
            }
            return true;
        } catch (NumberFormatException e) {
            System.err.println("ERROR: Invalid schema_version '" + version + "' in " + sourcePath);
            stats.errors++;
            return false;
        }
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

    private static ItemInfo parseItemInfo(String sourceStem) {
        String withoutLayer = sourceStem;
        String layer = "";
        String layerNum = "";
        Matcher layerMatcher = TRAILING_LAYER_PATTERN.matcher(sourceStem);
        if (layerMatcher.matches()) {
            withoutLayer = layerMatcher.group(1);
            layerNum = layerMatcher.group(2);
            layer = "L" + layerNum;
        }

        boolean isDebiased = withoutLayer.contains("_debiased");
        String experimentBase = withoutLayer.replace("_debiased", "");

        int firstUnderscore = experimentBase.indexOf('_');
        String experimentGroup = (firstUnderscore > 0)
                ? experimentBase.substring(0, firstUnderscore)
                : experimentBase;

        return new ItemInfo(
                sourceStem,
                withoutLayer,
                experimentBase,
                experimentGroup,
                layer,
                layerNum,
                isDebiased
        );
    }

    private static String strVal(Object val) {
        return val == null ? "" : String.valueOf(val);
    }

    private static boolean boolVal(Object val) {
        if (val instanceof Boolean b) {
            return b;
        }
        return val != null && Boolean.parseBoolean(String.valueOf(val));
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

    private static void writeMetadataCsv(
            Path csvPath,
            List<ArtifactRecord> records,
            Map<String, String> htmlLookup
    ) throws IOException {
        StringBuilder sb = new StringBuilder(24_576);
        sb.append("model_name,experiment_item,experiment_base,experiment_group,layer,layer_num,is_debiased,"
                + "run_batch_id,run_batch_tag,run_batch_folder,source_file_name,file_type,"
                + "size_bytes,created_time,modified_time,source_rel_path,html_rel_path\n");
        for (ArtifactRecord r : records) {
            String htmlRel = "png".equals(r.fileType()) ? htmlLookup.getOrDefault(pairKey(r), "") : "";
            sb.append(csvEscape(r.modelName())).append(',')
                    .append(csvEscape(r.experimentItem())).append(',')
                    .append(csvEscape(r.experimentBase())).append(',')
                    .append(csvEscape(r.experimentGroup())).append(',')
                    .append(csvEscape(r.layer())).append(',')
                    .append(csvEscape(r.layerNum())).append(',')
                    .append(r.isDebiased()).append(',')
                    .append(csvEscape(r.runBatchId())).append(',')
                    .append(csvEscape(r.runBatchTag())).append(',')
                    .append(csvEscape(r.runBatchFolder())).append(',')
                    .append(csvEscape(r.sourceFileName())).append(',')
                    .append(csvEscape(r.fileType())).append(',')
                    .append(r.sizeBytes()).append(',')
                    .append(csvEscape(r.createdTime())).append(',')
                    .append(csvEscape(r.modifiedTime())).append(',')
                    .append(csvEscape(r.sourceRelPath())).append(',')
                    .append(csvEscape(htmlRel)).append('\n');
        }
        writeIfChanged(csvPath, sb.toString());
    }

    private static void writeViewIndexJs(
            Path indexJsPath,
            List<ArtifactRecord> records,
            Map<String, String> htmlLookup
    ) throws IOException {
        StringBuilder sb = new StringBuilder(32_768);
        sb.append("// Auto-generated by tools/slice-and-scan/IndexViewArtifacts.java. Do not edit manually.\n");
        sb.append("window.VIEW_INDEX = [");
        boolean first = true;
        for (ArtifactRecord r : records) {
            if (!"png".equals(r.fileType())) {
                continue;
            }
            String htmlRel = htmlLookup.getOrDefault(pairKey(r), "");
            if (!first) {
                sb.append(',');
            }
            first = false;
            sb.append("\n  {")
                    .append("\"model_name\":\"").append(jsonEscape(r.modelName())).append("\",")
                    .append("\"experiment_item\":\"").append(jsonEscape(r.experimentItem())).append("\",")
                    .append("\"experiment_base\":\"").append(jsonEscape(r.experimentBase())).append("\",")
                    .append("\"layer\":\"").append(jsonEscape(r.layer())).append("\",")
                    .append("\"run_batch_id\":\"").append(jsonEscape(r.runBatchId())).append("\",")
                    .append("\"run_batch_tag\":\"").append(jsonEscape(r.runBatchTag())).append("\",")
                    .append("\"run_batch_folder\":\"").append(jsonEscape(r.runBatchFolder())).append("\",")
                    .append("\"source_file_name\":\"").append(jsonEscape(r.sourceFileName())).append("\",")
                    .append("\"file_type\":\"png\",")
                    .append("\"modified_time\":\"").append(jsonEscape(r.modifiedTime())).append("\",")
                    .append("\"source_rel_path\":\"").append(jsonEscape(r.sourceRelPath())).append("\"");
            if (!htmlRel.isEmpty()) {
                sb.append(",\"html_rel_path\":\"").append(jsonEscape(htmlRel)).append("\"");
            }
            sb.append('}');
        }
        sb.append("\n];\n");
        writeIfChanged(indexJsPath, sb.toString());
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

    private static String jsonEscape(String value) {
        if (value == null) {
            return "";
        }
        StringBuilder sb = new StringBuilder(value.length());
        for (int i = 0; i < value.length(); i++) {
            char c = value.charAt(i);
            switch (c) {
                case '\\' -> sb.append("\\\\");
                case '"' -> sb.append("\\\"");
                case '\n' -> sb.append("\\n");
                case '\r' -> sb.append("\\r");
                case '\t' -> sb.append("\\t");
                case '/' -> sb.append("\\/");
                default -> sb.append(c);
            }
        }
        return sb.toString();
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
            Path indexJsPath,
            Stats stats,
            int csvRows,
            int pngRows,
            long elapsedMs
    ) {
        int scanReconciled = stats.matchedTargets + stats.nonTargetIgnored;

        System.out.println("=== IndexViewArtifacts Summary (Zero-Copy) ===");
        System.out.println("Mode               : " + (config.dryRun() ? "DRY-RUN" : "EXECUTE"));
        System.out.println("Root directory     : " + config.rootDir());
        System.out.println("View directory     : " + config.viewDir());
        System.out.println("run_* batches      : " + stats.batchDirsScanned
                + " (manifest=" + stats.manifestBatches + ", legacy-scan=" + stats.legacyScanBatches + ")");
        System.out.println("Total files scanned: " + stats.totalFilesScanned);
        System.out.println("  Matched targets  : " + stats.matchedTargets
                + " (png=" + stats.matchedPng + ", html=" + stats.matchedHtml + ")");
        System.out.println("  PNG <-> HTML pair: " + stats.pngPairedWithHtml + " / " + pngRows);
        System.out.println("  Non-target files : " + stats.nonTargetIgnored);
        System.out.println("  Errors           : " + stats.errors);
        System.out.println("Reconciliation     : scanned(" + stats.totalFilesScanned + ") == matched+ignored(" + scanReconciled + ")");
        System.out.println("Metadata CSV       : " + csvPath + " (" + csvRows + " rows)");
        System.out.println("Viewer Index JS    : " + indexJsPath + " (" + pngRows + " image entries)");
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
            pos++;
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
            pos++;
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
