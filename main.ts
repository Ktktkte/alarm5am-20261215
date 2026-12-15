import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const FALLBACK_LINE =
  "Good morning! Your alarm clock here: it's 5 A.M., I told the sunrise you'd be awake, so please don't make me a liar.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const repoEntryPath = join(scriptDir, "entry.txt");

let line = FALLBACK_LINE;
if (existsSync(repoEntryPath)) {
  line = readFileSync(repoEntryPath, "utf8").replace(/\r?\n$/, "");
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

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`Wrote entry.txt (${codePointCount} characters) to ${outputDir}`);
