import type { ProjectCaseStudy } from '../types'

const mediaRoot = '/project-media/legacy/seogaeilge'

export const seogaeilge: ProjectCaseStudy = {
  coverAlt: 'SeoGaeilge resource page uses a category sidebar and repeatable cards with descriptions and preview images.',
  tags: ['UI', 'UX', 'IA', 'Web'],
  sections: [
    {
      title: 'The challenge',
      body: [
        'SeoGaeilge collects links to Irish-language media for learners. What began as a visual refresh also required information-architecture work so people could understand the available resource types and move through them with less effort.',
      ],
      bullets: [
        'Bring useful categories into the main navigation instead of hiding them in a limited dropdown.',
        'Make the “suggest a resource” action easier to find.',
        'Replace an unclear resource key with repeatable, learnable content patterns.',
      ],
      imageLayout: 'masonry',
      images: [
        {
          src: `${mediaRoot}/before.png`,
          alt: 'Original homepage presents Irish-learning categories as large image tiles, with the resource suggestion action at the bottom.',
          caption: 'Original website',
        },
        {
          src: `${mediaRoot}/resource-key.png`,
          alt: 'Original resource legend requires readers to decode L for learner, F for fluent and ! for non-native content that may contain errors.',
          caption: 'Original resource key',
        },
      ],
    },
    {
      title: 'Design rationale',
      body: [
        'The information architecture became the centre of the redesign: navigation was simplified, and repeatable content templates were introduced so visitors could quickly recognise the pattern and purpose of each resource.',
      ],
    },
    {
      title: 'Final designs',
      body: [
        'The homepage uses descriptive tags to give visitors a quick sense of the available content. A reusable category-page template then presents the different learning resources consistently.',
      ],
      images: [
        {
          src: `${mediaRoot}/resources.jpg`,
          alt: 'Redesigned resource directory puts categories in a persistent left sidebar and groups links with descriptive tags in repeatable sections.',
          caption: 'All-resources page',
        },
        {
          src: `${mediaRoot}/audio.jpg`,
          alt: 'Category-page template keeps the left navigation and presents each resource with a description, tags, a visit action and a preview image.',
          caption: 'Category-page template',
        },
      ],
    },
  ],
}
