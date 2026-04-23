import { apiClient, apiFetch } from '@/lib/api/client'
import type { ApiResponse } from '@/types/api'
import type { Proposal } from '@/types/proposal'
import type { GenerateProposalRequest } from '@/types/proposal'

function asString(value: unknown): string | null {
  if (typeof value !== 'string') {
    return null
  }
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed : null
}

function asNumber(value: unknown): number | null {
  return typeof value === 'number' && Number.isFinite(value) ? value : null
}

function asStatus(value: unknown): Proposal['status'] {
  if (value === 'submitted' || value === 'won' || value === 'lost') {
    return value
  }
  return 'draft'
}

export function normalizeProposal(raw: unknown): Proposal | null {
  if (!raw || typeof raw !== 'object') {
    return null
  }

  const record = raw as Record<string, unknown>
  const id = asString(record.id)
  const jobId = asString(record.job_id)
  const createdAt = asString(record.created_at)

  if (!id || !jobId || !createdAt) {
    return null
  }

  return {
    id,
    job_id: jobId,
    text: asString(record.text),
    bid_amount: asNumber(record.bid_amount),
    bid_currency: asString(record.bid_currency),
    status: asStatus(record.status),
    user_id: asString(record.user_id) ?? undefined,
    price_rationale: asString(record.price_rationale),
    market_rate_low: asNumber(record.market_rate_low),
    market_rate_high: asNumber(record.market_rate_high),
    llm_model: asString(record.llm_model),
    generation_ms: asNumber(record.generation_ms),
    created_at: createdAt,
    updated_at: asString(record.updated_at),
  }
}

export function getProposals() {
  return apiFetch<unknown[]>('proposals').then((items) =>
    items.map(normalizeProposal).filter((item): item is Proposal => item !== null),
  )
}

export function getProposal(id: string) {
  return apiFetch<unknown>(`proposals/${id}`).then((item) => {
    const normalized = normalizeProposal(item)
    if (!normalized) {
      throw new Error('Invalid proposal payload received from API')
    }
    return normalized
  })
}

export function updateProposal(id: string, text: string, bid_amount: number | null) {
  return apiClient.put(`proposals/${id}`, { json: { text, bid_amount } }).json()
}

export async function generateProposal(payload: GenerateProposalRequest) {
  const response = await apiClient
    .post('proposals/generate', { json: payload })
    .json<ApiResponse<unknown> | Proposal>()

  const rawResponse = 'data' in response ? response.data : response

  let raw: unknown = rawResponse
  if (rawResponse && typeof rawResponse === 'object') {
    const record = rawResponse as Record<string, unknown>
    if (record.proposal) {
      raw = record.proposal
    }
  }

  const normalized = normalizeProposal(raw)

  if (!normalized) {
    throw new Error('Invalid generate proposal response')
  }

  return normalized
}
