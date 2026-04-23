import { EmptyState, PageHeader } from '@/components/shared'

export function ApplicationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Applications" description="Monitor proposal progress from submitted to won." />
      <EmptyState title="Tracker wiring ready" description="Connect the applications endpoint to populate this board." />
    </div>
  )
}
