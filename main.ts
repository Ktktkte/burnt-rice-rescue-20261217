import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir: string = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const steps: string[] = [
  "1. Don't stir: lift the fluffy top rice with a wet spoon into a clean bowl, leaving charred bits behind.",
  "2. Lay a slice of white bread on the warm rice, cover 5 minutes to absorb burnt smell, then discard it.",
  "3. Rest under a clean cloth 2 minutes, fluff with a fork, taste.",
];

const entry: string = steps.join(" ");

if (steps.length !== 3 || entry.length < 240 || entry.length > 275) {
  throw new Error(`Invalid entry: ${steps.length} steps, ${entry.length} chars`);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
