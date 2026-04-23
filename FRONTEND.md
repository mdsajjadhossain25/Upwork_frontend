# FRONTEND.md — Upwork AI Agent SaaS — Next.js Frontend Guide

> Complete build guide for the Next.js 14 frontend. Read this fully before
> writing any code. Every convention here exists to keep the codebase consistent
> as features are added across multiple sessions.

---

## 0. What We Are Building

A **SaaS dashboard web application** that lets freelancers:

- See AI-scanned and scored Upwork jobs in real time
- Review, edit, and submit AI-generated proposals
- Track their applications and win rate
- View competitor market rates
- Manage their profile and preferences
- See analytics across all activity

The frontend connects to the **FastAPI backend** described in `CLAUDE.md`.
All data comes from REST endpoints and one WebSocket feed. Auth is JWT-based.

---

## 1. Technology Stack

| Layer | Technology | Why |
|---|---|---|
| Framework | Next.js 14 (App Router) | Server components, layouts, streaming |
| Language | TypeScript 5 (strict mode) | Required — no `any`, no implicit types |
| Styling | Tailwind CSS v3 + CSS variables | Utility-first, dark mode, design tokens |
| Components | shadcn/ui (Radix primitives) | Accessible, unstyled, fully owned |
| State — server | TanStack Query v5 | Server state, caching, optimistic updates |
| State — client | Zustand | Auth token, UI preferences, sidebar state |
| Forms | React Hook Form + Zod | Type-safe validation, no controlled chaos |
| Charts | Recharts | Composable, works with Tailwind colours |
| Real-time | native WebSocket + TanStack Query | Live job feed on dashboard |
| HTTP client | ky (tiny fetch wrapper) | Interceptors for JWT injection / refresh |
| Icons | Lucide React | Consistent, tree-shakable |
| Animations | Framer Motion | Page transitions, card reveals |
| Date handling | date-fns | Lightweight, tree-shakable |
| Testing | Vitest + React Testing Library | Fast, ESM-native |
| Linting | ESLint (next/core-web-vitals) + Prettier | Enforced on save |

**Node version: 20 LTS**

---

## 2. Project Directory Structure

