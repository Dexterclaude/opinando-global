import { Navigate } from 'react-router-dom'
import { PlusCircle } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { SurveyForm } from '../components/survey/SurveyForm'

export function CreateSurvey() {
  const { isAuthenticated } = useAuthStore()

  if (!isAuthenticated) return <Navigate to="/auth" replace />

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <PlusCircle className="size-6 text-green-600" />
          Criar Nova Pesquisa
        </h1>
        <p className="text-slate-500 text-sm mt-0.5">
          Compartilhe uma questão e descubra o que o Brasil pensa
        </p>
      </div>
      <SurveyForm />
    </div>
  )
}
