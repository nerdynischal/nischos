import { lazy, Suspense, useContext, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { BlogPostSummary } from '../../content/types'
import { EmptyState } from '../../components/EmptyState'
import { NoteSkeleton } from '../../components/ContentSkeleton'
import { usePostContent } from './usePostContent'
import { WindowTitleContext } from '../../windows/WindowTitleContext'

export function NotesWindow({
  posts,
  isMobile = false,
  selectedPostId,
  onSelectPost,
}: {
  posts: BlogPostSummary[]
  isMobile?: boolean
  selectedPostId?: string
  onSelectPost: (postId?: string) => void
}) {
  const [hasMobileNavigation, setHasMobileNavigation] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)
  const previousPostId = useRef(selectedPostId)
  const setMobileTitle = useContext(WindowTitleContext)
  const selectedPost = posts.find((post) => post.id === selectedPostId) ?? posts[0]
  const showMobileDetail = Boolean(selectedPostId && selectedPost)

  useEffect(() => {
    setMobileTitle?.(showMobileDetail ? selectedPost?.title ?? null : null)
    return () => setMobileTitle?.(null)
  }, [setMobileTitle, showMobileDetail, selectedPost?.title])

  useEffect(() => {
    if (window.matchMedia('(max-width: 760px)').matches) {
      if (selectedPostId) {
        backRef.current?.focus({ preventScroll: true })
        const reader = containerRef.current?.querySelector('.blog-reader')
        if (reader) reader.scrollTop = 0
      } else if (previousPostId.current) {
        const rows = containerRef.current?.querySelectorAll<HTMLButtonElement>('[data-post-id]')
        Array.from(rows ?? []).find((row) => row.dataset.postId === previousPostId.current)?.focus({ preventScroll: true })
      }
    }
    previousPostId.current = selectedPostId
  }, [selectedPostId])
  const showReader = !isMobile || showMobileDetail
  // Start the reader chunk and the body request together once the reader is visible.
  const [NoteBody] = useState(() => lazy(() => import('./NoteBody')))
  const content = usePostContent(showReader ? selectedPost : undefined)

  if (!selectedPost) {
    return <EmptyState title="No notes yet" body="This folder is waiting for its first note." />
  }

  return (
    <div ref={containerRef} className="finder" data-mobile-detail={showMobileDetail} data-mobile-navigation={hasMobileNavigation}>
      <nav className="finder-sidebar blog-post-nav" aria-label="Notes">
        <h1 className="mobile-list-heading">Notes</h1>
        <p className="sidebar-title">Notes</p>
        {posts.map((post) => (
          <button
            key={post.id}
            type="button"
            data-post-id={post.id}
            className={post.id === selectedPost?.id ? 'is-selected' : ''}
            onClick={() => {
              setHasMobileNavigation(true)
              onSelectPost(post.id)
            }}
            aria-current={post.id === selectedPost?.id ? 'page' : undefined}
          >
            <span className="post-title">{post.title}</span>
            {post.isPinned ? <span className="post-pin">Pinned</span> : null}
            <ChevronRight className="notes-row-chevron" aria-hidden="true" />
          </button>
        ))}
      </nav>
      <section className="blog-reader" aria-label="Selected note">
        {selectedPost ? (
          <article className="blog-reader-post">
            <button
              ref={backRef}
              type="button"
              className="notes-mobile-back"
              aria-label="Back to notes"
              onClick={() => {
                setHasMobileNavigation(true)
                onSelectPost(undefined)
              }}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <header>
              <p>
                {selectedPost.folder} ·{' '}
                <time dateTime={selectedPost.date}>{selectedPost.date}</time>
              </p>
              <h1>{selectedPost.title}</h1>
            </header>
            {showReader && (
              <Suspense fallback={<NoteSkeleton />}>
                <NoteBody post={selectedPost} content={content} />
              </Suspense>
            )}
          </article>
        ) : (
          <EmptyState title="No notes yet" body="This folder is waiting for its first note." />
        )}
      </section>
    </div>
  )
}
