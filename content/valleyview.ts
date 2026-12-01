// Valleyview grant home page (SPEC 7.4, decision record 0006). Copy comes
// from the "Year 2 master copy" doc (Nov 21, 2026) and the pillar 4 draft
// goals (Oct 18, 2026). The pillar section states the organization’s position,
// so a person must approve it before merge (AGENTS.md).
import { valleyviewSchema } from '../src/schemas/valleyview';

export const valleyview = valleyviewSchema.parse({
  hero: {
    headline: 'Pick a hard problem. We’ll put $2,000 behind it.',
    // Short form for Home’s Valleyview window; not shown on this page.
    award: '$2,000 plus mentorship',
    // Shown in the hero beside the apply link. Keep in step with the timeline.
    deadline: 'Applications close March 5, 2027',
  },

  pillar: {
    label: 'Pillar 4 of our mission',
    title: 'Empower young people to build their ideas now.',
    paragraphs: [
      'Nobody can say for sure what work will look like in ten years. AI, the job market and the paths after high school are all shifting, and a lot of the usual advice is getting harder to trust.',
      'We think the best preparation is pretty old-fashioned. Pick a hard problem and work on it. Building something teaches you to learn fast, get stuck and get unstuck, talk to people you have never met, and keep going when nobody hands you the next step.',
      'So we don’t ask young people to wait until they graduate. We back them now, with money, mentors and people who want their idea to work. The Valleyview grant is how we do that today.',
    ],
    goalsHeading: 'What we’re working toward',
    goals: [
      'Every year, more young people bring us ideas they want to build.',
      'Students we back put the support to work and take their ideas as far as they can.',
      'Young people we mentor stay connected to us after high school, and our network opens doors for them as their ideas grow.',
      'Some of the ideas we back grow into lasting ventures.',
    ],
  },

  current: {
    label: 'Year 2 · 2026/27',
    heading: 'Apply for the 2027 grant',
    intro:
      'You don’t need top grades, a long list of accomplishments or a finished plan.',
    award: [
      {
        title: '$2,000',
        text: 'Put it toward whatever moves your project forward: materials, equipment, software, a course, travel, research.',
      },
      {
        title: 'Mentorship, if you want it',
        text: 'Two mentors help with next steps, introduce you to people who can help, or just act as a sounding board. You decide what’s useful and when.',
      },
      {
        title: 'Check-ins',
        text: 'In return, the recipient checks in with us a few times over the following year: how the money was used and how the project is going, including what didn’t work.',
      },
    ],
    eligibility:
      'Any Grade 12 student at Valleyview Secondary in Kamloops who is on track to graduate in June 2027. You don’t need to be going to post-secondary, and there’s no grade requirement.',
    socialInnovation: [
      'An idea that makes things better for other people, or takes on a problem worth solving. It could be a business, a nonprofit, an app, an event, a program, a campaign or a creative project.',
      'A business is welcome. Just show us who it helps and why that problem matters.',
    ],
    steps: [
      {
        title: 'Apply online',
        text: 'Fill out the online application and share links to anything that helps us see your idea: sketches, screenshots, writing, a prototype, a letter from someone who knows you. No transcript needed.',
      },
      {
        title: 'Hear back',
        text: 'We read every application, get back to every applicant with some feedback, and invite a shortlist to the next step.',
      },
      {
        title: 'Have a conversation with us',
        text: 'Shortlisted students meet with us at Valleyview. It’s a conversation, not a formal pitch: we want to understand who you are, why this problem matters to you and what made you apply. Come ready to talk about your idea. We’ll tell you what to expect ahead of time, and we’re there to help you do well.',
      },
      {
        title: 'The award',
        text: 'We tell the recipient in May and present the grant at the Valleyview Awards Banquet in June.',
      },
      {
        // Reed, November 26, 2026: what we offer through the year.
        title: 'We get to work',
        text: 'Through the following year, we introduce you to people in our network, connect you with mentors and help where we can with the problems you run into.',
      },
    ],
    timeline: [
      { when: 'December 1, 2026', what: 'Applications open' },
      { when: 'March 5, 2027', what: 'Applications close', date: '2027-03-05' },
      { when: 'Late March', what: 'Shortlist notified' },
      { when: 'Last week of April', what: 'Conversations at Valleyview' },
      { when: 'May', what: 'Recipient notified' },
      { when: 'June', what: 'Valleyview Awards Banquet' },
    ],
    questions: [
      'What problem do you want to take on, and why does it matter?',
      'Why are you the right person to work on it?',
      'How would the grant help you make progress?',
    ],
    tips: [
      {
        title: 'Start with why it matters to you.',
        text: 'Passion is usually what carries a project through the hard parts.',
      },
      {
        title: 'Explain the problem before the solution.',
        text: 'We might not know this area well. Tell us who it affects and what’s at stake.',
      },
      {
        title: 'Think big, then show the first steps.',
        text: 'Share the bigger vision and what the first six months could look like (roughly May to November 2027).',
      },
      {
        title: 'Tell us why you.',
        text: 'The grant goes to a person as much as an idea. What do you bring, and what have you already tried?',
      },
      {
        title: 'Be specific about the money.',
        text: 'Show us how the $2,000 and any mentorship would help you get moving.',
      },
    ],
    apply: {
      heading: 'Apply by March 5, 2027',
      text: 'Applications are open from December 1, 2026 to March 5, 2027. We read them as they come in and get back to each applicant with feedback, so applying early means hearing from us sooner, with time to make your application stronger. A rough idea is enough to start.',
      pending: 'The link to the application will be here when it opens.',
      linkLabel: 'Apply for the Valleyview Social Innovation Grant',
      linkNote:
        'Opens Google Forms in a new tab. You don’t need a Google account.',
      // The Google Form's share link (record 0008). Remove it to show
      // `pending` instead.
      url: 'https://forms.gle/ZmKN2Ff4pegM64T9A',
    },
    faq: [
      {
        question: 'What if my idea isn’t fully formed yet?',
        answer:
          'Apply anyway. A rough idea and a clear sense of why it matters is enough to start. Ideas usually get sharper between the application and the conversation, and that’s a good sign.',
      },
      {
        question: 'Do I have to give a pitch?',
        answer:
          'Not a formal one. If you’re shortlisted, we’ll have a conversation about you, your idea and why it matters to you. We’ll tell you what to expect ahead of time so you can prepare.',
      },
      {
        question: 'Do I need my transcript?',
        answer: 'No. This year we’re only looking at you and your idea.',
      },
      {
        question: 'Does it have to be a business?',
        answer:
          'No. It can be, but there’s no requirement to make money. It should help other people or take on a problem that matters.',
      },
      {
        question: 'Can I apply with a friend or a group?',
        answer:
          'Yes, but the money goes to one person, the one who applies. Tell us how you work together: who does what, how you make decisions and how you handle disagreements.',
      },
      {
        question: 'Can I apply with something I’ve already started?',
        answer:
          'Yes. Something already in progress shows initiative. Include whatever helps us see what you’ve done so far.',
      },
      {
        question: 'Do I need reference letters?',
        answer:
          'No, but they can help. They can come from anyone who knows you well: a teacher, coach, employer, friend or family member.',
      },
      {
        question: 'Does the project have to be finished in a year?',
        answer: 'No. It can be the first steps of something much bigger.',
      },
      {
        question:
          'I’m moving away for school after I graduate. Can I still apply?',
        answer:
          'Yes. Where you’ll be does factor into our decision, so tell us how you’d keep working on your project and stay in touch with your mentors from wherever you’re going.',
      },
      {
        question: 'Can I apply more than once?',
        answer:
          'Yes. If you apply early, we’ll send you feedback, and you can send an updated application any time before the deadline.',
      },
      {
        question: 'I’m in Grade 11. Can I apply?',
        answer:
          'You can’t receive the grant this year: it’s for Grade 12 students graduating in June 2027. But you can still apply, and the grant team will give you feedback on your idea.',
      },
      {
        question: 'How do I share sketches, a prototype or a letter?',
        answer:
          'Put a link to it in the application, like a shared Google Drive file or a video link. If you can’t make a link, email it to us at the Valleyview address below.',
      },
    ],
    // Founders confirmed by Reed, November 26, 2026.
    founders: {
      text: 'The Valleyview Social Innovation Grant was founded in 2025 by Reed McIlwain and Keaton Allan. It is now a program of the {organization}.',
      link: { label: 'Read more about them on our team page', href: '/team/' },
    },
    // Everything that matters for applicants is here; the Privacy page has the
    // full picture. Keep the two in step. Draft by Claude, November 30, 2026:
    // needs Reed's approval before merge (SPEC 12.5).
    privacy: [
      'We only ask for what we need to understand you and your idea. Only the grant team, the team and board members who run the grant, can read applications.',
      'The application is a Google Form in our Google Workspace account. Google decides where to store it, most likely in the United States or Europe.',
      'We delete applications at the end of the school year. Before we do, we’ll contact you: you can ask for a copy, or ask us to keep your application if you want to keep working with us, as the recipient or for mentorship.',
      'You can ask us to see, correct or delete your application at any time. Just email us.',
    ],
    privacyLink: {
      label: 'Read our privacy page for the full picture',
      href: '/privacy/',
    },
  },
});
