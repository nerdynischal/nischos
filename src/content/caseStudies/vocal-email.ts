import type { ProjectCaseStudy } from '../types'

const mediaRoot = '/project-media/legacy/vocal-email'

export const vocalEmail: ProjectCaseStudy = {
  coverAlt: 'Vocal Pro upgrade places unlimited-recording benefits beside plan choices and payment fields.',
  tags: ['UI', 'UX', 'Web'],
  sections: [
    {
      title: 'Client brief',
      body: [
        'Redesign the paywall for the Vocal Email web app and Chrome extension. The product makes it easy to send voice notes through email, and the new flow needed to replace Free, Pro, and Business tiers with a single paid Pro plan.',
      ],
    },
    {
      title: 'Constraints',
      bullets: [
        'Design the paywall for both mobile and desktop layouts.',
        'Include the complete flow from entering payment information through success and error feedback.',
        'Follow the existing theme of the application.',
        'Use as few clicks as possible to support conversion.',
        'Sell the core benefits: unlimited messages and unlimited recording length.',
        'Remove the free trial and offer monthly and annual billing only.',
      ],
    },
    {
      title: 'Old design and inspiration',
      body: [
        'The client supplied the existing mobile and desktop paywalls along with a moodboard to ground the redesign in the current product language.',
      ],
      imageLayout: 'masonry',
      images: [
        { src: `${mediaRoot}/old-paywall-1.png`, alt: 'Reference board of existing Vocal screens includes recording interfaces, three-tier pricing comparisons and upgrade popups.', caption: 'Old paywall 1' },
        { src: `${mediaRoot}/old-paywall-2.png`, alt: 'Overview of the original mobile and desktop payment screens maps the many checkout, error and confirmation states.', caption: 'Old paywall 2' },
        {
          src: `${mediaRoot}/moodboard.png`,
          alt: 'Moodboard compares subscription screens with benefit lists, plan choices and prominent upgrade actions.',
          caption: 'Inspiration moodboard',
        },
      ],
    },
    {
      title: 'Mobile flow',
      body: [
        'The mobile sequence covers the default paywall, expanded benefits, payment entry, inline validation, processing, success, and a recoverable payment failure.',
      ],
      imageLayout: 'masonry',
      images: [
        { src: `${mediaRoot}/mobile-default.jpg`, alt: 'Mobile Pro upgrade stacks unlimited-recording benefits, monthly and annual plan choices, and card fields in one modal.', caption: 'Default modal' },
        { src: `${mediaRoot}/mobile-more-features.jpg`, alt: 'Expanded mobile upgrade reveals the full benefits list above the plan choices and card fields.', caption: 'More features' },
        { src: `${mediaRoot}/mobile-filled.jpg`, alt: 'Mobile checkout with card details entered and the Subscribe button enabled.', caption: 'Card details' },
        { src: `${mediaRoot}/mobile-inline-error.jpg`, alt: 'Mobile checkout highlights invalid card details with a pink field border and keeps Subscribe disabled.', caption: 'Inline error' },
        { src: `${mediaRoot}/mobile-processing.jpg`, alt: 'Mobile checkout changes the payment button to Processing while the transaction is underway.', caption: 'Processing' },
        { src: `${mediaRoot}/mobile-success.jpg`, alt: 'Mobile payment confirmation announces the Pro upgrade, lists unlocked benefits and offers Start recording.', caption: 'Success' },
        { src: `${mediaRoot}/mobile-fail.jpg`, alt: 'Mobile payment failure explains that payment could not be processed and offers a link to complete payment through Stripe.', caption: 'Payment error' },
      ],
    },
    {
      title: 'Desktop flow',
      body: [
        'The desktop popover uses the same hierarchy and carries the checkout through every entry, validation, processing, failure, and success state.',
      ],
      imageLayout: 'masonry',
      images: [
        {
          src: `${mediaRoot}/desktop.jpg`,
          alt: 'Desktop Pro upgrade places unlimited-recording benefits beside monthly and annual plan choices and card-entry fields.',
          caption: 'Default popover',
        },
        { src: `${mediaRoot}/desktop-filled.jpg`, alt: 'Desktop checkout with card details entered and the Subscribe button enabled.', caption: 'Card details' },
        { src: `${mediaRoot}/desktop-inline-error.jpg`, alt: 'Desktop checkout highlights invalid card details with a pink field border and keeps Subscribe disabled.', caption: 'Inline error' },
        { src: `${mediaRoot}/desktop-processing.jpg`, alt: 'Desktop checkout changes the payment button to Processing while the transaction is underway.', caption: 'Processing' },
        { src: `${mediaRoot}/desktop-fail.jpg`, alt: 'Desktop payment failure explains that payment could not be processed and links to Stripe to complete payment.', caption: 'Payment error' },
        {
          src: `${mediaRoot}/success.jpg`,
          alt: 'Desktop payment confirmation announces the Pro upgrade, lists unlocked benefits in two columns and offers Start recording.',
          caption: 'Success',
        },
      ],
    },
  ],
}
