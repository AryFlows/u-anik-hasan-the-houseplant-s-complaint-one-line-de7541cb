import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The plant kept receipts: seven dry days, one logged watering, cracked soil.
const complaint =
  "Seven days dry. Your app says you watered me Tuesday; my cracked soil says you lied to software.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), complaint, "utf8");
