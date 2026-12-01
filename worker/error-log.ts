// Builds the error log lines written by the Worker in `index.ts`. Kept apart
// from the entry module because the Workers runtime treats every named export
// of that module as an entrypoint.

/** The static assets binding, set as `assets.binding` in `wrangler.jsonc`. */
export interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

/** Short reason codes. Workers Logs can filter and group on them. */
export type Reason =
  | 'not_found'
  | 'stale_build_asset'
  | 'scanner_probe'
  | 'method_not_allowed'
  | 'bad_request'
  | 'client_error'
  | 'server_error'
  | 'asset_fetch_failed';

export interface ErrorLogLine {
  event: 'http_error';
  ts: string;
  method: string;
  path: string;
  status: number;
  reason: Reason;
}

/** Longest path kept in a log line. Longer paths are cut and end in "…". */
export const MAX_PATH_LENGTH = 200;

/**
 * Paths no page on this site has ever used, which vulnerability scanners
 * request on every site they find: other platforms' admin pages, server
 * scripts, and secrets or backups left in a web root.
 */
const SCANNER_PATH =
  /(\.(php\d?|aspx?|jsp|cgi|env|ini|sql|bak|old|ya?ml|log)(\/|$))|(^|\/)(wp-[a-z-]+|wordpress|xmlrpc|phpmyadmin|pma|cgi-bin|vendor|\.git|\.svn|\.aws|\.ssh|\.vscode|\.ds_store|actuator|server-status|owa|ecp|boaform|hnap1)(\/|$)/i;

/** Astro's built CSS, JS and fonts. Their names change on every build. */
const BUILD_ASSET_PATH = /^\/_astro\//;

export function reasonFor(status: number, path: string): Reason {
  if (status === 404) {
    if (BUILD_ASSET_PATH.test(path)) return 'stale_build_asset';
    if (SCANNER_PATH.test(path)) return 'scanner_probe';
    return 'not_found';
  }
  if (status === 405) return 'method_not_allowed';
  if (status === 400) return 'bad_request';
  if (status >= 500) return 'server_error';
  return 'client_error';
}

/** Uppercase letters only, so a junk method cannot put odd text in the log. */
function cleanMethod(method: string): string {
  const upper = method.toUpperCase();
  return /^[A-Z]{1,12}$/.test(upper) ? upper : 'OTHER';
}

/** The path alone, percent-encoded as the URL parser left it, and capped. */
function cleanPath(url: string): string {
  let path: string;
  try {
    path = new URL(url).pathname;
  } catch {
    return '(unparseable)';
  }
  return path.length > MAX_PATH_LENGTH
    ? `${path.slice(0, MAX_PATH_LENGTH - 1)}…`
    : path;
}

export function errorLogLine(
  request: Request,
  status: number,
  reason?: Reason,
  now: Date = new Date(),
): ErrorLogLine {
  const path = cleanPath(request.url);
  return {
    event: 'http_error',
    ts: now.toISOString(),
    method: cleanMethod(request.method),
    path,
    status,
    reason: reason ?? reasonFor(status, path),
  };
}

export function logError(line: ErrorLogLine): void {
  // Workers Logs indexes the fields of a JSON line, so it can be queried.
  console.log(JSON.stringify(line));
}
