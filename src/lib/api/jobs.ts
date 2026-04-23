import { apiClient, apiFetch } from '@/lib/api/client'
import type { Job } from '@/types/job'

function toStringOrNull(value: unknown): string | null {
  if (typeof value !== 'string') {
    return null
  }
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : null
}

function toNumberOrNull(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null
}

function toBoolean(value: unknown): boolean {
  return value === true
}

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return []
  }
  return value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
}

export function normalizeJob(raw: unknown): Job | null {
  if (!raw || typeof raw !== 'object') {
    return null
  }

  const record = raw as Record<string, unknown>
  const id = toStringOrNull(record.id)
  const upworkId = toStringOrNull(record.upwork_id)
  const title = toStringOrNull(record.title)
  const description = toStringOrNull(record.description)

  if (!id || !title) {
    return null
  }

  const matchScoreRaw = typeof record.match_score === 'number' ? record.match_score : 0
  const match_score = Math.min(1, Math.max(0, Number.isFinite(matchScoreRaw) ? matchScoreRaw : 0))

  return {
    id,
    upwork_id: upworkId ?? id,
    title,
    description: description ?? 'No description provided.',
    budget_min: toNumberOrNull(record.budget_min),
    budget_max: toNumberOrNull(record.budget_max),
    skills: toStringArray(record.skills),
    match_score,
    score_reasons: toStringArray(record.score_reasons),
    is_applied: toBoolean(record.is_applied),
    posted_at: toStringOrNull(record.posted_at),
    created_at: toStringOrNull(record.created_at),
  }
}

export function getJobs(filters?: { min_score?: number; is_applied?: boolean }) {
  return apiFetch<unknown[]>('jobs', filters).then((items) =>
    items.map(normalizeJob).filter((item): item is Job => item !== null),
  )
}

export function getJob(id: string) {
  return apiFetch<unknown>(`jobs/${id}`).then((item) => {
    const normalized = normalizeJob(item)
    if (!normalized) {
      throw new Error('Invalid job payload received from API')
    }
    return normalized
  })
}

export function applyToJob(jobId: string) {
  return apiClient.post(`jobs/${jobId}/apply`).json()
}
