import { describe, expect, it } from 'vitest'
import { loadPostContent } from './features/notes/postContentCache'
import { DEFAULT_SETTINGS_SECTION_ID, posts, projects, settingsSections, sortPosts } from './content'

describe('published content', () => {
  it('preserves previously shared project links', () => {
    expect(projects.map(project => project.id)).toEqual(expect.arrayContaining([
      'workout-board', 'still', 'keyform', 'my-toolkit', 'maneki-neko-catalog',
      'run-visualiser', 'pricewatch',
    ]))
  })

  it('records a model for every project', () => {
    for (const project of projects) expect(project.model.trim()).not.toBe('')
  })

  it('keeps the Workout Board category', () => {
    expect(projects.find((project) => project.id === 'workout-board')).toMatchObject({
      type: 'Fitness',
    })
  })

  it('does not expose placeholder contact information or example links', () => {
    const serializedContent = JSON.stringify({ posts, projects, settingsSections })

    expect(serializedContent).not.toContain('@example.test')
    expect(serializedContent).not.toContain('hello@example.com')
    expect(serializedContent).not.toContain('https://example.com')
  })

  it('keeps the shared welcome link and lazy-loads every published body', async () => {
    expect(posts.find(post => post.id === 'welcome-to-nischos')).toBeDefined()
    for (const post of posts) {
      expect(post).not.toHaveProperty('contentMarkdown')
      const body = await loadPostContent(post.id)
      expect(body.trim()).not.toBe('')
      expect(body).not.toMatch(/^---\r?\ntitle:/)
    }
  })

  it('resolves every linked note', () => {
    for (const project of projects) {
      if (project.postId) expect(posts.some(post => post.id === project.postId)).toBe(true)
    }
  })

  it('keeps a truthful local About section', () => {
    expect(settingsSections.map((section) => section.id)).toEqual([
      'about',
      'values',
      'hobbies',
      'tools',
      'contact',
    ])
    expect(DEFAULT_SETTINGS_SECTION_ID).toBe('about')
    expect(settingsSections[0]).toMatchObject({
      id: 'about',
      displayTitle: 'Nischal',
      displaySubtitle: 'Designer',
    })
  })

  it('keeps the complete toolkit grouped by status', () => {
    const toolkit = settingsSections.find((section) => section.id === 'tools')

    expect(toolkit?.toolGroups?.map((group) => group.id)).toEqual([
      'main',
      'exploring',
      'watchlist',
      'obsolete',
    ])
    expect(toolkit?.toolGroups?.flatMap((group) => group.tools)).toHaveLength(17)
  })

  it('shows the public email and GitHub profile without an empty LinkedIn row', () => {
    const contact = settingsSections.find((section) => section.id === 'contact')

    expect(contact).toMatchObject({
      displaySubtitle: 'Get in touch',
      details: [
        { label: 'Email', value: 'nischal.design@gmail.com' },
        {
          label: 'GitHub',
          value: 'github.com/nerdynischal',
          href: 'https://github.com/nerdynischal',
        },
      ],
    })
  })
})

it('orders pinned notes first, then newest first with stable ties', () => {
  const base = { title: 'Note', date: '2026-12-12', isPinned: false, folder: 'Notes' }
  const items = [
    { ...base, id: 'b' }, { ...base, id: 'a' },
    { ...base, id: 'old', date: '2025-01-01' },
    { ...base, id: 'pin', date: '2024-01-01', isPinned: true },
  ]
  expect(sortPosts(items).map(item => item.id)).toEqual(['pin', 'a', 'b', 'old'])
})

it('rejects unknown note IDs', async () => {
  await expect(loadPostContent('../unknown')).rejects.toThrow('Note not found')
})

it('keeps About links unique and stable', () => {
  const ids = settingsSections.map(section => section.id)
  expect(new Set(ids).size).toBe(ids.length)
  expect(ids.every(id => /^[a-z0-9-]+$/.test(id))).toBe(true)
})

it('preserves the published Still gallery order', () => {
  expect(projects.find(project => project.id === 'still')?.screenshots).toEqual([
    '/project-media/still/still-library.png',
    '/project-media/still/still-site-detail.png',
    '/project-media/still/still-add-website.png',
  ])
})
