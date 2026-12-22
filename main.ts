import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "3:04 a.m., laundry chair: the ear buzz was the trailer; I bit your left ankle, the feature.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`${[...line].length}/100 characters`);
