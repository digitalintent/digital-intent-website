# 0009: See errors with Cloudflare's built-in analytics, not a logging Worker

- Status: Proposed
- Date: 2026-12-01
- Deciders: [TK: human approver]
- Spec references: section 4 (rules 1 to 3), section 10, T2, D1, D7; records 0001, 0003

## Context

After launch on November 26, 2026, Cloudflare's metrics showed a steady number of error responses, and we wanted to know which requests caused them.

The site is static files served by Cloudflare Workers static assets, with no Worker script (record 0003). None of our code can return an error. The static assets layer answers 404 for a path with no file, 405 for methods other than GET and HEAD, and very rarely 500. Cloudflare's edge can also answer before a request reaches the site: 400 for malformed requests, 403 when a security feature blocks one, and 499 when the client hangs up early.

The zone's HTTP Traffic analytics for November 24 to December 1 showed about 1,700 404s and single digits of 403, 405 and 499. The top 404 paths were scanners looking for WordPress, PHP files and `.env` files (about half of the top paths), plus `/favicon.ico` and the Apple touch icons that browsers request on their own. A long tail of paths with a handful of hits each fits scanners working through word lists. None of it pointed to a bug in the site.

## Options considered

1. **Cloudflare's built-in HTTP Traffic analytics.** Already on. It shows status codes, paths, hosts, methods and more, with filters, and needs no code. It cannot show a single request's details, and how far back it reaches depends on the plan.
2. **A small Worker that logs each error to Workers Logs.** Tried in pull request #80 and closed. Workers Logs records only what a Worker script does, so this means adding server code to a static site. It also needs the compatibility flag `assets_navigation_has_no_effect`, or browsers' 404s skip the Worker. It adds deploy risk and code to maintain, keeps only 3 days of logs on the free plan, and still cannot see errors Cloudflare's edge returns. All that for traffic that is mostly bots.
3. **A third-party error service** (Sentry, Datadog and others). Rejected: it sends visitor data to another company and breaks the self-hosting rule.

## Decision

Option 1. We use the zone's HTTP Traffic analytics to see errors, following `docs/investigating-errors.md`. The site keeps no Worker script and logs nothing itself.

Missing files that real browsers ask for, such as `/favicon.ico`, are fixed by adding the files, not by logging.

## Consequences

- No code, no new privacy questions and nothing to maintain.
- We see totals and top paths, not individual requests. That is enough to tell bot noise from a broken link.
- Revisit if the site gains server code (a Worker then makes logging cheap: see pull request #80 for a working version), if we need more history than the dashboard keeps, or if errors appear that the dashboard cannot explain.
