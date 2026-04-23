import { NavLink } from 'react-router-dom'
import { ROUTES } from '@/lib/utils/constants'
import { cn } from '@/lib/utils/cn'

const links = [
  { to: ROUTES.dashboard, label: 'Home' },
  { to: ROUTES.jobs, label: 'Jobs' },
  { to: ROUTES.proposals, label: 'Proposals' },
  { to: ROUTES.analytics, label: 'Analytics' },
]

export function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 border-t bg-background/90 p-2 backdrop-blur md:hidden">
      <ul className="grid grid-cols-4 gap-1">
        {links.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                cn(
                  'block rounded-md px-2 py-2 text-center text-xs text-muted-foreground',
                  isActive && 'bg-primary/10 text-foreground',
                )
              }
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
