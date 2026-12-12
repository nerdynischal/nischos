import type { ProjectCaseStudy } from '../types'

const mediaRoot = '/project-media/legacy/freeguides'

export const freeguides: ProjectCaseStudy = {
  coverAlt: 'FreeGuides hero pairs the message Monetize your knowledge with a phone displaying self-guided tours.',
  tags: ['UI', 'UX', 'Web'],
  sections: [
    {
      title: 'Company background',
      body: [
        'FreeGuides was co-founded in 2018 with a vision to create a travel app that changes how people explore the world. Guides create one-of-a-kind experiences so travellers can discover a place in a more authentic and individual way.',
      ],
    },
    {
      title: 'Client brief',
      body: [
        'Create a single webpage showcasing the self-guided tour platform for hostels and hotels. The two sections needed to feel clearly different so visitors could immediately understand which proposition applied to them.',
      ],
      bullets: [
        'A clear headline communicating the platform’s value.',
        'An overview of how the platform works and the benefits it provides.',
        'Pricing for hostels and hotels.',
        'Testimonials or case studies demonstrating success.',
        'Calls to action for scheduling a demo or meeting.',
      ],
    },
    {
      title: 'Constraint',
      body: ['The new page had to conform to the company’s existing Figma design system.'],
    },
    {
      title: 'Exploration',
      body: [
        'The exploration phase tested value propositions, analysed the client’s copy, and compared two relevant competitors before committing to the page narratives.',
      ],
      imageLayout: 'masonry',
      images: [
        { src: `${mediaRoot}/value-propositions.png`, alt: 'Annotated research asks what hotel and hostel operators gain, highlighting trust, benefit, value, reliability, security and convenience.', caption: 'Value propositions' },
        { src: `${mediaRoot}/copy-analysis.png`, alt: 'Hotel and hostel copy compared side by side, with notes distinguishing benefits for guests from benefits for accommodation providers.', caption: 'Copy analysis' },
        { src: `${mediaRoot}/competitor-1.png`, alt: 'Competitor reference board comparing landing-page structures, pricing sections and product demonstrations to inform the FreeGuides page.', caption: 'Competitor analysis 1' },
        { src: `${mediaRoot}/competitor-2.png`, alt: 'Annotated reference details highlight FAQs, customer logos, product screenshots and a map-based tour example as ways to explain value.', caption: 'Competitor analysis 2' },
      ],
    },
    {
      title: 'Key takeaways',
      body: [
        'The research supported two different approaches: a monetisation story for hostel owners and a service-led story focused on improving the guest experience for hotels.',
      ],
    },
    {
      title: 'Final designs',
      body: [
        'The hostel page foregrounds monetary value and revenue opportunities. The hotel page instead emphasises how self-guided tours can enhance the experience offered to guests.',
      ],
      images: [
        {
          src: `${mediaRoot}/hostel.jpg`,
          alt: 'Hostel landing page leads with monetising local knowledge, followed by tour examples, product benefits, pricing and demo calls to action.',
          caption: 'Hostel page — focused on revenue opportunities',
        },
        {
          src: `${mediaRoot}/hotel.jpg`,
          alt: 'Hotel landing page leads with enriching the guest experience, followed by tour examples, product benefits, pricing and demo calls to action.',
          caption: 'Hotel page — focused on the guest experience',
        },
      ],
    },
  ],
}
