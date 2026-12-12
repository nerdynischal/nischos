import { useEffect, useState } from 'react'
import {
  posts as fallbackPosts,
  projects as fallbackProjects,
  settingsSections as fallbackSettingsSections,
} from '../content'
import {
  fetchPostSummaries,
  fetchProjects,
  fetchSettingsSections,
  hasSupabaseConfig,
} from '../lib/supabase'
import { mergeProjects, mergeSettingsSections } from '../lib/contentMapping'
import type { BlogPostSummary } from '../content/types'

export type SupabaseLoadStatus = 'loading' | 'connected' | 'fallback'

export function usePortfolioContent() {
  const [settingsSections, setSettingsSections] = useState(fallbackSettingsSections)
  const [projects, setProjects] = useState(fallbackProjects)
  const [posts, setPosts] = useState<BlogPostSummary[]>(fallbackPosts)
  const [supabaseStatus, setSupabaseStatus] = useState<SupabaseLoadStatus>(
    hasSupabaseConfig ? 'loading' : 'fallback',
  )

  useEffect(() => {
    let ignore = false

    if (!hasSupabaseConfig) return

    // Keep successful reads across retries, including genuinely empty tables.
    const loaders = [
      () => fetchProjects().then((items) => {
        if (!ignore && items.length) setProjects(mergeProjects(items))
        return items
      }),
      () => fetchPostSummaries().then((items) => {
        if (!ignore && items.length) setPosts(items)
        return items
      }),
      () => fetchSettingsSections().then((items) => {
        if (!ignore && items.length) {
          setSettingsSections(mergeSettingsSections(items))
        }
        return items
      }),
    ]
    const requests: (Promise<unknown[]> | undefined)[] = []
    let loading = false
    let reconnectPending = false
    let retryTimer: number | undefined

    async function loadRemoteContent(allowDelayedRetry = false) {
      if (loading) {
        reconnectPending = true
        return
      }
      if (loaders.every((_, index) => requests[index])) return
      window.clearTimeout(retryTimer)
      loading = true
      setSupabaseStatus('loading')
      const results = await Promise.allSettled(
        loaders.map((load, index) => requests[index] ??= load()),
      )
      if (ignore) return

      loading = false
      results.forEach((result, index) => {
        if (result.status === 'rejected') requests[index] = undefined
      })
      reportLoadFailure('projects', results[0])
      reportLoadFailure('notes', results[1])
      reportLoadFailure('settings sections', results[2])

      setSupabaseStatus(getSupabaseLoadStatus(results))
      if (reconnectPending) {
        reconnectPending = false
        void loadRemoteContent()
      } else if (allowDelayedRetry && requests.includes(undefined)) {
        retryTimer = window.setTimeout(() => void loadRemoteContent(), 5000)
      }
    }

    const onReconnect = () => void loadRemoteContent()
    window.addEventListener('online', onReconnect)
    void loadRemoteContent(true)

    return () => {
      ignore = true
      window.clearTimeout(retryTimer)
      window.removeEventListener('online', onReconnect)
    }
  }, [])

  return {
    projects,
    posts,
    settingsSections,
    supabaseStatus,
  }
}

export function getSupabaseLoadStatus(
  results: PromiseSettledResult<unknown[]>[],
): SupabaseLoadStatus {
  return results.every(
    (result) => result.status === 'fulfilled' && result.value.length > 0,
  )
    ? 'connected'
    : 'fallback'
}

function reportLoadFailure(label: string, result: PromiseSettledResult<unknown[]>) {
  if (import.meta.env.DEV && result.status === 'rejected') {
    console.warn(
      `Unable to load ${label} from Supabase; using local fallback content.`,
      result.reason,
    )
  }
}
