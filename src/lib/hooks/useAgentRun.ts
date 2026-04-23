import { useMutation, useQueryClient } from '@tanstack/react-query'
import { runAgent } from '@/lib/api/agent'
import { jobKeys } from '@/lib/hooks/useJobs'
import type { AgentRunRequest } from '@/types/agent'

export function useAgentRun() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: AgentRunRequest) => runAgent(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: jobKeys.all })
    },
  })
}
