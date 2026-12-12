import { lazy, Suspense, useState } from 'react'
import type { BlogPostSummary, Project, SettingsSection } from '../content/types'
import { EmptyState } from '../components/EmptyState'
import { WindowErrorBoundary } from './WindowErrorBoundary'
import { WindowSkeleton } from './WindowSkeleton'
import { legacyProjectSummaries as legacyProjects } from '../content/legacyProjectSummaries'
import type { DesktopWindow } from '../types'

// React.lazy caches rejections. Give each new attempt fresh lazy wrappers
// while keeping successfully imported modules in the browser cache.
function createReaders() {
  return {
    NotesWindow: lazy(() =>
      import('../features/notes/NotesWindow').then((module) => ({ default: module.NotesWindow })),
    ),
    ProjectWindow: lazy(() =>
      import('../features/projects/ProjectWindow').then((module) => ({ default: module.ProjectWindow })),
    ),
    AboutWindow: lazy(() =>
      import('../features/about/AboutWindow').then((module) => ({ default: module.AboutWindow })),
    ),
    LegacyWorkWindow: lazy(() =>
      import('../features/projects/LegacyWorkWindow').then((module) => ({ default: module.LegacyWorkWindow })),
    ),
    LegacyCaseStudyWindow: lazy(() =>
      import('../features/projects/LegacyCaseStudyWindow').then((module) => ({ default: module.LegacyCaseStudyWindow })),
    ),
  }
}

type WindowContentProps = {
  desktopWindow: DesktopWindow
  projects: Project[]
  posts: BlogPostSummary[]
  onOpenBlog: (postId?: string) => void
  onOpenProject: (projectId: string) => void
  isMobile?: boolean
  loading?: boolean
  onChangeSection: (sectionId?: string) => void
  settingsSections: SettingsSection[]
}

export function WindowContent(props: WindowContentProps) {
  return (
    <WindowErrorBoundary title={props.desktopWindow.title}>
      <WindowAttempt {...props} />
    </WindowErrorBoundary>
  )
}

function WindowAttempt(props: WindowContentProps) {
  const [readers] = useState(createReaders)
  return (
    <Suspense fallback={<WindowSkeleton key={props.desktopWindow.id} {...props} />}>
      <WindowReader {...props} readers={readers} />
    </Suspense>
  )
}

function WindowReader({
  readers: { NotesWindow, ProjectWindow, AboutWindow, LegacyWorkWindow, LegacyCaseStudyWindow },
  desktopWindow,
  projects,
  posts,
  onOpenBlog,
  onOpenProject,
  isMobile,
  loading,
  onChangeSection,
  settingsSections,
}: WindowContentProps & { readers: ReturnType<typeof createReaders> }) {
  const { category, refId } = desktopWindow
  function unavailable() {
    return loading
      ? <WindowSkeleton desktopWindow={desktopWindow} projects={projects} posts={posts} settingsSections={settingsSections} />
      : <EmptyState title="Content unavailable" body="Check the link or try again later." />
  }

  if (category === 'folder') {
    return <LegacyWorkWindow projects={legacyProjects} onOpenProject={onOpenProject} />
  }

  if (category === 'project') {
    const project = projects.find((item) => item.id === refId)
    if (!project) return unavailable()
    if (legacyProjects.some((item) => item.id === project.id)) {
      return <LegacyCaseStudyWindow projectId={project.id} />
    }
    return (
      <ProjectWindow
        project={project}
        hasLinkedPost={Boolean(project.postId && posts.some((post) => post.id === project.postId))}
        onOpenBlog={onOpenBlog}
      />
    )
  }

  if (category === 'blog') {
    if (refId && !posts.some((item) => item.id === refId)) return unavailable()
    return (
      <NotesWindow
        isMobile={isMobile}
        posts={posts}
        selectedPostId={desktopWindow.refId}
        onSelectPost={onOpenBlog}
      />
    )
  }

  if (refId && !settingsSections.some((item) => item.id === refId)) return unavailable()
  return (
    <AboutWindow
      activeSection={desktopWindow.refId}
      onChangeSection={onChangeSection}
      settingsSections={settingsSections}
    />
  )
}
