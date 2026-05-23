import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, Share2, Clock, Users, MessageCircle, MapPin } from 'lucide-react'
import { useSurveyStore } from '../store/surveyStore'
import { useUIStore } from '../store/uiStore'
import { SurveyCard, SurveyVoteProgress } from '../components/survey/SurveyCard'
import { SurveyComments } from '../components/survey/SurveyComments'
import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { LevelBadge } from '../components/gamification/LevelBadge'
import { categoryLabel, categoryColor, formatDate, formatNumber, timeAgo } from '../lib/utils'

export function SurveyDetail() {
  const { id } = useParams<{ id: string }>()
  const { surveys, comments } = useSurveyStore()
  const { addToast } = useUIStore()

  const survey = surveys.find((s) => s.id === id)

  if (!survey) return <Navigate to="/feed" replace />

  const surveyComments = comments[survey.id] ?? []

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    addToast('success', 'Link copiado!')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Link to="/feed">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="size-4" />
            Voltar
          </Button>
        </Link>
      </div>

      <SurveyCard survey={survey} />

      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardBody className="text-center py-5">
            <Users className="size-6 text-blue-500 mx-auto mb-1" />
            <p className="text-2xl font-bold text-slate-900">{formatNumber(survey.totalVotes)}</p>
            <p className="text-xs text-slate-500">Total de votos</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center py-5">
            <MessageCircle className="size-6 text-green-500 mx-auto mb-1" />
            <p className="text-2xl font-bold text-slate-900">{formatNumber(survey.commentsCount)}</p>
            <p className="text-xs text-slate-500">Comentários</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center py-5">
            <Clock className="size-6 text-purple-500 mx-auto mb-1" />
            <p className="text-sm font-semibold text-slate-900">{timeAgo(survey.createdAt)}</p>
            <p className="text-xs text-slate-500">Criado em {formatDate(survey.createdAt)}</p>
          </CardBody>
        </Card>
      </div>

      {survey.totalVotes > 0 && (
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-900">Resultados Detalhados</h2>
          </CardHeader>
          <CardBody>
            <SurveyVoteProgress survey={survey} />
          </CardBody>
        </Card>
      )}

      {!survey.isAnonymous && (
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-900">Criado por</h2>
          </CardHeader>
          <CardBody>
            <div className="flex items-center gap-4">
              <Avatar user={survey.author} size="lg" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="font-semibold text-slate-900">{survey.author.name}</p>
                  <LevelBadge level={survey.author.level} size="sm" />
                </div>
                {survey.author.bio && <p className="text-sm text-slate-600">{survey.author.bio}</p>}
                {survey.author.location && (
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                    <MapPin className="size-3" />
                    {survey.author.location}
                  </p>
                )}
                <div className="flex gap-4 mt-2 text-xs text-slate-500">
                  <span>{survey.author.surveysCreated} pesquisas</span>
                  <span>{formatNumber(survey.author.votesGiven)} votos dados</span>
                  <span>{formatNumber(survey.author.points)} pontos</span>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={handleShare}>
                <Share2 className="size-4" />
                Compartilhar
              </Button>
            </div>
          </CardBody>
        </Card>
      )}

      <Card>
        <CardBody>
          <div className="flex gap-4 text-sm text-slate-600 mb-2">
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColor(survey.category)}`}>
              {categoryLabel(survey.category)}
            </span>
            {survey.region && (
              <span className="flex items-center gap-1 text-xs text-slate-500">
                <MapPin className="size-3" />
                {survey.region}
              </span>
            )}
          </div>
          {survey.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {survey.tags.map((tag) => (
                <span key={tag} className="text-sm text-green-600 hover:text-green-700 cursor-pointer">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </CardBody>
      </Card>

      {survey.allowComments && (
        <Card>
          <CardBody>
            <SurveyComments surveyId={survey.id} comments={surveyComments} />
          </CardBody>
        </Card>
      )}
    </div>
  )
}
