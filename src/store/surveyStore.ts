import { create } from 'zustand'
import type { Survey, Comment, SurveyCategory, SurveyType } from '../types'
import { mockSurveys, mockComments } from '../lib/mockData'

interface SurveyFilters {
  category: SurveyCategory | 'all'
  type: SurveyType | 'all'
  sort: 'recent' | 'popular' | 'trending'
  region: string
  search: string
}

interface SurveyStore {
  surveys: Survey[]
  comments: Record<string, Comment[]>
  filters: SurveyFilters
  isLoading: boolean
  setFilters: (f: Partial<SurveyFilters>) => void
  voteSurvey: (surveyId: string, optionId: string, userId: string) => void
  addComment: (surveyId: string, comment: Comment) => void
  likeComment: (surveyId: string, commentId: string) => void
  addSurvey: (survey: Survey) => void
  updateSurveyStatus: (id: string, status: Survey['status']) => void
  deleteSurvey: (id: string) => void
  getFiltered: () => Survey[]
}

export const useSurveyStore = create<SurveyStore>()((set, get) => ({
  surveys: mockSurveys,
  comments: { s1: mockComments },
  filters: {
    category: 'all',
    type: 'all',
    sort: 'recent',
    region: '',
    search: '',
  },
  isLoading: false,

  setFilters: (f) =>
    set((state) => ({ filters: { ...state.filters, ...f } })),

  voteSurvey: (surveyId, optionId, _userId) =>
    set((state) => ({
      surveys: state.surveys.map((s) => {
        if (s.id !== surveyId) return s
        const newTotal = s.totalVotes + 1
        const updatedOptions = s.options.map((o) => {
          const newVotes = o.id === optionId ? o.votes + 1 : o.votes
          return { ...o, votes: newVotes, percentage: Math.round((newVotes / newTotal) * 100) }
        })
        return {
          ...s,
          options: updatedOptions,
          totalVotes: newTotal,
          userVotedOptionId: optionId,
        }
      }),
    })),

  addComment: (surveyId, comment) =>
    set((state) => ({
      comments: {
        ...state.comments,
        [surveyId]: [comment, ...(state.comments[surveyId] ?? [])],
      },
      surveys: state.surveys.map((s) =>
        s.id === surveyId ? { ...s, commentsCount: s.commentsCount + 1 } : s
      ),
    })),

  likeComment: (surveyId, commentId) =>
    set((state) => ({
      comments: {
        ...state.comments,
        [surveyId]: (state.comments[surveyId] ?? []).map((c) =>
          c.id === commentId
            ? { ...c, likes: c.userLiked ? c.likes - 1 : c.likes + 1, userLiked: !c.userLiked }
            : c
        ),
      },
    })),

  addSurvey: (survey) =>
    set((state) => ({ surveys: [survey, ...state.surveys] })),

  updateSurveyStatus: (id, status) =>
    set((state) => ({
      surveys: state.surveys.map((s) => (s.id === id ? { ...s, status } : s)),
    })),

  deleteSurvey: (id) =>
    set((state) => ({ surveys: state.surveys.filter((s) => s.id !== id) })),

  getFiltered: () => {
    const { surveys, filters } = get()
    let result = surveys.filter((s) => s.status !== 'pending' || s.status === 'pending')

    if (filters.category !== 'all') result = result.filter((s) => s.category === filters.category)
    if (filters.type !== 'all') result = result.filter((s) => s.type === filters.type)
    if (filters.region) result = result.filter((s) => s.region === filters.region)
    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(
        (s) => s.title.toLowerCase().includes(q) || s.tags.some((t) => t.toLowerCase().includes(q))
      )
    }

    if (filters.sort === 'popular') result = [...result].sort((a, b) => b.totalVotes - a.totalVotes)
    else if (filters.sort === 'trending') result = [...result].filter((s) => s.isTrending)
    else result = [...result].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    return result
  },
}))
