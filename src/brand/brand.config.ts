// Organization identity. Components read the name, contact details and
// brand assets from here, never from literals (SPEC section 6, rule 7).
// Every value is listed in README.md in this folder.

export type SocialPlatform = 'facebook' | 'instagram' | 'linkedin';

export interface SocialLink {
  /** Picks the platform's logo (SocialLinks.astro). */
  platform: SocialPlatform;
  /** The platform's name, read out as "Digital Intent on <label>". */
  label: string;
  href: string;
}

export interface SocialImage {
  /** Path under `public/`, 1200 × 630. */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Brand {
  /** True until the final brand lands. Layouts show a "Placeholder brand" label while it is set. */
  placeholder: boolean;
  name: string;
  shortName: string;
  tagline: string;
  /** Bare domain, no protocol. */
  domain: string;
  email: string;
  /** Address for questions about the Valleyview grant, shown on its page. */
  valleyviewEmail: string;
  /** Address of the privacy officer (a role, not a person), named on the Privacy page as BC's PIPA asks. */
  privacyEmail: string;
  social: readonly SocialLink[];
  /** Where we start, not our boundary (SPEC section 2). */
  regions: readonly string[];
  /** Paths under `public/`. */
  logo: {
    /** Wordmark for paper (Analog) grounds. */
    full: string;
    /** Wordmark for navy (Digital) grounds, e.g. the site header and footer. */
    onDark: string;
    /** Square icon. */
    mark: string;
    /** BC lockup on its own navy square (the footer). Square, so it has no width or height here. */
    bcLockupOnDark: string;
    /** Stacked wordmark for navy grounds (the footer on phones), 328 × 249. */
    stackedOnDark: string;
    /** Logo files have their natural size here, for width and height attributes. */
    width: number;
    height: number;
    alt: string;
  };
  favicon: string;
  /**
   * Raster icons drawn from the favicon by `tools/icons/render.mjs`. Browsers
   * request `/favicon.ico` and `/apple-touch-icon.png` at those exact paths,
   * so those two stay at the root of `public/`.
   */
  icons: {
    /** 16, 32 and 48 px, for browsers that can't use the SVG favicon. */
    ico: string;
    /** 180 px, for iPhone and iPad home screens. */
    appleTouch: string;
    /** Android home screen icons, listed in the web app manifest. */
    manifest: readonly { src: string; size: number }[];
  };
  /** The sharing image for every page that doesn't name its own. */
  socialImage: SocialImage;
  /** Sharing images for particular pages, picked with BaseLayout's `socialImage` prop. */
  pageSocialImages: Readonly<Record<string, SocialImage>>;
}

const name = 'Digital Intent Learning Society';

export const brand = {
  placeholder: false,
  name,
  shortName: 'Digital Intent',
  // Fixed words, free layout (design system v2.0). Never shorten or reword it.
  tagline:
    'Every student learns how the natural world works. What about the digital one?',
  domain: 'digitalintent.ca',
  email: 'helloworld@digitalintent.ca',
  valleyviewEmail: 'valleyview@digitalintent.ca',
  // An alias for the privacy officer. Create it before launch.
  privacyEmail: 'privacy@digitalintent.ca',
  social: [
    {
      platform: 'facebook',
      label: 'Facebook',
      href: 'https://www.facebook.com/people/Digital-Intent-Learning-Society/61597357565578/',
    },
    {
      platform: 'instagram',
      label: 'Instagram',
      href: 'https://www.instagram.com/digitalintent.ca/',
    },
    {
      platform: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/digital-intent-learning-society/',
    },
  ],
  regions: ['Kamloops', 'Victoria', 'Vancouver'],
  logo: {
    full: '/brand/logo.svg',
    onDark: '/brand/logo-on-dark.svg',
    mark: '/brand/logo-mark.svg',
    bcLockupOnDark: '/brand/downloads/bc-lockup-square-digital.svg',
    stackedOnDark: '/brand/downloads/wordmark-stacked-digital.svg',
    width: 610,
    height: 155,
    alt: name,
  },
  favicon: '/brand/favicon.svg',
  icons: {
    ico: '/favicon.ico',
    appleTouch: '/apple-touch-icon.png',
    manifest: [
      { src: '/brand/icon-192.png', size: 192 },
      { src: '/brand/icon-512.png', size: 512 },
    ],
  },
  socialImage: {
    src: '/brand/og-default.png',
    alt: 'Every student learns how the natural world works. What about the digital one? Digital Intent, digitalintent.ca.',
    width: 1200,
    height: 630,
  },
  pageSocialImages: {
    valleyview: {
      src: '/brand/og-valleyview.png',
      alt: "Valleyview Social Innovation Grant. Pick a hard problem. We'll put $2,000 behind it. $2,000 plus mentorship, for Valleyview Grade 12s. A rough idea is enough. Digital Intent.",
      width: 1200,
      height: 630,
    },
  },
} as const satisfies Brand;
