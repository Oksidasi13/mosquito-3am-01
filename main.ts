import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "3:04 a.m., laundry chair: that ear buzz was marketing; I bit your left ankle, the product.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
console.log(`${[...line].length} characters`);
