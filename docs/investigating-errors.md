# Investigating errors

How to find out which requests to the live site fail and whether any of them matter. Record 0009 explains why we use Cloudflare's dashboard for this and log nothing ourselves. Cloudflare renames its menus from time to time, so if a label below has moved, look for the nearest match.

## Where to look

1. Sign in to the Cloudflare dashboard and open the site's **domain** (the zone), not the Worker under Workers & Pages.
2. Go to **Analytics & Logs → HTTP Traffic** (on some accounts, **Analytics → Traffic**).
3. Set the time range.
4. Add a filter: **Edge status code** equals the status you care about, for example 404.
5. Read the breakdowns below the chart: **Paths**, **Hosts**, **HTTP methods**, **User agents**, **Countries** and **ASNs**.

## What the status codes mean here

The site is static files, so our code never returns an error itself.

| Status | Meaning on this site                                                                                                       |
| ------ | -------------------------------------------------------------------------------------------------------------------------- |
| 404    | No file at that path. The 404 page is served                                                                               |
| 405    | A method other than GET or HEAD, such as POST. Almost always bots                                                          |
| 400    | Cloudflare's edge rejected a malformed request before it reached the site                                                  |
| 403    | A Cloudflare security feature blocked the request, or Cloudflare Access refused someone on a preview or `workers.dev` host |
| 499    | The visitor's browser or a bot hung up before the response finished. Not an error on our side                              |
| 5xx    | Something failed at Cloudflare. Rare, and worth a look if it happens                                                       |

## Normal noise

Every public site gets automated scanners from the day it has an HTTPS certificate. They try the same lists of paths on every site, looking for software we do not run. Expect a steady stream of 404s for paths like these:

- WordPress: `/wp-login.php`, `/wp-admin/`, `/wp-includes/`, `/xmlrpc.php`
- PHP files: `/info.php`, `/themes.php`, or odd names like `/rip.php` (checks for backdoors left by an earlier attacker)
- Secrets left on a server: `/.env`, `/.env.production`, `/.git/config`
- Folders: `/uploads/`, `/vendor/`, `/cgi-bin/`
- AI tools looking for site summaries: `/llms.txt`, `/.well-known/ai-catalog.json`

The site has none of these, so a 404 is the right answer and there is nothing to fix. A long tail of paths with a few hits each is a scanner working through its list.

## Worth acting on

- **Real page paths returning 404**, for example `/abuot/` or an old URL: a typo in a link somewhere, or a page that moved. Fix the link or add a redirect.
- **Files under `/_astro/` returning 404**: an old cached page asking for CSS or JavaScript from a previous build. A few after a release is normal. A steady stream is worth a look.
- **Missing standard files** that browsers ask for on their own, such as `/favicon.ico`: add the file.
- **Any 5xx**, or a sudden jump in 403s on the main domain: check Cloudflare's status page and the security settings.
- **A `.env` or other secret path returning 200**: something private was published. Remove it, rotate the secret and check the repository history.

## If we need more

The dashboard shows totals, not single requests. If that stops being enough, see record 0009 for when to revisit, and pull request #80 for a working logging Worker that records method, path, status and a reason code without personal data.
