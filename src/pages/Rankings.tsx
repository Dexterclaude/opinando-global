import { useState } from 'react'
import { Trophy, TrendingUp, TrendingDown, Minus, Crown, Medal, Award } from 'lucide-react'
import { mockRanking } from '../lib/mockData'
import { useSurveyStore } from '../store/surveyStore'
import { Card, CardHeader, CardBody } from '../components/ui/Card'
import { Avatar } from '../components/ui/Avatar'
import { LevelBadge } from '../components/gamification/LevelBadge'
import { formatNumber } from '../lib/utils'

type Period = 'weekly' | 'monthly' | 'alltime'

function PositionIcon({ pos }: { pos: number }) {
  if (pos === 1) return <Crown className="size-5 text-yellow-500" />
  if (pos === 2) return <Medal className="size-5 text-slate-400" />
  if (pos === 3) return <Award className="size-5 text-amber-600" />
  return <span className="text-sm font-bold text-slate-500 w-5 text-center">{pos}</span>
}

function ChangeIndicator({ change }: { change: number }) {
  if (change > 0) return <span className="flex items-center gap-0.5 text-xs text-green-600 font-medium"><TrendingUp className="size-3" />+{change}</span>
  if (change < 0) return <span className="flex items-center gap-0.5 text-xs text-red-500 font-medium"><TrendingDown className="size-3" />{change}</span>
  return <span className="flex items-center gap-0.5 text-xs text-slate-400"><Minus className="size-3" /></span>
}

export function Rankings() {
  const [period, setPeriod] = useState<Period>('alltime')
  const [tab, setTab] = useState<'users' | 'surveys'>('users')
  const { surveys } = useSurveyStore()

  const topSurveys = [...surveys]
    .sort((a, b) => b.totalVotes - a.totalVotes)
    .slice(0, 10)
    .map((survey, i) => ({ position: i + 1, survey, score: survey.totalVotes }))

  const periodLabel = { weekly: 'Semana', monthly: 'Mês', alltime: 'Geral' }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Trophy className="size-6 text-yellow-500" />
            Rankings
          </h1>
          <p className="text-slate-500 text-sm mt-0.5">Os mais engajados do Brasil Opina</p>
        </div>
      </div>

      <div className="flex gap-2">
        <div className="flex bg-slate-100 rounded-lg p-1 flex-1">
          {(['users', 'surveys'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${
                tab === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {t === 'users' ? 'Usuários' : 'Pesquisas'}
            </button>
          ))}
        </div>

        <div className="flex bg-slate-100 rounded-lg p-1">
          {(Object.entries(periodLabel) as [Period, string][]).map(([p, l]) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                period === p ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {tab === 'users' && (
        <>
          <div className="grid md:grid-cols-3 gap-4">
            {mockRanking.slice(0, 3).map((entry) => {
              const colors = ['from-yellow-400 to-amber-500', 'from-slate-300 to-slate-400', 'from-amber-500 to-amber-600']
              return (
                <Card key={entry.user.id} className="overflow-hidden">
                  <div className={`bg-gradient-to-r ${colors[entry.position - 1]} p-3 text-white text-center`}>
                    <PositionIcon pos={entry.position} />
                  </div>
                  <CardBody className="text-center space-y-2">
                    <Avatar user={entry.user} size="lg" className="mx-auto" />
                    <div>
                      <p className="font-bold text-slate-900">{entry.user.name}</p>
                      <LevelBadge level={entry.user.level} size="sm" />
                    </div>
                    <p className="text-2xl font-bold text-green-600">{formatNumber(entry.score)}</p>
                    <p className="text-xs text-slate-500">pontos</p>
                    <div className="flex justify-center">
                      <ChangeIndicator change={entry.change} />
                    </div>
                  </CardBody>
                </Card>
              )
            })}
          </div>

          <Card>
            <CardHeader>
              <h2 className="font-semibold text-slate-900">Top 10 — {periodLabel[period]}</h2>
            </CardHeader>
            <div className="divide-y divide-slate-100">
              {mockRanking.map((entry) => (
                <div key={entry.user.id} className="flex items-center gap-4 px-6 py-3 hover:bg-slate-50 transition-colors">
                  <div className="w-8 flex justify-center">
                    <PositionIcon pos={entry.position} />
                  </div>
                  <Avatar user={entry.user} size="sm" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{entry.user.name}</p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500">{entry.user.level}</span>
                      <span className="text-xs text-slate-300">·</span>
                      <span className="text-xs text-slate-500">{entry.user.surveysCreated} pesquisas</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900">{formatNumber(entry.score)} pts</p>
                    <ChangeIndicator change={entry.change} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </>
      )}

      {tab === 'surveys' && (
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-900">Pesquisas mais votadas</h2>
          </CardHeader>
          <div className="divide-y divide-slate-100">
            {topSurveys.map((entry) => (
              <div key={entry.survey.id} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50 transition-colors">
                <div className="w-8 flex justify-center">
                  <PositionIcon pos={entry.position} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-900 line-clamp-1">{entry.survey.title}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs text-slate-500">{entry.survey.author.name}</span>
                    <span className="text-xs text-slate-300">·</span>
                    <span className="text-xs text-slate-500">{entry.survey.commentsCount} comentários</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-slate-900">{formatNumber(entry.score)}</p>
                  <p className="text-xs text-slate-500">votos</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
