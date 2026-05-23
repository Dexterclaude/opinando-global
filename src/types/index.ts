export type UserRole = 'user' | 'moderator' | 'admin'

export type UserLevel = 'Iniciante' | 'Participante' | 'Engajado' | 'Influente' | 'Especialista' | 'Mestre'

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  unlockedAt?: string
}

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: UserRole
  level: UserLevel
  points: number
  xp: number
  badges: Badge[]
  surveysCreated: number
  votesGiven: number
  commentsCount: number
  joinedAt: string
  bio?: string
  location?: string
  isVerified: boolean
}

export type SurveyCategory =
  | 'politica'
  | 'economia'
  | 'saude'
  | 'educacao'
  | 'tecnologia'
  | 'esporte'
  | 'cultura'
  | 'seguranca'
  | 'meio-ambiente'
  | 'entretenimento'
  | 'outros'

export type SurveyType = 'multipla-escolha' | 'sim-nao' | 'escala' | 'texto-livre'

export type SurveyStatus = 'pending' | 'active' | 'closed' | 'rejected'

export interface SurveyOption {
  id: string
  text: string
  votes: number
  percentage: number
}

export interface Survey {
  id: string
  title: string
  description?: string
  type: SurveyType
  category: SurveyCategory
  options: SurveyOption[]
  author: User
  createdAt: string
  expiresAt?: string
  status: SurveyStatus
  totalVotes: number
  commentsCount: number
  tags: string[]
  isAnonymous: boolean
  allowComments: boolean
  isTrending: boolean
  userVotedOptionId?: string
  region?: string
}

export interface Comment {
  id: string
  surveyId: string
  author: User
  text: string
  createdAt: string
  likes: number
  userLiked: boolean
  replies?: Comment[]
}

export interface FeedItem {
  id: string
  type: 'survey_created' | 'survey_voted' | 'achievement' | 'trending'
  survey?: Survey
  user: User
  timestamp: string
  message?: string
}

export interface RankingEntry {
  position: number
  user: User
  score: number
  change: number
}

export interface SurveyRankingEntry {
  position: number
  survey: Survey
  score: number
}

export interface AdminStats {
  totalUsers: number
  totalSurveys: number
  totalVotes: number
  totalComments: number
  activeUsers: number
  pendingSurveys: number
  dailyVotes: number[]
  categoryBreakdown: { category: string; count: number }[]
  regionBreakdown: { region: string; count: number }[]
}

export interface Notification {
  id: string
  type: 'vote' | 'comment' | 'badge' | 'level_up' | 'survey_approved'
  message: string
  isRead: boolean
  createdAt: string
  link?: string
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
}

export interface RealtimeEvent {
  type: 'new_vote' | 'new_comment' | 'new_survey' | 'user_joined'
  payload: Record<string, unknown>
  timestamp: string
}
