// @vitest-environment jsdom
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { expect, it, vi } from 'vitest'
import { projects, posts, settingsSections } from '../content'
import { WindowContent } from './WindowContent'

const reader = vi.hoisted(() => ({ fail: true }))
vi.mock('../features/projects/ProjectWindow', () => ({
  ProjectWindow() {
    if (reader.fail) throw new Error('Project render failed')
    return <p>Project recovered</p>
  },
}))
vi.mock('../features/notes/NotesWindow', () => ({
  NotesWindow: () => <input aria-label="Notes" />,
}))

it('keeps sibling windows mounted through a failure, repeated error and successful retry', async () => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  const host = document.createElement('div')
  const root = createRoot(host, { onCaughtError: vi.fn() })
  const props = { projects, posts, settingsSections,
    onChangeSection: vi.fn(), onOpenBlog: vi.fn(), onOpenProject: vi.fn() }
  const geometry = { x: 0, y: 0, width: 800, height: 600, z: 1 }
  try {
    await act(async () => root.render(<>
      <WindowContent {...props} desktopWindow={{
        ...geometry, id: 'blog', category: 'blog', title: 'Notes',
      }} />
      <WindowContent {...props} desktopWindow={{
        ...geometry, id: 'project', category: 'project', title: projects[0].title, refId: projects[0].id,
      }} />
    </>))
    const notes = host.querySelector('input')!
    expect(notes).toBeTruthy()
    expect(host.querySelector('[role="alert"]')?.textContent).toContain(projects[0].title)
    await act(async () => host.querySelector('button')!.click())
    expect(host.textContent).toContain('Reloading closes all windows')
    reader.fail = false
    await act(async () => host.querySelector('button')!.click())
    expect(host.querySelector('[role="alert"]')).toBeNull()
    expect(host.textContent).toContain('Project recovered')
    expect(host.querySelector('input')).toBe(notes)
  } finally {
    act(() => root.unmount())
    vi.unstubAllGlobals()
  }
})
