import type { ProjectCaseStudy } from '../types'

const mediaRoot = '/project-media/legacy/form-gpt'

export const formGpt: ProjectCaseStudy = {
  coverAlt: 'Compact browser-extension settings group trigger mode, AI provider and API-key controls.',
  tags: ['UI', 'UX'],
  sections: [
    {
      title: 'The brief',
      body: [
        'Create a mockup that could help a developer conceptualise a side project before development: a Chrome extension or widget that analyses the current page using AI.',
      ],
    },
    {
      title: 'Source material',
      body: [
        'The client supplied a rough sketch of the extension alongside two visual references. These established the expected feature set and provided contrasting approaches to compact AI interfaces.',
      ],
      imageLayout: 'masonry',
      images: [
        { src: `${mediaRoot}/client-sketch.png`, alt: 'Annotated extension sketch groups trigger-mode radio buttons above AI-provider tabs and an API-key field.', caption: 'Client sketch' },
        { src: `${mediaRoot}/inspiration-1.png`, alt: 'Compact hydration-reminder extension used as a reference for fitting a few clear actions inside a browser popup.', caption: 'Inspiration 1' },
        { src: `${mediaRoot}/inspiration-2.png`, alt: 'App-switcher reference uses rows of icons, names and secondary details to organise a compact menu.', caption: 'Inspiration 2' },
      ],
    },
    {
      title: 'Initial drafts',
      body: [
        'The early drafts translated the sketch into a base interface that could be evaluated and refined, testing several arrangements for the same core controls.',
      ],
      imageLayout: 'masonry',
      images: [
        { src: `${mediaRoot}/draft-1.jpg`, alt: 'First extension draft uses a purple header, trigger-mode choices, provider tabs and a full-width Save button.', caption: 'Draft 1' },
        { src: `${mediaRoot}/draft-2.jpg`, alt: 'Second extension draft tests a black header and Save button while retaining the trigger and provider groups.', caption: 'Draft 2' },
        { src: `${mediaRoot}/draft-3.jpg`, alt: 'Third extension draft uses a white header, purple accents and an Active now indicator below the form.', caption: 'Draft 3' },
      ],
    },
    {
      title: 'Final designs',
      body: [
        'Given the small widget constraint, the final direction brings every required feature forward without making the interface feel busy. The final mockup also demonstrates how the extension sits within a real browsing context.',
      ],
      images: [
        {
          src: `${mediaRoot}/exploration.jpg`,
          alt: 'Extension popup over a browser page demonstrates how trigger settings and AI-provider controls fit within the browsing workflow.',
          caption: 'Extension in context',
        },
        {
          src: `${mediaRoot}/final.jpg`,
          alt: 'Final extension groups trigger choices and provider options with icons, supports a custom trigger character, and places Save beside the API-key field.',
          caption: 'Final compact extension UI',
        },
      ],
    },
  ],
}
