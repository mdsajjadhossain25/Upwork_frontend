import { JobCard } from '@/components/jobs/JobCard'
import { EmptyState } from '@/components/shared'
import { useJobs } from '@/lib/hooks/useJobs'

export function JobList({ minScore }: { minScore?: number }) {
  const { data, isLoading } = useJobs({ min_score: minScore })

  if (isLoading) {
    return <p className="text-sm text-muted-foreground">Loading jobs...</p>
  }

  if (!data?.length) {
    return <EmptyState title="No matches yet" description="Run the AI agent to fetch and score fresh Upwork jobs." />
  }

  return (
    <div className="grid gap-4">
      {data.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  )
}
