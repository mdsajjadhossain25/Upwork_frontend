import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { GenerateProposalModal } from '@/components/proposals'
import { EmptyState, LoadingSpinner, PageHeader } from '@/components/shared'
import { Button, Card, CardContent } from '@/components/ui'
import { useJob } from '@/lib/hooks/useJobs'

export function JobDetailPage() {
  const [openProposalModal, setOpenProposalModal] = useState(false)
  const params = useParams()
  const id = params.id ?? ''
  const { data, isLoading } = useJob(id)

  if (isLoading) {
    return <LoadingSpinner />
  }

  if (!data) {
    return <EmptyState title="Job not found" description="Try selecting another job from the jobs page." />
  }

  const scoreReasons = Array.isArray(data.score_reasons) ? data.score_reasons : []

  return (
    <div className="space-y-6">
      <PageHeader title={data.title} description="Review score reasons and submit a proposal." />
      <Card>
        <CardContent className="space-y-4 pt-6">
          <p className="text-sm text-muted-foreground">{data.description}</p>
          <ul className="list-disc space-y-1 pl-4 text-sm text-muted-foreground">
            {scoreReasons.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
          <Button onClick={() => setOpenProposalModal(true)}>
            Generate Proposal
          </Button>
        </CardContent>
      </Card>

      <GenerateProposalModal open={openProposalModal} jobId={data.id} onClose={() => setOpenProposalModal(false)} />
    </div>
  )
}
