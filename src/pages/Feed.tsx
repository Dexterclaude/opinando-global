import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Filter, Search, X } from 'lucide-react'
import { useSurveyStore } from '../store/surveyStore'
import { SurveyCard } from '../components/survey/SurveyCard'
import { SurveyCardSkeleton } from '../components/ui/Skeleton'
import { Button } from '../components/ui/Button'
import { CATEGORIES, SURVEY_TYPES } from '../lib/constants'

export function Feed() {
  const { filters, setFilters, getFiltered } = useSurveyStore()
  const [searchParams] = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const q = searchParams.get('q')
    if (q) setFilters({ search: q })
    const t = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(t)
  }, [searchParams, setFilters])

  const surveys = getFiltered().filter((s) => s.status === 'active')

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Feed de Pesquisas</h1>
          <p className="text-slate-500 text-sm mt-0.5">{surveys.length} pesquisas encontradas</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => setShowFilters(!showFilters)}>
          <Filter className="size-4" />
          Filtros
        </Button>
      </div>

      {showFilters && (
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-medium text-sm text-slate-900">Filtros</span>
            <button
              onClick={() => {
                setFilters({ category: 'all', type: 'all', sort: 'recent', region: '', search: '' })
              }}
              className="text-xs text-red-500 hover:text-red-600"
            >
              Limpar tudo
            </button>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
            <input
              value={filters.search}
              onChange={(e) => setFilters({ search: e.target.value })}
              placeholder="Buscar pesquisas..."
              className="w-full pl-9 pr-4 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            {filters.search && (
              <button
                onClick={() => setFilters({ search: '' })}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-600 mb-1.5 block">Ordenar por</label>
              <div className="flex flex-col gap-1">
                {([['recent', 'Mais recentes'], ['popular', 'Mais votadas'], ['trending', 'Em alta']] as const).map(([v, l]) => (
                  <button
                    key={v}
                    onClick={() => setFilters({ sort: v })}
                    className={`text-sm px-3 py-1.5 rounded-lg text-left transition-colors ${
                      filters.sort === v ? 'bg-green-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-600 mb-1.5 block">Categoria</label>
              <div className="flex flex-col gap-1 max-h-40 overflow-y-auto">
                <button
                  onClick={() => setFilters({ category: 'all' })}
                  className={`text-sm px-3 py-1.5 rounded-lg text-left transition-colors ${
                    filters.category === 'all' ? 'bg-green-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Todas
                </button>
                {CATEGORIES.map((c) => (
                  <button
                    key={c.value}
                    onClick={() => setFilters({ category: c.value })}
                    className={`text-sm px-3 py-1.5 rounded-lg text-left transition-colors ${
                      filters.category === c.value ? 'bg-green-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-slate-600 mb-1.5 block">Tipo</label>
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => setFilters({ type: 'all' })}
                  className={`text-sm px-3 py-1.5 rounded-lg text-left transition-colors ${
                    filters.type === 'all' ? 'bg-green-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Todos
                </button>
                {SURVEY_TYPES.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setFilters({ type: t.value })}
                    className={`text-sm px-3 py-1.5 rounded-lg text-left transition-colors ${
                      filters.type === t.value ? 'bg-green-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {loading
          ? Array.from({ length: 3 }).map((_, i) => <SurveyCardSkeleton key={i} />)
          : surveys.map((survey) => <SurveyCard key={survey.id} survey={survey} />)
        }

        {!loading && surveys.length === 0 && (
          <div className="text-center py-16">
            <p className="text-4xl mb-4">🔍</p>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Nenhuma pesquisa encontrada</h3>
            <p className="text-slate-500">Tente ajustar seus filtros ou criar uma nova pesquisa.</p>
          </div>
        )}
      </div>
    </div>
  )
}
