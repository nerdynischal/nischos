// @vitest-environment jsdom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { DesktopExperience } from './DesktopExperience'
import { ThemeContext } from '../theme/theme-context'

vi.mock('../hooks/usePortfolioContent', async () => {
  const { projects, posts, settingsSections } = await import('../content')
  return { usePortfolioContent: () => ({
    projects, posts, settingsSections, supabaseStatus: 'connected',
  }) }
})
vi.mock('../windows/WindowContent', () => ({
  WindowContent: ({ onOpenProject }: { onOpenProject: (id: string) => void }) => (
    <><button onClick={() => onOpenProject('auto-gmail')}>Open case study</button>
      <a href="#reader">Reader action</a></>
  ),
}))

let container: HTMLDivElement
let root: Root
let mobile: boolean
let mediaListeners: Set<() => void>

beforeEach(() => {
  history.replaceState(null, '', '/')
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.stubGlobal('scrollTo', vi.fn())
  mobile = false
  mediaListeners = new Set()
  vi.stubGlobal('matchMedia', vi.fn((query: string) => ({
    get matches() { return query === '(max-width: 760px)' && mobile },
    addEventListener: (_: string, listener: () => void) => mediaListeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => mediaListeners.delete(listener),
  })))
  // jsdom has no layout. Focusability/inert and actual clipping are also checked in-browser.
  const rect = new DOMRect(0, 0, 100, 40)
  vi.spyOn(HTMLElement.prototype, 'getClientRects').mockReturnValue(
    Object.assign([rect], { item: (index: number) => index === 0 ? rect : null }),
  )
  container = document.createElement('div')
  document.body.append(container)
  root = createRoot(container)
  act(() => root.render(
    <ThemeContext value={{ resolvedTheme: 'dark', toggleTheme: vi.fn() }}>
      <DesktopExperience isEntering={false} isPreparing={false} />
    </ThemeContext>,
  ))
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

function element(selector: string) {
  const result = container.querySelector<HTMLElement>(selector)
  if (!result) throw new Error(`Missing ${selector}`)
  return result
}
function activate(selector: string, focus = true) {
  const target = element(selector)
  act(() => {
    if (focus) target.focus()
    target.click()
  })
  return target
}
function windowTitle(id: string) {
  return element(`[data-window-id="${id}"] [data-window-focus-target]`)
}
function resizeMobile() {
  act(() => {
    mobile = true
    mediaListeners.forEach((listener) => listener())
  })
}

it('moves focus into windows opened from either launcher and restores their opener', () => {
  for (const launcher of ['.desktop-icons', '.dock']) {
    const opener = activate(`${launcher} [aria-label="Open Notes"]`)
    expect(document.activeElement).toBe(windowTitle('blog'))
    activate('[aria-label="Close Notes"]')
    expect(document.activeElement).toBe(opener)
  }
})

it('remembers pointer invokers even when the browser does not focus a clicked button', () => {
  const opener = activate('.desktop-icons [aria-label="Open Notes"]', false)
  expect(document.activeElement).toBe(windowTitle('blog'))
  activate('[aria-label="Close Notes"]')
  expect(document.activeElement).toBe(opener)
})

it('explicit dock switching enters the window but ordinary control focus is preserved', () => {
  activate('.dock [aria-label="Open Notes"]')
  activate('.dock [aria-label="Open About"]')
  activate('.dock [aria-label="Focus Notes"]')
  expect(document.activeElement).toBe(windowTitle('blog'))
  const link = element('[data-window-id="settings"] a')
  act(() => link.focus())
  expect(document.activeElement).toBe(link)
  expect(element('[data-window-id="settings"]').classList.contains('is-active')).toBe(true)
  expect(element('[data-window-id="blog"]').hasAttribute('inert')).toBe(false)
})

it('makes covered mobile controls inert while leaving the dock available', () => {
  resizeMobile()
  activate('.desktop-icons [aria-label="Open Notes"]')
  activate('.dock [aria-label="Open About"]')
  expect(element('.desktop-icons').hasAttribute('inert')).toBe(true)
  expect(element('[data-window-id="blog"]').hasAttribute('inert')).toBe(true)
  expect(element('[data-window-id="settings"]').hasAttribute('inert')).toBe(false)
  expect(element('.dock').closest('[inert]')).toBeNull()
  activate('.dock [aria-label="Focus Notes"]')
  expect(document.activeElement).toBe(windowTitle('blog'))
  expect(element('[data-window-id="blog"]').hasAttribute('inert')).toBe(false)
})

it('reactivates the invoking window before restoring its control on mobile', () => {
  resizeMobile()
  activate('.dock [aria-label="Open Selected Work"]')
  const opener = activate('[data-window-id="selected-work"] .window-body button')
  expect(document.activeElement).toBe(windowTitle('project:auto-gmail'))
  activate('[aria-label="Close Auto Gmail"]')
  expect(document.activeElement).toBe(opener)
  expect(element('[data-window-id="selected-work"]').hasAttribute('inert')).toBe(false)
})

it('uses a surviving window when the original opener has been removed', () => {
  activate('.dock [aria-label="Open Selected Work"]')
  activate('[data-window-id="selected-work"] .window-body button')
  activate('[aria-label="Close Selected Work"]')
  activate('.dock [aria-label="Open Notes"]')
  activate('[aria-label="Close Auto Gmail"]')
  expect(document.activeElement).toBe(windowTitle('blog'))
})

it('does not restore focus to a desktop shortcut covered by another window', () => {
  activate('.desktop-icons [aria-label="Open Notes"]')
  activate('.dock [aria-label="Open About"]')
  activate('[aria-label="Close Notes"]')
  expect(document.activeElement).toBe(windowTitle('settings'))
})

it('moves focus out of newly inert content when changing to the mobile layout', () => {
  activate('.desktop-icons [aria-label="Open Notes"]')
  act(() => element('.desktop-icons [aria-label="Open About"]').focus())
  resizeMobile()
  expect(document.activeElement).toBe(windowTitle('blog'))
})


it('focuses the desktop when entering without an animation', () => {
  expect(document.activeElement).toBe(element('main.desktop'))
  expect(element('main.desktop').hasAttribute('inert')).toBe(false)
})

it('skips to desktop shortcuts when no window is open', () => {
  const link = element('.desktop-skip-link')
  expect(link.getAttribute('href')).toBe('#desktop-shortcuts')
  expect(link.textContent).toBe('Skip to desktop shortcuts')
  activate('.desktop-skip-link')
  expect(document.activeElement).toBe(element('#desktop-shortcuts'))
  expect(element('#desktop-shortcuts button').tabIndex).toBe(0)
  expect(element('main').getAttribute('aria-labelledby')).toBe('desktop-heading')
  expect(element('#desktop-heading').tagName).toBe('H1')
})

it('keeps the skip destination current through opening, switching and closing windows', () => {
  activate('.dock [aria-label="Open Notes"]')
  activate('.dock [aria-label="Open About"]')
  expect(element('[data-window-id="settings"]').getAttribute('aria-label')).toBe('About')
  expect(element('.window-settings .window-title-desktop').textContent).toBe('About')
  expect(element('.desktop-skip-link').textContent).toBe('Skip to active window: About')
  activate('.desktop-skip-link')
  expect(document.activeElement).toBe(windowTitle('settings'))
  resizeMobile()
  activate('.dock [aria-label="Focus Notes"]')
  activate('.desktop-skip-link')
  expect(document.activeElement).toBe(windowTitle('blog'))
  expect(document.activeElement?.closest('[inert]')).toBeNull()
  expect(container.querySelectorAll('#active-window-title')).toHaveLength(1)
  activate('[aria-label="Close Notes"]')
  activate('.desktop-skip-link')
  expect(document.activeElement).toBe(windowTitle('settings'))
  activate('[aria-label="Close About"]')
  activate('.desktop-skip-link')
  expect(document.activeElement).toBe(element('#desktop-shortcuts'))
})

it('follows browser history without duplicate entries or losing an earlier window', () => {
  activate('.desktop-icons [aria-label="Open Notes"]')
  const notes = element('[data-window-id="blog"]')
  expect(location.hash).toBe('#/notes')
  const state = history.state
  activate('.dock [aria-label="Open About"]')
  expect(location.hash).toBe('#/about')
  const push = vi.spyOn(history, 'pushState')
  act(() => {
    history.replaceState(state, '', '/#/notes')
    window.dispatchEvent(new PopStateEvent('popstate', { state }))
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  })
  expect(element('[data-window-id="blog"]')).toBe(notes)
  expect(container.querySelector('[data-window-id="settings"]')).toBeNull()
  expect(document.activeElement).toBe(windowTitle('blog'))
  expect(push).not.toHaveBeenCalled()
  activate('[aria-label="Close Notes"]')
  expect(location.hash).toBe('')
})

it('updates the address when switching windows and ignores repeated activation', () => {
  activate('.dock [aria-label="Open Notes"]')
  activate('.dock [aria-label="Open Selected Work"]')
  expect(location.hash).toBe('#/selected-work')
  activate('[data-window-id="selected-work"] .window-body button')
  expect(location.hash).toBe('#/projects/auto-gmail')
  activate('.dock [aria-label="Focus Notes"]')
  expect(location.hash).toBe('#/notes')
  const push = vi.spyOn(history, 'pushState')
  activate('.dock [aria-label="Focus Notes"]')
  expect(push).not.toHaveBeenCalled()
})
