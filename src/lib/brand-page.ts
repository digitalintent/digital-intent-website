// Build-time helpers for the brand page. They read the logo downloads and the
// colour tokens from disk, so the page states sizes and hex values that can't
// drift from the real files, and the build fails if a download goes missing.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const downloadsDir = join(root, 'public', 'brand', 'downloads');

/** Public path of the downloads folder. File names here never change. */
export const downloadsPath = '/brand/downloads/';

export interface DownloadInfo {
  name: string;
  href: string;
  format: 'SVG' | 'PNG';
  /** "Vector" for SVG, "600 × 153 px" for PNG. */
  dimensions: string;
  /** Width in pixels for a PNG, 0 for an SVG. */
  width: number;
  /** e.g. "11 KB". */
  size: string;
}

/** Reads a file in public/brand/downloads/, failing the build if it is missing. */
export function describeDownload(name: string): DownloadInfo {
  let bytes: Buffer;
  try {
    bytes = readFileSync(join(downloadsDir, name));
  } catch {
    throw new Error(
      `Missing download public/brand/downloads/${name}. These names are stable URLs: never rename or remove one.`,
    );
  }
  const png = name.endsWith('.png');
  // A PNG's width and height are the two 4-byte numbers after its header.
  const dimensions = png
    ? `${bytes.readUInt32BE(16)} × ${bytes.readUInt32BE(20)} px`
    : 'Vector';
  return {
    name,
    href: `${downloadsPath}${name}`,
    format: png ? 'PNG' : 'SVG',
    dimensions,
    width: png ? bytes.readUInt32BE(16) : 0,
    size: `${Math.max(1, Math.round(bytes.length / 1024))} KB`,
  };
}

/** Fails the build if a file in the downloads folder is not on the page. */
export function checkAllListed(names: readonly string[]): void {
  const listed = new Set(names);
  const missing = readdirSync(downloadsDir).filter((f) => !listed.has(f));
  if (missing.length > 0) {
    throw new Error(
      `Brand downloads not listed in content/brand.ts: ${missing.join(', ')}. Every file in public/brand/downloads/ must be on the page.`,
    );
  }
}

/** A brand colour's hex value, read from src/brand/tokens.css. */
export function tokenHex(token: string): string {
  const css = readFileSync(join(root, 'src', 'brand', 'tokens.css'), 'utf8');
  const match = new RegExp(`--${token}:\\s*(#[0-9a-fA-F]{6})\\b`).exec(css);
  if (!match?.[1]) {
    throw new Error(`No hex value for --${token} in src/brand/tokens.css`);
  }
  return match[1].toUpperCase();
}
