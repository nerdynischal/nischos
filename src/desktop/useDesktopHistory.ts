import { useEffectEvent, useLayoutEffect, useRef } from 'react'
import type { DesktopWindow } from '../types'
import { desktopHash, parseDesktopRoute, type DesktopRoute } from './desktopRoute'

export function useDesktopHistory(
  windows: DesktopWindow[],
  activeWindow: DesktopWindow | undefined,
  open: (route: DesktopRoute) => void,
  close: (id: string) => void,
) {
  const hash = desktopHash(activeWindow)
  const previous = useRef('')
  const locationHash = useRef<string | null>(null)

  // Only navigation changes the URL. Dragging and resizing leave history alone.
  useLayoutEffect(() => {
    if (previous.current === hash) return
    previous.current = hash
    const state = { windowIds: windows.map((item) => item.id) }
    const url = location.pathname + location.search + hash
    if (desktopHash(parseDesktopRoute(location.hash) ?? undefined) === hash) {
      history.replaceState(state, '', url)
    } else {
      history.pushState(state, '', url)
    }
    locationHash.current = hash
  }, [hash, windows])

  const restore = useEffectEvent(() => {
    // A single history traversal can dispatch both events.
    if (locationHash.current === location.hash) return
    locationHash.current = location.hash
    const route = parseDesktopRoute(location.hash)
    if (!route && location.hash) return
    const ids = history.state?.windowIds
    for (const item of windows) {
      if (!route || (Array.isArray(ids) && !ids.includes(item.id))) close(item.id)
    }
    if (route) open(route)
  })

  useLayoutEffect(() => {
    const navigate = () => restore()
    navigate()
    window.addEventListener('popstate', navigate)
    window.addEventListener('hashchange', navigate)
    return () => {
      window.removeEventListener('popstate', navigate)
      window.removeEventListener('hashchange', navigate)
    }
  }, [])
}
