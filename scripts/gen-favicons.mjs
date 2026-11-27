// Generates the favicon set: an "NU" monogram on the teal brand color.
// Run: `node scripts/gen-favicons.mjs`
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { writeFileSync } from 'node:fs';

const pub = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');

const svg = `
<svg width="512" height="512" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0f766e"/>
      <stop offset="1" stop-color="#0d9488"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="url(#g)"/>
  <text x="256" y="276" text-anchor="middle" dominant-baseline="central"
        font-family="Arial, Helvetica, sans-serif" font-weight="800" font-size="230"
        fill="#ffffff" letter-spacing="-6">NU</text>
</svg>`;

const png = (size) => sharp(Buffer.from(svg)).resize(size, size).png();

const pngTargets = [
  ['favicon-16x16.png', 16],
  ['favicon-32x32.png', 32],
  ['apple-touch-icon.png', 180],
  ['android-chrome-192x192.png', 192],
  ['android-chrome-512x512.png', 512],
];

for (const [name, size] of pngTargets) {
  await png(size).toFile(join(pub, name));
  console.log('wrote', name);
}

// Build favicon.ico (wraps 16px + 32px PNGs — ICO supports PNG payloads).
const imgs = await Promise.all([16, 32].map((s) => png(s).toBuffer().then((data) => ({ s, data }))));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // type: icon
header.writeUInt16LE(imgs.length, 4); // count
let offset = 6 + imgs.length * 16;
const entries = [];
const bodies = [];
for (const { s, data } of imgs) {
  const e = Buffer.alloc(16);
  e.writeUInt8(s >= 256 ? 0 : s, 0); // width
  e.writeUInt8(s >= 256 ? 0 : s, 1); // height
  e.writeUInt8(0, 2); // palette
  e.writeUInt8(0, 3); // reserved
  e.writeUInt16LE(1, 4); // color planes
  e.writeUInt16LE(32, 6); // bits per pixel
  e.writeUInt32LE(data.length, 8); // size of image data
  e.writeUInt32LE(offset, 12); // offset
  offset += data.length;
  entries.push(e);
  bodies.push(data);
}
writeFileSync(join(pub, 'favicon.ico'), Buffer.concat([header, ...entries, ...bodies]));
console.log('wrote favicon.ico');
console.log('done');
