import { useEffect, useRef } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import type { Job } from '@/types/job'
import { useAuthStore } from '@/lib/stores/authStore'
import { WS_BASE_URL } from '@/lib/utils/constants'
import { jobKeys } from '@/lib/hooks/useJobs'
import { normalizeJob } from '@/lib/api/jobs'

function extractJobFromMessage(raw: unknown): Job | null {
  const direct = normalizeJob(raw)
  if (direct) {
    return direct
  }

  if (!raw || typeof raw !== 'object') {
    return null
  }

  const record = raw as Record<string, unknown>
  return normalizeJob(record.data) ?? normalizeJob(record.job) ?? null
}

export function useLiveJobs() {
  const queryClient = useQueryClient()
  const token = useAuthStore((state) => state.accessToken)
  const reconnectTimerRef = useRef<number | null>(null)
  const shouldReconnectRef = useRef(true)

  useEffect(() => {
    if (!token) {
      return
    }

    shouldReconnectRef.current = true
    let socket: WebSocket | null = null

    const connect = () => {
      if (!shouldReconnectRef.current) {
        return
      }

      socket = new WebSocket(`${WS_BASE_URL}/jobs?token=${encodeURIComponent(token)}`)

      socket.onmessage = (event) => {
        let payload: unknown
        try {
          payload = JSON.parse(event.data)
        } catch {
          return
        }

        const job = extractJobFromMessage(payload)
        if (!job) {
          return
        }

        queryClient.setQueriesData<Job[]>({ queryKey: [...jobKeys.all, 'list'] }, (old) => {
          const current = old ?? []
          const deduped = current.filter((item) => item.id !== job.id)
          return [job, ...deduped]
        })
      }

      socket.onclose = (event) => {
        if (!shouldReconnectRef.current) {
          return
        }

        // Reconnect only on abnormal closure to avoid noisy reconnect loops.
        if (event.code !== 1000) {
          reconnectTimerRef.current = window.setTimeout(connect, 5_000)
        }
      }
    }

    connect()

    return () => {
      shouldReconnectRef.current = false
      if (reconnectTimerRef.current) {
        window.clearTimeout(reconnectTimerRef.current)
        reconnectTimerRef.current = null
      }
      socket?.close(1000, 'cleanup')
    }
  }, [token, queryClient])
}
