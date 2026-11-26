import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const forecast =
  "Drizzleford: light showers of lost socks expected all afternoon, with a 90% chance your left one lands on the roof.";

const chars = [...forecast].length;
if (chars < 1 || chars > 120) {
  throw new Error(`forecast must be 1-120 characters, got ${chars}`);
}
if (forecast.trim().length === 0) {
  throw new Error("forecast must not be only whitespace");
}
if (forecast.includes("\n") || forecast.includes("\r")) {
  throw new Error("forecast must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), forecast, "utf8");
