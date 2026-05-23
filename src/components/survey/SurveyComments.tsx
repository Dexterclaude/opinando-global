import { useState } from 'react'
import { Heart, Send } from 'lucide-react'
import type { Comment } from '../../types'
import { useSurveyStore } from '../../store/surveyStore'
import { useAuthStore } from '../../store/authStore'
import { useUIStore } from '../../store/uiStore'
import { Avatar } from '../ui/Avatar'
import { Button } from '../ui/Button'
import { timeAgo, formatNumber } from '../../lib/utils'

interface SurveyCommentsProps {
  surveyId: string
  comments: Comment[]
}

export function SurveyComments({ surveyId, comments }: SurveyCommentsProps) {
  const { addComment, likeComment } = useSurveyStore()
  const { user, isAuthenticated } = useAuthStore()
  const { addToast } = useUIStore()
  const [text, setText] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isAuthenticated || !user) {
      addToast('info', 'Você precisa estar logado para comentar')
      return
    }
    if (!text.trim()) return
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 400))
    const comment: Comment = {
      id: `c_${Date.now()}`,
      surveyId,
      author: user,
      text: text.trim(),
      createdAt: new Date().toISOString(),
      likes: 0,
      userLiked: false,
    }
    addComment(surveyId, comment)
    setText('')
    setSubmitting(false)
    addToast('success', '+2 pontos! Comentário adicionado')
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-slate-900">
        Comentários ({formatNumber(comments.length)})
      </h3>

      {isAuthenticated && (
        <form onSubmit={handleSubmit} className="flex gap-3">
          <Avatar user={user ?? undefined} size="sm" />
          <div className="flex-1 flex gap-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Deixe sua opinião..."
              className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              maxLength={500}
            />
            <Button type="submit" loading={submitting} disabled={!text.trim()} size="sm">
              <Send className="size-4" />
            </Button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            onLike={() => likeComment(surveyId, comment.id)}
          />
        ))}
        {comments.length === 0 && (
          <p className="text-center text-sm text-slate-400 py-8">
            Nenhum comentário ainda. Seja o primeiro!
          </p>
        )}
      </div>
    </div>
  )
}

function CommentItem({ comment, onLike }: { comment: Comment; onLike: () => void }) {
  return (
    <div className="flex gap-3">
      <Avatar user={comment.author} size="sm" />
      <div className="flex-1">
        <div className="bg-slate-50 rounded-xl px-4 py-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-semibold text-slate-900">{comment.author.name}</span>
            <span className="text-xs text-slate-400">{timeAgo(comment.createdAt)}</span>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">{comment.text}</p>
        </div>
        <button
          onClick={onLike}
          className={`mt-1 ml-2 flex items-center gap-1 text-xs transition-colors ${
            comment.userLiked ? 'text-red-500' : 'text-slate-400 hover:text-red-400'
          }`}
        >
          <Heart className={`size-3.5 ${comment.userLiked ? 'fill-current' : ''}`} />
          {comment.likes > 0 && <span>{comment.likes}</span>}
        </button>
      </div>
    </div>
  )
}
