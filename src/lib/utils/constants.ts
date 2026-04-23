export const APP_NAME = import.meta.env.VITE_APP_NAME ?? 'UpAgent'
export const API_BASE_URL = import.meta.env.VITE_API_URL ?? '/api/v1'
export const WS_BASE_URL = import.meta.env.VITE_WS_URL ?? 'ws://localhost:8000/api/v1/ws'

export const ROUTES = {
  home: '/',
  login: '/login',
  register: '/register',
  dashboard: '/dashboard',
  jobs: '/dashboard/jobs',
  proposals: '/dashboard/proposals',
  applications: '/dashboard/applications',
  analytics: '/dashboard/analytics',
  competitors: '/dashboard/competitors',
  profile: '/dashboard/profile',
  settings: '/dashboard/settings',
} as const
