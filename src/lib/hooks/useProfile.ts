import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getProfile, updateProfile } from '@/lib/api/profile'
import type { UpdateProfilePayload } from '@/lib/api/profile'

export const profileKeys = {
  current: ['profile'] as const,
}

export function useProfile() {
  return useQuery({
    queryKey: profileKeys.current,
    queryFn: getProfile,
  })
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: UpdateProfilePayload) => updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: profileKeys.current })
    },
  })
}
