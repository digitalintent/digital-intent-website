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
  kind: z.enum(['library-card', 'window', 'index-card', 'keycaps']),
  name: z.string().min(1),
  /** Analog (paper) or Digital (screen). */
  world: z.enum(['Analog', 'Digital']),
  /** The ground it sits on in the site, and on the brand page. */
  ground: z.enum(['paper', 'navy']),
  where: z.string().min(1),
});

export const brandPageSchema = z.strictObject({
  /** Design system version and date this page follows, e.g. "2.1, December 12, 2026". */
  version: z.string().min(1),

  logos: z.strictObject({
    ...section,
    /** Short questions and answers about the file formats, shown as a FAQ. */
    formats: z
      .array(
        z.strictObject({
          question: z.string().min(1),
          answer: z.string().min(1),
        }),
      )
      .min(1),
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
    /** How the colours are used, in plain words. Shown as a list. */
    rules: z.array(z.string().min(1)).min(1),
  }),

  type: z.strictObject({
    ...section,
    fonts: z.array(font).min(1),
  }),

  emphasis: z.strictObject({
    ...section,
    /** How emphasis is used, in plain words. Shown as a list. */
    rules: z.array(z.string().min(1)).min(1),
    /** Example lines. Each marked phrase must appear in its text. */
    highlighter: z.strictObject({
      label: z.string().min(1),
      text: z.string().min(1),
      mark: z.string().min(1),
    }),
    pen: z.strictObject({
      label: z.string().min(1),
      text: z.string().min(1),
      circle: z.string().min(1),
      underline: z.string().min(1),
    }),
    selected: z.strictObject({
      label: z.string().min(1),
      text: z.string().min(1),
      mark: z.string().min(1),
    }),
  }),

  objects: z.strictObject({
    ...section,
    items: z.array(brandObject).min(1),
  }),

  imagery: z.strictObject({
    ...section,
    /** How we choose images, in plain words. Shown as a list. */
    rules: z.array(z.string().min(1)).min(1),
    /** The label of one of Home's photos, shown as an example. */
    photo: z.string().min(1),
  }),
});

export type BrandPage = z.infer<typeof brandPageSchema>;
