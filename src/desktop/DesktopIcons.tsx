import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import type { DesktopIcon } from '../types'
import { shortcutsFit } from './createDesktopIcons'
import { IconArtwork } from './IconArtwork'

export function DesktopIcons({
  icons,
  onOpenIcon,
  isCovered = false,
  inert = false,
}: {
  icons: DesktopIcon[]
  onOpenIcon: (icon: DesktopIcon) => void
  isCovered?: boolean
  inert?: boolean
}) {
  const shortcuts = useRef<HTMLElement>(null)
  const [grid, setGrid] = useState(true)

  useLayoutEffect(() => {
    const area = shortcuts.current!
    const desktop = area.parentElement!
    const workspace = desktop.querySelector<HTMLElement>('.window-layer')
    if (!workspace || typeof ResizeObserver === 'undefined' ||
        icons.some((icon) => icon.x === undefined || icon.y === undefined)) {
      setGrid(true)
      return
    }

    const buttons = Array.from(area.querySelectorAll('button'))
    const measure = () => {
      // Use the desktop's dimensions so grid scrolling cannot affect the decision.
      setGrid(!shortcutsFit(icons, buttons, desktop.clientWidth,
        desktop.clientHeight - area.offsetTop, workspace.clientHeight))
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(workspace)
    buttons.forEach((button) => observer.observe(button))
    return () => observer.disconnect()
  }, [icons])

  return (
    <section
      ref={shortcuts}
      data-grid={grid}
      id="desktop-shortcuts"
      tabIndex={-1}
      className="desktop-icons"
      aria-label="Desktop icons"
      inert={inert}
    >
      {icons.map((icon) => (
        <button
          key={icon.id}
          type="button"
          tabIndex={isCovered ? -1 : undefined}
          className={`desktop-icon tone-${icon.tone}`}
          style={grid ? undefined : { '--icon-x': `${icon.x}%`, '--icon-y': `${icon.y}%` } as CSSProperties}
          onClick={() => onOpenIcon(icon)}
          aria-label={`Open ${icon.label}`}
        >
          <span className="icon-glyph" aria-hidden="true">
            <IconArtwork artworkId={icon.id} thumbnail={icon.thumbnail} variant={icon.category} />
          </span>
          <span className="icon-label">{icon.label}</span>
        </button>
      ))}
    </section>
  )
}
