import { AgentRunButton } from '@/components/agent'
import { PageHeader } from '@/components/shared'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui'

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" description="Live pulse of your Upwork pipeline." action={<AgentRunButton />} />
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">New Matches</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-3xl font-semibold">24</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Submitted</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-3xl font-semibold">11</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Win Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-display text-3xl font-semibold">31%</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
