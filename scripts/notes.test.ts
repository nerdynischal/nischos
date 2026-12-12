import { describe, expect, it } from 'vitest'
import { parseNote } from './notes'

const source = (fields: string) => `---
title: "Field notes: London"
date: 2026-12-12
${fields}
---
## Heading

Text`

describe('published Markdown', () => {
  it('keeps a stable filename ID and separates the body from metadata', () => {
    expect(parseNote('content/notes/field-notes.md', source(''))).toEqual({
      summary: { id: 'field-notes', title: 'Field notes: London', date: '2026-12-12', folder: 'Notes', isPinned: false },
      body: '## Heading\n\nText',
    })
  })

  it('supports CRLF files, custom folders and pinning', () => {
    const input = source('folder: Projects\npinned: true').replaceAll('\n', '\r\n')
    expect(parseNote('log.md', input).summary).toMatchObject({ folder: 'Projects', isPinned: true })
  })

  it.each([
    'draft: true', 'folder: Drafts', 'pinned: "false"', 'folder: []', 'pinned: true\npinned: false',
  ])('rejects invalid or unpublished metadata %s', fields => {
    expect(() => parseNote('log.md', source(fields))).toThrow()
  })

  it.each([
    'no header', source('').replace('2026-12-12', '2026-02-30'),
    source('').replace('2026-12-12', 'yesterday'), source('').replace(/title:.*/, 'title:'),
    source('').split('##')[0],
  ])('rejects malformed notes', input => {
    expect(() => parseNote('log.md', input)).toThrow()
  })

  it('rejects filenames that break share links', () => {
    expect(() => parseNote('bad name.md', source(''))).toThrow()
  })
})
