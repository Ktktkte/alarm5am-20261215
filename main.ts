import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FALLBACK_LINE =
  "Good morning! Your alarm clock here: it's 5 A.M., I told the sunrise you'd be awake, so please don't make me a liar.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoEntryPath = join(scriptDir, "entry.txt");

let line = FALLBACK_LINE;
if (existsSync(repoEntryPath)) {
  const fromRepo = readFileSync(repoEntryPath, "utf8").replace(/\r?\n$/, "");
  // An empty or whitespace-only bundled file must not shadow the fallback:
  // the gate rejects whitespace-only text, so only adopt a real line.
  if (fromRepo.trim().length > 0) {
    line = fromRepo;
  }
}

const codePointCount = [...line].length;
const hasControlChars = /[\u0000-\u001F\u007F]/.test(line);

if (
  codePointCount < 1 ||
  codePointCount > 140 ||
  line.includes("\n") ||
  line.includes("\r") ||
  !line.endsWith(".") ||
  line !== line.trim() ||
  hasControlChars
) {
  console.error(`Invalid entry line (${codePointCount} code points): ${JSON.stringify(line)}`);
  process.exit(1);
}

const envOutputDir = (process.env.MAKEFUN_OUTPUT_DIR || "").trim();
const outputDir = envOutputDir.length > 0 ? envOutputDir : "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`Wrote entry.txt (${codePointCount} characters) to ${outputDir}`);
