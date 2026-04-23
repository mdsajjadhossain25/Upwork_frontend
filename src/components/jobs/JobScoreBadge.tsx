import { cn } from '@/lib/utils/cn'

export function JobScoreBadge({ score }: { score: number }) {
  const pct = Math.round(score * 100)
  const color =
    pct >= 80
      ? 'bg-emerald-100 text-emerald-800'
      : pct >= 60
        ? 'bg-amber-100 text-amber-800'
        : 'bg-rose-100 text-rose-800'

  return <span className={cn('inline-flex rounded-full px-2.5 py-1 text-xs font-semibold', color)}>{pct}% match</span>
}
