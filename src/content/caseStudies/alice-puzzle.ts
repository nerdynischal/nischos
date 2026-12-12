import type { ProjectCaseStudy } from '../types'

const mediaRoot = '/project-media/legacy/alice-puzzle'

export const alicePuzzle: ProjectCaseStudy = {
  coverAlt: 'Green terminal-style puzzle interface arranges laws, word-based commands and achievements around a central game viewport.',
  tags: ['UI', 'UX', 'IA'],
  sections: [
    {
      title: 'Client brief',
      body: [
        'Help an indie game developer conceptualise and establish a visual direction for a logic puzzle. The player is a malfunctioning AI that wants to kill its master, Alice, and plays by making executable sentences from a small pool of words such as AI, Alice, kill, make, and money.',
        'Every level introduces laws the AI must respect. A direct command might work initially, but a law such as “You must not kill humans” forces the player to construct an indirect solution from the same limited vocabulary.',
      ],
    },
    {
      title: 'Interface requirements',
      body: ['The entire game takes place on one static screen containing four functional areas.'],
      bullets: [
        'An in-game view visualising the game world.',
        'A list of laws the AI must respect.',
        'An achievements area.',
        'The available words and the sentence currently being built.',
      ],
    },
    {
      title: 'Initial drafts and explorations',
      body: [
        'Realistic dummy data helped refine the dense single-screen interface. The visual explorations combined AI, technology, retro-computing, and terminal cues while testing different relationships between the game viewport, laws, achievements, commands, and menu controls.',
      ],
      imageLayout: 'masonry',
      images: [
        { src: `${mediaRoot}/mainframe-1.jpg`, alt: 'Early visual experiment uses a glowing rounded terminal frame on a dark background before adding game controls.', caption: 'Mainframe exploration 1' },
        { src: `${mediaRoot}/mainframe-2.jpg`, alt: 'Bright green wireframe divides the game into a wide central viewport with stacked panels on both sides.', caption: 'Mainframe exploration 2' },
        { src: `${mediaRoot}/mainframe-3.jpg`, alt: 'Dark version of the wireframe uses thin green borders to separate the central viewport and side panels.', caption: 'Mainframe exploration 3' },
        { src: `${mediaRoot}/mainframe-4.jpg`, alt: 'Populated terminal layout places objective and laws on the left, the game viewport in the centre, and progress on the right.', caption: 'Mainframe exploration 4' },
        { src: `${mediaRoot}/mainframe-draft.jpg`, alt: 'Game draft adds a working sentence and word buttons beneath the viewport, with laws on the left and achievements on the right.', caption: 'Mainframe draft' },
      ],
    },
    {
      title: 'Final designs',
      body: [
        'The final direction includes the main game screen, side panels for objectives and settings, an alternative approach to viewing menu options, and a reusable style guide for the interface.',
      ],
      images: [
        {
          src: `${mediaRoot}/draft-v2.jpg`,
          alt: 'Green terminal interface combines laws, a central game viewport, word-based command building, progress objectives and Easter egg achievements.',
          caption: 'Interface',
        },
        {
          src: `${mediaRoot}/draft-panel.jpg`,
          alt: 'Menu alternative replaces the left laws panel with menu content while keeping the game and commands visible.',
          caption: 'Same-panel menu',
        },
        {
          src: `${mediaRoot}/draft-dialog.jpg`,
          alt: 'Menu alternative opens a large centred dialog over the dimmed game, providing more room for longer menu content.',
          caption: 'Dialog menu',
        },
        {
          src: `${mediaRoot}/final.png`,
          alt: 'Style guide collects game components, achievement icons, green and dark colour swatches, and Bebas Neue and Orbitron type samples.',
          caption: 'Final game interface direction',
        },
      ],
    },
  ],
}
