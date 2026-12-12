import alternatives from '../../content/screenshot-alternatives.json'
import type { Project } from './types'

const descriptions: Record<string, string> = { ...alternatives }
export function getScreenshotAlternative(project: Project, source: string): string {
  if (!/^(?:https?:\/\/|\/)/.test(source)) return source
  const description = descriptions[source.split(/[?#]/)[0]]
  // Unreviewed remote assets get project purpose, without inventing visual details.
  return description ?? `Interface preview. ${project.story || project.subtitle}`
}
