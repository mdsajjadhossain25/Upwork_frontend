export interface AgentRunRequest {
  search_query: string
  auto_apply: boolean
  max_applications: number
}

export interface AgentRunJobResult {
  job_id: string
  title: string
  score: number
  reasons: string[]
  red_flags: string[]
  budget: string
  skills: string[]
}

export interface AgentRunResult {
  status: string
  task_id: string
  run_id: string
  jobs_found: number
  jobs_scored: number
  jobs: AgentRunJobResult[]
  errors: string[]
}
