import { HardDrive, Moon, Sun } from 'lucide-react'
import { useClock } from '../hooks/useClock'
import { resolveAssetUrl } from '../lib/assetUrl'
import { useTheme } from '../theme/theme-context'
import { getNextTheme } from '../theme/theme'

export function MenuBar({
  activeTitle,
  onOpenAbout,
}: {
  activeTitle?: string
  onOpenAbout: () => void
}) {
  const dateTime = useClock()
  const { resolvedTheme, toggleTheme } = useTheme()
  const nextTheme = getNextTheme(resolvedTheme)
  const toggleLabel = `Switch to ${nextTheme} appearance`

  return (
    <header className="menu-bar">
      <div className="menu-left">
        <button type="button" className="brand-button" aria-label="nischOS — Open About" onClick={onOpenAbout}>
          <img
            className="brand-logo"
            src={resolveAssetUrl('/logo.svg')}
            alt=""
            aria-hidden="true"
          />
          nischOS
        </button>
        {activeTitle ? <span className="active-app-label">{activeTitle}</span> : null}
      </div>
      <div className="menu-status">
        <div
          className="content-status"
          role="img"
          aria-label="Content loaded locally"
          title="Content loaded locally"
        >
          <HardDrive
            className="content-status-icon"
            strokeWidth={1.7}
            absoluteStrokeWidth
            aria-hidden="true"
          />
        </div>
        <button
          type="button"
          className="theme-toggle"
          aria-label={toggleLabel}
          title={toggleLabel}
          onClick={toggleTheme}
        >
          {nextTheme === 'light' ? (
            <Sun strokeWidth={1.7} absoluteStrokeWidth aria-hidden="true" />
          ) : (
            <Moon strokeWidth={1.7} absoluteStrokeWidth aria-hidden="true" />
          )}
        </button>
        <span>London, UK</span>
        <time dateTime={dateTime.time}>
          <span className="menu-date">{dateTime.date}</span>
          <span className="menu-clock">{dateTime.time}</span>
        </time>
      </div>
    </header>
  )
}
