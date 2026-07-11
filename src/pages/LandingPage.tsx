import {
  Sparkles,
  ArrowRight,
  LayoutDashboard,
  Zap,
  Globe,
  Shield,
  Users,
  Star,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import type { Route } from '@/hooks/use-router'

interface LandingPageProps {
  navigate: (r: Route) => void
}

const features = [
  {
    icon: Zap,
    title: 'Build in Minutes',
    description: 'Fill a simple form and get a stunning portfolio instantly. No design skills needed.',
  },
  {
    icon: Globe,
    title: 'Unlimited Portfolios',
    description: 'Create and manage as many portfolios as you need — for different roles or personas.',
  },
  {
    icon: Shield,
    title: 'Your Data, Private',
    description: 'All data is stored locally in your browser. No account required, no data sent anywhere.',
  },
  {
    icon: Users,
    title: 'Professional Layouts',
    description: 'Clean, recruiter-approved layouts that highlight your skills and experience.',
  },
]

const steps = [
  { step: '01', title: 'Enter Your Info', desc: 'Fill in your name, skills, projects, and experience.' },
  { step: '02', title: 'Instant Preview', desc: 'See your portfolio come to life as you type in real time.' },
  { step: '03', title: 'Save & Share', desc: 'Save your portfolio and share it with anyone.' },
]

const testimonials = [
  { name: 'Alex Chen', role: 'Full Stack Developer', quote: 'I built my portfolio in under 5 minutes. Got my first interview the same week!', stars: 5 },
  { name: 'Maya Patel', role: 'AI/ML Engineer', quote: 'The clean design made me look more professional than I ever managed on my own.', stars: 5 },
  { name: 'Jordan Lee', role: 'UX Designer', quote: 'Perfect for showcasing multiple project types. I use it for every job application.', stars: 5 },
]

export function LandingPage({ navigate }: LandingPageProps) {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        {/* Background decorations */}
        <div className="absolute inset-0 hero-grid opacity-60 pointer-events-none" />
        <div className="absolute -top-40 -right-40 size-[600px] rounded-full bg-primary/8 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -left-40 size-[400px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Left content */}
            <div className="space-y-8 animate-slide-up">
              <Badge variant="secondary" className="w-fit gap-1.5 py-1.5 px-3 text-sm font-medium bg-accent text-accent-foreground border-0">
                <Sparkles className="size-3.5 text-primary" />
                Free Portfolio Generator
              </Badge>

              <div className="space-y-4">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-balance">
                  Create Your{' '}
                  <span className="text-gradient-brand">Professional</span>{' '}
                  Portfolio in Minutes
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-lg">
                  Fill in your details, showcase your skills and projects, and generate a beautiful
                  portfolio that lands you the job — no coding or design required.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  size="lg"
                  className="gap-2 gradient-brand border-0 text-white hover:opacity-90 transition-all shadow-lg shadow-primary/25 hover:shadow-primary/35 hover:-translate-y-0.5 active:translate-y-0"
                  onClick={() => navigate({ name: 'create' })}
                >
                  <Sparkles className="size-4" />
                  Create Portfolio Free
                  <ArrowRight className="size-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-border hover:bg-accent hover:text-accent-foreground transition-all hover:-translate-y-0.5 active:translate-y-0"
                  onClick={() => navigate({ name: 'dashboard' })}
                >
                  <LayoutDashboard className="size-4" />
                  View Dashboard
                </Button>
              </div>

              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  No sign-up needed
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  Unlimited portfolios
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  100% free
                </span>
              </div>
            </div>

            {/* Right illustration */}
            <div className="animate-slide-up-delay-2 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/15 ring-1 ring-border">
                <img
                  src="/hero-illustration.webp"
                  alt="Portfolio Generator Illustration"
                  className="w-full object-cover"
                />
                {/* Floating stat cards */}
                <div className="absolute top-4 left-4 glass dark:glass rounded-xl px-4 py-3 shadow-lg">
                  <div className="text-xs text-muted-foreground">Portfolios Created</div>
                  <div className="text-xl font-bold text-primary">12,400+</div>
                </div>
                <div className="absolute bottom-4 right-4 glass dark:glass rounded-xl px-4 py-3 shadow-lg">
                  <div className="text-xs text-muted-foreground">Time to build</div>
                  <div className="text-xl font-bold text-primary">&lt; 5 min</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14 space-y-3">
            <Badge variant="secondary" className="w-fit mx-auto bg-accent text-accent-foreground border-0">How It Works</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Three simple steps</h2>
            <p className="text-muted-foreground text-lg max-w-md mx-auto">
              From blank page to professional portfolio in minutes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {steps.map((item, i) => (
              <div
                key={item.step}
                className={`relative animate-slide-up-delay-${i + 1}`}
              >
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[calc(50%+3rem)] w-[calc(100%-6rem)] h-px border-t-2 border-dashed border-border" />
                )}
                <Card className="text-center border-0 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 bg-card">
                  <CardContent className="pt-8 pb-6 space-y-4">
                    <div className="size-16 rounded-2xl gradient-brand flex items-center justify-center mx-auto shadow-lg shadow-primary/25">
                      <span className="text-2xl font-black text-white">{item.step}</span>
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14 space-y-3">
            <Badge variant="secondary" className="w-fit mx-auto bg-accent text-accent-foreground border-0">Features</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Everything you need</h2>
            <p className="text-muted-foreground text-lg max-w-md mx-auto">
              Powerful features designed to help you stand out.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <Card key={f.title} className="group border border-border/50 shadow-sm hover:shadow-lg hover:border-primary/30 transition-all hover:-translate-y-1 bg-card">
                <CardContent className="pt-6 pb-5 space-y-3">
                  <div className="size-11 rounded-xl bg-accent flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <f.icon className="size-5 text-primary" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-semibold text-base">{f.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14 space-y-3">
            <Badge variant="secondary" className="w-fit mx-auto bg-accent text-accent-foreground border-0">Testimonials</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Loved by job seekers</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <Card key={t.name} className="border-0 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 bg-card">
                <CardContent className="pt-6 pb-6 space-y-4">
                  <div className="flex gap-0.5">
                    {Array.from({ length: t.stars }).map((_, i) => (
                      <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-8">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Ready to build your{' '}
              <span className="text-gradient-brand">dream portfolio?</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of professionals who landed their dream jobs with PortfolioGen.
            </p>
          </div>
          <Button
            size="lg"
            className="gap-2 gradient-brand border-0 text-white hover:opacity-90 transition-all shadow-xl shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-0.5 text-base px-8"
            onClick={() => navigate({ name: 'create' })}
          >
            <Sparkles className="size-5" />
            Start Building Now — It&apos;s Free
            <ArrowRight className="size-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="size-6 rounded-md gradient-brand flex items-center justify-center">
              <Briefcase className="size-3 text-white" />
            </div>
            <span className="font-medium text-foreground">PortfolioGen</span>
          </div>
          <p>Built with React & shadcn/ui · {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  )
}

// eslint-disable-next-line no-unused-vars
function Briefcase(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  )
}
