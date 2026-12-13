// Brand page (/brand). A short, friendly version of the Digital Intent design
// system (v2.1, December 12, 2026) for directors, partners, volunteers and
// anyone after a logo. It is a starting point, not a rulebook: the brand is
// meant to grow. Facts come from the design system. Drafted by Claude; Reed
// approves the copy before merge (AGENTS.md), and each section carries a
// visible [TK] note until then.
//
// File names are stable URLs: they must match public/brand/downloads/
// exactly and never change. The build fails if one is missing or a file in
// that folder isn't listed here.
import { brandPageSchema } from '../src/schemas/brand';

const approval = '[TK: Reed to approve]';

/** The four versions most logos come in, with their file names. */
const versions = (base: string, analog: string[], digital: string[]) => [
  {
    label: 'For light backgrounds',
    ground: 'paper' as const,
    files: analog.map((f) => `${base}-analog${f}`),
  },
  {
    label: 'For dark backgrounds',
    ground: 'navy' as const,
    files: digital.map((f) => `${base}-digital${f}`),
  },
  {
    label: 'Black, one colour',
    ground: 'paper' as const,
    files: analog.map((f) => `${base}-mono-black${f}`),
  },
  {
    label: 'White, one colour',
    ground: 'navy' as const,
    files: digital.map((f) => `${base}-mono-white${f}`),
  },
];

export const brandPage = brandPageSchema.parse({
  version: '2.1, December 12, 2026',

  logos: {
    id: 'logos',
    heading: 'Logos',
    approval,
    intro:
      'Every logo here is free to download. Download gives you a PNG, which works almost anywhere. The arrow beside it has an SVG, which stays sharp at any size, and other PNG sizes.\n\nPick the one that looks right on your background.',
    families: [
      {
        name: 'Wordmark',
        note: 'Our main logo. It works almost everywhere.',
        versions: versions(
          'wordmark',
          ['.svg', '-600.png', '-1200.png'],
          ['.svg', '-600.png', '-1200.png'],
        ),
      },
      {
        name: 'Stacked wordmark',
        note: 'For square and tall spaces, like posters and title slides.',
        versions: versions(
          'wordmark-stacked',
          ['.svg', '-600.png', '-1200.png'],
          ['.svg', '-600.png', '-1200.png'],
        ),
      },
      {
        name: 'Icon',
        note: 'For profile pictures, app tiles and other small spaces.',
        versions: versions(
          'icon',
          ['.svg', '-192.png', '-512.png'],
          ['.svg', '-192.png', '-512.png'],
        ),
      },
      {
        name: 'BC lockup',
        note: 'Our name over the province, for anything about BC. Square, so it fits a round profile picture.',
        versions: [
          {
            label: 'For light backgrounds',
            ground: 'paper',
            files: [
              'bc-lockup-square-analog.svg',
              'bc-lockup-square-analog-1080.png',
            ],
          },
          {
            label: 'For dark backgrounds',
            ground: 'navy',
            files: [
              'bc-lockup-square-digital.svg',
              'bc-lockup-square-digital-1080.png',
            ],
          },
        ],
      },
    ],
    more: 'Looking for something else, like the full-name logo for a letterhead? Ask us. The rest of our logo files are in the team Drive.',
  },

  colour: {
    id: 'colour',
    heading: 'Colour',
    approval,
    intro:
      'Navy and beige do most of the work. Think of beige as paper and navy as a screen. Lime and red are accents, and a little goes a long way.\n\nNavy on beige and beige on navy are always easy to read. Lime disappears on beige, so there it only goes behind navy text, like a highlighter.',
    swatches: [
      {
        token: 'color-navy',
        name: 'Navy',
        role: 'Text on beige, and our dark background',
      },
      {
        token: 'color-paper',
        name: 'Beige',
        role: 'Our light background, and text on navy',
      },
      {
        token: 'color-lime',
        name: 'Lime',
        role: 'Highlights, and the cursor on navy',
      },
      {
        token: 'color-red',
        name: 'Red',
        role: 'The cursor and small marks on beige',
      },
    ],
  },

  type: {
    id: 'type',
    heading: 'Type',
    approval,
    intro: 'All our fonts are free, so anyone can use them.',
    fonts: [
      {
        name: 'Source Sans 3',
        use: 'Everything you read: the website, documents and forms.',
        href: 'https://fonts.google.com/specimen/Source+Sans+3',
        sample: 'sans',
      },
      {
        name: 'Source Code Pro',
        use: 'Labels, code and anything shown as typed.',
        href: 'https://fonts.google.com/specimen/Source+Code+Pro',
        sample: 'mono',
      },
      {
        name: 'Hanken Grotesk',
        use: 'Headlines on posters, slides and social posts. It’s also the font in our logo.',
        href: 'https://fonts.google.com/specimen/Hanken+Grotesk',
      },
      {
        name: 'Chakra Petch',
        use: 'Headlines on student pieces, like the Valleyview Grant.',
        href: 'https://fonts.google.com/specimen/Chakra+Petch',
      },
      {
        name: 'Martian Mono',
        use: 'Labels on student pieces.',
        href: 'https://fonts.google.com/specimen/Martian+Mono',
      },
    ],
    notes: [
      'Naming a Nation or a place in its own language? Use Source Sans 3. The other fonts are missing some of the letters these names need.',
      'In Canva, Hanken Grotesk is free. If Source Sans 3 isn’t there, Source Sans Pro is the same design.',
    ],
  },

  emphasis: {
    id: 'emphasis',
    heading: 'Emphasis',
    approval,
    intro:
      'To make a phrase stand out, mark it. On beige it looks like a highlighter. On navy it looks like selected text. One or two marks is usually plenty.',
    paper: {
      text: 'Bring a question about the apps your class uses.',
      mark: 'Bring a question',
    },
    screen: {
      text: 'Find out what this app collects.',
      mark: 'what this app collects',
    },
  },

  objects: {
    id: 'objects',
    heading: 'Objects',
    approval,
    intro:
      'We like to make things look like real objects from a classroom or a screen. Borrow these, change them, or make your own. A good one is something a teacher or a technologist would recognise right away.',
    items: [
      {
        kind: 'index-card',
        name: 'Index card',
        where: 'The teacher route on Home',
      },
      {
        kind: 'file-folder',
        name: 'File folder',
        where: 'Lessons on the Teachers page',
      },
      {
        kind: 'keycap',
        name: 'Keycaps',
        where: 'The phone menu and buttons',
      },
      {
        kind: 'window',
        name: 'Window',
        where: 'The Valleyview route on Home',
      },
    ],
  },

  share: {
    id: 'share',
    heading: 'Make something',
    approval,
    intro:
      'This brand is meant to grow. If you make something new with it, or something doesn’t work, tell us. That’s how this page gets better.',
    asks: [
      'Skip stock photos. Real moments are better, even simple ones.',
      'Only share a photo of a student with signed consent from them, and from a parent or guardian if they’re under 19.',
    ],
    contact: '[TK: where to send things, for example an email address]',
  },
});
