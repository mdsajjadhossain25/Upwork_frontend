import { useEffect, useMemo, useState } from 'react'
import { Zap } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui'
import { useAgentRun } from '@/lib/hooks/useAgentRun'
import type { AgentRunRequest, AgentRunResult } from '@/types/agent'
import { AgentRunModal } from '@/components/agent/AgentRunModal'

const phases = [
  'Fetching matching jobs from Upwork sources...',
  'Scoring jobs with AI model...',
  'Analyzing red flags and opportunity quality...',
  'Persisting ranked jobs and finalizing run...',
]

export function AgentRunButton() {
  const [open, setOpen] = useState(false)
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [result, setResult] = useState<AgentRunResult | null>(null)
  const [form, setForm] = useState<AgentRunRequest>({
    search_query: 'Python FastAPI developer',
    auto_apply: false,
    max_applications: 5,
  })
  const mutation = useAgentRun()

  useEffect(() => {
    if (!mutation.isPending) {
      return
    }

    const timer = window.setInterval(() => {
      setPhaseIndex((index) => (index + 1) % phases.length)
    }, 1700)

    return () => {
      window.clearInterval(timer)
    }
  }, [mutation.isPending])

  const phaseLabel = useMemo(() => phases[phaseIndex], [phaseIndex])

  const handleRun = async () => {
    const id = toast.loading('Agent run started...')
    setResult(null)
    setPhaseIndex(0)

    try {
      const response = await mutation.mutateAsync(form)
      setResult(response)
      toast.success(`Agent completed: ${response.jobs_scored} jobs scored`, { id })
    } catch {
      toast.error('Agent run failed', { id })
    }
  }

  return (
    <>
      <Button onClick={() => setOpen(true)} disabled={mutation.isPending} className="gap-2">
        <Zap className={`h-4 w-4 ${mutation.isPending ? 'animate-pulse' : ''}`} />
        {mutation.isPending ? 'Running...' : 'Run Agent'}
      </Button>

      <AgentRunModal
        open={open}
        form={form}
        phaseLabel={phaseLabel}
        isRunning={mutation.isPending}
        result={result}
        onClose={() => setOpen(false)}
        onChange={setForm}
        onRun={handleRun}
      />
    </>
  )
}