```
frontend/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout (fonts, providers, toasts)
│   ├── page.tsx                  # Landing / marketing page (unauthenticated)
│   ├── globals.css               # Tailwind base + CSS variables
│   │
│   ├── (auth)/                   # Route group — no sidebar layout
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── register/
│   │       └── page.tsx
│   │
│   └── (dashboard)/              # Route group — shared dashboard layout
│       ├── layout.tsx            # Sidebar + topbar shell
│       ├── dashboard/
│       │   └── page.tsx          # Main overview
│       ├── jobs/
│       │   ├── page.tsx          # Job list with scoring
│       │   └── [id]/
│       │       └── page.tsx      # Job detail + proposal editor
│       ├── proposals/
│       │   ├── page.tsx          # All proposals
│       │   └── [id]/
│       │       └── page.tsx      # Proposal detail / edit
│       ├── applications/
│       │   └── page.tsx          # Application tracker
│       ├── analytics/
│       │   └── page.tsx          # Charts and stats
│       ├── competitors/
│       │   └── page.tsx          # Market rate data
│       ├── profile/
│       │   └── page.tsx          # User profile + preferences
│       └── settings/
│           └── page.tsx          # API keys, auto-apply toggle
│
├── components/
│   ├── ui/                       # shadcn/ui generated components (DO NOT EDIT)
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── Topbar.tsx
│   │   └── MobileNav.tsx
│   ├── jobs/
│   │   ├── JobCard.tsx
│   │   ├── JobList.tsx
│   │   ├── JobScoreBadge.tsx
│   │   ├── JobFilters.tsx
│   │   └── LiveJobFeed.tsx       # WebSocket consumer
│   ├── proposals/
│   │   ├── ProposalEditor.tsx    # Rich text editor for proposals
│   │   ├── ProposalCard.tsx
│   │   └── ProposalStatusBadge.tsx
│   ├── analytics/
│   │   ├── WinRateChart.tsx
│   │   ├── EarningsChart.tsx
│   │   ├── ApplicationFunnelChart.tsx
│   │   └── StatCard.tsx
│   ├── agent/
│   │   ├── AgentRunButton.tsx    # Triggers manual agent run
│   │   └── AgentStatusToast.tsx  # Real-time agent progress
│   └── shared/
│       ├── PageHeader.tsx
│       ├── EmptyState.tsx
│       ├── ErrorBoundary.tsx
│       ├── LoadingSpinner.tsx
│       └── ConfirmDialog.tsx
│
├── lib/
│   ├── api/
│   │   ├── client.ts             # ky instance with JWT interceptor
│   │   ├── jobs.ts               # Jobs API functions
│   │   ├── proposals.ts          # Proposals API functions
│   │   ├── analytics.ts          # Analytics API functions
│   │   ├── profile.ts            # Profile API functions
│   │   └── agent.ts              # Agent trigger API
│   ├── hooks/
│   │   ├── useJobs.ts
│   │   ├── useProposals.ts
│   │   ├── useAnalytics.ts
│   │   ├── useProfile.ts
│   │   ├── useAgentRun.ts
│   │   └── useLiveJobs.ts        # WebSocket hook
│   ├── stores/
│   │   ├── authStore.ts          # Zustand — JWT tokens, user info
│   │   └── uiStore.ts            # Zustand — sidebar open, theme
│   ├── validators/
│   │   ├── auth.ts               # Zod schemas for login/register
│   │   ├── profile.ts
│   │   └── proposal.ts
│   └── utils/
│       ├── formatters.ts         # Currency, date, score formatters
│       ├── cn.ts                 # clsx + twMerge helper
│       └── constants.ts          # API base URL, WS URL, route paths
│
├── types/
│   ├── api.ts                    # All API response types (mirrors backend schemas)
│   ├── job.ts
│   ├── proposal.ts
│   └── user.ts
│
├── public/
│   └── (static assets)
│
├── .env.local.example
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── components.json               # shadcn/ui config
├── vitest.config.ts
└── package.json
```

---

## 3. Environment Variables

```bash
# .env.local.example

# Backend connection
NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
NEXT_PUBLIC_WS_URL=ws://localhost:8000/api/v1/ws

# App
NEXT_PUBLIC_APP_NAME="UpAgent"
NEXT_PUBLIC_APP_ENV=development
```

Access in code: `process.env.NEXT_PUBLIC_API_URL`
Never put secrets in `NEXT_PUBLIC_*` — those are client-side.

---

## 4. TypeScript Types — Mirror Your Backend Exactly

Define all API shapes in `types/`. These must stay in sync with the
Pydantic schemas in the backend.

```typescript
// types/api.ts
export interface ApiResponse<T> {
  data: T
  meta: {
    request_id: string
    timestamp: string
  }
  errors: string[]
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  meta: ApiResponse<T>['meta'] & {
    total: number
    page: number
    per_page: number
  }
}
```

```typescript
// types/job.ts
export interface Job {
  id: string
  upwork_id: string
  title: string
  description: string
  budget_min: number | null
  budget_max: number | null
  skills: string[]
  match_score: number          // 0.0 – 1.0
  score_reasons: string[]
  is_applied: boolean
  posted_at: string            // ISO 8601
  created_at: string
}

export type JobSortField = 'match_score' | 'budget_max' | 'posted_at'
export type JobStatus = 'new' | 'reviewed' | 'applied' | 'won' | 'lost'
```

```typescript
// types/proposal.ts
export interface Proposal {
  id: string
  job_id: string
  text: string
  bid_amount: number | null
  status: 'draft' | 'submitted' | 'won' | 'lost'
  llm_model: string
  generation_ms: number | null
  created_at: string
  updated_at: string | null
  job?: Job
}
```

