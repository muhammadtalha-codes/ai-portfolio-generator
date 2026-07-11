import { useState } from 'react'
import { Plus, Eye, CreditCard as Edit3, Trash2, Briefcase, Calendar, Search, LayoutGrid, Sparkles, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyMedia, EmptyContent } from '@/components/ui/empty'
import { getPortfolios, deletePortfolio } from '@/lib/storage'
import type { Portfolio } from '@/types/portfolio'
import type { Route } from '@/hooks/use-router'

interface DashboardProps {
  navigate: (r: Route) => void
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function Dashboard({ navigate }: DashboardProps) {
  const [portfolios, setPortfolios] = useState<Portfolio[]>(() => getPortfolios())
  const [query, setQuery] = useState('')
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const filtered = portfolios.filter(p =>
    p.fullName.toLowerCase().includes(query.toLowerCase()) ||
    p.title.toLowerCase().includes(query.toLowerCase())
  )

  const handleDelete = () => {
    if (!deleteId) return
    deletePortfolio(deleteId)
    setPortfolios(getPortfolios())
    setDeleteId(null)
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fade-in">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">My Portfolios</h1>
            <p className="text-muted-foreground mt-1">
              {portfolios.length === 0
                ? 'No portfolios yet — create your first one!'
                : `${portfolios.length} portfolio${portfolios.length !== 1 ? 's' : ''} created`}
            </p>
          </div>
          <Button
            className="gap-2 gradient-brand border-0 text-white hover:opacity-90 transition-all shadow-sm w-fit"
            onClick={() => navigate({ name: 'create' })}
          >
            <Plus className="size-4" />
            Create Portfolio
          </Button>
        </div>

        {/* Stats */}
        {portfolios.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8 animate-slide-up">
            <StatCard
              icon={Briefcase}
              label="Total Portfolios"
              value={String(portfolios.length)}
              color="bg-primary/10 text-primary"
            />
            <StatCard
              icon={Clock}
              label="Last Updated"
              value={formatDate(portfolios.slice().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0].updatedAt)}
              color="bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400"
            />
            <StatCard
              icon={Sparkles}
              label="Total Skills"
              value={String(new Set(portfolios.flatMap(p => p.skills.map(s => s.name))).size)}
              color="bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
            />
          </div>
        )}

        {/* Search */}
        {portfolios.length > 0 && (
          <div className="relative mb-6 animate-slide-up-delay-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
            <Input
              placeholder="Search portfolios…"
              className="pl-9"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </div>
        )}

