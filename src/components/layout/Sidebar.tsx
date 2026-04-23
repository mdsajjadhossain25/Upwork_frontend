import { BarChart3, Briefcase, Gauge, Rocket, Settings, UserCircle2, WandSparkles } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { ROUTES } from '@/lib/utils/constants'
import { cn } from '@/lib/utils/cn'

const links = [
  { to: ROUTES.dashboard, label: 'Overview', icon: Gauge },
  { to: ROUTES.jobs, label: 'Jobs', icon: Briefcase },
  { to: ROUTES.proposals, label: 'Proposals', icon: WandSparkles },
  { to: ROUTES.applications, label: 'Applications', icon: Rocket },
  { to: ROUTES.analytics, label: 'Analytics', icon: BarChart3 },
  { to: ROUTES.competitors, label: 'Competitors', icon: BarChart3 },
  { to: ROUTES.profile, label: 'Profile', icon: UserCircle2 },
  { to: ROUTES.settings, label: 'Settings', icon: Settings },
]

export function Sidebar() {
  return (
    <aside className="hidden w-72 flex-col border-r bg-card/70 px-4 py-6 backdrop-blur md:flex">
      <div className="mb-8 px-3">
        <p className="font-display text-xl font-bold tracking-tight">UpAgent</p>
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">AI Freelancer OS</p>
      </div>
      <nav className="space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors',
                isActive && 'bg-primary/10 text-foreground',
              )
            }
          >
            <link.icon className="h-4 w-4" />
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
