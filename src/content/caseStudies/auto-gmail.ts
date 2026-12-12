import type { ProjectCaseStudy } from '../types'

const mediaRoot = '/project-media/legacy/auto-gmail'

export const autoGmail: ProjectCaseStudy = {
  coverAlt: 'Auto Gmail promotion shows an email reply being drafted automatically, paired with its orange envelope robot icon.',
  tags: ['Branding'],
  sections: [
    {
      title: 'The brief',
      body: [
        'Design the product icon and promotional assets for Auto Gmail’s Chrome Store listing. The extension connects to a Gmail inbox and uses the user’s data with ChatGPT to draft a response to every inbound message in a single click.',
      ],
    },
    {
      title: 'Initial drafts',
      body: [
        'Early directions explored how a small product mark could communicate both email and assisted writing while remaining legible at extension-icon scale.',
      ],
      images: [
        {
          src: `${mediaRoot}/initial-drafts.webp`,
          alt: 'Grid of Auto Gmail identity experiments combining envelopes, robot faces and lettermarks in different colours and shapes.',
          caption: 'Initial product icon explorations',
        },
      ],
    },
    {
      title: 'Final designs',
      body: [
        'After several iterations with the client, the final system included the product icon, a small promotional tile, a marquee image for the store carousel, and five supporting promotional images.',
      ],
      imageLayout: 'masonry',
      images: [
        {
          src: `${mediaRoot}/logo.jpg`,
          alt: 'Auto Gmail icon combining an orange robot face with an envelope and a sheet of email text.',
          caption: 'Product icon',
          displaySize: 'compact',
        },
        {
          src: `${mediaRoot}/promo-small.jpg`,
          alt: 'Store tile pairing the orange envelope robot with the Auto Gmail wordmark on a circuit-board background.',
          caption: 'Small promotional tile',
        },
        {
          src: `${mediaRoot}/promo-marquee.jpg`,
          alt: 'Wide store banner pairing the envelope robot with the Auto Gmail name and the tagline ChatGPT for Email Inbox.',
          caption: 'Store carousel marquee',
        },
        {
          src: `${mediaRoot}/promo-1.jpg`,
          alt: 'Connect your Inbox: a Gmail icon points to Auto Gmail above the Connect with Auto Gmail button.',
          caption: 'Promotional image 1',
        },
        {
          src: `${mediaRoot}/promo-2.jpg`,
          alt: 'Train the AI: the assistant learns from previously sent emails, with a panel for adding drafting context.',
          caption: 'Promotional image 2',
        },
        {
          src: `${mediaRoot}/promo-3.jpg`,
          alt: 'Auto Gmail learns to draft responses on your behalf, illustrated by an email reply being composed.',
          caption: 'Promotional image 3',
        },
        {
          src: `${mediaRoot}/promo-4.jpg`,
          alt: 'Auto Drafts: replies are prepared for unopened emails in the background, with updates every 15 minutes.',
          caption: 'Promotional image 4',
        },
        {
          src: `${mediaRoot}/promo-5.jpg`,
          alt: 'Review, edit if needed, and send: the user checks an automatically drafted reply before sending it.',
          caption: 'Promotional image 5',
        },
      ],
    },
  ],
}
