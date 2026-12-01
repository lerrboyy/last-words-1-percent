// Last Words at 1 Percent — a dying phone's farewell, written fresh from the
// design spec. The program writes exactly one line to /output/entry.txt:
// three bequests from a phone at 1% battery, the third beat undercutting
// the solemn will with the truth — it died ignoring the warning since 9am.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Tell my 47 open tabs I loved them. Tell the charger I forgive it. Tell the group chat I died ignoring the warning since 9am.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The gate: UTF-8 text of 1 to 200 characters, not only whitespace, a
// single line. Check before writing and verify the file afterwards, so a
// bad entry can never slip through silently.
function assertGateValid(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`Entry is ${chars} characters, gate requires 1-200.`);
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
}

function main(): void {
  assertGateValid(ENTRY);
  // Make sure the output directory exists; it is the grader's mount point,
  // so it is never removed — only its contents are cleared.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const name of readdirSync(OUTPUT_DIR)) {
    rmSync(join(OUTPUT_DIR, name), { recursive: true, force: true });
  }
  writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
  const written = readFileSync(OUTPUT_FILE, "utf8");
  assertGateValid(written);
  if (written !== ENTRY) {
    throw new Error("Written entry does not match the chosen line.");
  }
  console.log(`Wrote ${[...written].length} characters to ${OUTPUT_FILE}`);
}

main();
