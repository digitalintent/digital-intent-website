// Web app manifest, prerendered at build. It gives Android a proper icon and
// name when someone adds the site to their home screen. `display: browser`
// keeps it a website in the browser, not an installed app. The name and icon
// paths come from the brand config (rule 7).
import type { APIRoute } from 'astro';
import { brand } from '../brand/brand.config';

export const GET: APIRoute = () => {
  const icons = brand.icons.manifest.map(({ src, size }) => ({
    src,
    sizes: `${size}x${size}`,
    type: 'image/png',
  }));
  // The icon is a full square with the mark well inside the safe zone, so
  // the largest one can also be cropped to a circle or rounded shape.
  const largest = icons[icons.length - 1];
  const manifest = {
    name: brand.name,
    short_name: brand.shortName,
    start_url: '/',
    display: 'browser',
    icons: [
      ...icons,
      ...(largest ? [{ ...largest, purpose: 'maskable' }] : []),
    ],
  };
  return new Response(`${JSON.stringify(manifest, null, 2)}\n`, {
    headers: { 'Content-Type': 'application/manifest+json' },
  });
};
