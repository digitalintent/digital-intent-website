# 0009: Log error responses with a small Worker

- Status: Proposed
- Date: 2026-12-01
- Deciders: [TK: human approver]
- Spec references: section 4 (rules 1 and 2), T2, D1; records 0001, 0003

## Context

After launch, Cloudflare's metrics showed a steady number of 4xx responses, including 400s, and we could not see which requests caused them. The site was served as static assets with no Worker script. Workers Logs records only what a Worker script does, so there was nothing to log.

None of our code can return a 400. The site has no forms, API routes or server code, and the Cloudflare static assets layer answers only 200, 3xx, 304, 404, 405 and, rarely, 500. A 400 comes from Cloudflare's edge before a request reaches the site (for example, a malformed request or an oversized header), so no change in this repository can log it. What a Worker can log is the 404s and 405s on paths with no file, which tell us about broken links, stale assets and scanner traffic.

The privacy rules (SPEC section 4) allow no personal information and no tracking.

## Options considered

1. **Turn on observability only.** No code, but an assets-only Worker produces no logs, so we would see nothing.
2. **A small Worker that runs only when no file matches** (this record). It passes the request to the assets unchanged and writes one JSON line for each error. Matching files never run it, so it adds no cost or delay to normal page views and uses little of the free tier's 100,000 Worker requests a day.
3. **The same Worker on every request** (`run_worker_first`). It would also log a 405 for a POST to a real page, but every page view, image and font would then count against the free tier and pass through code. Not worth it for one rare case.
4. **A third-party error service** (Sentry, Datadog and others). Rejected: it sends visitor data to another company and breaks the self-hosting rule.

## Decision

Option 2.

- `worker/index.ts` is the Worker. `worker/error-log.ts` builds the log line. `wrangler.jsonc` sets `main`, an `ASSETS` binding and keeps `not_found_handling: "404-page"`.
- A log line is `{"event":"http_error","ts","method","path","status","reason"}` and nothing more. The path drops its query string and is capped at 200 characters. The Worker never reads IP addresses, user agents, cookies, other headers or bodies.
- Reason codes: `not_found`, `scanner_probe` (paths such as `/wp-login.php` or `/.env` that no page here has used), `stale_build_asset` (a missing `/_astro/` file, usually an old cached page after a deploy), `method_not_allowed`, `bad_request`, `client_error`, `server_error`, `asset_fetch_failed`.
- `observability.enabled` is on with `invocation_logs: false`, so Workers Logs keeps only our lines and not Cloudflare's automatic per-request record, which includes the full URL and request details.
- The compatibility flag `assets_navigation_has_no_effect` is set. Without it, a browser opening a missing page gets the 404 page directly from the assets and the Worker never runs, so only bots' 404s would be logged. With the flag, every 404 reaches the Worker. Responses are identical either way.
- The Worker renders no pages. T2 still holds: pages are prerendered static files.

## Consequences

- We can query errors by path, status and reason in Workers Logs (free tier: 3 days of logs, 200,000 lines a day).
- 400s from Cloudflare's edge and 405s for non-GET requests to real files are still not logged. Use the zone's HTTP traffic analytics for those.
- If scanners send more than 100,000 requests a day to missing paths, the Worker's free limit is reached. Cloudflare then answers those requests with a 429 and still serves every real file, so visitors are not affected.
- A deploy now bundles a script, so a broken `worker/` file can fail a deploy. Unit tests in `worker/` run in CI.
- Revisit if we adopt the analytics in SPEC section 10, if log volume nears the free limit, or if Cloudflare starts logging asset requests itself.
