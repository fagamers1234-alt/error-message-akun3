// Funniest Error Message for Real Life Wins — entry for
// make.fun competition u-hamsyh-funniest-error-message-for-real-life-wins-2930ba2b
//
// Writes ONE single-line entry (135 characters, max 180; 23 words, max 25)
// to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Revised once for tightness: one sentence only, so the error code,
// the problem and the punchline all pull together.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Error 418: Your brain is a teapot that boiled over mid-meeting, spilled your train of thought, and now refuses to pour anything useful.";

// The sealed gate: /output/entry.txt must be UTF-8 text of 1 to 180
// characters, not only white space, on a single line. Refuse to write
// an entry that would fail it instead of submitting a dead line.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-180`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
