import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus, Trash2, Info } from 'lucide-react'
import { useSurveyStore } from '../../store/surveyStore'
import { useAuthStore } from '../../store/authStore'
import { useUIStore } from '../../store/uiStore'
import type { Survey } from '../../types'
import { Button } from '../ui/Button'
import { Input, Textarea, Select } from '../ui/Input'
import { Card, CardHeader, CardBody } from '../ui/Card'
import { CATEGORIES, SURVEY_TYPES, REGIONS } from '../../lib/constants'

const schema = z.object({
  title: z.string().min(10, 'Mínimo 10 caracteres').max(200, 'Máximo 200 caracteres'),
  description: z.string().max(1000).optional(),
  type: z.enum(['multipla-escolha', 'sim-nao', 'escala', 'texto-livre']),
  category: z.enum(['politica', 'economia', 'saude', 'educacao', 'tecnologia', 'esporte', 'cultura', 'seguranca', 'meio-ambiente', 'entretenimento', 'outros']),
  options: z.array(z.object({ text: z.string().min(1, 'Opção não pode ser vazia') })).min(2, 'Mínimo 2 opções'),
  tags: z.string().optional(),
  region: z.string().optional(),
  isAnonymous: z.boolean(),
  allowComments: z.boolean(),
  expiresAt: z.string().optional(),
})

type FormData = z.infer<typeof schema>

export function SurveyForm() {
  const navigate = useNavigate()
  const { addSurvey } = useSurveyStore()
  const { user } = useAuthStore()
  const { addToast } = useUIStore()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const { register, handleSubmit, watch, control, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      type: 'multipla-escolha',
      category: 'outros',
      options: [{ text: '' }, { text: '' }],
      isAnonymous: false,
      allowComments: true,
    },
  })

  const { fields, append, remove } = useFieldArray({ control, name: 'options' })
  const type = watch('type')

  const getDefaultOptions = (t: string) => {
    if (t === 'sim-nao') return [{ text: 'Sim' }, { text: 'Não' }]
    if (t === 'escala') return [1, 2, 3, 4, 5].map((n) => ({ text: `${n} — ${n === 1 ? 'Péssimo' : n === 5 ? 'Excelente' : ''}` }))
    return [{ text: '' }, { text: '' }]
  }

  const handleTypeChange = (t: string) => {
    setValue('type', t as FormData['type'])
    if (t !== 'texto-livre') {
      const opts = getDefaultOptions(t)
      setValue('options', opts)
    }
  }

  const onSubmit = async (data: FormData) => {
    if (!user) return
    setIsSubmitting(true)
    await new Promise((r) => setTimeout(r, 800))

    const totalOptions = data.options.map((o, i) => ({
      id: `o_${i}`,
      text: o.text,
      votes: 0,
      percentage: 0,
    }))

    const survey: Survey = {
      id: `s_${Date.now()}`,
      title: data.title,
      description: data.description,
      type: data.type,
      category: data.category,
      options: totalOptions,
      author: user,
      createdAt: new Date().toISOString(),
      expiresAt: data.expiresAt || undefined,
      status: user.role === 'admin' ? 'active' : 'active',
      totalVotes: 0,
      commentsCount: 0,
      tags: data.tags?.split(',').map((t) => t.trim()).filter(Boolean) ?? [],
      isAnonymous: data.isAnonymous,
      allowComments: data.allowComments,
      isTrending: false,
      region: data.region,
    }

    addSurvey(survey)
    addToast('success', '+20 pontos! Pesquisa criada com sucesso!')
    setIsSubmitting(false)
    navigate(`/pesquisa/${survey.id}`)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardHeader>
          <h2 className="font-semibold text-slate-900">Informações Básicas</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <Input
            {...register('title')}
            label="Título da pesquisa *"
            placeholder="Ex: Você apoia a reforma da previdência?"
            error={errors.title?.message}
          />
          <Textarea
            {...register('description')}
            label="Descrição (opcional)"
            placeholder="Contextualize sua pesquisa..."
            rows={3}
            error={errors.description?.message}
          />
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Tipo de pesquisa *"
              value={type}
              onChange={(e) => handleTypeChange(e.target.value)}
            >
              {SURVEY_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </Select>
            <Select {...register('category')} label="Categoria *" error={errors.category?.message}>
              {CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </Select>
          </div>
        </CardBody>
      </Card>

      {type !== 'texto-livre' && (
        <Card>
          <CardHeader>
            <h2 className="font-semibold text-slate-900">Opções de Resposta</h2>
          </CardHeader>
          <CardBody className="space-y-3">
            {fields.map((field, index) => (
              <div key={field.id} className="flex gap-2">
                <Input
                  {...register(`options.${index}.text`)}
                  placeholder={`Opção ${index + 1}`}
                  error={errors.options?.[index]?.text?.message}
                  className="flex-1"
                />
                {fields.length > 2 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="size-4" />
                  </button>
                )}
              </div>
            ))}
            {type === 'multipla-escolha' && fields.length < 6 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => append({ text: '' })}
              >
                <Plus className="size-4" />
                Adicionar opção
              </Button>
            )}
          </CardBody>
        </Card>
      )}

      <Card>
        <CardHeader>
          <h2 className="font-semibold text-slate-900">Configurações</h2>
        </CardHeader>
        <CardBody className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              {...register('tags')}
              label="Tags (separadas por vírgula)"
              placeholder="política, economia, brasil"
            />
            <Select {...register('region')} label="Região">
              <option value="">Nacional</option>
              {REGIONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </Select>
          </div>
          <Input
            {...register('expiresAt')}
            type="datetime-local"
            label="Data de encerramento (opcional)"
          />
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" {...register('isAnonymous')} className="size-4 rounded accent-green-600" />
              <div>
                <p className="text-sm font-medium text-slate-900">Pesquisa anônima</p>
                <p className="text-xs text-slate-500">Seu nome não aparecerá na pesquisa</p>
              </div>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input type="checkbox" {...register('allowComments')} className="size-4 rounded accent-green-600" />
              <div>
                <p className="text-sm font-medium text-slate-900">Permitir comentários</p>
                <p className="text-xs text-slate-500">Participantes poderão comentar na pesquisa</p>
              </div>
            </label>
          </div>
          <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg text-sm text-blue-700">
            <Info className="size-4 mt-0.5 shrink-0" />
            <p>Ao criar uma pesquisa, você ganha <strong>+20 pontos</strong> e cada voto recebido vale <strong>+1 XP</strong>.</p>
          </div>
        </CardBody>
      </Card>

      <div className="flex gap-3 justify-end">
        <Button type="button" variant="secondary" onClick={() => navigate(-1)}>
          Cancelar
        </Button>
        <Button type="submit" loading={isSubmitting}>
          Publicar Pesquisa
        </Button>
      </div>
    </form>
  )
}
