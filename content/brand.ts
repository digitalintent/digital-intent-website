// Brand page (/brand). A short, friendly version of the Digital Intent design
// system (v2.1, December 12, 2026) for directors, partners, volunteers and
// anyone after a logo. It is a starting point, not a rulebook: the brand is
// meant to grow. Facts come from the design system. Drafted by Claude and
// approved by Reed (AGENTS.md). A section's copy that changes later and
// needs approval again can carry an `approval` [TK] note until it's approved.
//
// File names are stable URLs: they must match public/brand/downloads/
// exactly and never change. The build fails if one is missing or a file in
// that folder isn't listed here.
import { brandPageSchema } from '../src/schemas/brand';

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
    intro:
      'Each logo can be downloaded as an SVG or a PNG, depending on how you plan to use it. Use the SVG when your app supports it.',
    formats: [
      {
        question: 'What’s a PNG?',
        answer:
          'PNG stands for Portable Network Graphics. A PNG is an image made of pixels, and it works almost anywhere: documents, slides, social posts and email. It can look blurry if you make it bigger than its size, so pick a size at least as big as you need.',
      },
      {
        question: 'What’s an SVG?',
        answer:
          'SVG stands for Scalable Vector Graphics. An SVG is made of shapes instead of pixels, so it stays sharp at any size. It’s best for print, signs and websites, or when a designer asks for a vector file. A few apps can’t open SVGs. If yours can’t, use a PNG.',
      },
    ],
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
      {
        name: 'Full name',
        note: 'Our full name, Digital Intent Learning Society. For letterheads, forms and anywhere the legal name matters.',
        versions: [
          {
            label: 'For light backgrounds',
            ground: 'paper',
            files: [
              'full-name-analog.svg',
              'full-name-analog-1200.png',
              'full-name-analog-2400.png',
            ],
          },
          {
            label: 'Black, one colour',
            ground: 'paper',
            files: [
              'full-name-mono-black.svg',
              'full-name-mono-black-1200.png',
              'full-name-mono-black-2400.png',
            ],
          },
        ],
      },
    ],
    more: 'Looking for something else? Ask us. The rest of our logo files are in the team Drive.',
  },

  colour: {
    id: 'colour',
    heading: 'Colour',
    intro: 'Navy and beige do most of the work. Lime and red are accents.',
    rules: [
      'Put navy text on beige, or beige text on navy. Both are always easy to read.',
      'Use lime on navy. On beige, only use it behind navy text, like a highlighter.',
      'Use red for small marks on beige, like the cursor.',
      'A little lime or red goes a long way.',
    ],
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
    intro: 'Our fonts are free and available on Google Fonts.',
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
    ],
  },

  emphasis: {
    id: 'emphasis',
    heading: 'Emphasis',
    intro:
      'To make a phrase stand out, mark it. Use one kind of mark at a time, and no more than two marks.',
    rules: [
      'On beige, use a lime highlighter or a red pen mark, but not both together.',
      'On navy, show emphasis as selected text. Never use red pen on navy.',
      'Draw pen marks by hand when you can. They should look like a person made them.',
    ],
    highlighter: {
      label: 'Beige: highlighter',
      text: 'Bring a question about the apps your class uses.',
      mark: 'Bring a question',
    },
    pen: {
      label: 'Beige: red pen',
      text: 'Ask what an app does with the data it collects.',
      circle: 'Ask',
      underline: 'the data it collects',
    },
    selected: {
      label: 'Navy: selected text',
      text: 'Find out what this app collects.',
      mark: 'what this app collects',
    },
  },

  objects: {
    id: 'objects',
    heading: 'Objects',
    intro:
      'Our brand speaks to two worlds, the analog and the digital. One way we do that is by making and using objects from both: things you’d find in a classroom, and things you’d find on a screen.\n\nThese are a few examples. There’s lots of room for more, and we’re open to new ideas.',
    items: [
      {
        kind: 'library-card',
        name: 'Library card',
        world: 'Analog',
        ground: 'paper',
        where: 'The Teacher Library on Home',
      },
      {
        kind: 'window',
        name: 'Window',
        world: 'Digital',
        ground: 'paper',
        where: 'The Valleyview Grant on Home',
      },
      {
        kind: 'index-card',
        name: 'Index card',
        world: 'Analog',
        ground: 'paper',
        where: 'The teacher route on Home',
      },
      {
        kind: 'keycaps',
        name: 'Keycaps',
        world: 'Digital',
        ground: 'navy',
        where: 'The phone menu',
      },
    ],
  },

  imagery: {
    id: 'imagery',
    heading: 'Imagery',
    intro:
      'We always choose real photos over stock photos or AI-generated images.',
    rules: [
      'Use photos of real places and people. Real moments are better, even simple ones.',
      'Don’t use AI-generated images or video that try to show or recreate real scenes.',
      'AI is fine to use for graphics, but hand-drawn or hand-designed work is preferred.',
    ],
    /** One of the photos on Home, by its label there. */
    photo: 'Johnson Street Bridge',
  },
});
