import {
  projects as fallbackProjects,
  settingsSections as fallbackSettingsSections,
} from '../content'
import { sortProjects } from '../content/projectOrdering'
import type {
  BlogPostSummary,
  Project,
  SettingsSection,
  SettingsToolGroup,
} from '../content/types'
import type { Database } from './database.types'
import { externalUrl } from './externalUrl'

type ProjectTableRow = Database['public']['Tables']['projects']['Row']

type ProjectRow = Omit<ProjectTableRow, 'created_at'>

const projectModelFallbacks = new Map(
  fallbackProjects.map((project) => [project.id, project.model]),
)

type BlogPostTableRow = Database['public']['Tables']['blog_posts']['Row']

type BlogPostRow = Omit<BlogPostTableRow, 'created_at'>

type SettingsSectionTableRow = Database['public']['Tables']['settings_sections']['Row']

export type SettingsSectionRow = Omit<
  SettingsSectionTableRow,
  'created_at' | 'details' | 'sort_order'
> & {
  details: unknown
}

export function mapProject(row: ProjectRow): Project {
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle ?? 'An experiment from the desktop.',
    iconTone: row.icon_tone ?? 'graphite',
    thumbnail: row.thumbnail ?? undefined,
    type: row.type ?? 'experiment',
    model: row.model ?? projectModelFallbacks.get(row.id) ?? 'Not specified',
    sortOrder: row.sort_order,
    dockOrder: row.dock_order ?? undefined,
    story: row.story ?? '',
    screenshots: row.screenshots ?? [],
    demoUrl: externalUrl(row.demo_url),
    sourceUrl: externalUrl(row.source_url),
    postId: row.post_id ?? undefined,
  }
}

export function mergeProjects(
  remoteProjects: Project[],
  localProjects: Project[] = fallbackProjects,
): Project[] {
  const remoteProjectsById = new Map(
    remoteProjects.map((project) => [project.id, project]),
  )
  const localProjectIds = new Set(localProjects.map((project) => project.id))

  return sortProjects([
    ...localProjects.map((project) => remoteProjectsById.get(project.id) ?? project),
    ...remoteProjects.filter((project) => !localProjectIds.has(project.id)),
  ])
}

export function mergeSettingsSections(
  remoteSections: SettingsSection[],
  localSections: SettingsSection[] = fallbackSettingsSections,
): SettingsSection[] {
  const remoteSectionsById = new Map(
    remoteSections.map((section) => [section.id, section]),
  )
  const localSectionIds = new Set(localSections.map((section) => section.id))

  return [
    ...localSections.map((section) => {
      const remoteSection = remoteSectionsById.get(section.id)
      if (!remoteSection) return section

      return {
        ...section,
        ...remoteSection,
        displayTitle: remoteSection.displayTitle ?? section.displayTitle,
        displaySubtitle: remoteSection.displaySubtitle ?? section.displaySubtitle,
        details: mergeSettingsDetails(section.id, remoteSection.details, section.details),
        toolGroups: remoteSection.toolGroups?.length
          ? remoteSection.toolGroups
          : section.toolGroups,
      }
    }),
    ...remoteSections.filter((section) => !localSectionIds.has(section.id)),
  ]
}

function mergeSettingsDetails(
  sectionId: string,
  remoteDetails: SettingsSection['details'],
  localDetails: SettingsSection['details'],
) {
  if (!remoteDetails?.length) return localDetails

  const localDetailsByLabel = new Map(
    localDetails?.map((detail) => [detail.label, detail]),
  )

  return remoteDetails.flatMap((detail) => {
    const localDetail = localDetailsByLabel.get(detail.label)
    // Older databases may still serve the original contact test rows.
    const value = detail.value.trim().toLowerCase()
    if (sectionId === 'contact' && (!value || value === 'placeholder' ||
      (detail.label === 'Email' && value === 'test@example.test') ||
      (detail.label === 'LinkedIn' && value === 'linkedin.com') ||
      (detail.label === 'GitHub' && value === 'github.com'))) {
      return localDetail ?? []
    }
    if (!localDetail) return detail
    if (value === 'placeholder') return localDetail

    return {
      ...localDetail,
      ...detail,
      href: detail.href ?? localDetail.href,
    }
  })
}

export function mapSettingsSection(row: SettingsSectionRow): SettingsSection {
  return {
    id: row.id,
    label: row.label,
    displayTitle: row.display_title ?? undefined,
    displaySubtitle: row.display_subtitle ?? undefined,
    body: row.body ?? '',
    details: mapSettingsDetails(row.details),
    toolGroups: mapSettingsToolGroups(row.details),
    items: row.items ?? [],
  }
}

export function mapPostSummary(row: Omit<BlogPostRow, 'content_markdown'>): BlogPostSummary {
  return {
    id: row.id,
    title: row.title,
    date: row.date,
    folder: row.folder ?? 'Notes',
    isPinned: row.is_pinned,
  }
}

export function sortPosts<T extends Pick<BlogPostSummary, 'isPinned' | 'date'>>(posts: T[]): T[] {
  return [...posts].sort((left, right) => {
    if (left.isPinned !== right.isPinned) return left.isPinned ? -1 : 1
    return right.date.localeCompare(left.date)
  })
}

export function mapSettingsDetails(details: unknown) {
  if (!Array.isArray(details)) return []

  return details.flatMap((item) => {
    if (!isRecord(item)) return []
    if (typeof item.label !== 'string' || typeof item.value !== 'string') return []
    return [
      {
        label: item.label,
        value: item.value,
        href: externalUrl(item.href),
      },
    ]
  })
}

export function mapSettingsToolGroups(details: unknown): SettingsToolGroup[] {
  if (!Array.isArray(details)) return []

  return details.flatMap((group) => {
    if (
      !isRecord(group) ||
      typeof group.id !== 'string' ||
      typeof group.label !== 'string' ||
      !Array.isArray(group.tools)
    ) {
      return []
    }

    const tools = group.tools.flatMap((tool) => {
      if (
        !isRecord(tool) ||
        typeof tool.title !== 'string' ||
        typeof tool.description !== 'string' ||
        typeof tool.icon !== 'string'
      ) {
        return []
      }

      return [
        {
          title: tool.title,
          description: tool.description,
          icon: tool.icon,
          url: externalUrl(tool.url),
        },
      ]
    })

    return tools.length ? [{ id: group.id, label: group.label, tools }] : []
  })
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}
