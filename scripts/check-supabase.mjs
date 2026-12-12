import { checkPublicRead } from './check-public-read.mjs'
import { PostgrestClient } from '@supabase/postgrest-js'
import { loadEnv } from 'vite'

const env = loadEnv('development', process.cwd(), 'VITE_')
const url = env.VITE_SUPABASE_URL?.trim()
const key = env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() || env.VITE_SUPABASE_ANON_KEY?.trim()

if (!url || !key) {
  console.error(
    'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env.local.',
  )
  process.exitCode = 1
} else {
  const supabase = new PostgrestClient(url.replace(/\/+$/, '') + '/rest/v1', { headers: { apikey: key } })
  const tables = ['projects', 'blog_posts', 'settings_sections']
  const results = await Promise.all(tables.map((table) => checkPublicRead(supabase, table)))
  for (const { ok, message } of results) {
    if (ok) console.log(message)
    else {
      console.error(message)
      process.exitCode = 1
    }
  }
}
