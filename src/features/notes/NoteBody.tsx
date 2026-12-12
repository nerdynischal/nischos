import { resolveAssetUrl } from '../../lib/assetUrl'
import { memo } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { remarkNoteHeadings } from './remarkNoteHeadings'
import { NoteSkeleton } from '../../components/ContentSkeleton'
import type { BlogPostSummary } from '../../content/types'
import { getPostMarkdown } from './getPostMarkdown'
import type { usePostContent } from './usePostContent'

export default function NoteBody({ post, content }: {
  post: BlogPostSummary
  content: ReturnType<typeof usePostContent>
}) {
  if (content.status === 'loading') return <NoteSkeleton key={post.id} />
  return (
    <>
      {content.status !== 'ready' && (
        <div className="note-load-status" role="status">
          <p>This note could not be loaded.</p>
          <button type="button" onClick={content.retry}>Try again</button>
        </div>
      )}
      {content.status !== 'error' && (
        <NoteMarkdown markdown={getPostMarkdown({ ...post, contentMarkdown: content.markdown })} />
      )}
    </>
  )
}

const NoteMarkdown = memo(function NoteMarkdown({ markdown }: { markdown: string }) {
  return (
    <div className="blog-markdown">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkNoteHeadings]}
        components={{ img: ({ src, alt, title }) => (
          <img src={src && resolveAssetUrl(src)} alt={alt ?? ''} title={title} />
        ) }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  )
})
