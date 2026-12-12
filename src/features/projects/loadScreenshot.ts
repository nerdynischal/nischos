import { responsiveImage } from '../../lib/responsiveImage'

export const screenshotSizes = '(max-width: 760px) calc(100vw - 48px), 1040px'

export function loadScreenshot(source: string) {
  const image = new Image()
  const attributes = responsiveImage(source, screenshotSizes)
  image.decoding = 'async'
  if (attributes.sizes) image.sizes = attributes.sizes
  if (attributes.srcSet) image.srcset = attributes.srcSet
  image.src = attributes.src
  return image
}
