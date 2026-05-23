import { Flame } from 'lucide-react'
import { useSurveyStore } from '../store/surveyStore'
import { SurveyCard } from '../components/survey/SurveyCard'
import { Card, CardBody } from '../components/ui/Card'
import { formatNumber } from '../lib/utils'

export function Trending() {
  const { surveys } = useSurveyStore()
  const trending = surveys.filter((s) => s.isTrending && s.status === 'active')
  const totalVotes = trending.reduce((sum, s) => sum + s.totalVotes, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Flame className="size-6 text-orange-500" />
          Em Alta
        </h1>
        <p className="text-slate-500 text-sm mt-0.5">
          {trending.length} pesquisas em alta · {formatNumber(totalVotes)} votos nas últimas 24h
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardBody className="text-center py-4">
            <p className="text-3xl font-bold text-orange-500">{trending.length}</p>
            <p className="text-xs text-slate-500 mt-1">Pesquisas em alta</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center py-4">
            <p className="text-3xl font-bold text-green-600">{formatNumber(totalVotes)}</p>
            <p className="text-xs text-slate-500 mt-1">Votos totais</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody className="text-center py-4">
            <p className="text-3xl font-bold text-blue-500">
              {formatNumber(Math.round(totalVotes / Math.max(1, trending.length)))}
            </p>
            <p className="text-xs text-slate-500 mt-1">Média de votos</p>
          </CardBody>
        </Card>
      </div>

      <div className="space-y-4">
        {trending.map((survey, i) => (
          <div key={survey.id} className="relative">
            <div className="absolute -left-2 -top-2 size-7 bg-orange-500 text-white rounded-full flex items-center justify-center text-xs font-bold shadow-md z-10">
              {i + 1}
            </div>
            <SurveyCard survey={survey} />
          </div>
        ))}
        {trending.length === 0 && (
          <div className="text-center py-16">
            <Flame className="size-12 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500">Nenhuma pesquisa em alta no momento</p>
          </div>
        )}
      </div>
    </div>
  )
}
