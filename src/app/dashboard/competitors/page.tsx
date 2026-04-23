import { EmptyState, PageHeader } from '@/components/shared'

export function CompetitorsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Competitor Rates" description="Benchmark market bids and positioning in your niche." />
      <EmptyState title="Market feed pending" description="Connect competitor analytics endpoint to render this page." />
    </div>
  )
}
