import { useEffect, useMemo, useState } from 'react'
import { LoaderCircle, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Button, Card, CardContent, Label, Switch } from '@/components/ui'
import { useGenerateProposal } from '@/lib/hooks/useProposals'
import type { Proposal } from '@/types/proposal'

interface GenerateProposalModalProps {
  open: boolean
  jobId: string
  onClose: () => void
}

export function GenerateProposalModal({ open, jobId, onClose }: GenerateProposalModalProps) {
  const navigate = useNavigate()
  const mutation = useGenerateProposal()
  const [includePriceEstimate, setIncludePriceEstimate] = useState(true)
  const [typedText, setTypedText] = useState('')
  const [proposal, setProposal] = useState<Proposal | null>(null)

  const tokens = useMemo(() => {
    const source = proposal?.text ?? ''
    return source.split(/(\s+)/).filter((token) => token.length > 0)
  }, [proposal?.text])

  useEffect(() => {
    if (!open) {
      return
    }

    setTypedText('')
  }, [open, proposal?.id])

  useEffect(() => {
    if (!open || tokens.length === 0) {
      return
    }

    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setTypedText(tokens.slice(0, index).join(''))
      if (index >= tokens.length) {
        window.clearInterval(timer)
      }
    }, 22)

    return () => {
      window.clearInterval(timer)
    }
  }, [open, tokens])

  if (!open) {
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4" role="dialog" aria-modal="true">
      <Card className="w-full max-w-3xl border-primary/30 shadow-2xl">
        <CardContent className="space-y-5 p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                Proposal Generator
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold">Generate AI Proposal</h3>
              <p className="text-sm text-muted-foreground">Job ID: {jobId}</p>
            </div>
            <Button variant="ghost" onClick={onClose} disabled={mutation.isPending}>
              Close
            </Button>
          </div>

          <div className="flex items-center justify-between rounded-lg border p-3">
            <div>
              <Label htmlFor="include_price_estimate">Include price estimate</Label>
              <p className="text-xs text-muted-foreground">Adds pricing rationale and market positioning in output</p>
            </div>
            <Switch
              id="include_price_estimate"
              checked={includePriceEstimate}
              onCheckedChange={setIncludePriceEstimate}
              disabled={mutation.isPending}
            />
          </div>

          <div className="rounded-xl border bg-muted/40 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Generation status</p>
            <p className="mt-2 flex items-center gap-2 text-sm">
              {mutation.isPending ? <LoaderCircle className="h-4 w-4 animate-spin text-primary" /> : null}
              {mutation.isPending ? 'AI model is drafting your proposal...' : proposal ? 'Proposal generated.' : 'Ready'}
            </p>
          </div>

          <div className="max-h-[340px] overflow-y-auto rounded-xl border bg-slate-950 p-4 text-slate-100">
            {proposal ? (
              <>
                <p className="mb-3 text-xs text-slate-400">Model: {proposal.llm_model ?? 'N/A'} | Bid: {proposal.bid_amount ?? 'N/A'} {proposal.bid_currency ?? ''}</p>
                <p className="whitespace-pre-wrap text-sm leading-7">{typedText}<span className="animate-pulse text-emerald-300">|</span></p>
              </>
            ) : (
              <p className="text-sm text-slate-400">Generated proposal will appear here.</p>
            )}
          </div>

          <div className="flex justify-end gap-2">
            {proposal ? (
              <Button
                variant="secondary"
                onClick={() => {
                  onClose()
                  navigate(`/dashboard/proposals/${proposal.id}`)
                }}
                disabled={mutation.isPending}
              >
                View Proposal
              </Button>
            ) : null}
            <Button variant="outline" onClick={onClose} disabled={mutation.isPending}>
              Cancel
            </Button>
            <Button
              disabled={mutation.isPending}
              onClick={async () => {
                const toastId = toast.loading('Generating proposal...')
                try {
                  const generated = await mutation.mutateAsync({
                    job_id: jobId,
                    include_price_estimate: includePriceEstimate,
                  })
                  setProposal(generated)
                  toast.success('Proposal generated successfully', { id: toastId })
                } catch {
                  toast.error('Failed to generate proposal', { id: toastId })
                }
              }}
              className="gap-2"
            >
              {mutation.isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
              {mutation.isPending ? 'Generating...' : 'Generate Proposal'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
