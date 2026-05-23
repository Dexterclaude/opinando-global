import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import {
  Shield, Users, BarChart2, Vote, MessageCircle, AlertCircle,
  CheckCircle, XCircle, Trash2, Eye,
} from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts'
import { useAuthStore } from '../store/authStore'
import { useSurveyStore } from '../store/surveyStore'
import { useUIStore } from '../store/uiStore'
import { mockAdminStats, mockUsers } from '../lib/mockData'
import { Card, CardBody, CardHeader } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Avatar } from '../components/ui/Avatar'
import { LevelBadge } from '../components/gamification/LevelBadge'
import { formatNumber, categoryLabel } from '../lib/utils'

const PIE_COLORS = ['#16a34a', '#2563eb', '#7c3aed', '#ea580c', '#dc2626', '#0891b2', '#ca8a04']

type AdminTab = 'dashboard' | 'surveys' | 'users'

export function Admin() {
  const { user } = useAuthStore()
  const { surveys, updateSurveyStatus, deleteSurvey } = useSurveyStore()
  const { addToast } = useUIStore()
  const [tab, setTab] = useState<AdminTab>('dashboard')

  if (!user || (user.role !== 'admin' && user.role !== 'moderator')) {
    return <Navigate to="/" replace />
  }

  const pendingSurveys = surveys.filter((s) => s.status === 'pending')

  const handleApprove = (id: string) => {
    updateSurveyStatus(id, 'active')
    addToast('success', 'Pesquisa aprovada e publicada')
  }

  const handleReject = (id: string) => {
    updateSurveyStatus(id, 'rejected')
    addToast('info', 'Pesquisa rejeitada')
  }

  const handleDelete = (id: string) => {
    deleteSurvey(id)
    addToast('success', 'Pesquisa removida')
  }

  const stats = [
    { icon: Users, label: 'Total de usuários', value: mockAdminStats.totalUsers, sub: `${formatNumber(mockAdminStats.activeUsers)} ativos`, color: 'text-blue-600 bg-blue-50' },
    { icon: BarChart2, label: 'Total de pesquisas', value: mockAdminStats.totalSurveys, sub: `${mockAdminStats.pendingSurveys} pendentes`, color: 'text-green-600 bg-green-50' },
    { icon: Vote, label: 'Total de votos', value: mockAdminStats.totalVotes, sub: `${formatNumber(mockAdminStats.dailyVotes[mockAdminStats.dailyVotes.length - 1])} hoje`, color: 'text-purple-600 bg-purple-50' },
    { icon: MessageCircle, label: 'Comentários', value: mockAdminStats.totalComments, sub: 'total acumulado', color: 'text-orange-600 bg-orange-50' },
  ]

  const weekdays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
  const voteData = mockAdminStats.dailyVotes.map((v, i) => ({ day: weekdays[i], votos: v }))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Shield className="size-6 text-slate-600" />
            Painel Admin
          </h1>
          <p className="text-slate-500 text-sm">Gestão completa da plataforma</p>
        </div>
        {pendingSurveys.length > 0 && (
          <div className="flex items-center gap-2 bg-yellow-50 text-yellow-700 px-3 py-2 rounded-lg text-sm font-medium">
            <AlertCircle className="size-4" />
            {pendingSurveys.length} pesquisa{pendingSurveys.length > 1 ? 's' : ''} pendente{pendingSurveys.length > 1 ? 's' : ''}
          </div>
        )}
      </div>

      <div className="flex bg-slate-100 rounded-lg p-1">
        {([['dashboard', 'Dashboard'], ['surveys', 'Pesquisas'], ['users', 'Usuários']] as [AdminTab, string][]).map(([t, l]) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
              tab === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      {tab === 'dashboard' && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardBody className="py-4">
                  <div className={`inline-flex p-2.5 rounded-xl mb-3 ${stat.color.split(' ')[1]}`}>
                    <stat.icon className={`size-5 ${stat.color.split(' ')[0]}`} />
                  </div>
                  <p className="text-2xl font-bold text-slate-900">{formatNumber(stat.value)}</p>
                  <p className="text-sm text-slate-700 font-medium">{stat.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{stat.sub}</p>
                </CardBody>
              </Card>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <h2 className="font-semibold text-slate-900">Votos por dia (última semana)</h2>
              </CardHeader>
              <CardBody>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={voteData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                    <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="votos" fill="#16a34a" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="font-semibold text-slate-900">Pesquisas por categoria</h2>
              </CardHeader>
              <CardBody>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={mockAdminStats.categoryBreakdown}
                      dataKey="count"
                      nameKey="category"
                      cx="50%"
                      cy="50%"
                      outerRadius={70}
                      label={({ category, percent }) => `${category} ${Math.round((percent ?? 0) * 100)}%`}
                      labelLine={false}
                    >
                      {mockAdminStats.categoryBreakdown.map((_, i) => (
                        <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardBody>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <h2 className="font-semibold text-slate-900">Votos por região</h2>
            </CardHeader>
            <CardBody>
              <div className="space-y-3">
                {mockAdminStats.regionBreakdown.map((item) => {
                  const max = Math.max(...mockAdminStats.regionBreakdown.map((r) => r.count))
                  const pct = Math.round((item.count / max) * 100)
                  return (
                    <div key={item.region} className="flex items-center gap-3">
                      <span className="text-sm text-slate-700 w-28">{item.region}</span>
                      <div className="flex-1 bg-slate-100 rounded-full h-2.5 overflow-hidden">
                        <div className="h-full bg-green-500 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-sm font-medium text-slate-900 w-20 text-right">{formatNumber(item.count)}</span>
                    </div>
                  )
                })}
              </div>
            </CardBody>
          </Card>
        </>
      )}

      {tab === 'surveys' && (
        <div className="space-y-4">
          {pendingSurveys.length > 0 && (
            <Card className="border-yellow-200 bg-yellow-50">
              <CardHeader>
                <h2 className="font-semibold text-yellow-800 flex items-center gap-2">
                  <AlertCircle className="size-4" />
                  Pesquisas aguardando aprovação ({pendingSurveys.length})
                </h2>
              </CardHeader>
              <div className="divide-y divide-yellow-100">
                {pendingSurveys.map((survey) => (
                  <div key={survey.id} className="px-6 py-4 flex items-start gap-4">
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">{survey.title}</p>
                      <p className="text-sm text-slate-500 mt-0.5">Por {survey.author.name} · {survey.category}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Button size="sm" onClick={() => handleApprove(survey.id)}>
                        <CheckCircle className="size-4" />
                        Aprovar
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => handleReject(survey.id)}>
                        <XCircle className="size-4" />
                        Rejeitar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          <Card>
            <CardHeader>
              <h2 className="font-semibold text-slate-900">Todas as pesquisas ({surveys.length})</h2>
            </CardHeader>
            <div className="divide-y divide-slate-100">
              {surveys.slice(0, 20).map((survey) => (
                <div key={survey.id} className="px-6 py-3 flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{survey.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                        survey.status === 'active' ? 'bg-green-100 text-green-700' :
                        survey.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        survey.status === 'rejected' ? 'bg-red-100 text-red-700' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {survey.status === 'active' ? 'Ativa' : survey.status === 'pending' ? 'Pendente' : survey.status === 'rejected' ? 'Rejeitada' : 'Encerrada'}
                      </span>
                      <span className="text-xs text-slate-500">{formatNumber(survey.totalVotes)} votos</span>
                      <span className="text-xs text-slate-500">{categoryLabel(survey.category)}</span>
                    </div>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button className="p-1.5 text-slate-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                      <Eye className="size-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(survey.id)}
                      className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {tab === 'users' && (
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-900">Usuários ({mockUsers.length})</h2>
          </CardHeader>
          <div className="divide-y divide-slate-100">
            {mockUsers.map((u) => (
              <div key={u.id} className="px-6 py-4 flex items-center gap-4">
                <Avatar user={u} size="sm" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-slate-900 truncate">{u.name}</p>
                    <LevelBadge level={u.level} size="sm" />
                  </div>
                  <p className="text-xs text-slate-500">{u.email} · {u.role}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-sm font-bold text-slate-900">{formatNumber(u.points)} pts</p>
                  <p className="text-xs text-slate-500">{u.surveysCreated} pesquisas · {u.votesGiven} votos</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
