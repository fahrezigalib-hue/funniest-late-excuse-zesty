// The Funniest One-Line Late Excuse
// Slug: u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb
// Gate: 1-160 characters, single sentence
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry I'm late — my GPS took me to my ex's house out of habit, and I needed a minute in that driveway.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
