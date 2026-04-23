import {
  ApplicationFunnelChart,
  EarningsChart,
  StatCard,
  WinRateChart,
} from '@/components/analytics'
import { LoadingSpinner, PageHeader } from '@/components/shared'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui'
import { useAnalytics } from '@/lib/hooks/useAnalytics'

export function AnalyticsPage() {
  const { data, isLoading } = useAnalytics()

  if (isLoading || !data) {
    return <LoadingSpinner />
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Analytics" description="See win trends and throughput over time." />
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard title="Total Applications" value={data.total_applications} />
        <StatCard title="Wins" value={data.wins} />
        <StatCard title="Active Proposals" value={data.active_proposals} />
        <StatCard title="Avg Match Score" value={`${Math.round(data.avg_match_score * 100)}%`} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Win Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <WinRateChart data={data.weekly_win_rate} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Earnings Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <EarningsChart
              data={data.weekly_win_rate.map((item) => ({
                month: item.week,
                earnings: item.applications * 250,
              }))}
            />
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Application Funnel</CardTitle>
        </CardHeader>
        <CardContent>
          <ApplicationFunnelChart
            data={[
              { stage: 'Matched', count: 100 },
              { stage: 'Applied', count: 42 },
              { stage: 'Interview', count: 13 },
              { stage: 'Won', count: data.wins },
            ]}
          />
        </CardContent>
      </Card>
    </div>
  )
}