```typescript
// types/user.ts
export interface User {
  id: string
  email: string
  full_name: string
  upwork_username: string | null
  hourly_rate: number | null
  skills: string[]
  profile_summary: string
  auto_apply_enabled: boolean
  max_applications_per_day: number
  created_at: string
}

export interface AuthTokens {
  access_token: string
  refresh_token: string
  token_type: 'bearer'
}
```

---

## 5. API Client — JWT Injection and Auto-Refresh

```typescript
// lib/api/client.ts
import ky, { type KyInstance } from 'ky'
import { useAuthStore } from '@/lib/stores/authStore'

export const apiClient: KyInstance = ky.create({
  prefixUrl: process.env.NEXT_PUBLIC_API_URL,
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
          // Attempt token refresh
          const refreshed = await useAuthStore.getState().refreshTokens()
          if (!refreshed) {
            useAuthStore.getState().logout()
            window.location.href = '/login'
          }
        }
        return response
      },
    ],
  },
})

// Typed helper — unwraps the ApiResponse envelope
export async function apiFetch<T>(
  path: string,
  options?: Parameters<typeof apiClient.get>[1]
): Promise<T> {
  const response = await apiClient.get(path, options).json<{ data: T }>()
  return response.data
}
```

---

## 6. Auth Store (Zustand)

