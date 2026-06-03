import sharp from 'sharp';
import { resolve } from 'path';

const input  = resolve('public/images/sadril-hero.png');
const output = resolve('public/images/sadril-hero.png');

const { data, info } = await sharp(input)
  .ensureAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });

const { width, height } = info;
const ch = 4;

// ── Pass 1: Flood-fill from all edges (aggressive threshold) ──
const visited = new Uint8Array(width * height);
const queue   = [];
const THRESH  = 40; // catches slightly off-white pixels too

function isNearWhite(idx) {
  return data[idx] > (255 - THRESH) &&
         data[idx+1] > (255 - THRESH) &&
         data[idx+2] > (255 - THRESH);
}

function seed(x, y) {
  const p = y * width + x;
  if (!visited[p] && isNearWhite(p * ch)) {
    visited[p] = 1;
    queue.push(p);
  }
}

for (let x = 0; x < width;  x++) { seed(x, 0); seed(x, height - 1); }
for (let y = 0; y < height; y++) { seed(0, y); seed(width - 1, y); }

while (queue.length) {
  const p = queue.pop();
  const x = p % width;
  const y = Math.floor(p / width);
  data[p * ch + 3] = 0; // fully transparent

  for (const [nx, ny] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1],[x-1,y-1],[x+1,y-1],[x-1,y+1],[x+1,y+1]]) {
    if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
    const np = ny * width + nx;
    if (!visited[np] && isNearWhite(np * ch)) {
      visited[np] = 1;
      queue.push(np);
    }
  }
}

// ── Pass 2: Smooth edges (feather border pixels) ──
const copy = Buffer.from(data);
for (let y = 1; y < height - 1; y++) {
  for (let x = 1; x < width - 1; x++) {
    const p = y * width + x;
    if (copy[p * ch + 3] > 0) {
      let bgNeighbours = 0;
      for (const [nx, ny] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]]) {
        const np = ny * width + nx;
        if (copy[np * ch + 3] === 0) bgNeighbours++;
      }
      if (bgNeighbours > 0) {
        data[p * ch + 3] = Math.round(255 * Math.pow(1 - bgNeighbours / 5, 1.5));
      }
    }
  }
}

await sharp(Buffer.from(data), { raw: { width, height, channels: ch } })
  .png()
  .toFile(output);

console.log('✓ Background fully removed →', output);
