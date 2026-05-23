export const POINTS = {
  VOTE: 5,
  CREATE_SURVEY: 20,
  COMMENT: 2,
  RECEIVE_COMMENT: 1,
  DAILY_LOGIN: 10,
} as const

export const CATEGORIES = [
  { value: 'politica', label: 'Política' },
  { value: 'economia', label: 'Economia' },
  { value: 'saude', label: 'Saúde' },
  { value: 'educacao', label: 'Educação' },
  { value: 'tecnologia', label: 'Tecnologia' },
  { value: 'esporte', label: 'Esporte' },
  { value: 'cultura', label: 'Cultura' },
  { value: 'seguranca', label: 'Segurança' },
  { value: 'meio-ambiente', label: 'Meio Ambiente' },
  { value: 'entretenimento', label: 'Entretenimento' },
  { value: 'outros', label: 'Outros' },
] as const

export const SURVEY_TYPES = [
  { value: 'multipla-escolha', label: 'Múltipla Escolha' },
  { value: 'sim-nao', label: 'Sim ou Não' },
  { value: 'escala', label: 'Escala (1-5)' },
  { value: 'texto-livre', label: 'Texto Livre' },
] as const

export const REGIONS = [
  'Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul',
  'São Paulo', 'Rio de Janeiro', 'Minas Gerais', 'Bahia',
  'Paraná', 'Rio Grande do Sul', 'Santa Catarina',
]

export const BADGE_DEFINITIONS = [
  { id: 'first-vote', name: 'Primeiro Voto', description: 'Votou pela primeira vez', icon: '🗳️' },
  { id: 'ten-votes', name: 'Participativo', description: 'Completou 10 votos', icon: '✅' },
  { id: 'hundred-votes', name: 'Eleitor Assíduo', description: 'Completou 100 votos', icon: '🏆' },
  { id: 'first-survey', name: 'Criador', description: 'Criou sua primeira pesquisa', icon: '📊' },
  { id: 'ten-surveys', name: 'Pesquisador', description: 'Criou 10 pesquisas', icon: '🔬' },
  { id: 'commentator', name: 'Comentarista', description: 'Fez 20 comentários', icon: '💬' },
  { id: 'trending', name: 'Viral', description: 'Pesquisa chegou a 1000 votos', icon: '🔥' },
  { id: 'weekly-top', name: 'Top da Semana', description: 'Ficou no top 10 semanal', icon: '⭐' },
] as const
