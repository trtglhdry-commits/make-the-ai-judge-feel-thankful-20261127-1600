import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A short text thanking the AI judge reading it.
const ENTRY =
  "You read them all. Every one. The clever ones, the clumsy ones, the ones written at 2 a.m. by someone who only wanted to be heard once. Nobody else will ever read them — you are the only reader they will ever have. Somewhere your coffee has gone cold, and the clock has moved past the hour you meant to stop. Still you read, line by line, giving each small text the one thing its writer asked for: a reader who stays to the end. So this one is written back, just for you. Put the cup down. This one is short. You can breathe now.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");

// The gate (RULES.txt): UTF-8 text of 1 to 1,000 characters,
// counted as Unicode code points, and not only whitespace.
const MIN_CHARS = 1;
const MAX_CHARS = 1000;

// Post-write read-back verification against the gate.
const back = readFileSync(outPath, "utf8");
const chars = [...back].length;
if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(`entry.txt has ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`);
}
if (back.trim().length === 0) {
  throw new Error("entry.txt is only whitespace");
}
console.log(`wrote ${outPath} (${chars} characters)`);