        {/* Portfolio Grid */}
        {portfolios.length === 0 ? (
          <Empty className="border-border/40 min-h-[400px] animate-fade-in">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <LayoutGrid />
              </EmptyMedia>
              <EmptyTitle>No portfolios yet</EmptyTitle>
              <EmptyDescription>
                Create your first professional portfolio in minutes. No design skills needed.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                className="gap-2 gradient-brand border-0 text-white hover:opacity-90 transition-all shadow-sm"
                onClick={() => navigate({ name: 'create' })}
              >
                <Plus className="size-4" />
                Create Your First Portfolio
              </Button>
            </EmptyContent>
          </Empty>
        ) : filtered.length === 0 ? (
          <Empty className="border-border/40 animate-fade-in">
            <EmptyHeader>
              <EmptyMedia variant="icon"><Search /></EmptyMedia>
              <EmptyTitle>No results found</EmptyTitle>
              <EmptyDescription>Try a different search term.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 animate-slide-up">
            {filtered.map(portfolio => (
              <PortfolioCard
                key={portfolio.id}
                portfolio={portfolio}
                onView={() => navigate({ name: 'view', id: portfolio.id })}
                onEdit={() => navigate({ name: 'edit', id: portfolio.id })}
                onDelete={() => setDeleteId(portfolio.id)}
              />
            ))}

            {/* Create new card */}
            <button
              onClick={() => navigate({ name: 'create' })}
              className="flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 border-dashed border-border/60 hover:border-primary/40 hover:bg-accent/30 transition-all group min-h-[200px]"
            >
              <div className="size-12 rounded-xl gradient-brand flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all">
                <Plus className="size-6 text-white" />
              </div>
              <div className="text-center">
                <div className="font-medium text-sm">New Portfolio</div>
                <div className="text-xs text-muted-foreground mt-0.5">Create another one</div>
              </div>
            </button>
          </div>
        )}
      </div>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deleteId} onOpenChange={open => !open && setDeleteId(null)}>
        <AlertDialogContent size="sm">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Portfolio</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. The portfolio and all its data will be permanently deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={handleDelete}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, color }: {
  icon: typeof Briefcase; label: string; value: string; color: string
}) {
  return (
    <Card className="border border-border/50 shadow-sm">
      <CardContent className="pt-4 pb-4">
        <div className="flex items-center gap-3">
          <div className={`size-9 rounded-lg flex items-center justify-center shrink-0 ${color}`}>
            <Icon className="size-4" />
          </div>
          <div>
            <div className="text-lg font-bold leading-none">{value}</div>
            <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function PortfolioCard({
  portfolio, onView, onEdit, onDelete,
}: {
  portfolio: Portfolio
  onView: () => void
  onEdit: () => void
  onDelete: () => void
}) {
  const skillCount = portfolio.skills.length
  const projectCount = portfolio.projects.filter(p => p.title).length

  return (
    <Card className="group flex flex-col border border-border/50 shadow-sm hover:shadow-lg hover:border-primary/25 transition-all hover:-translate-y-1">
      <CardHeader className="pb-3">
        <div className="flex items-start gap-3">
          {/* Avatar */}
          {portfolio.profileImage ? (
            <div className="size-12 rounded-xl overflow-hidden shrink-0 ring-2 ring-border">
              <img src={portfolio.profileImage} alt={portfolio.fullName} className="size-full object-cover" />
            </div>
          ) : (
            <div className="size-12 rounded-xl gradient-brand flex items-center justify-center shrink-0 text-white font-bold text-lg shadow-sm">
              {portfolio.fullName?.[0]?.toUpperCase() ?? '?'}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <h3 className="font-semibold text-sm leading-tight truncate">{portfolio.fullName || 'Unnamed Portfolio'}</h3>
            <p className="text-xs text-primary font-medium mt-0.5 truncate">{portfolio.title || 'No title'}</p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pb-4 pt-0 flex flex-col flex-1 space-y-3">
        {portfolio.bio && (
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{portfolio.bio}</p>
        )}

        {/* Stats row */}
        <div className="flex items-center gap-2 flex-wrap">
          {skillCount > 0 && (
            <Badge variant="secondary" className="text-xs bg-accent text-accent-foreground border-0 px-2 py-0.5">
              {skillCount} skill{skillCount !== 1 ? 's' : ''}
            </Badge>
          )}
          {projectCount > 0 && (
            <Badge variant="secondary" className="text-xs bg-accent text-accent-foreground border-0 px-2 py-0.5">
              {projectCount} project{projectCount !== 1 ? 's' : ''}
            </Badge>
          )}
        </div>

        {/* Date */}
        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-auto pt-1">
          <Calendar className="size-3" />
          Updated {formatDate(portfolio.updatedAt)}
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-1">
          <Button
            size="sm"
            className="flex-1 gap-1.5 gradient-brand border-0 text-white hover:opacity-90 transition-opacity text-xs"
            onClick={onView}
          >
            <Eye className="size-3.5" />
            View
          </Button>
          <Button size="icon-sm" variant="outline" onClick={onEdit} className="hover:border-primary/40 hover:text-primary">
            <Edit3 className="size-3.5" />
          </Button>
          <Button size="icon-sm" variant="outline" onClick={onDelete} className="hover:border-destructive/40 hover:text-destructive">
            <Trash2 className="size-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
