import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { generateProposal, getProposal, getProposals, updateProposal } from '@/lib/api/proposals'
import { jobKeys } from '@/lib/hooks/useJobs'

export const proposalKeys = {
  all: ['proposals'] as const,
  list: () => [...proposalKeys.all, 'list'] as const,
  detail: (id: string) => [...proposalKeys.all, 'detail', id] as const,
}

export function useProposals() {
  return useQuery({
    queryKey: proposalKeys.list(),
    queryFn: getProposals,
  })
}

export function useProposal(id: string) {
  return useQuery({
    queryKey: proposalKeys.detail(id),
    queryFn: () => getProposal(id),
    enabled: Boolean(id),
  })
}

export function useUpdateProposal() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, text, bid_amount }: { id: string; text: string; bid_amount: number | null }) =>
      updateProposal(id, text, bid_amount),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: proposalKeys.all })
      queryClient.invalidateQueries({ queryKey: proposalKeys.detail(variables.id) })
    },
  })
}

export function useGenerateProposal() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ job_id, include_price_estimate }: { job_id: string; include_price_estimate: boolean }) =>
      generateProposal({ job_id, include_price_estimate }),
    onSuccess: (proposal) => {
      queryClient.invalidateQueries({ queryKey: proposalKeys.all })
      queryClient.invalidateQueries({ queryKey: proposalKeys.detail(proposal.id) })
      queryClient.invalidateQueries({ queryKey: jobKeys.detail(proposal.job_id) })
      queryClient.invalidateQueries({ queryKey: jobKeys.all })
    },
  })
}
