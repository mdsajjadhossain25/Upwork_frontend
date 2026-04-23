import { apiClient } from '@/lib/api/client'
import type { ApiResponse } from '@/types/api'
import type { AgentRunRequest, AgentRunResult } from '@/types/agent'

export async function runAgent(payload: AgentRunRequest) {
  const response = await apiClient.post('agent/run', { json: payload }).json<ApiResponse<AgentRunResult> | AgentRunResult>()
  if ('data' in response) {
    return response.data
  }
  return response
}
