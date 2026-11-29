// news-image-20261128 entry: "The World Today — Saturday 28 November 2026".
//
// The poster ships in this repository as entry.png: a hand-built front page
// carrying 31 stories (26 full items and 5 briefs) across 10 regions —
// Mideast, Europe, Asia, East Asia, South Asia, Africa, North America,
// Latin America, the Pacific and Sport — each one verified, from the text of
// the source article, as news of Saturday 28 November 2026 (an event of that
// day, or first reported that day, in some time zone). It was drawn as a
// fixed 1024x1024 page and rendered once; the shipped file is 349,387 bytes.
// This program's only job is to deliver that image to the harness output
// location, byte for byte, every run, and to warn on stderr if the picture
// ever sits past the gate's limits.

import { copyFileSync, mkdirSync, statSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(here, "entry.png");

const bytes = statSync(src).size;
const head = readFileSync(src).subarray(0, 24);
const isPng =
  head.length >= 24 &&
  head[0] === 0x89 && head[1] === 0x50 && head[2] === 0x4e && head[3] === 0x47;
const width = isPng ? head.readUInt32BE(16) : 0;
const height = isPng ? head.readUInt32BE(20) : 0;

if (!isPng) console.error("entry.png: not a PNG by its first bytes");
if (bytes > 1048576) console.error(`entry.png: ${bytes} bytes, past the 1048576 cap`);
if (width > 1024 || height > 1024)
  console.error(`entry.png: ${width}x${height}, past the 1024x1024 cap`);

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));

console.log(`wrote entry.png (${bytes} bytes, ${width}x${height}) to ${outDir}`);
