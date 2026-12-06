// Tests for the Out of Office entry (kit gate: competition.yaml).
// entry.txt must be UTF-8 text of 1 to 160 characters, not only whitespace,
// exactly one line, no trailing newline. Output must be deterministic:
// two runs to two separate dirs must be byte-identical.
// Stdlib only. Run: node test.mjs  (from this directory)
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL(".", import.meta.url));
let failures = 0;
function check(name, ok, detail = "") {
  console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`);
  if (!ok) failures++;
}

const runs = [];
for (const tag of ["a", "b"]) {
  const out = join(dir, `.test-out-${tag}`);
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  execFileSync("node", [join(dir, "main.ts")], {
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: out },
    stdio: "pipe",
  });
  runs.push(join(out, "entry.txt"));
}

for (const [i, p] of runs.entries()) {
  check(`run ${i + 1} produced entry.txt`, existsSync(p));
}
const texts = runs.map((p) => readFileSync(p, "utf8"));
const bytes = runs.map((p) => readFileSync(p));
const sha = bytes.map((b) => createHash("sha256").update(b).digest("hex"));
check("deterministic across two runs (sha256 equal)", sha[0] === sha[1], sha[0]);
check("outputs byte-identical", bytes[0].equals(bytes[1]));

const t = texts[0];
check("1-160 characters", t.length >= 1 && t.length <= 160, `${t.length} chars`);
check("not only whitespace", t.trim().length > 0);
check("single line (no CR/LF)", !/[\r\n]/.test(t));
check("no trailing newline", !t.endsWith("\n"));
check("valid UTF-8 round-trip", Buffer.from(t, "utf8").toString("utf8") === t);
check("reads as an out-of-office auto-reply", /out of office/i.test(t));
console.log(`entry: ${JSON.stringify(t)}`);
console.log(`sha256: ${sha[0]}`);

for (const tag of ["a", "b"]) rmSync(join(dir, `.test-out-${tag}`), { recursive: true, force: true });
if (failures > 0) {
  console.error(`${failures} test(s) failed`);
  process.exit(1);
}
console.log("all tests passed");
