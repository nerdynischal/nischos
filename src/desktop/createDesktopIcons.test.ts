import { describe, expect, it } from 'vitest'
import type { Project } from '../content/types'
import { getProjectWindowId, LEGACY_WORK_APP, SYSTEM_APPS } from './appRegistry'
import { createDesktopIcons, shortcutsFit } from './createDesktopIcons'

const project: Project = {
  id: 'project',
  title: 'Project',
  subtitle: '',
  iconTone: 'graphite',
  type: 'experiment',
  model: 'GPT-5.6 Sol',
  sortOrder: 10,
  story: '',
  screenshots: [],
}

describe('desktop app registry', () => {
  it('uses project sort order for desktop placement', () => {
    const laterProject = { ...project, id: 'later', sortOrder: 20 }
    const earlierProject = { ...project, id: 'earlier', sortOrder: 10 }

    expect(
      createDesktopIcons([laterProject, earlierProject])
        .filter((icon) => icon.category === 'project')
        .map((icon) => icon.id),
    ).toEqual(['earlier', 'later'])
  })

  it('uses the shared system-app definitions for desktop icons', () => {
    const icons = createDesktopIcons([project])

    expect(icons.slice(1)).toEqual([
      LEGACY_WORK_APP,
      ...SYSTEM_APPS.map((app) => ({ id: app.category, ...app })),
    ])
  })

  it('presents the Notes app with the graphite tone', () => {
    expect(SYSTEM_APPS.find((app) => app.category === 'blog')).toMatchObject({
      label: 'Notes',
      tone: 'graphite',
    })
  })

  it('creates stable project window IDs', () => {
    expect(getProjectWindowId('keyform')).toBe('project:keyform')
  })
})

describe('desktop shortcut layout', () => {
  const icons = createDesktopIcons(Array.from({ length: 7 }, (_, index) => ({
    ...project, id: String(index), sortOrder: index,
  })))
  const sizes = icons.map(() => ({ offsetWidth: 98, offsetHeight: 114 }))

  it('keeps the spaced desktop layout where it fits', () => {
    expect(shortcutsFit(icons, sizes, 1440, 860, 748)).toBe(true)
    expect(shortcutsFit(icons, sizes, 1024, 728, 616)).toBe(true)
  })

  it('uses the grid on short screens and for overlapping buttons', () => {
    expect(shortcutsFit(icons, sizes, 844, 350, 238)).toBe(false)
    expect(shortcutsFit(icons, sizes, 768, 560, 448)).toBe(false)
  })

  it('allows for wrapped titles, menu clearance and reserved dock space', () => {
    const wrapped = sizes.map((size) => ({ ...size, offsetHeight: 145 }))
    expect(shortcutsFit(icons, wrapped, 1024, 728, 616)).toBe(false)
    expect(shortcutsFit([{ ...icons[0], y: 5 }], sizes, 1440, 860, 748)).toBe(false)
    expect(shortcutsFit([{ ...icons[0], y: 85 }], sizes, 1440, 860, 748)).toBe(false)
  })

  it('uses the grid when new projects outgrow the arranged positions', () => {
    const expanded = createDesktopIcons(Array.from({ length: 9 }, (_, index) => ({
      ...project, id: String(index), sortOrder: index,
    })))
    expect(shortcutsFit(expanded, expanded.map(() => sizes[0]), 1920, 1040, 928)).toBe(false)
  })
})
