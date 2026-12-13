// Schema for the brand page (content/brand.ts). The heading and lede are
// Markdown in content/pages/brand.md. The page is a short, friendly version of
// the Digital Intent design system for people, not a rulebook. A person
// approves its copy before merge (AGENTS.md); until then each section carries
// a visible [TK] note.
import { z } from 'astro/zod';

/** A visible `[TK: ...]` note, e.g. "[TK: Reed to approve]". */
const tk = z.string().startsWith('[TK');

/** Fields every section has. `id` is the in-page anchor. */
const section = {
  id: z.string().regex(/^[a-z-]+$/),
  heading: z.string().min(1),
  /** One or more paragraphs, with a blank line between them. */
  intro: z.string().min(1),
  /** Shown under the heading until a person approves the section's copy. */
  approval: tk.optional(),
};

/** A file name in public/brand/downloads/. These names are stable URLs. */
const fileName = z.string().regex(/^[a-z0-9-]+\.(svg|png)$/);

/**
 * One version of a logo, shown on the ground it is made for, with its files.
 * The first SVG is the preview. The Download button gives the largest PNG;
 * the menu beside it lists every file with its format and size, read from
 * the file at build.
 */
const logoVersion = z.strictObject({
  /** Short, e.g. "Colour, for light backgrounds". */
  label: z.string().min(1),
  /** The ground the preview sits on. */
  ground: z.enum(['paper', 'navy']),
  files: z.array(fileName).min(2),
});

const logoFamily = z.strictObject({
  name: z.string().min(1),
  /** One short sentence: what it's good for. */
  note: z.string().min(1),
  versions: z.array(logoVersion).min(1),
});

/** Brand colour tokens shown as swatches. Values come from src/brand/. */
export const colourTokens = [
  'color-navy',
  'color-paper',
  'color-lime',
  'color-red',
] as const;

const font = z.strictObject({
  name: z.string().min(1),
  use: z.string().min(1),
  /** Where to get it, free. */
  href: z.url(),
  /** Sample set in the font, when the site loads it. */
  sample: z.enum(['sans', 'mono']).optional(),
});

/** A recognisable object from the brand, drawn small on the page. */
const brandObject = z.strictObject({
  kind: z.enum(['index-card', 'file-folder', 'keycap', 'window']),
  name: z.string().min(1),
  where: z.string().min(1),
});

export const brandPageSchema = z.strictObject({
  /** Design system version and date this page follows, e.g. "2.1, December 12, 2026". */
  version: z.string().min(1),

  logos: z.strictObject({
    ...section,
    families: z.array(logoFamily).min(1),
    /** Where the other logo files are. */
    more: z.string().min(1),
  }),

  colour: z.strictObject({
    ...section,
    swatches: z
      .array(
        z.strictObject({
          token: z.enum(colourTokens),
          name: z.string().min(1),
          role: z.string().min(1),
        }),
      )
      .length(4),
  }),

  type: z.strictObject({
    ...section,
    fonts: z.array(font).min(1),
    /** A short note under the fonts, e.g. Canva or place names. */
    notes: z.array(z.string().min(1)),
  }),

  emphasis: z.strictObject({
    ...section,
    /** An example line and the phrase in it that is marked. */
    paper: z.strictObject({ text: z.string(), mark: z.string() }),
    screen: z.strictObject({ text: z.string(), mark: z.string() }),
  }),

  objects: z.strictObject({
    ...section,
    items: z.array(brandObject).min(1),
  }),

  share: z.strictObject({
    ...section,
    /** The few things we do ask. */
    asks: z.array(z.string().min(1)).min(1),
    /** Where to send things: a [TK] until it is decided. */
    contact: z.string().min(1),
  }),
});

export type BrandPage = z.infer<typeof brandPageSchema>;
