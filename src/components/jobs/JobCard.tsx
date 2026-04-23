import { ChevronRight, DollarSign } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Button, Card, CardContent, CardFooter, CardHeader } from '@/components/ui'
import { JobScoreBadge } from '@/components/jobs/JobScoreBadge'
import { formatRelativeDate } from '@/lib/utils/formatters'
import type { Job } from '@/types/job'

export function JobCard({ job }: { job: Job }) {
  const skills = Array.isArray(job.skills) ? job.skills : []
  const title = job.title || 'Untitled job'
  const description = job.description || 'No description provided.'
  const matchScore = typeof job.match_score === 'number' ? job.match_score : 0

  return (
    <Card className="transition-shadow hover:shadow-md">
      <CardHeader className="flex-row items-start justify-between gap-4 pb-2">
        <div className="space-y-1">
          <Link to={`/dashboard/jobs/${job.id}`} className="line-clamp-2 font-semibold text-foreground hover:text-primary">
            {title}
          </Link>
          <p className="text-sm text-muted-foreground">Posted {formatRelativeDate(job.posted_at)}</p>
        </div>
        <JobScoreBadge score={matchScore} />
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="line-clamp-3 text-sm text-muted-foreground">{description}</p>
        <div className="flex flex-wrap gap-1.5">
          {skills.slice(0, 5).map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <DollarSign className="h-4 w-4" />
          {job.budget_min && job.budget_max ? `$${job.budget_min} - $${job.budget_max}` : 'Budget not specified'}
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link to={`/dashboard/jobs/${job.id}`}>
            View <ChevronRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
