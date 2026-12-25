/**
 * PNG для PWA и apple-touch из public/favicon.svg.
 * favicon.ico обновляйте вручную (или через RealFaviconGenerator) рядом с favicon.svg.
 * Запуск из apps/web: node scripts/generate-favicons.mjs
 */
import { readFileSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = join(root, 'public');
const svg = readFileSync(join(publicDir, 'favicon.svg'));

const sizes = [
  { file: 'apple-touch-icon.png', size: 180 },
  { file: 'icons/icon-192x192.png', size: 192 },
  { file: 'icons/icon-512x512.png', size: 512 },
];

for (const { file, size } of sizes) {
  const out = join(publicDir, file);
  const png = await sharp(svg, { density: 512 })
    .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  writeFileSync(out, png);
  console.log('wrote', file);
}