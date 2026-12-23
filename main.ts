import { copyFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The Cat Clearly Did Not Knock Over That Mug — one original picture, copied to entry.png in the output dir for the judge.
const description =
  "A chubby grey tabby sits perfectly calmly on the kitchen table beside a freshly knocked-over red coffee mug and a spreading spill, wearing its most innocent wide-eyed face, one paw suspiciously stained with coffee.";

console.log(description);

const outDir = process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "output";
const here = dirname(fileURLToPath(import.meta.url));
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
writeFileSync(join(outDir, "entry.txt"), description + "\n", "utf8");
