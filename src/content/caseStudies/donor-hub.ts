import type { ProjectCaseStudy } from '../types'

const mediaRoot = '/project-media/legacy/donor-hub'

export const donorHub: ProjectCaseStudy = {
  coverAlt: 'Donor Hub homepage introduces Donate and earn with a coin illustration and donation progress indicator.',
  tags: ['UI', 'IA', 'Web'],
  sections: [
    {
      title: 'The brief',
      body: [
        'Design a series of mockups for a new blockchain-based donor hub: a donation tool with a prize mechanism. The client wanted a modern, clean interface for a tech-savvy audience and specifically called for glassy, blurred effects.',
      ],
    },
    {
      title: 'Existing design',
      body: ['The existing interface appeared dated and did not communicate the new product direction.'],
      images: [
        { src: `${mediaRoot}/old-design.png`, alt: 'Original participation dialog uses white text and a bright pink Connect Wallet button over a blurred red homepage.', caption: 'Original design' },
      ],
    },
    {
      title: 'Initial drafts',
      body: [
        'The visual direction began in dark mode because it supported the requested glass treatment and felt appropriate for a modern, tech-oriented audience. A quick logo direction was explored alongside the redesign to capture the purpose of the product.',
      ],
      imageLayout: 'masonry',
      images: [
        { src: `${mediaRoot}/first-sketch.png`, alt: 'Early homepage layout places a Donate and earn introduction above pool progress, transaction rows and charity cards.', caption: 'First layout sketch' },
        { src: `${mediaRoot}/draft-how-to.jpg`, alt: 'Participation instructions appear in a centred overlay with a Connect your wallet action, keeping the homepage behind it.', caption: 'How-to draft' },
        { src: `${mediaRoot}/draft-transaction.jpg`, alt: 'Transaction draft places the recipient address, ETH amount and Send action in a modal over the homepage.', caption: 'Transaction draft' },
        { src: `${mediaRoot}/draft-faq.jpg`, alt: 'FAQ draft places expandable questions in an overlay rather than a separate page.', caption: 'FAQ draft' },
        {
          src: `${mediaRoot}/exploration.jpg`,
          alt: 'Homepage exploration adds a coin illustration and green accents to the donation introduction, progress bar and charity cards.',
          caption: 'Working design direction',
        },
      ],
    },
    {
      title: 'Final design system',
      body: [
        'Responsive table behaviour required careful data prioritisation, while the transaction popup needed to make it clear that a transfer was actively taking place. The client also requested complete dark and light versions of the website.',
      ],
      imageLayout: 'masonry',
      images: [
        { src: `${mediaRoot}/overview-dark.jpg`, alt: 'Dark homepage overview uses green actions and progress indicators above transaction data and charity cards.', caption: 'Dark theme overview' },
        { src: `${mediaRoot}/overview-light.jpg`, alt: 'Light homepage overview preserves the donation, transaction and charity-card hierarchy on a pale background.', caption: 'Light theme overview' },
      ],
    },
    {
      title: 'Dark mode',
      images: [
        {
          src: `${mediaRoot}/dark.jpg`,
          alt: 'Donor Hub dark theme: homepage places donation progress and a transaction table above charity cards.',
          caption: 'Homepage',
        },
        { src: `${mediaRoot}/dark-faq.jpg`, alt: 'Donor Hub dark theme: FAQ page uses expandable questions, with one answer open.', caption: 'FAQs' },
        { src: `${mediaRoot}/dark-how-to.jpg`, alt: 'Donor Hub dark theme: participation dialog explains the donation process and offers Connect your wallet.', caption: 'How to' },
        { src: `${mediaRoot}/dark-send.jpg`, alt: 'Donor Hub dark theme: transaction dialog shows the recipient address, editable ETH amount, Send action and connected wallet details.', caption: 'Send' },
        { src: `${mediaRoot}/dark-contact.jpg`, alt: 'Donor Hub dark theme: contact page provides name, email and message fields with a Send button.', caption: 'Contact' },
        { src: `${mediaRoot}/dark-privacy.jpg`, alt: 'Donor Hub dark theme: privacy page demonstrates the layout for long policy text under clear section headings.', caption: 'Privacy policy' },
      ],
    },
    {
      title: 'Light mode',
      images: [
        {
          src: `${mediaRoot}/light.jpg`,
          alt: 'Donor Hub light theme: homepage places donation progress and a transaction table above charity cards.',
          caption: 'Homepage',
        },
        { src: `${mediaRoot}/light-faq.jpg`, alt: 'Donor Hub light theme: FAQ page uses expandable questions, with one answer open.', caption: 'FAQs' },
        { src: `${mediaRoot}/light-how-to.jpg`, alt: 'Donor Hub light theme: participation dialog explains the donation process and offers Connect your wallet.', caption: 'How to' },
        { src: `${mediaRoot}/light-send.jpg`, alt: 'Donor Hub light theme: transaction dialog shows the recipient address, editable ETH amount, Send action and connected wallet details.', caption: 'Send' },
        { src: `${mediaRoot}/light-contact.jpg`, alt: 'Donor Hub light theme: contact page provides name, email and message fields with a Send button.', caption: 'Contact' },
        { src: `${mediaRoot}/light-privacy.jpg`, alt: 'Donor Hub light theme: privacy page demonstrates the layout for long policy text under clear section headings.', caption: 'Privacy policy' },
      ],
    },
  ],
}
