import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.stream.Stream;

/**
 * Single-file Java 25 utility for one-way synchronization of shared assets between
 * {@code mech-interp-manifold} and {@code llm-geo-iso}.
 *
 * <p>Single Source of Truth rules:
 * <ul>
 *   <li>{@code docs/} (public top-level {@code *.md}, excluding {@code docs/private/}):
 *       {@code llm-geo-iso/docs/} {@code ->} {@code mech-interp-manifold/docs/}</li>
 *   <li>{@code corpus/} ({@code parallel/}, {@code debiased/}, {@code steering/}):
 *       {@code mech-interp-manifold/corpus/} {@code ->} {@code llm-geo-iso/corpus/}</li>
 * </ul>
 *
 * <p>Usage:
 * <pre>
 *   java tools/SyncSharedAssets.java
 *   java tools/SyncSharedAssets.java --dry-run
 *   java tools/SyncSharedAssets.java --check
 *   java tools/SyncSharedAssets.java --only docs
 * </pre>
 */
public class SyncSharedAssets {

    private static final Set<String> TEXT_EXTENSIONS = Set.of(
            "md", "py", "java", "json", "csv", "txt", "gitkeep"
    );

    record Config(
            Path geoIsoRepo,
            Path manifoldRepo,
            String only,
            boolean dryRun,
            boolean check
    ) {}

    public static void main(String[] args) {
        Config config = parseArgs(args);
        if (config == null) {
            return;
        }

        if (!Files.isDirectory(config.geoIsoRepo())) {
            System.err.println("ERROR: llm-geo-iso directory does not exist: " + config.geoIsoRepo());
            System.exit(2);
        }
        if (!Files.isDirectory(config.manifoldRepo())) {
            System.err.println("ERROR: mech-interp-manifold directory does not exist: " + config.manifoldRepo());
            System.exit(2);
        }

        boolean effectiveDryRun = config.dryRun() || config.check();
        List<String> actions = new ArrayList<>();
        int docsChanged = 0;
        int corpusChanged = 0;

        try {
            if ("all".equals(config.only()) || "docs".equals(config.only())) {
                docsChanged = syncDocs(config.geoIsoRepo(), config.manifoldRepo(), effectiveDryRun, actions);
            }
            if ("all".equals(config.only()) || "corpus".equals(config.only())) {
                corpusChanged = syncCorpus(config.manifoldRepo(), config.geoIsoRepo(), effectiveDryRun, actions);
            }
        } catch (IOException e) {
            System.err.println("ERROR: Sync failed: " + e.getMessage());
            System.exit(2);
        }

        int totalChanged = docsChanged + corpusChanged;
        String mode = config.check() ? "CHECK" : (effectiveDryRun ? "DRY-RUN" : "SYNC");

        System.out.println("=== Shared Assets Sync (" + mode + ") ===");
        System.out.println("llm-geo-iso          : " + config.geoIsoRepo());
        System.out.println("mech-interp-manifold : " + config.manifoldRepo());
        System.out.println("docs/   (geo -> man) : " + docsChanged + " changed");
        System.out.println("corpus/ (man -> geo) : " + corpusChanged + " changed");
        for (String line : actions) {
            System.out.println("  " + line);
        }

        if (totalChanged == 0) {
            System.out.println("Status: IN SYNC (no differences detected)");
            return;
        }
        if (config.check()) {
            System.err.println("Status: DRIFT DETECTED (run without --check to sync)");
            System.exit(1);
        }
        System.out.println("Status: " + (effectiveDryRun ? "WOULD APPLY " : "APPLIED ") + totalChanged + " change(s)");
    }

