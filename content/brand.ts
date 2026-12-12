// Brand page (/brand). A plain-language version of the Digital Intent design
// system (v2.1, December 12, 2026) for team members, volunteers and partners.
// Every fact here comes from that guide; nothing is added. Drafted by Claude;
// it states brand rules, so Reed approves it before merge (AGENTS.md). Each
// section carries a visible [TK] note until then.
//
// Download file names are stable URLs (email signatures hotlink the PNGs):
// they must match public/brand/downloads/ exactly and never change.
import { brandPageSchema } from '../src/schemas/brand';

const approval = '[TK: Reed to approve]';

export const brandPage = brandPageSchema.parse({
  version: '2.1, December 12, 2026',
  contents: 'On this page',

  worlds: {
    id: 'worlds',
    heading: 'Two worlds',
    approval,
    intro:
      'Digital Intent stands between technology and the people who teach and learn with it. So the brand has two worlds, and everything we make lives in one of them. Pick the world first: it decides the colours, the emphasis and the feel.\n\nLime is the bridge between them. On paper it is a highlighter. On navy it is selected text.',
    analog: {
      name: 'Analog',
      rows: [
        ['Stands for', 'People, paper, the classroom, face to face'],
        ['Ground', 'Beige paper'],
        ['Text', 'Navy'],
        ['Cursor', 'Pen red'],
        ['Emphasis', 'Lime highlighter or red marker marks'],
        ['Feels like', 'A marked-up handout, a staff-room poster'],
      ],
    },
    digital: {
      name: 'Digital',
      rows: [
        ['Stands for', 'Screens, systems, the technology itself'],
        ['Ground', 'Navy'],
        ['Text', 'Beige'],
        ['Cursor', 'Lime'],
        ['Emphasis', 'Selected text: a crisp lime block'],
        ['Feels like', 'A terminal, a slide, an app screen'],
      ],
    },
    note: 'The two worlds replace light and dark mode. Something is Analog or Digital because of what it is, not because of a setting.',
  },

  logo: {
    id: 'logo',
    heading: 'Logo',
    approval,
    intro:
      'The logo is the name in lowercase, ending in a thin cursor. Every logo file is finished artwork: use it as it is.',
    grounds: {
      heading: 'Pick the file for the ground',
      items: [
        'On paper or any light ground, use a file ending in "-analog".',
        'On navy or any dark ground, use a file ending in "-digital".',
        'Never recolour a logo. If the colours look wrong, you have the wrong file.',
        'The one-line wordmark is the main logo. Use the stacked wordmark in square spaces.',
        'The icon is for avatars, app tiles and the browser tab. The navy icon is our main social media logo.',
        'Use the BC lockup when a piece is about the province, such as a BC-wide campaign, stickers or a partner deck. The plain wordmark stays the default.',
        'Use the one-colour (mono) files only where brand colours can’t be printed: black-and-white print, stamps, embroidery, engraving and signs. Black on light grounds, white on dark.',
      ],
    },
    clearSpace: {
      heading: 'Clear space',
      text: 'Leave empty space around the logo equal to the height of the "d", on every side. Nothing else goes in that space.',
      caption:
        'The dashed line shows the clear space: one "d" height on every side.',
    },
    sizes: {
      heading: 'Minimum sizes',
      rows: [
        ['Wordmark', '96px wide', '25mm wide'],
        ['Full-name lockup', '200px wide', '45mm wide'],
        ['Icon', '24px', 'Not set yet'],
      ],
    },
    donts: {
      heading: 'Please don’t',
      items: [
        'Thicken the cursor or change its colour.',
        'Set the name in another typeface, or retype it.',
        'Capitalise the name in the logo.',
        'Lock the tagline to the logo.',
        'Type "learning society" next to the wordmark. Ask for the full-name file instead.',
        'Put the logo on a photo without a solid ground behind it.',
        'Use a mono file where the colour version can print.',
      ],
    },
  },

  downloads: {
    id: 'downloads',
    heading: 'Downloads',
    approval,
    intro:
      'Download any file directly. There is no sign-up. Each logo is shown on the ground it is made for. SVG files scale to any size; use them when you can. PNG files are for places that don’t take SVG. The number in a PNG’s name is its width in pixels.\n\nThese addresses will not change, so it is safe to link to them.',
    signature: {
      text: 'For an email signature, link to the 600px wordmark PNG and show it 300px wide, so it stays sharp on high-density screens. Use this address on a light email background:',
      file: 'wordmark-analog-600.png',
    },
    groups: [
      {
        title: 'Wordmark, Analog',
        use: 'The main logo, on paper or light grounds.',
        ground: 'analog',
        preview: 'wordmark-analog.svg',
        files: [
          {
            name: 'wordmark-analog.svg',
            use: 'Any size, on screen or in print',
          },
          {
            name: 'wordmark-analog-600.png',
            use: 'Email signatures (shown at 300px)',
          },
          { name: 'wordmark-analog-1200.png', use: 'Documents and slides' },
        ],
      },
      {
        title: 'Wordmark, Digital',
        use: 'The main logo, on navy or dark grounds.',
        ground: 'digital',
        preview: 'wordmark-digital.svg',
        files: [
          {
            name: 'wordmark-digital.svg',
            use: 'Any size, on screen or in print',
          },
          {
            name: 'wordmark-digital-600.png',
            use: 'Email signatures on dark backgrounds',
          },
          { name: 'wordmark-digital-1200.png', use: 'Documents and slides' },
        ],
      },
      {
        title: 'Stacked wordmark, Analog',
        use: 'Square spaces, on paper or light grounds.',
        ground: 'analog',
        preview: 'wordmark-stacked-analog.svg',
        files: [
          { name: 'wordmark-stacked-analog.svg', use: 'Any size' },
          {
            name: 'wordmark-stacked-analog-600.png',
            use: 'Where SVG isn’t accepted',
          },
        ],
      },
      {
        title: 'Stacked wordmark, Digital',
        use: 'Square spaces, on navy or dark grounds.',
        ground: 'digital',
        preview: 'wordmark-stacked-digital.svg',
        files: [
          { name: 'wordmark-stacked-digital.svg', use: 'Any size' },
          {
            name: 'wordmark-stacked-digital-600.png',
            use: 'Where SVG isn’t accepted',
          },
        ],
      },
      {
        title: 'Icon, Analog',
        use: 'Avatars and app tiles in light settings. The icon has its own solid ground.',
        ground: 'analog',
        preview: 'icon-analog.svg',
        files: [
          { name: 'icon-analog.svg', use: 'Any size, 24px or larger' },
          { name: 'icon-analog-192.png', use: 'Small avatars and tiles' },
          { name: 'icon-analog-512.png', use: 'Large avatars and tiles' },
        ],
      },
      {
        title: 'Icon, Digital',
        use: 'Our main social media logo, for avatars and app tiles. The icon has its own solid ground.',
        ground: 'digital',
        preview: 'icon-digital.svg',
        files: [
          { name: 'icon-digital.svg', use: 'Any size, 24px or larger' },
          { name: 'icon-digital-192.png', use: 'Small avatars and tiles' },
          {
            name: 'icon-digital-512.png',
            use: 'Social media profile pictures',
          },
        ],
      },
      {
        title: 'BC lockup square, Analog',
        use: 'The name over the province, on a solid paper square that survives a circular crop. For platforms that ask for a square image.',
        ground: 'analog',
        preview: 'bc-lockup-square-analog.svg',
        files: [
          { name: 'bc-lockup-square-analog.svg', use: 'Any size' },
          {
            name: 'bc-lockup-square-analog-1080.png',
            use: 'Social media, 1080 × 1080',
          },
        ],
      },
      {
        title: 'BC lockup square, Digital',
        use: 'The name over the province, on a solid navy square that survives a circular crop. For platforms that ask for a square image.',
        ground: 'digital',
        preview: 'bc-lockup-square-digital.svg',
        files: [
          { name: 'bc-lockup-square-digital.svg', use: 'Any size' },
          {
            name: 'bc-lockup-square-digital-1080.png',
            use: 'Social media, 1080 × 1080',
          },
        ],
      },
      {
        title: 'Wordmark, mono black',
        use: 'One colour, on light grounds: black-and-white print, stamps and signs.',
        ground: 'analog',
        preview: 'wordmark-mono-black.svg',
        files: [
          { name: 'wordmark-mono-black.svg', use: 'Any size, one ink' },
          {
            name: 'wordmark-mono-black-600.png',
            use: 'Where SVG isn’t accepted',
          },
          {
            name: 'wordmark-mono-black-1200.png',
            use: 'Black-and-white documents',
          },
        ],
      },
      {
        title: 'Wordmark, mono white',
        use: 'One colour, on dark grounds: engraving, embroidery and signs.',
        ground: 'digital',
        preview: 'wordmark-mono-white.svg',
        files: [
          { name: 'wordmark-mono-white.svg', use: 'Any size, one ink' },
          {
            name: 'wordmark-mono-white-600.png',
            use: 'Where SVG isn’t accepted',
          },
          {
            name: 'wordmark-mono-white-1200.png',
            use: 'One-colour pieces on dark grounds',
          },
        ],
      },
    ],
    elsewhere:
      'Other versions, such as the full-name lockup for letterheads and funder documents, are in the team Drive. Ask Reed if you need one.',
  },

  colour: {
    id: 'colour',
    heading: 'Colour',
    approval,
    intro:
      'Four brand colours. Navy and beige carry everything. Lime and red together cover only a small part of any piece.',
    swatches: [
      {
        token: 'color-navy',
        name: 'Navy',
        role: 'Digital ground, Analog text',
      },
      {
        token: 'color-paper',
        name: 'Paper beige',
        role: 'Analog ground, Digital text',
      },
      {
        token: 'color-lime',
        name: 'Lime',
        role: 'The highlighter on paper; the cursor, labels and buttons on navy',
      },
      {
        token: 'color-red',
        name: 'Pen red',
        role: 'The cursor, marker marks and small labels. Analog only',
      },
    ],
    rulesHeading: 'Contrast rules',
    rules: [
      'Every piece of text needs a contrast of at least 4.5 to 1 with its ground, and every border at least 3 to 1. The pairings below already meet that.',
      'Navy on beige and beige on navy are safe for any text.',
      'Pen red can be text on the beige ground (4.6 to 1), so small labels may use it. On the darker beige of cards and panels it drops to 4.2 to 1: use it for marks only there.',
      'Lime is never text or a line on paper (1.1 to 1). On paper, lime is only ever a fill behind navy text.',
      'Red never goes on navy. No red is readable on both grounds, and red on navy vibrates.',
      'A few extra shades exist for objects such as cards and keycaps. They are never a fifth brand colour.',
    ],
  },

  type: {
    id: 'type',
    heading: 'Type',
    approval,
    intro:
      'Four typefaces, each with one job. On the website and in documents, use Source Sans 3 in regular and bold only.\n\nAny text that names a Nation or a place in its own language uses Source Sans 3, whatever the piece. It renders names such as Secwépemc, Lək̓ʷəŋən and Sḵwx̱wú7mesh correctly. The other typefaces are missing characters these names need.',
    families: [
      ['Source Sans 3', 'All website text, documents and forms'],
      [
        'Source Code Pro',
        'Intent lines, labels, code, and anything shown as typed',
      ],
      [
        'Hanken Grotesk',
        'The wordmark, and English-only headlines on posters, slides and social posts',
      ],
      [
        'Chakra Petch and Martian Mono',
        'Student print and social pieces (Valleyview): English headlines and labels only',
      ],
    ],
    canva: {
      heading: 'In Canva',
      intro:
        'A free Canva account can’t upload fonts. Use the brand font where Canva has it, and the fallback where it doesn’t.',
      rows: [
        ['Hanken Grotesk', 'Yes, free', 'Headlines'],
        [
          'Source Sans 3',
          'Search "Source Sans 3", or else "Source Sans Pro" (the same design, an earlier release)',
          'Body text',
        ],
        ['Source Code Pro', 'Search "Source Code Pro"', 'Labels, intent lines'],
        [
          'Chakra Petch',
          'Search "Chakra Petch"; if it’s missing, use Hanken Grotesk Bold',
          'Student headlines',
        ],
        [
          'Martian Mono',
          'Likely missing; use Source Code Pro',
          'Student labels',
        ],
      ],
      note: 'We still need to confirm the "search" rows in Canva. If you check one, tell Reed.',
    },
  },

  emphasis: {
    id: 'emphasis',
    heading: 'Emphasis',
    approval,
    intro:
      'Use emphasis with restraint: one kind per moment. A moment is one section of a web page, one slide, one post or one poster.',
    rules: [
      'Analog: use the lime highlighter or a red marker mark, never both in the same moment.',
      'At most two marks per moment. Usually one.',
      'Digital: selected text is the only emphasis, with the same limits.',
      'The red cursor in the logo doesn’t count as emphasis. The lime province in the BC lockup does: a piece that uses it gets no other emphasis.',
    ],
    analogExample: 'Bring a question about the apps your class uses.',
    analogMark: 'Bring a question',
    digitalExample: 'Find out what this app collects.',
    digitalMark: 'what this app collects',
  },

  tagline: {
    id: 'tagline',
    heading: 'Tagline',
    approval,
    intro: 'The words are fixed. The layout is free.',
    rules: [
      'Don’t shorten or reword it.',
      'Where there is room, set it across the two worlds: the first sentence on paper, the second on navy, ending in the lime cursor.',
      'In one world, set it as two lines in that world’s colours.',
      'Don’t lock it to the logo.',
    ],
  },

  words: {
    id: 'words',
    heading: 'Words',
    approval,
    intro: 'How we write, everywhere.',
    rules: [
      'Use plain language.',
      'Explain every technical term or acronym the first time it appears. Use the real term; don’t dumb it down.',
      'No marketing language, and no hype about technology in either direction.',
      'Critique ideas, products and systems, never people.',
      'Ask, don’t announce: "Bring a question" rather than "Discover the future of learning".',
      'In running text the name is "Digital Intent", with capitals. Use "Digital Intent Learning Society" the first time in formal documents. The name is lowercase only in the logo.',
      'Intent lines are lowercase and set in the mono typeface, like the example below.',
    ],
    intentLine: 'today’s intent: find out what this app collects',
  },

  imagery: {
    id: 'imagery',
    heading: 'Imagery',
    approval,
    intro: 'Real moments, never stock.',
    rules: [
      'No stock photos. Leave a labelled placeholder until there is an original photo.',
      'Never publish a photo in which a student can be identified without signed consent from the student, and from a parent or guardian if the student is under 19.',
      'Name students by first name only, if at all.',
      'Show real moments: classrooms, workshops, people building things, and BC places.',
      'Use a plain frame on either ground, with corners no rounder than the site’s cards. No colour overlays or duotones.',
      'Captions may read like file details (place, date, dimensions), in the mono typeface.',
      'We have no icon set. Prefer words. If an icon is unavoidable, use a thin line icon in the text colour.',
    ],
  },

  making: {
    id: 'making',
    heading: 'Making things',
    approval,
    intro: 'For team members, volunteers and students making something new.',
    steps: [
      'Pick the world first. About people, classrooms or invitations: Analog. About the technology itself, or for students applying to build: Digital.',
      'Pick the logo file for the ground. Never recolour it.',
      'Let navy and beige do the work. One kind of emphasis, at most two marks.',
      'Social posts: a short Hanken Grotesk headline, a question where it fits, and one idea per post.',
      'Print: paper ground by default. For black-and-white printing, use the one-colour logo and drop the highlighter.',
      'Slides: one world per slide. Analog for talking with people, Digital for showing how something works.',
      'Unsure? Ask Reed before it goes out.',
    ],
    social: {
      heading: 'Social sizes',
      rows: [
        ['Instagram', 'Feed post', '1080 × 1350'],
        ['Instagram', 'Story', '1080 × 1920'],
        ['LinkedIn', 'Square post', '1200 × 1200'],
        ['LinkedIn', 'Landscape post', '1200 × 627'],
      ],
    },
  },

  change: {
    id: 'change',
    heading: 'Suggest a change',
    approval,
    intro:
      'The brand is a working guide, and the team improves it as we go. Anyone can suggest a change. Reed approves changes, and each one gets a new version number.',
    how: '[TK: where to send a suggestion, for example an email address or a form outside this site]',
  },
});
