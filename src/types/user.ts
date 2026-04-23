export interface User {
  id: string
  email: string
  full_name: string
  title: string | null
  summary: string
  availability: string | null
  upwork_profile_url: string | null
  hourly_rate: number | null
  skills: string[]
  auto_apply_enabled: boolean
  max_applications_per_run: number
  is_active: boolean
  created_at: string
  updated_at: string | null
  // Backward compatibility aliases used by a few older components.
  upwork_username?: string | null
  profile_summary?: string
  max_applications_per_day?: number
}

export interface AuthTokens {
  access_token: string
  refresh_token: string
  token_type: 'bearer'
}
