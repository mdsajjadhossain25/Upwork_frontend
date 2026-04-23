import ky from 'ky'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AuthTokens, User } from '@/types/user'
import { API_BASE_URL } from '@/lib/utils/constants'
import type { ApiResponse } from '@/types/api'

function unwrapTokens(payload: ApiResponse<AuthTokens> | AuthTokens): AuthTokens {
  if ('data' in payload) {
    return payload.data
  }
  return payload
}

interface AuthState {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  login: (email: string, password: string) => Promise<void>
  logoutFromServer: () => Promise<void>
  logout: () => void
  setUser: (user: User | null) => void
  refreshTokens: () => Promise<boolean>
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,

      setUser: (user) => set({ user }),

      login: async (email, password) => {
        const response = await ky
          .post(`${API_BASE_URL}/auth/login`, { json: { email, password } })
          .json<ApiResponse<AuthTokens> | AuthTokens>()

        const tokens = unwrapTokens(response)

        set({ accessToken: tokens.access_token, refreshToken: tokens.refresh_token })

        const profile = await ky
          .get(`${API_BASE_URL}/profile`, {
            headers: { Authorization: `Bearer ${tokens.access_token}` },
          })
          .json<{ data: User }>()

        set({ user: profile.data })
      },

      logout: () => set({ user: null, accessToken: null, refreshToken: null }),

      logoutFromServer: async () => {
        const { accessToken } = get()

        try {
          if (accessToken) {
            await ky.post(`${API_BASE_URL}/auth/logout`, {
              headers: { Authorization: `Bearer ${accessToken}` },
            })
          }
        } finally {
          set({ user: null, accessToken: null, refreshToken: null })
        }
      },

      refreshTokens: async () => {
        const { refreshToken } = get()
        if (!refreshToken) {
          return false
        }

        try {
          const response = await ky
            .post(`${API_BASE_URL}/auth/refresh`, { json: { refresh_token: refreshToken } })
            .json<ApiResponse<AuthTokens> | AuthTokens>()

          const tokens = unwrapTokens(response)
          set({ accessToken: tokens.access_token, refreshToken: tokens.refresh_token })
          return true
        } catch {
          return false
        }
      },
    }),
    {
      name: 'upagent-auth',
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
    },
  ),
)