```typescript
// lib/stores/authStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User, AuthTokens } from '@/types/user'
import ky from 'ky'

interface AuthState {
  user: User | null
  accessToken: string | null
  refreshToken: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  refreshTokens: () => Promise<boolean>
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,

      login: async (email, password) => {
        const tokens = await ky
          .post(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
            json: { email, password },
          })
          .json<AuthTokens>()
        set({ accessToken: tokens.access_token, refreshToken: tokens.refresh_token })
        // Fetch user profile after login
        const user = await ky
          .get(`${process.env.NEXT_PUBLIC_API_URL}/profile`, {
            headers: { Authorization: `Bearer ${tokens.access_token}` },
          })
          .json<{ data: User }>()
        set({ user: user.data })
      },

      logout: () => set({ user: null, accessToken: null, refreshToken: null }),

      refreshTokens: async () => {
        const { refreshToken } = get()
        if (!refreshToken) return false
        try {
          const tokens = await ky
            .post(`${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`, {
              json: { refresh_token: refreshToken },
            })
            .json<AuthTokens>()
          set({ accessToken: tokens.access_token, refreshToken: tokens.refresh_token })
          return true
        } catch {
          return false
        }
      },
    }),
    { name: 'upagent-auth', partialize: (s) => ({ accessToken: s.accessToken, refreshToken: s.refreshToken }) }
  )
)
```

---

## 7. Data Fetching Hooks (TanStack Query)

```typescript
// lib/hooks/useJobs.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch, apiClient } from '@/lib/api/client'
import type { Job } from '@/types/job'

export const jobKeys = {
  all: ['jobs'] as const,
  list: (filters: object) => [...jobKeys.all, 'list', filters] as const,
  detail: (id: string) => [...jobKeys.all, 'detail', id] as const,
}

export function useJobs(filters?: { min_score?: number; is_applied?: boolean }) {
  return useQuery({
    queryKey: jobKeys.list(filters ?? {}),
    queryFn: () => apiFetch<Job[]>('jobs', { searchParams: filters }),
    staleTime: 60_000,   // 1 minute — jobs don't change that fast
  })
}

export function useJob(id: string) {
  return useQuery({
    queryKey: jobKeys.detail(id),
    queryFn: () => apiFetch<Job>(`jobs/${id}`),
    enabled: !!id,
  })
}

export function useApplyToJob() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (jobId: string) =>
      apiClient.post(`jobs/${jobId}/apply`).json(),
    onSuccess: (_, jobId) => {
      queryClient.invalidateQueries({ queryKey: jobKeys.detail(jobId) })
      queryClient.invalidateQueries({ queryKey: jobKeys.all })
    },
  })
}
```

```typescript
// lib/hooks/useLiveJobs.ts
import { useEffect, useCallback } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useAuthStore } from '@/lib/stores/authStore'
import { jobKeys } from './useJobs'
import type { Job } from '@/types/job'

export function useLiveJobs() {
  const queryClient = useQueryClient()
  const token = useAuthStore((s) => s.accessToken)

  const connect = useCallback(() => {
    if (!token) return
    const ws = new WebSocket(
      `${process.env.NEXT_PUBLIC_WS_URL}/jobs?token=${token}`
    )

    ws.onmessage = (event) => {
      const job: Job = JSON.parse(event.data)
      // Prepend new job into the cached list
      queryClient.setQueryData<Job[]>(jobKeys.list({}), (old = []) => [job, ...old])
    }

    ws.onerror = () => setTimeout(connect, 5_000)   // reconnect on error

    return () => ws.close()
  }, [token, queryClient])

  useEffect(() => {
    const cleanup = connect()
    return cleanup
  }, [connect])
}
```

---

## 8. Page and Component Patterns

### Route Layout (Dashboard Shell)

```tsx
// app/(dashboard)/layout.tsx
import { Sidebar } from '@/components/layout/Sidebar'
import { Topbar } from '@/components/layout/Topbar'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}
```

### Standard Page Structure

Every page follows this pattern exactly:

```tsx
// app/(dashboard)/jobs/page.tsx
import { Suspense } from 'react'
import { PageHeader } from '@/components/shared/PageHeader'
import { JobList } from '@/components/jobs/JobList'
import { JobFilters } from '@/components/jobs/JobFilters'
import { LoadingSpinner } from '@/components/shared/LoadingSpinner'

export const metadata = { title: 'Jobs — UpAgent' }

export default function JobsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Matched Jobs"
        description="AI-scored opportunities ranked by fit"
        action={<AgentRunButton />}
      />
      <JobFilters />
      <Suspense fallback={<LoadingSpinner />}>
        <JobList />
      </Suspense>
    </div>
  )
}
```

### Standard Component Structure

```tsx
// components/jobs/JobCard.tsx
'use client'

import { formatDistanceToNow } from 'date-fns'
import { Briefcase, DollarSign, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { JobScoreBadge } from './JobScoreBadge'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils/cn'
import type { Job } from '@/types/job'

interface JobCardProps {
  job: Job
  className?: string
}

export function JobCard({ job, className }: JobCardProps) {
  return (
    <Card className={cn('hover:shadow-md transition-shadow', className)}>
      <CardHeader className="flex-row items-start justify-between gap-4 pb-2">
        <div className="space-y-1">
          <Link
            href={`/jobs/${job.id}`}
            className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-2"
          >
            {job.title}
          </Link>
          <p className="text-sm text-muted-foreground">
            Posted {formatDistanceToNow(new Date(job.posted_at), { addSuffix: true })}
          </p>
        </div>
        <JobScoreBadge score={job.match_score} />
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {job.description}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {job.skills.slice(0, 5).map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <DollarSign className="h-4 w-4" />
          {job.budget_min && job.budget_max
            ? `$${job.budget_min} – $${job.budget_max}`
            : 'Budget not specified'}
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link href={`/jobs/${job.id}`}>
            View <ChevronRight className="h-4 w-4 ml-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
```

---

## 9. Form Handling Pattern

```tsx
// Example: Profile form
'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { apiClient } from '@/lib/api/client'

const profileSchema = z.object({
  full_name:       z.string().min(2, 'Name must be at least 2 characters'),
  hourly_rate:     z.coerce.number().min(1).max(500),
  profile_summary: z.string().min(50, 'Write at least 50 characters'),
  skills:          z.string().transform((v) => v.split(',').map((s) => s.trim())),
})

type ProfileFormValues = z.infer<typeof profileSchema>

export function ProfileForm({ defaultValues }: { defaultValues: ProfileFormValues }) {
  const queryClient = useQueryClient()
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues,
  })

  const mutation = useMutation({
    mutationFn: (values: ProfileFormValues) =>
      apiClient.put('profile', { json: values }).json(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] })
      toast.success('Profile updated')
    },
    onError: () => toast.error('Failed to update profile'),
  })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit((v) => mutation.mutate(v))} className="space-y-6">
        <FormField
          control={form.control}
          name="full_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full name</FormLabel>
              <FormControl><Input {...field} /></FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* ... other fields */}
        <Button type="submit" disabled={mutation.isPending}>
          {mutation.isPending ? 'Saving…' : 'Save profile'}
        </Button>
      </form>
    </Form>
  )
}
```

---

## 10. Design System

### Tailwind Config

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Map to shadcn/ui CSS variables
        border:      'hsl(var(--border))',
        background:  'hsl(var(--background))',
        foreground:  'hsl(var(--foreground))',
        primary:     { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
        secondary:   { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
        muted:       { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
        accent:      { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
        destructive: { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
        card:        { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
        // Brand accent — deep emerald for the "AI" feel
        brand: {
          50:  '#ecfdf5',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          900: '#064e3b',
        },
      },
      fontFamily: {
        sans:  ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono:  ['var(--font-geist-mono)', 'monospace'],
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}

export default config
```

### CSS Variables (globals.css)

```css
/* app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background:   0 0% 100%;
    --foreground:   222 47% 11%;
    --card:         0 0% 100%;
    --border:       214 32% 91%;
    --primary:      162 76% 35%;      /* emerald brand */
    --primary-foreground: 0 0% 100%;
    --muted:        210 40% 96%;
    --muted-foreground: 215 16% 47%;
    --accent:       162 76% 95%;
    --radius:       0.5rem;
  }

  .dark {
    --background:   222 47% 7%;
    --foreground:   210 40% 98%;
    --card:         222 47% 10%;
    --border:       217 33% 17%;
    --primary:      162 76% 45%;
    --muted:        217 33% 17%;
    --muted-foreground: 215 20% 65%;
    --accent:       162 76% 15%;
  }

  * { @apply border-border; }
  body { @apply bg-background text-foreground antialiased; }
}
```

### Score Badge Component

```tsx
// components/jobs/JobScoreBadge.tsx
import { cn } from '@/lib/utils/cn'

interface Props { score: number }

export function JobScoreBadge({ score }: Props) {
  const pct = Math.round(score * 100)
  const color =
    pct >= 80 ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200' :
    pct >= 60 ? 'bg-amber-100  text-amber-800  dark:bg-amber-900  dark:text-amber-200'  :
                'bg-red-100    text-red-800    dark:bg-red-900    dark:text-red-200'

  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold', color)}>
      {pct}% match
    </span>
  )
}
```

---

## 11. Analytics Charts

```tsx
// components/analytics/WinRateChart.tsx
'use client'

import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'

interface DataPoint { week: string; win_rate: number; applications: number }

export function WinRateChart({ data }: { data: DataPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
        <XAxis dataKey="week" tick={{ fontSize: 12 }} />
        <YAxis tickFormatter={(v) => `${v}%`} tick={{ fontSize: 12 }} />
        <Tooltip formatter={(v: number) => [`${v}%`, 'Win rate']} />
        <Line
          type="monotone"
          dataKey="win_rate"
          stroke="hsl(var(--primary))"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
```

---

## 12. Agent Run Button (Trigger Backend Agent)

```tsx
// components/agent/AgentRunButton.tsx
'use client'

import { useState } from 'react'
import { Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { apiClient } from '@/lib/api/client'
import { useQueryClient } from '@tanstack/react-query'
import { jobKeys } from '@/lib/hooks/useJobs'

export function AgentRunButton() {
  const [running, setRunning] = useState(false)
  const queryClient = useQueryClient()

  const handleRun = async () => {
    setRunning(true)
    const toastId = toast.loading('Agent is scanning jobs…')
    try {
      await apiClient.post('agent/run').json()
      toast.success('Agent run complete', { id: toastId })
      queryClient.invalidateQueries({ queryKey: jobKeys.all })
    } catch {
      toast.error('Agent run failed', { id: toastId })
    } finally {
      setRunning(false)
    }
  }

  return (
    <Button onClick={handleRun} disabled={running} className="gap-2">
      <Zap className={`h-4 w-4 ${running ? 'animate-pulse' : ''}`} />
      {running ? 'Running…' : 'Run Agent'}
    </Button>
  )
}
```

---

## 13. Providers (Root Layout)

```tsx
// app/layout.tsx
import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Toaster } from 'sonner'
import { Providers } from './providers'
import './globals.css'

export const metadata: Metadata = {
  title: { template: '%s — UpAgent', default: 'UpAgent' },
  description: 'AI-powered Upwork assistant',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans`}>
        <Providers>
          {children}
          <Toaster richColors position="top-right" />
        </Providers>
      </body>
    </html>
  )
}
```

```tsx
// app/providers.tsx
'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () => new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 30_000,
          retry: 1,
        },
      },
    })
  )
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}
```

---

## 14. Route Protection (Middleware)

```typescript
// middleware.ts  (at project root, next to app/)
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_ROUTES = ['/login', '/register', '/']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow public routes
  if (PUBLIC_ROUTES.some((r) => pathname.startsWith(r))) {
    return NextResponse.next()
  }

  // Check for token in cookie (set by auth store on login)
  const token = request.cookies.get('access_token')?.value
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|api).*)'],
}
```

---

## 15. Error Handling

```tsx
// components/shared/ErrorBoundary.tsx
'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'

interface Props {
  error: Error & { digest?: string }
  reset: () => void
}

export default function ErrorBoundary({ error, reset }: Props) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
      <h2 className="text-xl font-semibold">Something went wrong</h2>
      <p className="text-muted-foreground text-sm max-w-md text-center">
        {error.message || 'An unexpected error occurred. Please try again.'}
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  )
}
```

Place `error.tsx` alongside any `page.tsx` that needs error handling.

---

## 16. Testing

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
  plugins: [react(), tsconfigPaths()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    globals: true,
  },
})
```

```typescript
// tests/setup.ts
import '@testing-library/jest-dom'
```

```typescript
// tests/components/JobCard.test.tsx
import { render, screen } from '@testing-library/react'
import { JobCard } from '@/components/jobs/JobCard'
import type { Job } from '@/types/job'

const mockJob: Job = {
  id: 'j1',
  upwork_id: 'up-j1',
  title: 'Senior Python Developer',
  description: 'Build a REST API with FastAPI and PostgreSQL.',
  budget_min: 500,
  budget_max: 2000,
  skills: ['Python', 'FastAPI', 'PostgreSQL'],
  match_score: 0.87,
  score_reasons: ['Skills match', 'Rate fits budget'],
  is_applied: false,
  posted_at: new Date().toISOString(),
  created_at: new Date().toISOString(),
}

test('renders job title and score badge', () => {
  render(<JobCard job={mockJob} />)
  expect(screen.getByText('Senior Python Developer')).toBeInTheDocument()
  expect(screen.getByText('87% match')).toBeInTheDocument()
})

test('renders all skills as badges', () => {
  render(<JobCard job={mockJob} />)
  expect(screen.getByText('Python')).toBeInTheDocument()
  expect(screen.getByText('FastAPI')).toBeInTheDocument()
})
```

Run tests:
```bash
pnpm test          # watch mode
pnpm test --run    # CI mode
```

---

## 17. next.config.ts

```typescript
// next.config.ts
import type { NextConfig } from 'next'

const config: NextConfig = {
  // Proxy API calls through Next.js in dev (avoids CORS)
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${process.env.NEXT_PUBLIC_API_URL}/:path*`,
      },
    ]
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'upwork.com' },
    ],
  },
  experimental: {
    typedRoutes: true,      // Type-safe Link href
  },
}

export default config
```

---

## 18. Installation and Setup

```bash
# 1. Create project
pnpx create-next-app@latest frontend \
  --typescript --tailwind --eslint --app --src-dir=no --import-alias="@/*"
cd frontend

# 2. Install dependencies
pnpm add ky @tanstack/react-query zustand react-hook-form @hookform/resolvers \
  zod recharts framer-motion date-fns lucide-react sonner geist

pnpm add -D vitest @vitejs/plugin-react @testing-library/react \
  @testing-library/jest-dom @testing-library/user-event jsdom vite-tsconfig-paths

# 3. Install and init shadcn/ui
pnpx shadcn@latest init
# Choose: New York style, zinc base colour, CSS variables yes

# 4. Add shadcn components used across the app
pnpx shadcn@latest add button card badge input label textarea \
  form dialog sheet dropdown-menu tabs tooltip skeleton \
  separator scroll-area switch

# 5. Copy .env.local.example → .env.local and fill in values
cp .env.local.example .env.local

# 6. Start dev server
pnpm dev
```

---

## 19. Code Quality Rules

Claude must enforce these on every file it writes:

- **No `any`** — every value must be typed. Use `unknown` and narrow.
- **No `// @ts-ignore`** — fix the underlying type issue.
- **`'use client'` only when necessary** — default to Server Components.
  Use client only for: event handlers, browser APIs, Zustand, React state.
- **No inline styles** — Tailwind classes only. CSS modules for one-off complex
  cases.
- **Barrel exports** — each `components/` subdirectory gets an `index.ts`.
- **No `useEffect` for data fetching** — use TanStack Query hooks always.
- **No direct `fetch()` in components** — call through `lib/api/` functions only.
- **Error boundaries on every page** — add `error.tsx` alongside every `page.tsx`.
- **Loading states on every data-fetching component** — add `loading.tsx` or
  use `Suspense` with a skeleton fallback.
- **All form submissions through `useMutation`** — never `useState` + manual fetch.
- **Accessible components** — every interactive element needs keyboard support
  and ARIA labels. shadcn/ui handles this automatically — don't replace it with
  raw `div` elements.
- **Max 150 lines per component file** — split into sub-components if larger.

---

## 20. Prompts for Claude — How to Use This File

Use these prompt templates when asking Claude to build parts of this frontend:

### Build a new page
```
Read FRONTEND.md sections 8 (Page Pattern), 7 (Data Hooks), and 19 (Code Rules).

Build the `[page name]` page at `app/(dashboard)/[path]/page.tsx`.
- It fetches [describe data] using a TanStack Query hook in lib/hooks/[hook].ts
- It renders [describe main components]
- Add error.tsx and loading.tsx alongside page.tsx
- Use the PageHeader component with title "[title]" and description "[desc]"
- Follow the standard page structure from section 8 exactly
Also write a Vitest test for the main component in tests/components/[name].test.tsx.
```

### Build a new component
```
Read FRONTEND.md sections 8 (Component Pattern), 10 (Design System),
and 19 (Code Rules).

Build `components/[folder]/[ComponentName].tsx`.
It receives these props: [describe props with TypeScript types].
It should [describe what it renders and any interactions].
- Use shadcn/ui primitives (Card, Badge, Button etc.) — no raw divs for UI
- Export from components/[folder]/index.ts barrel
- Write a Vitest test in tests/components/[ComponentName].test.tsx
```

### Build an API hook
```
Read FRONTEND.md sections 5 (API Client), 7 (Data Hooks), and 4 (Types).

Build `lib/hooks/use[Resource].ts` for the [resource] API.
Backend endpoints: [list them from CLAUDE.md section 10]
- Create query keys object following the jobKeys pattern
- Export useQuery hook(s) for reading
- Export useMutation hook(s) for writes with queryClient.invalidateQueries on success
- Export from lib/hooks/index.ts
Types should come from types/[resource].ts — create that file too if needed.
```

### Add a chart to analytics page
```
Read FRONTEND.md sections 11 (Charts) and 10 (Design System).

Build `components/analytics/[ChartName].tsx` using Recharts.
Data type: [describe the shape]
Chart type: [LineChart | BarChart | PieChart | AreaChart]
- Use `hsl(var(--primary))` for the main series colour
- Use `stroke-border` Tailwind class on CartesianGrid
- Wrap in ResponsiveContainer height=300
- Accept data as a prop (no fetching inside the chart component)
```

### Fix a TypeScript error
```
Read FRONTEND.md section 19 (Code Rules), specifically the no-any rule.

Fix this TypeScript error without using `any` or `@ts-ignore`:
[paste error]
[paste relevant code]
Show the corrected code and explain why the type error existed.
```

### Add auth protection to a route
```
Read FRONTEND.md section 14 (Middleware) and section 6 (Auth Store).

The route [path] currently has no auth protection.
- Check whether it's covered by middleware.ts already
- If not, add it to the matcher
- Also add a client-side guard in the page using useAuthStore
  that redirects to /login if user is null
```

---

## 21. Build Order

```
Phase 1 — Foundation
  [ ] next.config.ts + tailwind.config.ts
  [ ] app/globals.css (CSS variables)
  [ ] app/layout.tsx + app/providers.tsx
  [ ] lib/utils/cn.ts + lib/utils/constants.ts
  [ ] lib/utils/formatters.ts
  [ ] types/ (all four type files)
  [ ] middleware.ts

Phase 2 — Auth
  [ ] lib/stores/authStore.ts
  [ ] lib/api/client.ts
  [ ] app/(auth)/login/page.tsx
  [ ] app/(auth)/register/page.tsx
  [ ] lib/validators/auth.ts

Phase 3 — Dashboard Shell
  [ ] app/(dashboard)/layout.tsx
  [ ] components/layout/Sidebar.tsx
  [ ] components/layout/Topbar.tsx
  [ ] components/shared/ (all shared components)
  [ ] app/(dashboard)/dashboard/page.tsx

Phase 4 — Jobs Feature
  [ ] types/job.ts
  [ ] lib/api/jobs.ts
  [ ] lib/hooks/useJobs.ts + useLiveJobs.ts
  [ ] components/jobs/ (all job components)
  [ ] app/(dashboard)/jobs/page.tsx
  [ ] app/(dashboard)/jobs/[id]/page.tsx

Phase 5 — Proposals Feature
  [ ] types/proposal.ts
  [ ] lib/api/proposals.ts
  [ ] lib/hooks/useProposals.ts
  [ ] components/proposals/
  [ ] app/(dashboard)/proposals/page.tsx
  [ ] app/(dashboard)/proposals/[id]/page.tsx

Phase 6 — Agent Run Button
  [ ] lib/api/agent.ts
  [ ] components/agent/AgentRunButton.tsx
  [ ] components/agent/AgentStatusToast.tsx

Phase 7 — Analytics
  [ ] lib/api/analytics.ts
  [ ] lib/hooks/useAnalytics.ts
  [ ] components/analytics/ (all charts)
  [ ] app/(dashboard)/analytics/page.tsx

Phase 8 — Remaining Pages
  [ ] applications page
  [ ] competitors page
  [ ] profile page (with ProfileForm)
  [ ] settings page

Phase 9 — Polish
  [ ] error.tsx + loading.tsx for every page
  [ ] Framer Motion page transitions in dashboard layout
  [ ] Responsive / mobile nav

Phase 10 — Tests
  [ ] tests/setup.ts + vitest.config.ts
  [ ] Component tests for every major component
  [ ] Hook tests with MSW mocks
```

---

*End of FRONTEND.md. Claude should re-read this file at the start of every
frontend session before writing any code.*