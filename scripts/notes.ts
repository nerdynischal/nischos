import { readFileSync } from 'node:fs'
import { basename } from 'node:path'
import type { Plugin } from 'vite'
import { parse } from 'yaml'

export function parseNote(filename: string, source: string) {
  const id = basename(filename, '.md')
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source)
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw Error(`Invalid note ID: ${id}`)
  if (!match || !match[2].trim()) throw Error(`${filename} needs frontmatter and Markdown`)
  const fields = parse(match[1], { maxAliasCount: 0 })
  if (!fields || Object.keys(fields).some(key => !['title', 'date', 'folder', 'pinned'].includes(key))) {
    throw Error(`${filename} accepts only title, date, folder and pinned`)
  }
  const { title, date, folder = 'Notes', pinned = false } = fields
  if (typeof title !== 'string' || !title.trim()) throw Error(`Missing title in ${filename}`)
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)
    || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) {
    throw Error(`Expected YYYY-MM-DD in ${filename}`)
  }
  if (typeof pinned !== 'boolean' || typeof folder !== 'string' || !folder.trim() || /^drafts?$/i.test(folder.trim())) {
    throw Error(`Invalid pinned flag or published folder in ${filename}`)
  }
  return { summary: { id, title, date, folder, isPinned: pinned }, body: match[2] }
}

// Separate modules let the desktop list notes without downloading their bodies.
export function notesPlugin(): Plugin {
  return {
    name: 'nischos-notes',
    enforce: 'pre',
    load(id) {
      const [file, query] = id.split('?')
      if (!file.endsWith('.md') || !query) return
      const params = new URLSearchParams(query)
      if (!params.has('note-summary') && !params.has('note-body')) return
      const note = parseNote(file, readFileSync(file, 'utf8'))
      return 'export default ' + JSON.stringify(params.has('note-summary') ? note.summary : note.body)
    },
  }
}
