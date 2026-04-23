import { useState } from 'react'
import { Button, Input, Label, Textarea } from '@/components/ui'
import { useUpdateProposal } from '@/lib/hooks/useProposals'
import type { Proposal } from '@/types/proposal'

export function ProposalEditor({ proposal }: { proposal: Proposal }) {
  const mutation = useUpdateProposal()
  const [text, setText] = useState(proposal.text ?? '')
  const [bid, setBid] = useState<string>(proposal.bid_amount?.toString() ?? '')

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="proposal-text">Proposal</Label>
        <Textarea id="proposal-text" value={text} onChange={(event) => setText(event.target.value)} className="min-h-48" />
        <p className="text-xs text-muted-foreground">Model: {proposal.llm_model ?? 'N/A'} | Generated in: {proposal.generation_ms ?? 'N/A'} ms</p>
      </div>
      <div className="space-y-2">
        <Label htmlFor="proposal-bid">Bid amount</Label>
        <Input id="proposal-bid" type="number" value={bid} onChange={(event) => setBid(event.target.value)} />
      </div>
      <Button
        onClick={() => mutation.mutate({ id: proposal.id, text, bid_amount: bid ? Number(bid) : null })}
        disabled={mutation.isPending}
      >
        {mutation.isPending ? 'Saving...' : 'Save proposal'}
      </Button>
    </div>
  )
}
