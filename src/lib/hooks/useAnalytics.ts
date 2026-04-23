import { useQuery } from '@tanstack/react-query'
import { getAnalytics } from '@/lib/api/analytics'

export const analyticsKeys = {
  overview: ['analytics', 'overview'] as const,
}

export function useAnalytics() {
  return useQuery({
    queryKey: analyticsKeys.overview,
    queryFn: getAnalytics,
  })
}