    private static Config parseArgs(String[] args) {
        Path geoIsoRepo = null;
        Path manifoldRepo = null;
        String only = "all";
        boolean dryRun = false;
        boolean check = false;

        for (int i = 0; i < args.length; i++) {
            switch (args[i]) {
                case "--help", "-h" -> {
                    printUsage();
                    return null;
                }
                case "--dry-run" -> dryRun = true;
                case "--check" -> check = true;
                case "--geo-iso-repo" -> {
                    if (i + 1 >= args.length) {
                        System.err.println("ERROR: Missing value for --geo-iso-repo");
                        System.exit(2);
                    }
                    geoIsoRepo = Path.of(args[++i]).toAbsolutePath().normalize();
                }
                case "--manifold-repo" -> {
                    if (i + 1 >= args.length) {
                        System.err.println("ERROR: Missing value for --manifold-repo");
                        System.exit(2);
                    }
                    manifoldRepo = Path.of(args[++i]).toAbsolutePath().normalize();
                }
                case "--only" -> {
                    if (i + 1 >= args.length) {
                        System.err.println("ERROR: Missing value for --only");
                        System.exit(2);
                    }
                    only = args[++i].toLowerCase(Locale.ROOT);
                    if (!Set.of("all", "docs", "corpus").contains(only)) {
                        System.err.println("ERROR: Invalid --only value: " + only + " (expected: all|docs|corpus)");
                        System.exit(2);
                    }
                }
                default -> {
                    System.err.println("ERROR: Unknown argument: " + args[i]);
                    printUsage();
                    System.exit(2);
                }
            }
        }

        if (geoIsoRepo == null) {
            Path cwd = Path.of("").toAbsolutePath().normalize();
            if (Files.isDirectory(cwd.resolve("docs")) && Files.isDirectory(cwd.resolve("tools"))) {
                geoIsoRepo = cwd;
            } else if (Files.isDirectory(cwd.resolve("llm-geo-iso"))) {
                geoIsoRepo = cwd.resolve("llm-geo-iso").normalize();
            } else {
                geoIsoRepo = cwd;
            }
        }

        if (manifoldRepo == null) {
            manifoldRepo = geoIsoRepo.getParent().resolve("mech-interp-manifold").normalize();
        }

        return new Config(geoIsoRepo, manifoldRepo, only, dryRun, check);
    }

    private static void printUsage() {
        System.out.println("""
                SyncSharedAssets (Java 25)
                One-way sync for shared docs/ and corpus/ between llm-geo-iso and mech-interp-manifold.

                Options:
                  --geo-iso-repo <dir>   Path to llm-geo-iso repo (default: current directory or ./llm-geo-iso)
                  --manifold-repo <dir>  Path to mech-interp-manifold repo (default: sibling ../mech-interp-manifold)
                  --only <scope>         all | docs | corpus (default: all)
                  --dry-run              Preview changes without writing files
                  --check                Verify repos are in sync (exits 1 if drift is detected)
                  -h, --help             Show this help message
                """);
    }

    private static int syncDocs(Path geoIsoRepo, Path manifoldRepo, boolean dryRun, List<String> actions)
            throws IOException {
        Path srcDocs = geoIsoRepo.resolve("docs");
        Path dstDocs = manifoldRepo.resolve("docs");
        if (!Files.isDirectory(srcDocs)) {
            throw new IOException("Source docs directory does not exist: " + srcDocs);
        }

        int changed = 0;
        Set<String> publicMdNames = new HashSet<>();

        List<Path> srcMdFiles;
        try (Stream<Path> stream = Files.list(srcDocs)) {
            srcMdFiles = stream
                    .filter(Files::isRegularFile)
                    .filter(p -> p.getFileName().toString().endsWith(".md"))
                    .sorted(Comparator.comparing(p -> p.getFileName().toString()))
                    .toList();
        }

        for (Path mdFile : srcMdFiles) {
            String name = mdFile.getFileName().toString();
            publicMdNames.add(name);
            if (syncFile(mdFile, dstDocs.resolve(name), dryRun, actions)) {
                changed++;
            }
        }

        if (Files.isDirectory(dstDocs)) {
            List<Path> dstMdFiles;
            try (Stream<Path> stream = Files.list(dstDocs)) {
                dstMdFiles = stream
                        .filter(Files::isRegularFile)
                        .filter(p -> p.getFileName().toString().endsWith(".md"))
                        .sorted(Comparator.comparing(p -> p.getFileName().toString()))
                        .toList();
            }
            for (Path existing : dstMdFiles) {
                if (!publicMdNames.contains(existing.getFileName().toString())) {
                    actions.add("[DELETE] " + existing);
                    changed++;
                    if (!dryRun) {
                        Files.delete(existing);
                    }
                }
            }
        }
        return changed;
    }

