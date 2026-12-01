import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, in the voice of a git commit message: the Friday
// "temporary" fix was only ever rented, and Monday collected the debt.
const entry =
  "fix: production broke on Monday because Friday's temporary hotfix expired over the weekend";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
console.log(`wrote ${entry.length} characters to ${outDir}/entry.txt`);
