// Home page sections (SPEC 7.1, record 0004). Copy marked `draft: true` is an
// agent draft built only from ideas in the spec. It shows a visible [TK]
// marker until a human approves it and sets `draft: false`.
import johnsonStreetBridge from '../src/assets/photos/johnson-street-bridge-victoria.jpg';
import kamloopsBridge from '../src/assets/photos/overlanders-bridge-kamloops.jpg';
import skyBridge from '../src/assets/photos/skybridge-new-westminster.jpg';
import { brand } from '../src/brand/brand.config';
import { homeSchema } from '../src/schemas/home';
import { valleyview } from './valleyview';

export const home = homeSchema.parse({
  hero: {
    // Headline and lede from the website frame design (v1). Still draft copy,
    // but the hero shows no draft marker (Reed, Nov 21): approve before launch.
    heading: 'A bridge between BC classrooms and the digital world',
    lede: 'We’re a BC nonprofit helping students, teachers and families understand, question and shape the digital world.',
    teachers: {
      eyebrow: 'For teachers',
      title: 'Talk to us about tech in your classroom',
      // The teachers page for now (D26). A booking link may replace it.
      action: 'See what we offer',
      href: '/teachers/',
    },
    valleyview: {
      windowTitle: 'valleyview grant',
      title: 'Looking for the Valleyview Grant?',
      command: 'go to the grant',
      href: '/valleyview/',
      closedNote: 'window closed',
      detailLabels: { who: 'who', what: 'what', asks: 'asks', when: 'when' },
    },
    // Original photography (SPEC 8.2): a bridge from each starting region,
    // as prints on the whiteboard. Victoria is featured: the largest print.
    images: [
      {
        src: johnsonStreetBridge,
        alt: 'The white Johnson Street Bridge in Victoria, lit by low sun under heavy cloud, with people crossing on foot.',
        place: 'Victoria',
        label: 'Johnson Street Bridge',
        taken: 'February 6, 2026',
      },
      {
        src: kamloopsBridge,
        alt: 'The Overlanders Bridge over the Thompson River in Kamloops, under a storm sky, with sun breaking through the trees.',
        place: 'Kamloops',
        label: 'Overlanders Bridge',
        taken: 'May 18, 2025',
      },
      {
        src: skyBridge,
        alt: 'A SkyTrain crosses the SkyBridge over the Fraser River, with the old Pattullo Bridge, the stal̕əw̓asəm Bridge under construction and snowy North Shore mountains behind.',
        place: 'New Westminster',
        label: 'SkyBridge',
        taken: 'March 17, 2023',
        // The Pattullo's replacement, named by Kwantlen First Nation and
        // Musqueam Indian Band; fully open February 14, 2026.
        aside: 'The stal̕əw̓asəm Bridge was still being built.',
      },
    ],
  },

  // The team's own line, split across the two worlds.
  question: {
    analog: 'Every student learns how the natural world works.',
    digital: 'What about the digital one?',
  },

  sections: {
    problem: {
      heading: 'Why we exist',
      lede: 'We see a set of challenges around technology in schools right now. None of them has a simple answer, and we think each one needs careful, intentional work.',
      challenges: [
        {
          title: 'More device use hasn’t meant better learning',
          text: 'Schools had good reasons to bring devices in. But most software is built to make things easier and to hold our attention. Learning happens in the hard part: the right amount of friction, with scaffolding and support in place so students can work through it.',
        },
        {
          title: 'Using technology isn’t the same as understanding it',
          text: 'Students spend hours a day on screens, and many are fluent users. That isn’t the same as knowing how any of it works.',
        },
        {
          title: 'AI changes the ground under all of it',
          text: 'It arrived in classrooms almost overnight and shifted the landscape. It affects how students learn, how we assess them, how we all find information, and what work students are preparing for.',
        },
      ],
      questions: {
        heading: 'Could you answer these?',
        lede: 'We think every student should graduate able to answer questions like these.',
        anchor: 'questions',
        copyLink: 'Share',
        copied: 'Link copied',
        count: 10,
        windowTitle: '~/questions',
        found: 'answers found',
        complete: 'all answers found',
        timer: {
          seconds: 20,
          label: 'answer in',
          pause: 'pause',
          resume: 'resume',
          timeUp: 'Time’s up. Here’s the answer.',
        },
        finale: {
          tag: 'questions complete',
        },
        prompt: 'have a guess first. then:',
        reveal: 'show the answer',
        hide: 'hide the answer',
        answerLabel: 'answer',
        next: 'next question',
      },
      draft: false,
    },

    // The mission and the pillars are in content/organization.ts, shared with
    // About. `focus` follows the pillars' order. Items approved by Reed,
    // Nov 26; each "In the works" item says "Coming soon" until it has more.
    mission: {
      heading: 'What we do',
      focusHeading: 'What we focus on',
      labels: { now: 'Now', next: 'In the works' },
      focus: [
        {
          highlight: 'independent',
          now: {
            title: 'This website',
            text: 'Built the way we think technology should be: open source, transparent and accessible. Anyone can read the code that runs it.',
            cta: {
              label: 'See the code',
              href: 'https://github.com/rmcilwain6/digital-intent-website',
            },
          },
          next: {
            title: 'Our positions, published in the open',
            text: 'Coming soon.',
          },
        },
        {
          highlight: 'face-to-face',
          now: {
            title: 'Partnerships across BC',
            text: 'Whether you teach, lead a school or run a community group, we would like to hear from you.',
            cta: { label: 'Get in touch', href: '/contact/' },
          },
          next: {
            title: 'Book a call or a classroom visit',
            text: 'Coming soon.',
          },
        },
        {
          highlight: 'shape',
          now: {
            title: 'Lessons for teachers',
            text: 'Free lessons to download, use and change to fit your class.',
            cta: { label: 'What we offer teachers', href: '/teachers/' },
          },
          next: {
            title: 'Technology camps with the Big Little Science Centre',
            text: 'Coming soon.',
          },
        },
        {
          highlight: 'now',
          now: {
            title: 'The Valleyview Social Innovation Grant',
            text: 'For Grade 12 students at Valleyview who have an idea and want to build it now.',
            cta: { label: 'Read about the grant', href: '/valleyview/' },
          },
          next: {
            title: 'More grants for students',
            text: 'Coming soon.',
          },
        },
      ],
      controls: {
        label: 'Choose a focus',
        previous: 'Previous focus',
        next: 'Next focus',
      },
      cta: { label: 'More about our mission', href: '/about/' },
      draft: false,
    },

    map: {
      heading: 'BC is our mandate',
      body: [
        'We’re a BC organization working on a BC problem. Our work is for teachers, students and communities across the province: in the North, the Rockies, rural towns and Indigenous schools.',
        'We’re starting in the districts around Kamloops, Victoria and Vancouver, where our team already lives, and growing from there.',
      ],
      regionsHeading: 'Where we’re starting',
      // The house map on paper (design system: MapAnalog). No call to action
      // until an interactive map page exists (post-MVP).
      mapCaption:
        'Dotted lines are BC’s school districts. Red marks where we’re starting.',
      insetLabel: 'close-up: southwest',
      draft: false,
    },

    // The Teacher Library band (#61): one library card is the call to
    // action. Booking a call stays with the hero's teachers card.
    library: {
      heading: `The ${brand.shortName} Teacher Library`,
      body: [
        'We want to be a place teachers come back to: for tips, lessons and training materials that build your own skills with digital technology, so you can bring them into your class.',
        'Everything in it is free to use, change and share. There are no due dates. Take what helps and make it fit your students.',
        'We add to the library as we go. It starts with a lesson or two, and grows.',
      ],
      card: {
        kind: 'library card',
        name: 'Teacher Library',
        note: 'open to everyone · cc by 4.0',
        holder: 'You',
        holderLabel: 'cardholder',
        // Made up: a library card number, drawn as a barcode.
        number: '2 9412 00026 0001',
        action: 'Browse the Teacher Library',
        href: '/teachers/#library',
      },
      draft: false,
    },

    // The Valleyview band (#66): Digital, for students. For now it links to
    // the grant page rather than straight to the application form.
    valleyview: {
      year: 'year 2',
      yearNote: '2026/27',
      heading: 'Valleyview Grade 12s: bet on yourself',
      body: [
        'The Valleyview Social Innovation Grant gives one graduating student $2,000 and mentorship to take on a hard problem that makes life better for other people.',
        'You don’t need top grades, a long list of accomplishments or a finished plan. Applying starts with a problem you care about solving.',
      ],
      details: [
        {
          term: 'who',
          // Kamloops: confirmed by Reed, November 25, 2026.
          value:
            'Grade 12s at Valleyview Secondary in Kamloops, graduating in June 2027.',
        },
        {
          term: 'why',
          value:
            'To learn, to invest in your community and to make the world a better place.',
        },
        { term: 'when', value: valleyview.current.apply.heading },
      ],
      cta: { label: 'read about the grant', href: '/valleyview/' },
      school: {
        label: 'Want this at your school? Let us know',
        href: '/contact/',
      },
      draft: false,
    },

    // Kept plain on purpose: the last band on Home, after Partnerships.
    // Copy follows the outreach page
    // (content/outreach.ts) and needs the same approval (SPEC 12.5).
    outreach: {
      heading: 'Indigenous outreach',
      body: [
        'Our outreach with Indigenous schools and communities starts with face-to-face relationships, built in good faith, beginning where we live.',
        'Read our land acknowledgement, what we are committing to, and how we will report on it.',
      ],
      cta: { label: 'Our commitments', href: '/indigenous-outreach/' },
      draft: false,
    },

    // Partnerships (D27 leans to a section with an email). Headline and first
    // sentence are Reed's (Nov 24); the second sentence is an agent draft.
    partnerships: {
      heading:
        'If you care about how young people grow up with technology, let’s work together.',
      highlight: 'let’s work together.',
      body: [
        'We’re one node in a bigger network of people who care about kids and technology. We want to help ideas and opportunities move between everyone in it, and build connections that last.',
      ],
      email: { label: 'Email us', subject: 'Partnership' },
      network: {
        label: 'A hand-drawn web of the groups we work among',
        groups: [
          ['Schools and districts'],
          ['Tech companies'],
          ['Colleges and', 'universities'],
          ['Families and', 'parent groups'],
          ['Science centres', 'and makerspaces'],
          ['Nonprofits and', 'local groups'],
        ],
      },
      partners: {
        heading: 'organizations we’ve worked with',
        // Empty until a partner says yes to being listed.
        items: [],
      },
      draft: false,
    },
  },

  // The library (for teachers) above Valleyview is a lean, not settled (D30).
  order: [
    'problem',
    'mission',
    'map',
    'library',
    'valleyview',
    'partnerships',
    'outreach',
  ],
});
