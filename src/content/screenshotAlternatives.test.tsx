import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import alternatives from '../../content/screenshot-alternatives.json'
import { loadProjectManifests } from './projectManifest'
import { getScreenshotAlternative } from './screenshotAlternatives'
import { ProjectWindow } from '../features/projects/ProjectWindow'

const projects = loadProjectManifests()
const project = projects.find(({ id }) => id === 'keyform')!

describe('screenshot alternatives', () => {
  it('keeps authored descriptions in sync with published screenshots', () => {
    expect(new Set(Object.keys(alternatives))).toEqual(new Set(projects.flatMap(item => item.screenshots)))
    for (const description of Object.values(alternatives)) expect(description.trim()).not.toBe('')
  })

  it('keeps descriptions attached to assets when the gallery order changes', () => {
    const reordered = { ...project, screenshots: [...project.screenshots].reverse() }
    const markup = renderToStaticMarkup(
      <ProjectWindow project={reordered} hasLinkedPost={false} onOpenBlog={() => {}} />,
    )
    expect(markup).toContain('alt="Keyform: Keyform in Windows mode, showing Windows and Alt key legends on the interactive keyboard."')
    expect(markup).toContain('Show screenshot 1: Keyform in Windows mode')
    expect(markup).not.toContain('Keyform windows')
    expect(markup).toContain('aria-hidden="true"')
    expect(markup).toContain('alt=""')
  })

  it('resolves local Still descriptions with query strings', () => {
    const still = projects.find(item => item.id === 'still')!
    expect(still.screenshots).toHaveLength(3)
    for (const image of still.screenshots) {
      expect(getScreenshotAlternative(still, image + '?v=2')).toBe(getScreenshotAlternative(still, image))
    }
  })

  it('uses project purpose for unreviewed remote assets without guessing from filenames or positions', () => {
    const description = getScreenshotAlternative(project, 'https://example.com/keyform-mac.jpg')
    expect(description).toBe(`Interface preview. ${project.story}`)
    expect(description).not.toContain('Mac mode')
    expect(getScreenshotAlternative(project, 'An authored text-only preview')).toBe('An authored text-only preview')
  })
})