    private static int syncCorpus(Path manifoldRepo, Path geoIsoRepo, boolean dryRun, List<String> actions)
            throws IOException {
        Path srcCorpus = manifoldRepo.resolve("corpus");
        Path dstCorpus = geoIsoRepo.resolve("corpus");
        if (!Files.isDirectory(srcCorpus)) {
            throw new IOException("Source corpus directory does not exist: " + srcCorpus);
        }

        int changed = 0;
        for (String sub : List.of("parallel", "debiased", "steering")) {
            Path subSrc = srcCorpus.resolve(sub);
            if (!Files.isDirectory(subSrc)) {
                throw new IOException("Source corpus/" + sub + " directory does not exist: " + subSrc);
            }
            changed += syncDirectoryTree(subSrc, dstCorpus.resolve(sub), dryRun, true, actions);
        }
        return changed;
    }

    private static int syncDirectoryTree(
            Path srcRoot,
            Path dstRoot,
            boolean dryRun,
            boolean pruneExtra,
            List<String> actions
    ) throws IOException {
        int changed = 0;
        Set<Path> srcRelFiles = new HashSet<>();

        List<Path> srcFiles;
        try (Stream<Path> walk = Files.walk(srcRoot)) {
            srcFiles = walk.filter(Files::isRegularFile).sorted().toList();
        }

        for (Path srcFile : srcFiles) {
            Path rel = srcRoot.relativize(srcFile);
            if (containsPathSegment(rel, ".ipynb_checkpoints")) {
                continue;
            }
            srcRelFiles.add(rel);
            if (syncFile(srcFile, dstRoot.resolve(rel), dryRun, actions)) {
                changed++;
            }
        }

        if (pruneExtra && Files.isDirectory(dstRoot)) {
            List<Path> dstFiles;
            try (Stream<Path> walk = Files.walk(dstRoot)) {
                dstFiles = walk.filter(Files::isRegularFile).sorted().toList();
            }
            for (Path dstFile : dstFiles) {
                Path rel = dstRoot.relativize(dstFile);
                if (!srcRelFiles.contains(rel)) {
                    actions.add("[DELETE] " + dstFile);
                    changed++;
                    if (!dryRun) {
                        Files.delete(dstFile);
                    }
                }
            }
        }
        return changed;
    }

    private static boolean syncFile(Path src, Path dst, boolean dryRun, List<String> actions) throws IOException {
        if (Files.isRegularFile(dst) && Arrays.equals(fileDigest(src), fileDigest(dst))) {
            return false;
        }
        String verb = Files.exists(dst) ? "UPDATE" : "CREATE";
        actions.add("[" + verb + "] " + src + " -> " + dst);
        if (!dryRun) {
            Files.createDirectories(dst.getParent());
            Files.copy(src, dst, StandardCopyOption.REPLACE_EXISTING, StandardCopyOption.COPY_ATTRIBUTES);
        }
        return true;
    }

    private static byte[] fileDigest(Path path) throws IOException {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] raw = Files.readAllBytes(path);
            if (isTextFile(path)) {
                md.update(normalizeCrLf(raw));
            } else {
                md.update(raw);
            }
            return md.digest();
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException("SHA-256 not available", e);
        }
    }

    private static boolean isTextFile(Path path) {
        String name = path.getFileName().toString();
        if (".gitkeep".equals(name)) {
            return true;
        }
        int dot = name.lastIndexOf('.');
        if (dot < 0 || dot == name.length() - 1) {
            return false;
        }
        return TEXT_EXTENSIONS.contains(name.substring(dot + 1).toLowerCase(Locale.ROOT));
    }

    private static byte[] normalizeCrLf(byte[] bytes) {
        byte[] out = new byte[bytes.length];
        int len = 0;
        for (int i = 0; i < bytes.length; i++) {
            if (bytes[i] == '\r' && i + 1 < bytes.length && bytes[i + 1] == '\n') {
                continue;
            }
            out[len++] = bytes[i];
        }
        return (len == bytes.length) ? out : Arrays.copyOf(out, len);
    }

    private static boolean containsPathSegment(Path rel, String segment) {
        for (Path part : rel) {
            if (segment.equals(part.toString())) {
                return true;
            }
        }
        return false;
    }
}
