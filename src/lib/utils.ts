import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { formatDistanceToNow, format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import type { UserLevel } from '../types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function timeAgo(date: string) {
  return formatDistanceToNow(new Date(date), { addSuffix: true, locale: ptBR })
}

export function formatDate(date: string) {
  return format(new Date(date), "d 'de' MMMM 'de' yyyy", { locale: ptBR })
}

export function formatNumber(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`
  return String(n)
}

export function levelFromXp(xp: number): UserLevel {
  if (xp >= 10000) return 'Mestre'
  if (xp >= 5000) return 'Especialista'
  if (xp >= 2000) return 'Influente'
  if (xp >= 800) return 'Engajado'
  if (xp >= 200) return 'Participante'
  return 'Iniciante'
}

export function xpToNextLevel(xp: number): { current: number; next: number; label: string } {
  const thresholds: [number, string][] = [
    [200, 'Participante'],
    [800, 'Engajado'],
    [2000, 'Influente'],
    [5000, 'Especialista'],
    [10000, 'Mestre'],
  ]
  for (const [threshold, label] of thresholds) {
    if (xp < threshold) return { current: xp, next: threshold, label }
  }
  return { current: xp, next: xp, label: 'Mestre' }
}

export function levelColor(level: UserLevel): string {
  const map: Record<UserLevel, string> = {
    Iniciante: 'bg-slate-400',
    Participante: 'bg-green-500',
    Engajado: 'bg-blue-500',
    Influente: 'bg-purple-500',
    Especialista: 'bg-orange-500',
    Mestre: 'bg-yellow-500',
  }
  return map[level]
}

export function categoryLabel(cat: string): string {
  const map: Record<string, string> = {
    politica: 'Política',
    economia: 'Economia',
    saude: 'Saúde',
    educacao: 'Educação',
    tecnologia: 'Tecnologia',
    esporte: 'Esporte',
    cultura: 'Cultura',
    seguranca: 'Segurança',
    'meio-ambiente': 'Meio Ambiente',
    entretenimento: 'Entretenimento',
    outros: 'Outros',
  }
  return map[cat] ?? cat
}

export function categoryColor(cat: string): string {
  const map: Record<string, string> = {
    politica: 'bg-red-100 text-red-700',
    economia: 'bg-yellow-100 text-yellow-700',
    saude: 'bg-green-100 text-green-700',
    educacao: 'bg-blue-100 text-blue-700',
    tecnologia: 'bg-purple-100 text-purple-700',
    esporte: 'bg-orange-100 text-orange-700',
    cultura: 'bg-pink-100 text-pink-700',
    seguranca: 'bg-slate-100 text-slate-700',
    'meio-ambiente': 'bg-emerald-100 text-emerald-700',
    entretenimento: 'bg-indigo-100 text-indigo-700',
    outros: 'bg-gray-100 text-gray-700',
  }
  return map[cat] ?? 'bg-gray-100 text-gray-700'
}
