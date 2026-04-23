import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { applyToJob, getJob, getJobs } from '@/lib/api/jobs'

export const jobKeys = {
  all: ['jobs'] as const,
  list: (filters: object) => [...jobKeys.all, 'list', filters] as const,
  detail: (id: string) => [...jobKeys.all, 'detail', id] as const,
}

export function useJobs(filters?: { min_score?: number; is_applied?: boolean }) {
  return useQuery({
    queryKey: jobKeys.list(filters ?? {}),
    queryFn: () => getJobs(filters),
    staleTime: 60_000,
  })
}

export function useJob(id: string) {
  return useQuery({
    queryKey: jobKeys.detail(id),
    queryFn: () => getJob(id),
    enabled: Boolean(id),
  })
}

export function useApplyToJob() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (jobId: string) => applyToJob(jobId),
    onSuccess: (_data, jobId) => {
      queryClient.invalidateQueries({ queryKey: jobKeys.detail(jobId) })
      queryClient.invalidateQueries({ queryKey: jobKeys.all })
    },
  })
}
