import { Badge } from '@/components/ui'
import type { Proposal } from '@/types/proposal'

export function ProposalStatusBadge({ status }: { status: Proposal['status'] }) {
  const variant = status === 'submitted' ? 'default' : status === 'draft' ? 'secondary' : 'outline'
  return <Badge variant={variant}>{status}</Badge>
}
