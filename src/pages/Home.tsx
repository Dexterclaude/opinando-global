import { Link } from 'react-router-dom'
import { TrendingUp, BarChart2, Trophy, ArrowRight, Users, Vote, MessageCircle } from 'lucide-react'
import { useSurveyStore } from '../store/surveyStore'
import { useAuthStore } from '../store/authStore'
import { SurveyCard } from '../components/survey/SurveyCard'
import { Card, CardBody } from '../components/ui/Card'
import { Button } from '../components/ui/Button'

export function Home() {
  const { surveys } = useSurveyStore()
  const { isAuthenticated } = useAuthStore()

  const trending = surveys.filter((s) => s.isTrending && s.status === 'active').slice(0, 3)
  const recent = surveys.filter((s) => s.status === 'active').slice(0, 3)

  const stats = [
    { icon: Users, label: 'Usuários', value: '48.3k', color: 'text-blue-600 bg-blue-100' },
    { icon: Vote, label: 'Votos hoje', value: '12.4k', color: 'text-green-600 bg-green-100' },
    { icon: BarChart2, label: 'Pesquisas ativas', value: '284', color: 'text-purple-600 bg-purple-100' },
    { icon: MessageCircle, label: 'Comentários', value: '98.4k', color: 'text-orange-600 bg-orange-100' },
  ]

  return (
    <div className="space-y-8">
      {!isAuthenticated && (
        <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-8 text-white">
          <div className="max-w-xl">
            <h1 className="text-3xl font-bold mb-3">A voz do Brasil em um só lugar</h1>
            <p className="text-green-100 text-lg mb-6">
              Participe de pesquisas, vote, opine e acompanhe o que o Brasil está pensando em tempo real.
            </p>
            <div className="flex gap-3">
              <Link to="/auth">
                <Button size="lg" className="bg-white text-green-700 hover:bg-green-50">
                  Participar grátis
                  <ArrowRight className="size-5" />
                </Button>
              </Link>
              <Link to="/feed">
                <Button size="lg" variant="ghost" className="text-white hover:bg-white/20 border border-white/30">
                  Ver pesquisas
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardBody className="flex items-center gap-3 py-4">
              <div className={`p-2.5 rounded-xl ${stat.color}`}>
                <stat.icon className="size-5" />
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <TrendingUp className="size-5 text-orange-500" />
            Em Alta
          </h2>
          <Link to="/trending" className="text-sm text-green-600 hover:text-green-700 flex items-center gap-1 font-medium">
            Ver mais <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="space-y-4">
          {trending.map((survey) => (
            <SurveyCard key={survey.id} survey={survey} compact />
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <BarChart2 className="size-5 text-blue-500" />
            Pesquisas Recentes
          </h2>
          <Link to="/feed" className="text-sm text-green-600 hover:text-green-700 flex items-center gap-1 font-medium">
            Ver todas <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="space-y-4">
          {recent.map((survey) => (
            <SurveyCard key={survey.id} survey={survey} />
          ))}
        </div>
        <div className="mt-4 text-center">
          <Link to="/feed">
            <Button variant="outline">
              Carregar mais pesquisas
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        </div>
      </section>

      <Card className="bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-200">
        <CardBody className="text-center py-8">
          <Trophy className="size-12 text-purple-500 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-slate-900 mb-2">Ganhe pontos e badges</h3>
          <p className="text-slate-600 mb-4 max-w-md mx-auto">
            Cada voto vale +5 pontos, comentários +2, criar pesquisas +20. Suba de nível e mostre sua influência!
          </p>
          <Link to="/rankings">
            <Button variant="outline" className="border-purple-300 text-purple-700 hover:bg-purple-100">
              Ver Rankings
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        </CardBody>
      </Card>
    </div>
  )
}
