// Schema for the brand page (content/brand.ts). The heading and lede are
// Markdown in content/pages/brand.md. Copy comes from the Digital Intent
// design system (v2.1) and states brand rules, so a person approves it before
// merge (AGENTS.md). Until then each section carries a visible [TK] note.
import { z } from 'astro/zod';

/** A visible `[TK: ...]` note, e.g. "[TK: Reed to approve]". */
const tk = z.string().startsWith('[TK');

/** Fields every section has. `id` is the in-page anchor and print section. */
const section = {
  id: z.string().regex(/^[a-z-]+$/),
  heading: z.string().min(1),
  /** One or more paragraphs, with a blank line between them. */
  intro: z.string().min(1),
  /** Shown under the heading until a person approves the section's copy. */
  approval: tk.optional(),
};

/** A row in a two-column table, e.g. a Canva fallback. */
const row = z.array(z.string().min(1)).min(2);

/** Brand colour tokens shown as swatches. Values come from src/brand/. */
export const colourTokens = [
  'color-navy',
  'color-paper',
  'color-lime',
  'color-red',
] as const;

/**
 * One file in public/brand/downloads/. The name is the stable URL: email
 * signatures hotlink these, so a name here must match a file exactly and
 * never change (src/brand/README.md). Format, pixel size and file size are
 * read from the file at build, so they can't drift.
 */
const downloadFile = z.strictObject({
  name: z.string().regex(/^[a-z0-9-]+\.(svg|png)$/),
  /** When to pick this file, e.g. "Email signatures (shown at 300px)". */
  use: z.string().min(1),
});

/** A logo shown on its correct ground, with its files. */
const downloadGroup = z.strictObject({
  title: z.string().min(1),
  /** Which file for which ground, in a sentence. */
  use: z.string().min(1),
  /** The ground the logo is made for: paper (Analog) or navy (Digital). */
  ground: z.enum(['analog', 'digital']),
  /** File shown as the preview; also one of `files`. */
  preview: z.string().regex(/^[a-z0-9-]+\.svg$/),
  files: z.array(downloadFile).min(1),
});

export const brandPageSchema = z.strictObject({
  /** Design system version and date this page follows, e.g. "2.1, December 12, 2026". */
  version: z.string().min(1),
  contents: z.string().min(1),

  worlds: z.strictObject({
    ...section,
    analog: z.strictObject({ name: z.string().min(1), rows: z.array(row) }),
    digital: z.strictObject({ name: z.string().min(1), rows: z.array(row) }),
    note: z.string().min(1),
  }),

  logo: z.strictObject({
    ...section,
    grounds: z.strictObject({
      heading: z.string().min(1),
      items: z.array(z.string().min(1)).min(1),
    }),
    clearSpace: z.strictObject({
      heading: z.string().min(1),
      text: z.string().min(1),
      caption: z.string().min(1),
    }),
    sizes: z.strictObject({
      heading: z.string().min(1),
      /** What, on screen, in print. */
      rows: z.array(z.tuple([z.string(), z.string(), z.string()])).min(1),
    }),
    donts: z.strictObject({
      heading: z.string().min(1),
      items: z.array(z.string().min(1)).min(1),
    }),
  }),

  downloads: z
    .strictObject({
      ...section,
      /** File used in email signatures; its full address is shown. */
      signature: z.strictObject({
        text: z.string().min(1),
        file: z.string().regex(/^[a-z0-9-]+\.png$/),
      }),
      groups: z.array(downloadGroup).min(1),
      /** Files not in the public set, and where they are. */
      elsewhere: z.string().min(1),
    })
    .refine(
      (d) => {
        const names = d.groups.flatMap((g) => g.files.map((f) => f.name));
        return new Set(names).size === names.length;
      },
      { message: 'each download file is listed once' },
    )
    .refine(
      (d) => d.groups.every((g) => g.files.some((f) => f.name === g.preview)),
      { message: 'a group preview must be one of its files' },
    ),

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
      .length(colourTokens.length),
    rulesHeading: z.string().min(1),
    rules: z.array(z.string().min(1)).min(1),
  }),

  type: z.strictObject({
    ...section,
    /** Family, use. */
    families: z.array(row).min(1),
    canva: z.strictObject({
      heading: z.string().min(1),
      intro: z.string().min(1),
      /** Brand font, in Canva, use. */
      rows: z.array(z.tuple([z.string(), z.string(), z.string()])).min(1),
      note: z.string().min(1),
    }),
  }),

  emphasis: z
    .strictObject({
      ...section,
      rules: z.array(z.string().min(1)).min(1),
      analogExample: z.string().min(1),
      digitalExample: z.string().min(1),
      /** Phrase in each example shown with that world's emphasis. */
      analogMark: z.string().min(1),
      digitalMark: z.string().min(1),
    })
    .refine(
      (e) =>
        e.analogExample.includes(e.analogMark) &&
        e.digitalExample.includes(e.digitalMark),
      { message: 'each mark must be a phrase in its example' },
    ),

  tagline: z.strictObject({
    ...section,
    rules: z.array(z.string().min(1)).min(1),
  }),

  words: z.strictObject({
    ...section,
    rules: z.array(z.string().min(1)).min(1),
    intentLine: z.string().min(1),
  }),

  imagery: z.strictObject({
    ...section,
    rules: z.array(z.string().min(1)).min(1),
  }),

  making: z.strictObject({
    ...section,
    steps: z.array(z.string().min(1)).min(1),
    /** Platform, use, size in pixels. */
    social: z.strictObject({
      heading: z.string().min(1),
      rows: z.array(z.tuple([z.string(), z.string(), z.string()])).min(1),
    }),
  }),

  change: z.strictObject({
    ...section,
    how: z.string().min(1),
  }),
});

export type BrandPage = z.infer<typeof brandPageSchema>;
export type DownloadGroup = BrandPage['downloads']['groups'][number];
