// news-image-20261203 round 3 (main): emit the finished front-page image.
// One page, 50 stories from Thursday 3 December 2026, drawn as a front page.
// Copies ./entry.png into $MAKEFUN_OUTPUT_DIR/entry.png and reports its size.
import { copyFileSync, statSync, readFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

const src = join(import.meta.dirname, "entry.png");
const dst = join(outDir, "entry.png");
copyFileSync(src, dst);

const bytes = statSync(dst).size;
const buf = readFileSync(dst);
const width = buf.readUInt32BE(16);
const height = buf.readUInt32BE(20);
console.error(`entry.png: ${width}x${height}, ${bytes} bytes`);
console.error(`wrote ${dst}`);
