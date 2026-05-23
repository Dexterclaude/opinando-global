import { useState } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff } from 'lucide-react'
import { useAuthStore } from '../store/authStore'
import { useUIStore } from '../store/uiStore'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'

const loginSchema = z.object({
  email: z.string().email('E-mail inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
})

const registerSchema = loginSchema.extend({
  name: z.string().min(3, 'Nome muito curto'),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Senhas não conferem',
  path: ['confirmPassword'],
})

type LoginData = z.infer<typeof loginSchema>
type RegisterData = z.infer<typeof registerSchema>

export function Auth() {
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [showPass, setShowPass] = useState(false)
  const { login, register: registerUser, isAuthenticated, isLoading } = useAuthStore()
  const { addToast } = useUIStore()
  const navigate = useNavigate()

  const loginForm = useForm<LoginData>({ resolver: zodResolver(loginSchema) })
  const registerForm = useForm<RegisterData>({ resolver: zodResolver(registerSchema) })

  if (isAuthenticated) return <Navigate to="/" replace />

  const handleLogin = async (data: LoginData) => {
    const ok = await login(data.email, data.password)
    if (ok) {
      addToast('success', 'Bem-vindo de volta!')
      navigate('/')
    }
  }

  const handleRegister = async (data: RegisterData) => {
    const ok = await registerUser(data.name, data.email, data.password)
    if (ok) {
      addToast('success', 'Conta criada! Bem-vindo ao Brasil Opina!')
      navigate('/')
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="size-16 bg-green-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
            BO
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Brasil Opina</h1>
          <p className="text-slate-500 mt-1">A voz do povo, em tempo real</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="flex border-b border-slate-100">
            {(['login', 'register'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-3.5 text-sm font-semibold transition-colors ${
                  mode === m
                    ? 'text-green-600 border-b-2 border-green-600 bg-green-50/50'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {m === 'login' ? 'Entrar' : 'Cadastrar'}
              </button>
            ))}
          </div>

          <div className="p-6">
            {mode === 'login' ? (
              <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
                <Input
                  {...loginForm.register('email')}
                  label="E-mail"
                  type="email"
                  placeholder="seu@email.com"
                  error={loginForm.formState.errors.email?.message}
                />
                <div className="relative">
                  <Input
                    {...loginForm.register('password')}
                    label="Senha"
                    type={showPass ? 'text' : 'password'}
                    placeholder="••••••••"
                    error={loginForm.formState.errors.password?.message}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-8 text-slate-400 hover:text-slate-600"
                  >
                    {showPass ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
                <Button type="submit" className="w-full" loading={isLoading} size="lg">
                  Entrar
                </Button>
                <p className="text-xs text-center text-slate-500">
                  Use qualquer e-mail para demonstração (ex: carlos@example.com)
                </p>
              </form>
            ) : (
              <form onSubmit={registerForm.handleSubmit(handleRegister)} className="space-y-4">
                <Input
                  {...registerForm.register('name')}
                  label="Nome completo"
                  placeholder="João Silva"
                  error={registerForm.formState.errors.name?.message}
                />
                <Input
                  {...registerForm.register('email')}
                  label="E-mail"
                  type="email"
                  placeholder="seu@email.com"
                  error={registerForm.formState.errors.email?.message}
                />
                <Input
                  {...registerForm.register('password')}
                  label="Senha"
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  error={registerForm.formState.errors.password?.message}
                />
                <Input
                  {...registerForm.register('confirmPassword')}
                  label="Confirmar senha"
                  type="password"
                  placeholder="Repita a senha"
                  error={registerForm.formState.errors.confirmPassword?.message}
                />
                <Button type="submit" className="w-full" loading={isLoading} size="lg">
                  Criar conta grátis
                </Button>
              </form>
            )}
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Ao continuar, você concorda com nossos Termos de Uso e Política de Privacidade.
        </p>
      </div>
    </div>
  )
}
