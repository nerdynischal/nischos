import type { PostgrestClient } from '@supabase/postgrest-js'
import type { BlogPostSummary, Project, SettingsSection } from '../content/types'
import type { Database } from './database.types'
import { mapPostSummary, mapProject, mapSettingsSection, sortPosts, type SettingsSectionRow } from './contentMapping'
import { withRequestTimeout } from './requestTimeout'

type SupabasePublicEnv = {
  VITE_SUPABASE_URL?: string
  VITE_SUPABASE_PUBLISHABLE_KEY?: string
  VITE_SUPABASE_ANON_KEY?: string
}

export function readSupabaseConfig(env: SupabasePublicEnv) {
  const url = env.VITE_SUPABASE_URL?.trim()
  const publishableKey = env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim()
  const anonKey = env.VITE_SUPABASE_ANON_KEY?.trim()
  const key = publishableKey || anonKey

  if (!url || !key) return null

  try {
    const parsedUrl = new URL(url)
    if (parsedUrl.protocol !== 'https:' && parsedUrl.protocol !== 'http:') return null
  } catch {
    return null
  }

  return { url, key }
}

const supabaseConfig = readSupabaseConfig({
  VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
  VITE_SUPABASE_PUBLISHABLE_KEY: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
  VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY,
})

export const hasSupabaseConfig = Boolean(supabaseConfig)

let supabaseClientPromise: Promise<PostgrestClient<Database>> | null = null

async function getSupabaseClient() {
  if (!supabaseConfig) return null

  // The portfolio only reads public tables. Load just the typed REST client.
  supabaseClientPromise ??= import('@supabase/postgrest-js').then(({ PostgrestClient }) =>
    new PostgrestClient<Database>(supabaseConfig.url.replace(/\/+$/, '') + '/rest/v1', {
      headers: { apikey: supabaseConfig.key },
    }),
  ).catch((error: unknown) => {
    // A failed lazy import must not permanently prevent subsequent retries.
    supabaseClientPromise = null
    throw error
  })

  return supabaseClientPromise
}

export async function fetchProjects(): Promise<Project[]> {
  const supabase = await getSupabaseClient()
  if (!supabase) return []

  const { data, error } = await withRequestTimeout((signal) => supabase
    .from('projects')
    .select(
      'id,title,subtitle,icon_tone,thumbnail,type,model,sort_order,dock_order,story,screenshots,demo_url,source_url,post_id',
    )
    .order('sort_order', { ascending: true })
    .order('id', { ascending: true })
    .abortSignal(signal))

  if (error) {
    throw new Error(error.message)
  }

  return (data ?? []).map(mapProject)
}

export async function fetchPostSummaries(): Promise<BlogPostSummary[]> {
  const supabase = await getSupabaseClient()
  if (!supabase) return []

  const { data, error } = await withRequestTimeout((signal) => supabase
    .from('blog_posts')
    .select('id,title,date,folder,is_pinned')
    .order('date', { ascending: false })
    .abortSignal(signal))

  if (error) {
    throw new Error(error.message)
  }

  return sortPosts((data ?? []).map(mapPostSummary))
}

export async function fetchPostContent(id: string): Promise<string> {
  const supabase = await getSupabaseClient()
  if (!supabase) throw new Error('Notes are unavailable')

  const { data, error } = await withRequestTimeout((signal) => supabase
    .from('blog_posts')
    .select('content_markdown')
    .eq('id', id)
    .abortSignal(signal)
    .maybeSingle())
  if (error) throw new Error(error.message)
  if (!data) throw new Error('Note not found')
  return data.content_markdown
}

export async function fetchSettingsSections(): Promise<SettingsSection[]> {
  const supabase = await getSupabaseClient()
  if (!supabase) return []

  const { data, error } = await withRequestTimeout((signal) => supabase
    .from('settings_sections')
    .select('id,label,display_title,display_subtitle,body,details,items')
    .order('sort_order', { ascending: true })
    .abortSignal(signal))

  if (error) {
    throw new Error(error.message)
  }

  return ((data ?? []) as SettingsSectionRow[]).map(mapSettingsSection)
}
