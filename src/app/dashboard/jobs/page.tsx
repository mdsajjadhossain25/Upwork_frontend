import { useState } from 'react'
import { AgentRunButton } from '@/components/agent'
import { JobFilters, JobList, LiveJobFeed } from '@/components/jobs'
import { PageHeader } from '@/components/shared'

export function JobsPage() {
  const [filters, setFilters] = useState<{ min_score?: number }>({})

  return (
    <div className="space-y-6">
      <PageHeader
        title="Matched Jobs"
        description="AI-scored opportunities ranked by fit"
        action={<AgentRunButton />}
      />
      <JobFilters onChange={setFilters} />
      <JobList minScore={filters.min_score} />
      <LiveJobFeed />
    </div>
  )
}
