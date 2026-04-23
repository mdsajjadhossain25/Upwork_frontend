import ky, { type KyInstance } from 'ky'
import { useAuthStore } from '@/lib/stores/authStore'
import { API_BASE_URL, ROUTES } from '@/lib/utils/constants'

export const apiClient: KyInstance = ky.create({
  prefixUrl: API_BASE_URL,
  timeout: 30_000,
  hooks: {
    beforeRequest: [
      (request) => {
        const token = useAuthStore.getState().accessToken
        if (token) {
          request.headers.set('Authorization', `Bearer ${token}`)
        }
      },
    ],
    afterResponse: [
      async (_request, _options, response) => {
        if (response.status === 401) {
          const refreshed = await useAuthStore.getState().refreshTokens()
          if (!refreshed) {
            useAuthStore.getState().logout()
            window.location.href = ROUTES.login
          }
        }
        return response
      },
    ],
  },
})

export async function apiFetch<T>(path: string, searchParams?: Record<string, string | number | boolean | undefined>) {
  const response = await apiClient.get(path, { searchParams }).json<{ data: T }>()
  return response.data
}
