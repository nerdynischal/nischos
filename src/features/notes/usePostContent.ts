import { useEffect, useState } from 'react'
import type { BlogPostSummary } from '../../content/types'
import { loadPostContent } from './postContentCache'

type ContentState = {
  id: string
  attempt: number
  status: 'ready' | 'error'
  markdown: string
}

export function usePostContent(post: BlogPostSummary | undefined) {
  const [state, setState] = useState<ContentState | null>(null)
  const [attempt, setAttempt] = useState(0)
  const id = post?.id

  useEffect(() => {
    if (!id) return
    let ignore = false
    void loadPostContent(id).then((markdown) => {
      if (!ignore) setState({ id, attempt, status: 'ready', markdown })
    }).catch(() => {
      if (ignore) return
      setState({ id, attempt, status: 'error', markdown: '' })
    })
    return () => { ignore = true }
  }, [id, attempt])

  const content = state?.id === id && state !== null && state.attempt === attempt
    ? state
    : { status: 'loading' as const, markdown: '' }

  return { status: content.status, markdown: content.markdown, retry: () => setAttempt((value) => value + 1) }
}
