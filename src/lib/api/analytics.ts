import { apiFetch } from '@/lib/api/client'

export interface DashboardAnalytics {
  total_applications: number
  wins: number
  active_proposals: number
  avg_match_score: number
  weekly_win_rate: Array<{ week: string; win_rate: number; applications: number }>
}

export function getAnalytics() {
  return apiFetch<DashboardAnalytics>('analytics/overview')
}
