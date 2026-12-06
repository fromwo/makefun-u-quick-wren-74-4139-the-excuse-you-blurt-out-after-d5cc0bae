import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I only typed DROP TABLE users on staging \u2014 I forgot my terminal was still logged into prod!";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

if (EXCUSE.length < 1 || EXCUSE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${EXCUSE.length}`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (/[\r\n]/.test(EXCUSE)) {
  throw new Error("entry must be a single line");
}
if (EXCUSE !== EXCUSE.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
