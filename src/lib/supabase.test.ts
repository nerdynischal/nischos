import { describe, expect, it } from 'vitest'
import { readSupabaseConfig } from './supabase'

describe('Supabase configuration', () => {
  it('prefers a publishable key and supports legacy anon keys', () => {
    expect(
      readSupabaseConfig({
        VITE_SUPABASE_URL: ' https://project.supabase.co ',
        VITE_SUPABASE_PUBLISHABLE_KEY: ' publishable-key ',
        VITE_SUPABASE_ANON_KEY: 'legacy-key',
      }),
    ).toEqual({
      url: 'https://project.supabase.co',
      key: 'publishable-key',
    })

    expect(
      readSupabaseConfig({
        VITE_SUPABASE_URL: 'http://127.0.0.1:54321',
        VITE_SUPABASE_ANON_KEY: 'legacy-key',
      }),
    ).toEqual({
      url: 'http://127.0.0.1:54321',
      key: 'legacy-key',
    })

    expect(
      readSupabaseConfig({
        VITE_SUPABASE_URL: 'https://project.supabase.co',
        VITE_SUPABASE_PUBLISHABLE_KEY: '   ',
        VITE_SUPABASE_ANON_KEY: 'legacy-key',
      }),
    ).toEqual({
      url: 'https://project.supabase.co',
      key: 'legacy-key',
    })
  })

  it('rejects partial or invalid Supabase configuration', () => {
    expect(readSupabaseConfig({ VITE_SUPABASE_URL: 'https://project.supabase.co' })).toBeNull()
    expect(
      readSupabaseConfig({
        VITE_SUPABASE_URL: 'not-a-url',
        VITE_SUPABASE_PUBLISHABLE_KEY: 'publishable-key',
      }),
    ).toBeNull()
  })
})
