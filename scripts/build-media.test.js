import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const desktop = JSON.parse(readFileSync(new URL('../src/generated/media.json', import.meta.url), 'utf8'))
const archive = JSON.parse(readFileSync(new URL('../src/generated/case-study-media.json', import.meta.url), 'utf8'))
const media = { ...desktop, ...archive }

describe('generated media manifest', () => {
  it('keeps archive interiors out of the desktop bundle and retains cover thumbnails', () => {
    expect(Object.keys(archive).length).toBeGreaterThan(0)
    for (const source of Object.keys(archive)) {
      expect(source).toMatch(/^\/project-media\/legacy\//)
      expect(desktop[source]).toBeUndefined()
    }
    expect(desktop['/project-media/legacy/auto-gmail/cover.jpg']).toBeDefined()
  })


  it('references existing originals and variants without upscaling sources', () => {
    expect(Object.keys(media).length).toBeGreaterThan(0)
    for (const [source, image] of Object.entries(media)) {
      expect(existsSync(new URL(`../public${source}`, import.meta.url))).toBe(true)
      for (const variant of image.variants) {
        expect(existsSync(new URL(`../public${variant.src}`, import.meta.url))).toBe(true)
        expect(variant.width).toBeLessThanOrEqual(image.width)
      }
    }
  })

  it('ships only generated variants referenced by the current manifest', () => {
    const referenced = new Set(Object.values(media).flatMap((image) => image.variants.map((variant) => variant.src.split('/').at(-1))))
    const generated = readdirSync(new URL('../public/optimized', import.meta.url))
      .filter((name) => /^[a-f\d]{16}-\d+\.webp$/.test(name))
    expect(new Set(generated)).toEqual(referenced)
  })

  it('resolves every remote mirror and verified alias to checked-in artwork', () => {
    for (const file of ['remote-media.json', 'media-aliases.json']) {
      const aliases = JSON.parse(readFileSync(new URL(`../content/${file}`, import.meta.url), 'utf8'))
      for (const [remote, local] of Object.entries(aliases)) {
        expect(new URL(remote).protocol).toBe('https:')
        expect(local).toMatch(/^\/project-media\//)
        expect(existsSync(new URL(`../public${local}`, import.meta.url)), local).toBe(true)
      }
    }
  })
})

it('keeps all About tool icons in the static site', () => {
  const about = JSON.parse(readFileSync(new URL('../content/about.json', import.meta.url), 'utf8'))
  for (const group of about.flatMap(section => section.toolGroups ?? [])) {
    for (const { icon } of group.tools) {
      expect(icon).toMatch(/^\/tool-icons\//)
      expect(existsSync(new URL(`../public${icon}`, import.meta.url)), icon).toBe(true)
    }
  }
})
