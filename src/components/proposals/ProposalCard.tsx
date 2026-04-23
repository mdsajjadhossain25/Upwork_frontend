import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui'
import { Button } from '@/components/ui/button'
import { ProposalStatusBadge } from '@/components/proposals/ProposalStatusBadge'
import { formatCurrency, formatDate } from '@/lib/utils/formatters'
import type { Proposal } from '@/types/proposal'

export function ProposalCard({ proposal }: { proposal: Proposal }) {
  const preview = proposal.text ?? 'Generated proposal text is available on the detail page.'

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle className="text-base">{proposal.job?.title ?? `Job ${proposal.job_id.slice(0, 8)}`}</CardTitle>
        <ProposalStatusBadge status={proposal.status} />
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="line-clamp-3 text-sm text-muted-foreground">{preview}</p>
        <div className="grid gap-2 text-xs text-muted-foreground md:grid-cols-3">
          <p>Bid: {proposal.bid_amount ? formatCurrency(proposal.bid_amount) : 'N/A'} {proposal.bid_currency ?? ''}</p>
          <p>Created: {formatDate(proposal.created_at)}</p>
          <p>Job ID: {proposal.job_id}</p>
        </div>
        <Button asChild variant="outline" size="sm" className="gap-1">
          <Link to={`/dashboard/proposals/${proposal.id}`}>
            View details <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
