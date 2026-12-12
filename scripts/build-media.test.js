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

  it('ships only current project artwork outside the case study archive', () => {
    const manifests = new URL('../content/projects/', import.meta.url)
    const referenced = new Set()
    for (const file of readdirSync(manifests).filter(name => name.endsWith('.json'))) {
      const project = JSON.parse(readFileSync(new URL(file, manifests), 'utf8'))
      for (const source of [project.thumbnail, ...project.screenshots].filter(Boolean)) {
        referenced.add(source)
      }
    }
    const originals = readdirSync(new URL('../public/project-media/', import.meta.url), { recursive: true })
      .filter(name => !/^legacy[/\\]/.test(name) && /\.(png|jpe?g|svg|webp)$/i.test(name))
      .map(name => '/project-media/' + name.replaceAll('\\', '/'))
    expect(new Set(originals)).toEqual(referenced)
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
