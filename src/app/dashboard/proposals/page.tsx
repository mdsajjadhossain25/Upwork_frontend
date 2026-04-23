import { ProposalCard } from '@/components/proposals'
import { EmptyState, LoadingSpinner, PageHeader } from '@/components/shared'
import { useProposals } from '@/lib/hooks/useProposals'

export function ProposalsPage() {
  const { data, isLoading } = useProposals()

  if (isLoading) {
    return <LoadingSpinner />
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Proposals" description="Track and refine every proposal draft." />
      {!data?.length ? (
        <EmptyState title="No proposals yet" description="Generated proposals will appear here." />
      ) : (
        <div className="grid gap-4">
          {data.map((proposal) => (
            <ProposalCard key={proposal.id} proposal={proposal} />
          ))}
        </div>
      )}
    </div>
  )
}
