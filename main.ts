import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * alarm5am-20261215
 *
 * Writes a single-line entry (1-140 code points, ending in a period)
 * to entry.txt inside $MAKEFUN_OUTPUT_DIR (fallback: /output).
 *
 * Source of the line, in order of preference:
 *   1. entry.txt sitting next to this script, if it holds real text
 *   2. the built-in FALLBACK_LINE below
 *
 * The script has no dependencies and never deletes the output dir:
 * the grader may run with /output bind-mounted, where removing it
 * would fail, so we only create it (recursively) and write into it.
 */

const FALLBACK_LINE =
  "Good morning! Your alarm clock here: it's 5 A.M., I told the sunrise you'd be awake, so please don't make me a liar.";

/** Resolve paths relative to this file, never process.cwd(). */
const scriptDir = dirname(fileURLToPath(import.meta.url));

/**
 * Pick the entry line. A bundled entry.txt is adopted only when its
 * trimmed content is non-empty; an empty or whitespace-only file must
 * not shadow the fallback, because whitespace-only text is invalid.
 * A single trailing newline (LF or CRLF) is stripped before use.
 */
function pickEntryLine(): string {
  const repoEntryPath = join(scriptDir, "entry.txt");
  if (!existsSync(repoEntryPath)) {
    return FALLBACK_LINE;
  }
  const fromRepo = readFileSync(repoEntryPath, "utf8").replace(/\r?\n$/, "");
  return fromRepo.trim().length > 0 ? fromRepo : FALLBACK_LINE;
}

/**
 * Validate the entry line against every gate rule. Returns a list of
 * human-readable problems; an empty list means the line is valid.
 * Rules: 1-140 code points, exactly one line, ends with a period,
 * no leading/trailing whitespace, no control characters.
 */
function validateEntryLine(line: string): string[] {
  const problems: string[] = [];
  const codePointCount = [...line].length;

  if (codePointCount < 1) {
    problems.push("line is empty");
  }
  if (codePointCount > 140) {
    problems.push(`line is ${codePointCount} code points, over the 140 limit`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("line must be a single line, without newline characters");
  }
  if (!line.endsWith(".")) {
    problems.push("line must end with a period");
  }
  if (line !== line.trim()) {
    problems.push("line must not have leading or trailing whitespace");
  }
  if (/[\u0000-\u001F\u007F]/.test(line)) {
    problems.push("line must not contain control characters");
  }
  if (/ {2,}/.test(line)) {
    problems.push("line must use single spaces only, without double spaces");
  }
  if (/[\u2018\u2019\u201C\u201D]/.test(line)) {
    problems.push(
      "line must use straight ASCII quotes, not smart quotes (\u2018 \u2019 \u201C \u201D)",
    );
  }
  return problems;
}

/** Output dir: trimmed $MAKEFUN_OUTPUT_DIR, else /output. */
function resolveOutputDir(): string {
  const envOutputDir = (process.env.MAKEFUN_OUTPUT_DIR || "").trim();
  return envOutputDir.length > 0 ? envOutputDir : "/output";
}

function main(): void {
  const line = pickEntryLine();
  const problems = validateEntryLine(line);
  if (problems.length > 0) {
    const codePointCount = [...line].length;
    console.error(
      `Invalid entry line (${codePointCount} code points): ${JSON.stringify(line)}`,
    );
    for (const problem of problems) {
      console.error(`  - ${problem}`);
    }
    process.exit(1);
  }

  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
  console.log(`Wrote entry.txt (${[...line].length} characters) to ${outputDir}`);
}

main();
