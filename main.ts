// The Friday Ship Lie-Off — R1
// One line: the most convincing lie a developer tells themselves
// right before shipping on a Friday. The lie here is the two-minute
// deploy at 4:47 PM — a promise nobody has ever kept, told with total confidence.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "It's 4:47 PM on a Friday — the deploy only takes two minutes, and I have never once been wrong about that.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
