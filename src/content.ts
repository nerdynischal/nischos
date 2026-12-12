import about from '../content/about.json'
import { loadProjectManifests } from './content/projectManifest'
import { sortProjects } from './content/projectOrdering'
import type { BlogPostSummary, SettingsSection } from './content/types'

export const projects = sortProjects(loadProjectManifests())
export const settingsSections: SettingsSection[] = about
export const DEFAULT_SETTINGS_SECTION_ID = settingsSections[0].id

const summaries = import.meta.glob<BlogPostSummary>('../content/notes/*.md', {
  eager: true, query: '?note-summary', import: 'default',
})

export function sortPosts(items: BlogPostSummary[]) {
  return [...items].sort((a, b) =>
    Number(b.isPinned) - Number(a.isPinned) || b.date.localeCompare(a.date) || a.id.localeCompare(b.id),
  )
}

export const posts = sortPosts(Object.values(summaries))
