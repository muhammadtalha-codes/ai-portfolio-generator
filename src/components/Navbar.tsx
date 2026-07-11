import { Briefcase, LayoutDashboard, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ModeToggle } from '@/components/mode-toggle'
import type { Route } from '@/hooks/use-router'

interface NavbarProps {
  route: Route
  navigate: (r: Route) => void
}

export function Navbar({ route, navigate }: NavbarProps) {
  const isLanding = route.name === 'landing'

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-16">
      <div className="glass dark:glass h-full border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => navigate({ name: 'landing' })}
            className="flex items-center gap-2.5 group"
          >
            <div className="size-8 rounded-lg gradient-brand flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <Briefcase className="size-4 text-white" />
            </div>
            <span className="font-bold text-base sm:text-lg tracking-tight text-foreground">
              Portfolio<span className="text-gradient-brand">Gen</span>
            </span>
          </button>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {!isLanding && (
              <Button
                variant="ghost"
                size="sm"
                className="gap-1.5 hidden sm:flex"
                onClick={() => navigate({ name: 'dashboard' })}
              >
                <LayoutDashboard className="size-4" />
                Dashboard
              </Button>
            )}
            <Button
              size="sm"
              className="gap-1.5 gradient-brand border-0 text-white hover:opacity-90 transition-opacity shadow-sm"
              onClick={() => navigate({ name: 'create' })}
            >
              <Plus className="size-4" />
              <span className="hidden sm:inline">New Portfolio</span>
              <span className="sm:hidden">New</span>
            </Button>
            <ModeToggle />
          </div>
        </div>
      </div>
    </header>
  )
}
