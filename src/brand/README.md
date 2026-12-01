# Brand layer

Everything that makes the site look and sound like the organization lives here and in `public/brand/`. Brand values stay in these two folders; brand expression such as signature visuals and layout can reach the shared layouts and named components (SPEC section 6). Components read from this layer and never hard-code a name, colour, font, duration, logo or contact detail.

Colours, type, spacing, radius, motion and the cursor come from the **Digital Intent design system** (v2.1, December 12, 2026). The logo files are the design system's outlined SVGs, and its public download set lives in `public/brand/downloads/` (below). The social image (`og-default.png`) is drawn from the brand tokens in `tools/og/` and rendered with `node tools/og/render.mjs`; re-render it whenever the tokens or logo change. The raster icons (`favicon.ico`, the Apple touch icons and the Android icons) are drawn from `favicon.svg` by `node tools/icons/render.mjs`; re-render them whenever the favicon changes.

Changes here need approval from a person (AGENTS.md).

## Files

| File                      | What it holds                                                                                                                         |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `brand.config.ts`         | Name, contact details, regions, paths to logo and images                                                                              |
| `tokens.css`              | Colours (Analog and Digital), type, spacing, layout, shape, motion                                                                    |
| `fonts.css`               | `@font-face` rules for self-hosted fonts                                                                                              |
| `fonts/`                  | Font files and their licences                                                                                                         |
| `brand.css`               | Imports `fonts.css` and `tokens.css`; layouts import this file                                                                        |
| `public/brand/`           | `logo.svg`, `logo-on-dark.svg`, `logo-mark.svg`, `favicon.svg`, `icon-192.png`, `icon-512.png`, `og-default.png`, `og-valleyview.png` |
| `public/brand/downloads/` | The public logo downloads, SVG and PNG (below)                                                                                        |
| `/fixtures/orthography/`  | Page that renders the SPEC section 6 sample strings in every weight (`npm run dev` only)                                              |

## Config values (`brand.config.ts`)

| Key                | Current value                                                                         | Notes                                                                                                                                                                                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `placeholder`      | `false`                                                                               | While `true`, pages show a "Placeholder brand" label                                                                                                                                                                                                                                                                 |
| `name`             | `Digital Intent Learning Society`                                                     | Full legal name (D31)                                                                                                                                                                                                                                                                                                |
| `shortName`        | `Digital Intent`                                                                      | Usual short form; for tight spaces (D31)                                                                                                                                                                                                                                                                             |
| `tagline`          | `Every student learns how the natural world works. What about the digital one?`       | Set in design system v2.0. Fixed words, free layout: never shorten or reword it                                                                                                                                                                                                                                      |
| `domain`           | `digitalintent.ca`                                                                    | Bare `.ca` domain, no `https://`. Also sets `site` in `astro.config.mjs` (D2)                                                                                                                                                                                                                                        |
| `email`            | `helloworld@digitalintent.ca`                                                         | Organization email (D21); the mailbox is set up with the domain                                                                                                                                                                                                                                                      |
| `valleyviewEmail`  | `valleyview@digitalintent.ca`                                                         | Questions about the Valleyview grant, shown on its page                                                                                                                                                                                                                                                              |
| `privacyEmail`     | `privacy@digitalintent.ca`                                                            | Privacy officer's address, a role alias, named on the Privacy page (BC PIPA). Create the alias before launch                                                                                                                                                                                                         |
| `social`           | Facebook, Instagram, LinkedIn                                                         | List of `{ platform, label, href }`. The footer shows each as the platform's logo (`SocialLinks.astro`), named "Digital Intent on <label>" for screen readers                                                                                                                                                        |
| `regions`          | Kamloops, Victoria, Vancouver                                                         | Starting regions (SPEC section 2)                                                                                                                                                                                                                                                                                    |
| `logo`             | `/brand/logo.svg`, `/brand/logo-on-dark.svg`, `/brand/logo-mark.svg`                  | Wordmark for paper, wordmark for navy (header and footer), square icon, BC lockup on its navy square (`bcLockupOnDark`, the footer, from `downloads/`), stacked wordmark for navy (`stackedOnDark`, the footer on phones); natural size 610 × 155; alt text. Never recolour a logo file: pick the one for the ground |
| `favicon`          | `/brand/favicon.svg`                                                                  | SVG favicon                                                                                                                                                                                                                                                                                                          |
| `icons`            | `/favicon.ico`, `/apple-touch-icon.png`, `/brand/icon-192.png`, `/brand/icon-512.png` | Raster icons drawn from the favicon. The first two stay at the root of `public/` because browsers request those exact paths. `public/apple-touch-icon-precomposed.png` is a copy for older iPhones                                                                                                                   |
| `socialImage`      | `/brand/og-default.png`                                                               | 1200 × 630, with alt text. The sharing image for every page that doesn't pick its own                                                                                                                                                                                                                                |
| `pageSocialImages` | `valleyview`: `/brand/og-valleyview.png`                                              | Per-page sharing images, picked with BaseLayout's `socialImage` prop. Used on the Valleyview page and recipient stories                                                                                                                                                                                              |

