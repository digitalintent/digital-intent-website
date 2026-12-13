// Renders the site icons from the SVG favicon: favicon.ico and the Apple
// touch icons, which browsers request at fixed root paths, and the Android
// home screen icons listed in the web app manifest.
// Usage: node tools/icons/render.mjs
// Needs Playwright with Chromium (development only; not a site dependency).
// Re-run whenever public/brand/favicon.svg changes.
import { copyFile, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = new URL('../../', import.meta.url);
const path = (relative) => fileURLToPath(new URL(relative, root));

const source = 'public/brand/favicon.svg';
// Sizes packed into favicon.ico: tabs, bookmarks and Windows shortcuts.
const icoSizes = [16, 32, 48];
// Single PNGs: size → output files (the first is rendered, the rest copied).
const pngs = [
  [
    180,
    ['public/apple-touch-icon.png', 'public/apple-touch-icon-precomposed.png'],
  ],
  [192, ['public/brand/icon-192.png']],
  [512, ['public/brand/icon-512.png']],
];

const svg = await readFile(path(source), 'utf8');
const browser = await chromium.launch();
const page = await browser.newPage();

/** The SVG drawn at `size` × `size` pixels, as PNG bytes. */
async function render(size) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(
    `<!doctype html><html><body style="margin:0">${svg.replace(
      '<svg ',
      `<svg width="${size}" height="${size}" `,
    )}</body></html>`,
  );
  return page.screenshot({ type: 'png' });
}

/** An ICO file holding PNG images, which every current browser reads. */
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const entry = 6 + 16 * i;
    header.writeUInt8(size >= 256 ? 0 : size, entry); // width
    header.writeUInt8(size >= 256 ? 0 : size, entry + 1); // height
    header.writeUInt8(0, entry + 2); // no palette
    header.writeUInt8(0, entry + 3); // reserved
    header.writeUInt16LE(1, entry + 4); // colour planes
    header.writeUInt16LE(32, entry + 6); // bits per pixel
    header.writeUInt32LE(data.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map(({ data }) => data)]);
}

const icoImages = [];
for (const size of icoSizes) icoImages.push({ size, data: await render(size) });
await writeFile(path('public/favicon.ico'), ico(icoImages));
console.log(`${source} → public/favicon.ico (${icoSizes.join(', ')} px)`);

for (const [size, [first, ...copies]] of pngs) {
  await writeFile(path(first), await render(size));
  for (const copy of copies) await copyFile(path(first), path(copy));
  console.log(`${source} → ${[first, ...copies].join(', ')} (${size} px)`);
}

await browser.close();
