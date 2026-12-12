import type { ProjectCaseStudy } from '../types'

const mediaRoot = '/project-media/legacy/ravageous'

export const ravageous: ProjectCaseStudy = {
  coverAlt: 'Ravageous landing-page introduction pairs game characters with prominent platform download links.',
  tags: ['UI', 'UX', 'Web'],
  sections: [
    {
      title: 'The brief',
      body: [
        'Redesign the existing landing page for the unreleased game Ravageous. The client wanted to reduce the amount of information, simplify the journey, and make the launch easier to follow.',
      ],
    },
    {
      title: 'Existing design',
      body: [
        'The original experience spread the product story, platform downloads, installation instructions, and contact information across separate utility-led pages.',
      ],
      imageLayout: 'masonry',
      images: [
        { src: `${mediaRoot}/old-home.jpg`, alt: 'Original game page mixes a character banner, long introductory copy, gameplay images and download information.', caption: 'Old landing page' },
        { src: `${mediaRoot}/old-android.jpg`, alt: 'Separate Android download page with installation text and phone screenshots, illustrating the fragmented original journey.', caption: 'Android instructions' },
        { src: `${mediaRoot}/old-linux.jpg`, alt: 'Separate Linux download page with installation commands, desktop screenshots and a package-contents table.', caption: 'Linux instructions' },
        { src: `${mediaRoot}/old-windows.jpg`, alt: 'Separate Windows download page dominated by installation text, a package-contents table and a warning notice.', caption: 'Windows instructions' },
        { src: `${mediaRoot}/old-contact.jpg`, alt: 'Original contact page with a long introduction above name, email and message fields.', caption: 'Old contact page' },
      ],
    },
    {
      title: 'Audit findings',
      bullets: [
        'Repetitive content and long copy appeared across several pages.',
        'The interface felt like a generic software download site rather than a game experience.',
        'Calls to action were weak and easy to miss.',
        'Hierarchy and flow did not guide visitors toward a clear next step.',
      ],
    },
    {
      title: 'Constraints and requirements',
      body: [
        'The redesign had to remain Material Design compliant for a Flutter implementation and consolidate the entire experience into one landing page.',
      ],
      bullets: [
        'A concise introduction to the game.',
        'Download links and installation instructions for every platform.',
        'A package-contents table explaining included files.',
        'A changelog and newsletter subscription call to action.',
      ],
    },
    {
      title: 'Final designs',
      body: [
        'The launch needed to build excitement, but the previous experience had no clear calls to action and required visitors to move through several disconnected pages. The final design reduces, removes, and rewrites repetitive copy; makes platform downloads and their calls to action more prominent; and uses the client’s game assets to create a stronger sense of place.',
        'The result is a single-page website that retains the information from the old design while inviting action throughout the page.',
      ],
      images: [
        {
          src: `${mediaRoot}/exploration.jpg`,
          alt: 'Consolidated Ravageous landing page with prominent platform downloads, colourful game sections, installation information and newsletter signup.',
          caption: 'Final single-page experience',
        },
      ],
    },
  ],
}
