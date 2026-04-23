import { apiClient, apiFetch } from '@/lib/api/client'
import type { User } from '@/types/user'

export interface UpdateProfilePayload {
  skills: string[]
  hourly_rate: number
  summary: string
  auto_apply_enabled: boolean
}

export function getProfile() {
  return apiFetch<User>('profile')
}

export function updateProfile(data: UpdateProfilePayload) {
  return apiClient.put('profile', { json: data }).json<{ data: User }>()
}
