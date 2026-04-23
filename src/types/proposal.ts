import type { Job } from '@/types/job'

export interface Proposal {
  id: string
  job_id: string
  text: string | null
  bid_amount: number | null
  bid_currency: string | null
  status: 'draft' | 'submitted' | 'won' | 'lost'
  user_id?: string
  price_rationale?: string | null
  market_rate_low?: number | null
  market_rate_high?: number | null
  llm_model: string | null
  generation_ms: number | null
  created_at: string
  updated_at: string | null
  job?: Job
}

export interface GenerateProposalRequest {
  job_id: string
  include_price_estimate: boolean
}