## Tokens (`tokens.css`)

### Colour

The design system has two worlds instead of light and dark (decision record 0005). **Analog** is paper: beige ground, navy text, a pen-red cursor. **Digital** is the screen: navy ground, beige text, a lime cursor. `<html>` is `data-theme="analog"`; any element can set `data-theme="digital"` (or back to `"analog"`) and everything inside it switches. The visitor's system theme does not change the world, and there is no toggle.

Every text pairing must reach 4.5:1 and every border 3:1 in both worlds (checked before launch).

Brand colours, the same in both worlds. Prefer the world tokens below.

| Token           | Value     | Use                                                     |
| --------------- | --------- | ------------------------------------------------------- |
| `--color-navy`  | `#0B2E4F` | Digital ground, Analog text                             |
| `--color-paper` | `#F3EEE2` | Analog ground, Digital text                             |
| `--color-red`   | `#D0202B` | Pen red: cursor, marker marks, labels. Analog only      |
| `--color-lime`  | `#D4F06A` | Highlighter (Analog); cursor, labels, buttons (Digital) |

World tokens:

| Token                | Analog    | Digital   | Use                                            |
| -------------------- | --------- | --------- | ---------------------------------------------- |
| `--color-bg`         | paper     | navy      | Page or section ground                         |
| `--color-surface`    | `#E9E2D2` | `#133A5E` | Cards, image placeholders, form fields         |
| `--color-text`       | navy      | paper     | Body text and headings                         |
| `--color-text-muted` | `#4D5D6C` | `#B4C0CB` | Captions, dates, metadata                      |
| `--color-border`     | `#6B7886` | `#6F87A0` | Borders, dividers, control outlines            |
| `--color-signal`     | red       | lime      | The cursor colour                              |
| `--color-accent`     | navy      | lime      | Primary button fill                            |
| `--color-on-accent`  | paper     | navy      | Text on `--color-accent`                       |
| `--color-link`       | navy      | lime      | Links, always underlined                       |
| `--color-focus`      | navy      | lime      | Focus outline                                  |
| `--color-label`      | red       | lime      | Mono labels and intent lines. Red on `bg` only |

Emphasis, the same in both worlds:

| Token                  | Use                                                              |
| ---------------------- | ---------------------------------------------------------------- |
| `--color-highlight`    | Lime highlighter (Analog) and selected text (Digital)            |
| `--color-on-highlight` | Navy text on the highlight                                       |
| `--color-marker`       | Pen-red marker strokes: circles, underlines, arrows. Analog only |

Supporting colours for objects, the same in both worlds. Never a fifth brand colour.

| Token                  | Value        | Use                                                                       |
| ---------------------- | ------------ | ------------------------------------------------------------------------- |
| `--color-card`         | `#FBF8F1`    | Paper objects on the paper ground: index card, library card, lesson sheet |
| `--color-card-rule`    | navy at 15%  | Ruled lines on cards                                                      |
| `--color-key-lip`      | `#051A2E`    | The dark lip under a keycap                                               |
| `--color-key-edge`     | beige at 16% | Keycap side edges                                                         |
| `--color-key-edge-top` | beige at 32% | Keycap top edge                                                           |

Keycaps are Digital only: the key face is `--color-surface` and a pressed key sinks to `--color-bg`.

Rules from the design system: navy and beige carry everything; lime and red cover a small part of any piece. Lime is never text or a line on paper. Red never appears on navy. Emphasis is one kind per moment (a section of a page): the highlighter or a marker mark in Analog, never both, and at most two marks; in Digital, selected text is the only emphasis.

### Type

| Token                                                | Use                                                |
| ---------------------------------------------------- | -------------------------------------------------- |
| `--font-sans`, `--font-mono`                         | Source Sans 3, Source Code Pro                     |
| `--font-body`, `--font-heading`                      | Both point at `--font-sans`                        |
| `--font-weight-regular`, `--font-weight-bold`        | The only weights in use (400, 700)                 |
| `--text-sm`, `--text-base`, `--text-lg`, `--text-xl` | 15, 18, 21 and 24px                                |
| `--text-code`                                        | 16px, code and typed text                          |
| `--text-2xl`, `--text-3xl`                           | Headings; scale up to 32 and 44px                  |
| `--text-display`                                     | Display style: Home's largest headings, 40 to 72px |
| `--leading-tight`, `--leading-normal`                | Line height for headings and body                  |
| `--tracking-tight`                                   | Letter spacing for the page title                  |
| `--tracking-display`                                 | Letter spacing for the display style, -0.022em     |

