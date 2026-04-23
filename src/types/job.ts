export interface Job {
  id: string
  upwork_id: string
  title: string
  description: string
  budget_min: number | null
  budget_max: number | null
  skills: string[]
  match_score: number
  score_reasons: string[]
  is_applied: boolean
  posted_at: string | null
  created_at: string | null
}

export type JobSortField = 'match_score' | 'budget_max' | 'posted_at'
export type JobStatus = 'new' | 'reviewed' | 'applied' | 'won' | 'lost'
