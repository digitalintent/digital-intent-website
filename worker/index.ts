// Error-logging Worker (decision record 0009). The site is still static: this
// script only runs when a request matches no file in `dist/`, hands it to the
// static assets unchanged, and writes one JSON line to Workers Logs when the
// answer is an error. Matching files are served without running it.
//
// Privacy (SPEC section 4): a line holds the method, the path without its
// query string, the status, a reason code and a timestamp. Nothing else from
// the request is read: no IP address, user agent, cookies, other headers or
// body.

import { type Env, errorLogLine, logError } from './error-log.ts';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    let response: Response;
    try {
      response = await env.ASSETS.fetch(request);
    } catch (error) {
      logError(errorLogLine(request, 500, 'asset_fetch_failed'));
      // Rethrow so Cloudflare answers as it would without this script.
      throw error;
    }
    if (response.status >= 400)
      logError(errorLogLine(request, response.status));
    return response;
  },
};
