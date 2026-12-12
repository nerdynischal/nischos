import type { DesktopWindow } from '../types'

export type DesktopRoute =
  | { category: 'project'; refId: string }
  | { category: 'blog' | 'settings'; refId?: string }
  | { category: 'folder' }

export function parseDesktopRoute(hash: string): DesktopRoute | null {
  if (hash === '#/selected-work') return { category: 'folder' }
  const match = /^#\/(projects|notes|about)(?:\/([^/]+))?$/.exec(hash)
  if (!match) return null
  try {
    const refId = match[2] ? decodeURIComponent(match[2]) : undefined
    if (match[1] === 'projects') return refId ? { category: 'project', refId } : null
    return { category: match[1] === 'notes' ? 'blog' : 'settings', refId }
  } catch {
    return null
  }
}

export function desktopHash(item?: Pick<DesktopWindow, 'category' | 'refId'>) {
  if (!item) return ''
  const suffix = item.refId ? '/' + encodeURIComponent(item.refId) : ''
  switch (item.category) {
    case 'folder': return '#/selected-work'
    case 'project': return '#/projects' + suffix
    case 'blog': return '#/notes' + suffix
    case 'settings': return '#/about' + suffix
  }
}
