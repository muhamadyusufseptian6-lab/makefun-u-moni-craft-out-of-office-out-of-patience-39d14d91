// Out of Office, Out of Patience — one-line out-of-office auto-reply.
// Writes the entry line to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Stdlib only, deterministic, no network, no randomness.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Thank you for your email. I am out of office. The last prompt asked me to pretend to be a toaster. I am a toaster now. Your email is toast.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

// Self-validation guard against the kit gate (competition.yaml):
// entry.txt must be UTF-8 text of 1 to 160 characters, not only whitespace,
// one line. Fail loudly instead of shipping a bad line.
if (LINE.length < 1 || LINE.length > 160) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-160 gate`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE) || LINE.trim().length === 0) {
  console.error("entry line must be a single non-blank line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back verification: the file on disk must be byte-identical to the
// validated line — no trailing newline, no encoding surprise, inside the
// 1-160 gate. A write that silently alters the text must fail the run.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  console.error("entry.txt on disk differs from the validated line");
  process.exit(1);
}
if (written.length < 1 || written.length > 160 || /[\r\n]/.test(written)) {
  console.error("entry.txt on disk fails the 1-160 single-line gate");
  process.exit(1);
}
console.log(`wrote entry.txt (${LINE.length} chars, read-back verified)`);
