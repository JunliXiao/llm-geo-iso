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
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Stream;

/**
 * Idempotent Java 25 slice-and-scan utility that collects visual inspection artifacts
 * (.png and .html) from all {@code run_*} experiment batch directories into {@code view/<model_name>/},
 * renaming each file to {@code <experiment_item_stem>_<run_batch_folder>.<ext>},
 * and maintains {@code view/view_metadata.csv} with fine-grained filterable fields.
 *
 * <p>Usage:
 * <pre>
 *   java tools/slice-and-scan/SyncViewArtifacts.java
 *   java tools/slice-and-scan/SyncViewArtifacts.java --root . --view-dir view --dry-run
 * </pre>
 */
public class SyncViewArtifacts {

    private static final Set<String> TARGET_EXTENSIONS = Set.of("png", "html");
    private static final String DEFAULT_VIEW_DIR = "view";
    private static final String METADATA_CSV_NAME = "view_metadata.csv";
    private static final DateTimeFormatter ISO_LOCAL_OFFSET =
            DateTimeFormatter.ISO_OFFSET_DATE_TIME.withZone(ZoneId.systemDefault());

    private static final Pattern BATCH_NAME_PATTERN =
            Pattern.compile("^(run_\\d{8}_\\d{6})(?:_(.+))?$");
    private static final Pattern RUN_CONFIG_ID_PATTERN =
            Pattern.compile("\"run_id\"\\s*:\\s*\"([^\"]+)\"");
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
            String fileName,
            String sourceFileName,
            String fileType,
            long sizeBytes,
            String createdTime,
            String modifiedTime,
            String sourceRelPath,
            String viewRelPath
    ) {}

    static final class Stats {
        int batchDirsScanned = 0;
        int totalFilesScanned = 0;
        int matchedTargets = 0;
        int matchedPng = 0;
        int matchedHtml = 0;
        int nonTargetIgnored = 0;
        int copiedNew = 0;
        int skippedExisting = 0;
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
                .thenComparing(ArtifactRecord::fileName));

        Path csvPath = config.viewDir().resolve(METADATA_CSV_NAME);
        if (!config.dryRun()) {
            try {
                writeMetadataCsv(csvPath, records);
                syncViewerEmbeddedMetadata(config.viewDir(), records);
            } catch (IOException e) {
                System.err.println("ERROR: Failed to write metadata CSV / viewer snapshot: " + e.getMessage());
                stats.errors++;
            }
        }

        long elapsedMs = (System.nanoTime() - startNanos) / 1_000_000L;
        printSummary(config, csvPath, stats, records.size(), elapsedMs);

        if (stats.errors > 0) {
            System.exit(2);
        }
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
                SyncViewArtifacts (Java 25)
                Copies .png and .html artifacts from run_* batch directories into view/<model_name>/
                using filename <item>_<run_batch_folder>.<ext> idempotently,
                and maintains view/view_metadata.csv.

                Options:
                  --root <dir>       Workspace root (default: current directory)
                  --data-dir <dir>   Directory containing run_* folders (default: auto-scan <root>/data and <root>)
                  --view-dir <dir>   Target view directory (default: <root>/view)
                  --dry-run          Scan and report without copying files or writing CSV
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

        // Fallback: check run_config.json for "run_id" if naming pattern differs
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

        // Heuristic fallback for custom run_<id>_<tag> names
        int lastUnderscore = folder.lastIndexOf('_');
        if (lastUnderscore > "run_".length()) {
            return new BatchInfo(folder, folder.substring(0, lastUnderscore), folder.substring(lastUnderscore + 1));
        }
        return new BatchInfo(folder, folder, "");
    }

    private static void processBatchDir(Config config, Path batchDir, Stats stats, List<ArtifactRecord> records) {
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
            if (!TARGET_EXTENSIONS.contains(ext)) {
                stats.nonTargetIgnored++;
                continue;
            }

            stats.matchedTargets++;
            if ("png".equals(ext)) {
                stats.matchedPng++;
            } else {
                stats.matchedHtml++;
            }

            Path relToBatch = batchDir.relativize(srcFile);
            String modelName = (relToBatch.getNameCount() >= 2)
                    ? relToBatch.getName(0).toString()
                    : "_batch_root";

            String rawStem = buildNestedStem(relToBatch, sourceFileName);
            ItemInfo itemInfo = parseItemInfo(rawStem);

            String targetFileName = rawStem + "_" + batchInfo.batchFolder() + "." + ext;
            Path destFile = config.viewDir().resolve(modelName).resolve(targetFileName);

            String sourceRelPath = toForwardSlash(config.rootDir().relativize(srcFile));
            String viewRelPath = toForwardSlash(config.rootDir().relativize(destFile));

            boolean alreadyExists = Files.exists(destFile);
            if (alreadyExists) {
                stats.skippedExisting++;
            } else if (!config.dryRun()) {
                try {
                    Files.createDirectories(destFile.getParent());
                    Files.copy(srcFile, destFile, StandardCopyOption.COPY_ATTRIBUTES);
                    stats.copiedNew++;
                } catch (IOException e) {
                    System.err.println("ERROR: Failed to copy " + sourceRelPath + " -> " + viewRelPath + ": " + e.getMessage());
                    stats.errors++;
                    continue;
                }
            } else {
                stats.copiedNew++;
            }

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
                        targetFileName,
                        sourceFileName,
                        ext,
                        attrs.size(),
                        formatInstant(attrs.creationTime().toInstant()),
                        formatInstant(attrs.lastModifiedTime().toInstant()),
                        sourceRelPath,
                        viewRelPath
                ));
            } catch (IOException e) {
                System.err.println("ERROR: Failed to read attributes for " + sourceRelPath + ": " + e.getMessage());
                stats.errors++;
            }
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

    private static void writeMetadataCsv(Path csvPath, List<ArtifactRecord> records) throws IOException {
        StringBuilder sb = new StringBuilder(24_576);
        sb.append("model_name,experiment_item,experiment_base,experiment_group,layer,layer_num,is_debiased,"
                + "run_batch_id,run_batch_tag,run_batch_folder,file_name,source_file_name,file_type,"
                + "size_bytes,created_time,modified_time,source_rel_path,view_rel_path\n");
        for (ArtifactRecord r : records) {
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
                    .append(csvEscape(r.fileName())).append(',')
                    .append(csvEscape(r.sourceFileName())).append(',')
                    .append(csvEscape(r.fileType())).append(',')
                    .append(r.sizeBytes()).append(',')
                    .append(csvEscape(r.createdTime())).append(',')
                    .append(csvEscape(r.modifiedTime())).append(',')
                    .append(csvEscape(r.sourceRelPath())).append(',')
                    .append(csvEscape(r.viewRelPath())).append('\n');
        }
        Files.writeString(csvPath, sb.toString(), StandardCharsets.UTF_8);
    }

    private static void syncViewerEmbeddedMetadata(Path viewDir, List<ArtifactRecord> records) throws IOException {
        Path viewerPath = viewDir.resolve("viewer.html");
        if (!Files.isRegularFile(viewerPath)) {
            return;
        }
        String startMarker = "<!-- EMBEDDED_METADATA_START -->";
        String endMarker = "<!-- EMBEDDED_METADATA_END -->";
        String html = Files.readString(viewerPath, StandardCharsets.UTF_8);
        int startIdx = html.indexOf(startMarker);
        int endIdx = html.indexOf(endMarker);
        if (startIdx < 0 || endIdx < startIdx) {
            return;
        }

        StringBuilder json = new StringBuilder(16_384);
        json.append(startMarker).append("\n  <script id=\"embedded-metadata\" type=\"application/json\">[");
        boolean first = true;
        for (ArtifactRecord r : records) {
            if (!"png".equals(r.fileType())) {
                continue;
            }
            if (!first) {
                json.append(',');
            }
            first = false;
            json.append("\n    {")
                    .append("\"model_name\":\"").append(jsonEscape(r.modelName())).append("\",")
                    .append("\"experiment_item\":\"").append(jsonEscape(r.experimentItem())).append("\",")
                    .append("\"experiment_base\":\"").append(jsonEscape(r.experimentBase())).append("\",")
                    .append("\"layer\":\"").append(jsonEscape(r.layer())).append("\",")
                    .append("\"run_batch_id\":\"").append(jsonEscape(r.runBatchId())).append("\",")
                    .append("\"run_batch_tag\":\"").append(jsonEscape(r.runBatchTag())).append("\",")
                    .append("\"run_batch_folder\":\"").append(jsonEscape(r.runBatchFolder())).append("\",")
                    .append("\"file_name\":\"").append(jsonEscape(r.fileName())).append("\",")
                    .append("\"file_type\":\"").append(jsonEscape(r.fileType())).append("\",")
                    .append("\"modified_time\":\"").append(jsonEscape(r.modifiedTime())).append("\",")
                    .append("\"view_rel_path\":\"").append(jsonEscape(r.viewRelPath())).append("\"")
                    .append('}');
        }
        json.append("\n  ]</script>\n  ");

        String updated = html.substring(0, startIdx) + json + html.substring(endIdx);
        if (!updated.equals(html)) {
            Files.writeString(viewerPath, updated, StandardCharsets.UTF_8);
        }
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

    private static void printSummary(Config config, Path csvPath, Stats stats, int csvRows, long elapsedMs) {
        int scanReconciled = stats.matchedTargets + stats.nonTargetIgnored;
        int copyReconciled = stats.copiedNew + stats.skippedExisting + stats.errors;

        System.out.println("=== SyncViewArtifacts Summary ===");
        System.out.println("Mode               : " + (config.dryRun() ? "DRY-RUN" : "EXECUTE"));
        System.out.println("Root directory     : " + config.rootDir());
        System.out.println("View directory     : " + config.viewDir());
        System.out.println("run_* batches      : " + stats.batchDirsScanned);
        System.out.println("Total files scanned: " + stats.totalFilesScanned);
        System.out.println("  Matched targets  : " + stats.matchedTargets
                + " (png=" + stats.matchedPng + ", html=" + stats.matchedHtml + ")");
        System.out.println("  Non-target files : " + stats.nonTargetIgnored);
        System.out.println("Copy breakdown     :");
        System.out.println("  Copied (new)     : " + stats.copiedNew);
        System.out.println("  Skipped (exists) : " + stats.skippedExisting);
        System.out.println("  Errors           : " + stats.errors);
        System.out.println("Reconciliation     : scanned(" + stats.totalFilesScanned + ") == matched+ignored(" + scanReconciled
                + "), matched(" + stats.matchedTargets + ") == copied+skipped+errors(" + copyReconciled + ")");
        System.out.println("Metadata CSV       : " + csvPath + " (" + csvRows + " rows)");
        System.out.println("Elapsed            : " + elapsedMs + " ms");
    }
}
