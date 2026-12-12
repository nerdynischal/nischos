import { expect, it } from 'vitest'
import { desktopHash, parseDesktopRoute } from './desktopRoute'

it.each([
  '#/projects/workout-board', '#/projects/auto-gmail', '#/selected-work',
  '#/notes', '#/notes/welcome-to-nischos', '#/about', '#/about/contact',
])('round-trips %s', (hash) => {
  expect(desktopHash(parseDesktopRoute(hash)!)).toBe(hash)
})

it('encodes each content ID as one segment', () => {
  const route = { category: 'blog', refId: 'one / two #3?' } as const
  expect(desktopHash(route)).toBe('#/notes/one%20%2F%20two%20%233%3F')
  expect(parseDesktopRoute(desktopHash(route))).toEqual(route)
})

it.each(['', '#desktop-shortcuts', '#/projects', '#/notes/a/b', '#/about/%zz', '#/unknown'])(
  'ignores unsupported or malformed fragments (%s)', (hash) => {
    expect(parseDesktopRoute(hash)).toBeNull()
  },
)
