// Generates branded cover images for the Initiatives section.
// Original minimal line-icons on the site's teal→sky gradient (no text - the
// cards already render each title/domain). Run: `node scripts/gen-project-images.mjs`
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'assets', 'projects');

// Each icon is drawn in a 100×100 box, white strokes, centered in a glass tile.
const icons = {
  // Clipboard + check - I-9 / E-Verify compliance
  'i9-compliance': `
    <rect x="26" y="12" width="48" height="76" rx="8"/>
    <rect x="40" y="6" width="20" height="14" rx="4"/>
    <path d="M35 46 L45 56 L66 33"/>
    <line x1="36" y1="68" x2="64" y2="68"/>
    <line x1="36" y1="79" x2="56" y2="79"/>`,
  // Globe - global onboarding & verification
  'global-onboarding': `
    <circle cx="50" cy="50" r="38"/>
    <line x1="12" y1="50" x2="88" y2="50"/>
    <ellipse cx="50" cy="50" rx="16" ry="38"/>
    <path d="M18 32 Q50 44 82 32"/>
    <path d="M18 68 Q50 56 82 68"/>`,
  // Bar chart - HR analytics & reporting
  'hr-analytics': `
    <line x1="16" y1="86" x2="88" y2="86"/>
    <rect x="26" y="54" width="14" height="30" rx="2"/>
    <rect x="48" y="38" width="14" height="46" rx="2"/>
    <rect x="70" y="24" width="14" height="60" rx="2"/>`,
  // Connected nodes - HR workflow automation
  'hr-automation': `
    <circle cx="24" cy="30" r="11"/>
    <circle cx="24" cy="72" r="11"/>
    <circle cx="76" cy="51" r="11"/>
    <path d="M35 34 L65 47"/>
    <path d="M35 68 L65 55"/>`,
  // ID card - employee data & records
  'employee-records': `
    <rect x="14" y="24" width="72" height="52" rx="8"/>
    <circle cx="37" cy="44" r="8"/>
    <path d="M27 64 Q37 53 47 64"/>
    <line x1="57" y1="41" x2="76" y2="41"/>
    <line x1="57" y1="52" x2="76" y2="52"/>
    <line x1="57" y1="63" x2="70" y2="63"/>`,
};

const W = 1200, H = 675;

const svg = (iconPaths) => `
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#115e59"/>
      <stop offset="0.55" stop-color="#0f766e"/>
      <stop offset="1" stop-color="#0d9488"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.82" cy="0.12" r="0.7">
      <stop offset="0" stop-color="#38bdf8" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#38bdf8" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.6" fill="#ffffff" fill-opacity="0.07"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#dots)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  <circle cx="1060" cy="120" r="190" fill="#ffffff" fill-opacity="0.05"/>
  <circle cx="130" cy="580" r="150" fill="#ffffff" fill-opacity="0.04"/>
  <g transform="translate(${W / 2 - 110}, ${H / 2 - 110})">
    <rect x="0" y="0" width="220" height="220" rx="44" fill="#ffffff" fill-opacity="0.12"
          stroke="#ffffff" stroke-opacity="0.28" stroke-width="2"/>
    <g transform="translate(60,60)" stroke="#ffffff" stroke-width="6.5" fill="none"
       stroke-linecap="round" stroke-linejoin="round">
      ${iconPaths}
    </g>
  </g>
</svg>`;

for (const [name, paths] of Object.entries(icons)) {
  const file = join(outDir, `${name}.png`);
  await sharp(Buffer.from(svg(paths))).png().toFile(file);
  console.log('wrote', file);
}
console.log('done');
