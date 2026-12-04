import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Our weekly sync is so effective that all ten of us leave it having simultaneously blocked the same hour next week to avoid each other.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (sentence.length < 1 || sentence.length > 199) {
  throw new Error(`sentence must be 1-199 chars, got ${sentence.length}`);
}
if ((sentence.match(/\./g) ?? []).length !== 1) {
  throw new Error("sentence must contain exactly one period (one sentence)");
}
if (!sentence.endsWith(".")) {
  throw new Error("sentence must end with a period");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), sentence + "\n");
