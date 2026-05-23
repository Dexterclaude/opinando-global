import { useState } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, Share2, TrendingUp, Lock, Clock, CheckCircle2 } from 'lucide-react'
import type { Survey } from '../../types'
import { useSurveyStore } from '../../store/surveyStore'
import { useAuthStore } from '../../store/authStore'
import { useUIStore } from '../../store/uiStore'
import { Avatar } from '../ui/Avatar'
import { Badge } from '../ui/Badge'
import { Progress } from '../ui/Progress'
import { Card } from '../ui/Card'
import { timeAgo, categoryLabel, categoryColor, formatNumber } from '../../lib/utils'

interface SurveyCardProps {
  survey: Survey
  compact?: boolean
}

export function SurveyCard({ survey, compact }: SurveyCardProps) {
  const { voteSurvey } = useSurveyStore()
  const { user, isAuthenticated } = useAuthStore()
  const { addToast } = useUIStore()
  const [voted, setVoted] = useState(!!survey.userVotedOptionId)
  const [selectedId, setSelectedId] = useState(survey.userVotedOptionId ?? null)

  const handleVote = (optionId: string) => {
    if (!isAuthenticated) {
      addToast('info', 'Você precisa estar logado para votar')
      return
    }
    if (voted) return
    voteSurvey(survey.id, optionId, user!.id)
    setSelectedId(optionId)
    setVoted(true)
    addToast('success', `+5 pontos! Voto registrado com sucesso`)
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.origin + `/pesquisa/${survey.id}`)
    addToast('success', 'Link copiado!')
  }

  return (
    <Card className="overflow-hidden">
      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {!survey.isAnonymous ? (
              <Avatar user={survey.author} size="sm" />
            ) : (
              <div className="size-8 rounded-full bg-slate-200 flex items-center justify-center">
                <Lock className="size-4 text-slate-400" />
              </div>
            )}
            <div className="min-w-0">
              <p className="text-sm font-medium text-slate-900 truncate">
                {survey.isAnonymous ? 'Anônimo' : survey.author.name}
              </p>
              <p className="text-xs text-slate-400">{timeAgo(survey.createdAt)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {survey.isTrending && (
              <Badge variant="orange">
                <TrendingUp className="size-3" />
                Em Alta
              </Badge>
            )}
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${categoryColor(survey.category)}`}>
              {categoryLabel(survey.category)}
            </span>
          </div>
        </div>

        <Link to={`/pesquisa/${survey.id}`}>
          <h3 className="font-semibold text-slate-900 hover:text-green-700 transition-colors leading-snug">
            {survey.title}
          </h3>
          {!compact && survey.description && (
            <p className="text-sm text-slate-500 mt-1 line-clamp-2">{survey.description}</p>
          )}
        </Link>

        <div className="space-y-2">
          {survey.options.map((option) => {
            const isSelected = selectedId === option.id
            const showResults = voted

            return (
              <button
                key={option.id}
                onClick={() => handleVote(option.id)}
                disabled={voted || survey.status !== 'active'}
                className={`w-full text-left rounded-lg border transition-all relative overflow-hidden ${
                  voted
                    ? isSelected
                      ? 'border-green-500 bg-green-50 cursor-default'
                      : 'border-slate-200 bg-slate-50 cursor-default'
                    : 'border-slate-200 hover:border-green-400 hover:bg-green-50 cursor-pointer'
                }`}
              >
                {showResults && (
                  <div
                    className={`absolute inset-y-0 left-0 transition-all duration-700 ${
                      isSelected ? 'bg-green-200/50' : 'bg-slate-200/50'
                    }`}
                    style={{ width: `${option.percentage}%` }}
                  />
                )}
                <div className="relative flex items-center justify-between px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    {isSelected && <CheckCircle2 className="size-4 text-green-600 shrink-0" />}
                    <span className="text-sm font-medium text-slate-700">{option.text}</span>
                  </div>
                  {showResults && (
                    <span className="text-sm font-semibold text-slate-600">{option.percentage}%</span>
                  )}
                </div>
              </button>
            )
          })}
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="font-medium">{formatNumber(survey.totalVotes)} votos</span>
            <Link
              to={`/pesquisa/${survey.id}`}
              className="flex items-center gap-1 hover:text-slate-700 transition-colors"
            >
              <MessageCircle className="size-3.5" />
              {formatNumber(survey.commentsCount)}
            </Link>
            {survey.expiresAt && (
              <span className="flex items-center gap-1">
                <Clock className="size-3.5" />
                {timeAgo(survey.expiresAt)}
              </span>
            )}
          </div>
          <button
            onClick={handleShare}
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-slate-600 transition-colors"
          >
            <Share2 className="size-3.5" />
            Compartilhar
          </button>
        </div>

        {!compact && survey.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 pt-1">
            {survey.tags.map((tag) => (
              <span key={tag} className="text-xs text-slate-400 hover:text-green-600 cursor-pointer">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}

export function SurveyVoteProgress({ survey }: { survey: Survey }) {
  const colors: ('green' | 'blue' | 'purple' | 'orange' | 'red')[] = ['green', 'blue', 'purple', 'orange', 'red']
  return (
    <div className="space-y-2">
      {survey.options.map((option, i) => (
        <div key={option.id}>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-slate-700">{option.text}</span>
            <span className="font-semibold text-slate-900">{option.percentage}%</span>
          </div>
          <Progress value={option.percentage} color={colors[i % colors.length]} showLabel={false} />
          <p className="text-xs text-slate-400 mt-0.5">{formatNumber(option.votes)} votos</p>
        </div>
      ))}
    </div>
  )
}
