import { useEffect, useState } from 'react'
import { responsiveImage } from '../../lib/responsiveImage'
import { loadScreenshot, screenshotSizes } from './loadScreenshot'

export function ScreenshotImage({ source, alt, direction, onError }: {
  source: string
  alt: string
  direction: 'next' | 'previous'
  onError: (source: string) => void
}) {
  const [frame, setFrame] = useState({ source, alt, previous: '', direction })

  useEffect(() => {
    if (source === frame.source) return
    let cancelled = false
    const image = loadScreenshot(source)
    image.decode().then(() => {
      if (cancelled) return
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      setFrame((current) => ({ source, alt, previous: reduceMotion ? '' : current.source, direction }))
    }).catch(() => {
      if (!cancelled) onError(source)
    })
    return () => { cancelled = true }
  }, [source, alt, frame.source, direction, onError])

  return (
    <>
      <img
        key={frame.source}
        className={frame.previous ? `screenshot-incoming slide-${frame.direction}` : undefined}
        {...responsiveImage(frame.source, screenshotSizes)}
        alt={frame.source === source ? alt : frame.alt}
        loading="lazy"
        decoding="async"
        onError={() => onError(frame.source)}
      />
      {frame.previous && (
        <img
          key={`${frame.previous}-${frame.source}`}
          className={`screenshot-outgoing slide-${frame.direction}`}
          {...responsiveImage(frame.previous, screenshotSizes)}
          alt=""
          aria-hidden="true"
          onAnimationEnd={() => setFrame((current) => ({ ...current, previous: '' }))}
        />
      )}
    </>
  )
}