Any font must render the orthography fixture correctly (SPEC section 6). If you add a weight, add a `--font-weight-*` token and add it to the fixture page.

### Space, layout and shape

| Token                                       | Use                             |
| ------------------------------------------- | ------------------------------- |
| `--space-1` to `--space-8`                  | Spacing scale, 0.25rem to 4rem  |
| `--width-prose`                             | Maximum line length for reading |
| `--width-page`                              | Page width, 84rem (1344px)      |
| `--space-gutter`                            | Page side padding, 20 to 48px   |
| `--radius-sm`, `--radius-md`, `--radius-lg` | Corner radius                   |
| `--border-width`                            | Default border                  |
| `--focus-width`, `--focus-offset`           | Focus outline size and gap      |
| `--cursor-width`, `--cursor-height`         | The thin cursor, in em          |
| `--cursor-gap`, `--cursor-drop`             | Gap before it, drop below line  |

### Motion

Animate `transform` and `opacity` only. Under `prefers-reduced-motion: reduce`, durations and distances drop to zero; components still provide their own still alternative.

| Token                                                                        | Use                                                                     |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `--duration-press`                                                           | 80ms, a keycap press                                                    |
| `--duration-fast`, `--duration-base`, `--duration-slow`, `--duration-slower` | 120ms, 200ms, 400ms, 900ms (large, calm movements such as the team map) |
| `--duration-blink`                                                           | 1060ms, one cursor blink; it blinks a few times, then holds still       |
| `--ease-standard`, `--ease-enter`, `--ease-exit`                             | Easing curves                                                           |
| `--motion-distance-sm`, `--motion-distance-md`                               | How far things move                                                     |

## Downloads (`public/brand/downloads/`)

The public logo set from the design system, served at `https://digitalintent.ca/brand/downloads/<file>` and listed on the `/brand` page. Email signatures hotlink the PNGs, so **these file names must never change**. To update a logo, replace the file under the same name. To retire one, keep serving it. New files get new names.

| Files                                                                                  | Use                                                            |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `wordmark-analog.svg`, `-600.png`, `-1200.png`                                         | Primary logo on paper or light grounds                         |
| `wordmark-digital.svg`, `-600.png`, `-1200.png`                                        | Primary logo on navy or dark grounds                           |
| `wordmark-stacked-analog.svg`, `-digital.svg`, and their `-600.png`, `-1200.png`       | Square and tall spaces                                         |
| `icon-analog.svg`, `icon-digital.svg`, and their `-192.png`, `-512.png`                | Avatars, favicon, app tiles. `icon-digital` is the social logo |
| `bc-lockup-square-analog.svg`, `-digital.svg`, and their `-1080.png`                   | BC lockup on a solid square, safe for circular crops           |
| `wordmark-mono-black.svg`, `-white.svg`, `-600.png`, `-1200.png`                       | One colour: print, stamps, signage                             |
| `wordmark-stacked-mono-black.svg`, `-white.svg`, `-600.png`, `-1200.png`               | Stacked, one colour                                            |
| `icon-mono-black.svg`, `-white.svg`, `-192.png`, `-512.png`                            | Icon, one colour: the letters are cut out of the square        |
| `full-name-analog.svg`, `full-name-mono-black.svg`, and their `-1200.png`, `-2400.png` | Full name, Digital Intent Learning Society: letterheads, forms |

The number in a PNG's name is its width in pixels. Wordmark PNGs have transparent grounds; icons and squares have solid grounds. On the `/brand` page, Download gives the largest PNG and a menu lists the rest. Every other logo file (the full-name lockup for navy, BC lockup rectangles, BC-as-cursor) stays in the team Drive.

The stacked wordmark's `-1200.png` files and the mono stacked and icon files were made in this repo from the colour files (one ink; the icon's letters cut out with a path difference) because the design system's own exports weren't to hand. The full-name `-2400.png` files are the design system's full-size exports; the `-1200.png` files were scaled down from them here. If the design system's files differ, replace these under the same names.

## Fonts

Source Sans 3 (roman and italic) and Source Code Pro, variable weight 400 to 700, SIL Open Font License (`fonts/OFL.txt`). About 400 KB as WOFF2 in total; pages only download the files they use. These are the full upstream fonts, not the Google Fonts subsets, which drop combining marks the orthographies need. Every character in the orthography fixture is covered in all three files.

Hanken Grotesk (the wordmark), Chakra Petch and Martian Mono are for logos, print and social pieces. They lack characters that Indigenous place names need, so the site does not load them.

To change a font: add the file to `fonts/` with its licence, update `fonts.css` and the `--font-*` tokens, then check the fixture page in every weight.
