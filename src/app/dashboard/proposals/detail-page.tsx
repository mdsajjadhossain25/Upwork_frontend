import { useParams } from 'react-router-dom'
import { ProposalEditor } from '@/components/proposals'
import { EmptyState, LoadingSpinner, PageHeader } from '@/components/shared'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui'
import { useProposal } from '@/lib/hooks/useProposals'
import { formatDate } from '@/lib/utils/formatters'

export function ProposalDetailPage() {
  const { id } = useParams()
  const proposalId = id ?? ''
  const { data: proposal, isLoading } = useProposal(proposalId)

  if (isLoading) {
    return <LoadingSpinner />
  }

  if (!proposal) {
    return <EmptyState title="Proposal not found" description="Open another proposal from the list." />
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Proposal Details" description="Review generated proposal data and edit before submission." />

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Proposal Overview</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3 text-sm md:grid-cols-2">
          <p><span className="text-muted-foreground">Status:</span> {proposal.status}</p>
          <p><span className="text-muted-foreground">Bid:</span> {proposal.bid_amount ?? 'N/A'} {proposal.bid_currency ?? ''}</p>
          <p><span className="text-muted-foreground">Created:</span> {formatDate(proposal.created_at)}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Generated Text</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="whitespace-pre-wrap rounded-lg bg-muted/50 p-4 text-sm leading-7">
            {proposal.text ?? 'No proposal text found.'}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Edit Proposal</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <ProposalEditor proposal={proposal} />
        </CardContent>
      </Card>
    </div>
  )
}
