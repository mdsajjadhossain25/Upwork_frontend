import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button, Card, CardContent } from '@/components/ui'
import { ROUTES } from '@/lib/utils/constants'

export function LandingPage() {
  return (
    <div className="relative overflow-hidden px-6 py-20 md:px-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,0.2),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(14,165,233,0.2),transparent_35%)]" />
      <div className="relative mx-auto max-w-5xl space-y-8">
        <p className="inline-flex items-center gap-2 rounded-full border bg-card/80 px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          AI Upwork growth system
        </p>
        <h1 className="max-w-3xl font-display text-5xl font-semibold leading-tight tracking-tight md:text-6xl">
          Find better Upwork jobs, craft sharper proposals, and win more work.
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          UpAgent scores opportunities in real-time, drafts tailored proposals, and tracks your pipeline end-to-end.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="gap-2">
            <Link to={ROUTES.register}>
              Start free <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to={ROUTES.login}>Sign in</Link>
          </Button>
        </div>
        <Card className="bg-card/80 backdrop-blur">
          <CardContent className="grid gap-4 p-6 md:grid-cols-3">
            <div>
              <p className="font-display text-2xl font-bold">94%</p>
              <p className="text-sm text-muted-foreground">proposal relevance score</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold">3x</p>
              <p className="text-sm text-muted-foreground">faster application throughput</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold">+28%</p>
              <p className="text-sm text-muted-foreground">average win-rate improvement</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
