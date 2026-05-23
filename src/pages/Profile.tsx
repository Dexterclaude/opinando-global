import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { Camera, Edit3, MapPin, Calendar, BarChart2, Vote, MessageCircle, Star } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { useUIStore } from '../store/uiStore'
import { useSurveyStore } from '../store/surveyStore'
import { Avatar } from '../components/ui/Avatar'
import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input, Textarea } from '../components/ui/Input'
import { LevelBadge, AchievementCard } from '../components/gamification/LevelBadge'
import { Progress } from '../components/ui/Progress'
import { SurveyCard } from '../components/survey/SurveyCard'
import { xpToNextLevel, formatNumber, formatDate, levelColor } from '../lib/utils'
import { BADGE_DEFINITIONS } from '../lib/constants'
import { cn } from '../lib/utils'

export function Profile() {
  const { user, isAuthenticated, updateUser } = useAuthStore()
  const { addToast } = useUIStore()
  const { surveys } = useSurveyStore()
  const [editing, setEditing] = useState(false)
  const [tab, setTab] = useState<'surveys' | 'badges' | 'stats'>('surveys')

  const { register, handleSubmit } = useForm({
    defaultValues: { name: user?.name ?? '', bio: user?.bio ?? '', location: user?.location ?? '' },
  })

  if (!isAuthenticated || !user) return <Navigate to="/auth" replace />

  const xpInfo = xpToNextLevel(user.xp)
  const userSurveys = surveys.filter((s) => s.author.id === user.id)

  const onSave = (data: { name: string; bio: string; location: string }) => {
    updateUser(data)
    setEditing(false)
    addToast('success', 'Perfil atualizado com sucesso!')
  }

  const allBadges = BADGE_DEFINITIONS.map((def) => ({
    ...def,
    unlockedAt: user.badges.find((b) => b.id === def.id)?.unlockedAt,
  }))

  const stats = [
    { icon: BarChart2, label: 'Pesquisas criadas', value: user.surveysCreated, color: 'text-blue-600 bg-blue-50' },
    { icon: Vote, label: 'Votos dados', value: user.votesGiven, color: 'text-green-600 bg-green-50' },
    { icon: MessageCircle, label: 'Comentários', value: user.commentsCount, color: 'text-purple-600 bg-purple-50' },
    { icon: Star, label: 'Badges', value: user.badges.length, color: 'text-yellow-600 bg-yellow-50' },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardBody>
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="relative self-start">
              <Avatar user={user} size="xl" />
              <button className="absolute bottom-0 right-0 p-1.5 bg-green-600 text-white rounded-full shadow-md hover:bg-green-700">
                <Camera className="size-3.5" />
              </button>
            </div>

            {editing ? (
              <form onSubmit={handleSubmit(onSave)} className="flex-1 space-y-3">
                <Input {...register('name')} label="Nome" />
                <Textarea {...register('bio')} label="Bio" rows={2} />
                <Input {...register('location')} label="Localização" />
                <div className="flex gap-2">
                  <Button type="submit" size="sm">Salvar</Button>
                  <Button type="button" variant="secondary" size="sm" onClick={() => setEditing(false)}>Cancelar</Button>
                </div>
              </form>
            ) : (
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h1 className="text-xl font-bold text-slate-900">{user.name}</h1>
                      {user.isVerified && <span className="text-green-500 text-sm">✓</span>}
                    </div>
                    <LevelBadge level={user.level} />
                    {user.bio && <p className="text-slate-600 mt-2 text-sm">{user.bio}</p>}
                    <div className="flex gap-4 mt-2 text-sm text-slate-500">
                      {user.location && (
                        <span className="flex items-center gap-1"><MapPin className="size-3.5" />{user.location}</span>
                      )}
                      <span className="flex items-center gap-1"><Calendar className="size-3.5" />Desde {formatDate(user.joinedAt)}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => setEditing(true)}>
                    <Edit3 className="size-4" />
                    Editar
                  </Button>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={cn('size-2.5 rounded-full', levelColor(user.level))} />
                <span className="text-sm font-medium text-slate-700">{user.level}</span>
              </div>
              <span className="text-xs text-slate-500">{formatNumber(xpInfo.current)} / {formatNumber(xpInfo.next)} XP</span>
            </div>
            <Progress value={xpInfo.current} max={xpInfo.next} color="green" />
            <p className="text-xs text-slate-400">
              {xpInfo.next - xpInfo.current > 0
                ? `Faltam ${formatNumber(xpInfo.next - xpInfo.current)} XP para ${xpInfo.label}`
                : 'Nível máximo atingido!'
              }
            </p>
          </div>

          <div className="grid grid-cols-4 gap-3 mt-4">
            {stats.map((stat) => (
              <div key={stat.label} className={cn('rounded-xl p-3 text-center', stat.color.split(' ')[1])}>
                <stat.icon className={cn('size-4 mx-auto mb-1', stat.color.split(' ')[0])} />
                <p className="text-lg font-bold text-slate-900">{formatNumber(stat.value)}</p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <p className="text-sm font-semibold text-slate-900 mb-2">Pontos totais</p>
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-slate-100 rounded-full h-4 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full"
                  style={{ width: `${Math.min(100, (user.points / 5000) * 100)}%` }}
                />
              </div>
              <span className="text-sm font-bold text-green-600">{formatNumber(user.points)} pts</span>
            </div>
          </div>
        </CardBody>
      </Card>

      <div className="flex bg-slate-100 rounded-lg p-1">
        {(['surveys', 'badges', 'stats'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
              tab === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {t === 'surveys' ? 'Minhas Pesquisas' : t === 'badges' ? 'Badges' : 'Estatísticas'}
          </button>
        ))}
      </div>

      {tab === 'surveys' && (
        <div className="space-y-4">
          {userSurveys.length > 0
            ? userSurveys.map((s) => <SurveyCard key={s.id} survey={s} compact />)
            : (
              <Card>
                <CardBody className="text-center py-12">
                  <BarChart2 className="size-10 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500">Você ainda não criou nenhuma pesquisa</p>
                </CardBody>
              </Card>
            )
          }
        </div>
      )}

      {tab === 'badges' && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {allBadges.map((badge) => (
            <AchievementCard key={badge.id} badge={badge} unlocked={!!badge.unlockedAt} />
          ))}
        </div>
      )}

      {tab === 'stats' && (
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-900">Estatísticas de atividade</h2>
          </CardHeader>
          <CardBody className="space-y-4">
            {[
              { label: 'Taxa de participação', value: Math.round((user.votesGiven / Math.max(1, user.votesGiven + 10)) * 100), color: 'green' as const },
              { label: 'Taxa de comentários', value: Math.round((user.commentsCount / Math.max(1, user.votesGiven)) * 100), color: 'blue' as const },
              { label: 'Badges desbloqueados', value: Math.round((user.badges.length / BADGE_DEFINITIONS.length) * 100), color: 'purple' as const },
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-700">{item.label}</span>
                  <span className="font-semibold text-slate-900">{item.value}%</span>
                </div>
                <Progress value={item.value} color={item.color} />
              </div>
            ))}
          </CardBody>
        </Card>
      )}
    </div>
  )
}
