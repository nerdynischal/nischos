import { sortProjects } from '../content/projectOrdering'
import type { Project } from '../content/types'
import type { DesktopIcon } from '../types'
import { LEGACY_WORK_APP, SYSTEM_APPS } from './appRegistry'

const PROJECT_POSITIONS: ReadonlyArray<readonly [number, number]> = [
  [11, 17],
  [28, 12],
  [48, 16],
  [18, 34],
  [36, 29],
  [13, 55],
  [31, 50],
  [51, 47],
]

export function createDesktopIcons(projects: Project[]): DesktopIcon[] {
  return [
    ...sortProjects(projects).map((project, index) => {
      const position = PROJECT_POSITIONS[index]
      return {
        id: project.id,
        label: project.title,
        category: 'project' as const,
        tone: project.iconTone,
        thumbnail: project.thumbnail,
        x: position?.[0],
        y: position?.[1],
      }
    }),
    LEGACY_WORK_APP,
    ...SYSTEM_APPS.map((app) => ({ id: app.category, ...app })),
  ]
}

// Check the intended positions even when the buttons are currently in a grid.
export function shortcutsFit(
  icons: DesktopIcon[],
  sizes: readonly { offsetWidth: number; offsetHeight: number }[],
  width: number,
  height: number,
  availableHeight: number,
) {
  const gap = 6 // Leave room for focus outlines.
  const placed: { x: number; y: number; width: number; height: number }[] = []
  return icons.every((icon, index) => {
    if (icon.x === undefined || icon.y === undefined) return false
    const { offsetWidth: w, offsetHeight: h } = sizes[index]
    const x = width * icon.x / 100
    const y = height * icon.y / 100
    if (x - w / 2 < gap || x + w / 2 > width - gap ||
        y - h / 2 < gap || y + h / 2 > availableHeight - gap) return false
    if (placed.some((other) =>
      Math.abs(x - other.x) < (w + other.width) / 2 + gap &&
      Math.abs(y - other.y) < (h + other.height) / 2 + gap
    )) return false
    placed.push({ x, y, width: w, height: h })
    return true
  })
}
