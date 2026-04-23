import { LoaderCircle, Sparkles } from 'lucide-react'
import { Button, Card, CardContent, Input, Label, Switch } from '@/components/ui'
import type { AgentRunRequest, AgentRunResult } from '@/types/agent'

interface AgentRunModalProps {
  open: boolean
  form: AgentRunRequest
  phaseLabel: string
  isRunning: boolean
  result: AgentRunResult | null
  onClose: () => void
  onChange: (next: AgentRunRequest) => void
  onRun: () => void
}

export function AgentRunModal({
  open,
  form,
  phaseLabel,
  isRunning,
  result,
  onClose,
  onChange,
  onRun,
}: AgentRunModalProps) {
  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" role="dialog" aria-modal="true">
      <Card className="w-full max-w-2xl border-primary/30 shadow-2xl">
        <CardContent className="space-y-6 p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Agent Control Center
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold">Run Job Scanner</h2>
              <p className="text-sm text-muted-foreground">Trigger a targeted scan and score run from the dashboard.</p>
            </div>
            <Button variant="ghost" onClick={onClose} disabled={isRunning}>
              Close
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="search_query">Search query</Label>
              <Input
                id="search_query"
                value={form.search_query}
                onChange={(event) => onChange({ ...form, search_query: event.target.value })}
                disabled={isRunning}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="max_applications">Max applications</Label>
              <Input
                id="max_applications"
                type="number"
                min={1}
                max={20}
                value={String(form.max_applications)}
                onChange={(event) =>
                  onChange({
                    ...form,
                    max_applications: Number(event.target.value) || 1,
                  })
                }
                disabled={isRunning}
              />
            </div>
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <Label htmlFor="auto_apply">Auto apply</Label>
                <p className="text-xs text-muted-foreground">Submit qualified jobs automatically</p>
              </div>
              <Switch
                id="auto_apply"
                checked={form.auto_apply}
                onCheckedChange={(checked) => onChange({ ...form, auto_apply: checked })}
                disabled={isRunning}
              />
            </div>
          </div>

          <div className="rounded-xl border bg-muted/40 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Live status</p>
            <p className="mt-2 flex items-center gap-2 text-sm">
              {isRunning ? <LoaderCircle className="h-4 w-4 animate-spin text-primary" /> : null}
              {isRunning ? phaseLabel : result ? 'Run completed successfully.' : 'Ready to run.'}
            </p>
          </div>

          {result ? (
            <div className="space-y-3 rounded-xl border p-4">
              <p className="font-medium">Run summary</p>
              <p className="text-sm text-muted-foreground">
                {result.jobs_found} jobs found, {result.jobs_scored} scored, task {result.task_id}
              </p>
              <div className="space-y-2">
                {result.jobs.slice(0, 5).map((job) => (
                  <div key={job.job_id} className="rounded-lg border p-3">
                    <p className="text-sm font-medium">{job.title}</p>
                    <p className="text-xs text-muted-foreground">Score: {Math.round(job.score * 100)}% | {job.job_id}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={onClose} disabled={isRunning}>
              Cancel
            </Button>
            <Button onClick={onRun} disabled={isRunning || !form.search_query.trim()} className="gap-2">
              {isRunning ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
              {isRunning ? 'Running Agent...' : 'Run Agent'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
