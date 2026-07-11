import { ArrowLeft, CreditCard as Edit3, Mail, ExternalLink, Calendar, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { getPortfolioById } from '@/lib/storage'
import type { Route } from '@/hooks/use-router'

interface PortfolioViewProps {
  id: string
  navigate: (r: Route) => void
}

const CATEGORY_COLORS: Record<string, string> = {
  'Web Dev': 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  'AI/ML': 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  'Programming': 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  'Design': 'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300',
  'DevOps': 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  'Mobile': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300',
  'Database': 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  'Other': 'bg-muted text-muted-foreground',
}

export function PortfolioView({ id, navigate }: PortfolioViewProps) {
  const portfolio = getPortfolioById(id)

  if (!portfolio) {
    return (
      <div className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-xl font-semibold">Portfolio not found</p>
          <Button onClick={() => navigate({ name: 'dashboard' })}>Go to Dashboard</Button>
        </div>
      </div>
    )
  }

  const { fullName, title, bio, profileImage, education, skills, experience, projects, contact } = portfolio

  // Group skills by category
  const skillsByCategory = skills.reduce<Record<string, typeof skills>>((acc, s) => {
    if (!acc[s.category]) acc[s.category] = []
    acc[s.category].push(s)
    return acc
  }, {})

  const hasContact = contact.email || contact.phone || contact.linkedin || contact.github || contact.website

  return (
    <div className="min-h-screen">
      {/* Top action bar */}
      <div className="fixed top-16 inset-x-0 z-40 border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-4">
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 -ml-2"
            onClick={() => navigate({ name: 'dashboard' })}
          >
            <ArrowLeft className="size-4" />
            <span className="hidden sm:inline">Back to Dashboard</span>
            <span className="sm:hidden">Back</span>
          </Button>

          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="hidden sm:flex text-xs bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 border-0">
              Live Preview
            </Badge>
            <Button
              size="sm"
              variant="outline"
              className="gap-1.5"
              onClick={() => navigate({ name: 'edit', id })}
            >
              <Edit3 className="size-3.5" />
              Edit
            </Button>
          </div>
        </div>
      </div>

      {/* Portfolio Content */}
      <div className="pt-28">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/8 via-background to-background py-20 md:py-28">
          <div className="absolute inset-0 hero-grid opacity-40 pointer-events-none" />
          <div className="absolute top-0 right-0 size-[500px] rounded-full bg-primary/6 blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/4" />

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
              {/* Avatar */}
              <div className="shrink-0">
                {profileImage ? (
                  <div className="size-28 sm:size-36 rounded-3xl overflow-hidden ring-4 ring-background shadow-2xl shadow-primary/20">
                    <img src={profileImage} alt={fullName} className="size-full object-cover" />
                  </div>
                ) : (
                  <div className="size-28 sm:size-36 rounded-3xl gradient-brand ring-4 ring-background shadow-2xl shadow-primary/20 flex items-center justify-center">
                    <User className="size-14 sm:size-18 text-white/80" />
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="text-center sm:text-left space-y-4 flex-1">
                <div>
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight animate-slide-up">
                    {fullName || 'Your Name'}
                  </h1>
                  <p className="text-lg sm:text-xl text-primary font-medium mt-2 animate-slide-up-delay-1">
                    {title || 'Professional Title'}
                  </p>
                </div>

                {bio && (
                  <p className="text-base text-muted-foreground leading-relaxed max-w-xl animate-slide-up-delay-2">
                    {bio}
                  </p>
                )}

                {/* Quick contact chips */}
                {hasContact && (
                  <div className="flex flex-wrap justify-center sm:justify-start gap-2 animate-slide-up-delay-3">
                    {contact.email && (
                      <a href={`mailto:${contact.email}`} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors bg-background/80 border border-border/60 px-3 py-1.5 rounded-full">
                        <Mail className="size-3" />{contact.email}
                      </a>
                    )}
                    {contact.linkedin && (
                      <a href={contact.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors bg-background/80 border border-border/60 px-3 py-1.5 rounded-full">
                        <LinkedinIcon className="size-3" />LinkedIn
                      </a>
                    )}
                    {contact.github && (
                      <a href={contact.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors bg-background/80 border border-border/60 px-3 py-1.5 rounded-full">
                        <GithubIcon className="size-3" />GitHub
                      </a>
                    )}
                    {contact.website && (
                      <a href={contact.website} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors bg-background/80 border border-border/60 px-3 py-1.5 rounded-full">
                        <GlobeIcon className="size-3" />Website
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-16">

          {/* Education */}
          {education.some(e => e.degree || e.institution) && (
            <section className="animate-fade-in">
              <SectionHeading icon={GraduationCapIcon} title="Education" />
              <div className="grid sm:grid-cols-2 gap-4 mt-6">
                {education.filter(e => e.degree || e.institution).map(edu => (
                  <Card key={edu.id} className="group border border-border/50 hover:border-primary/30 hover:shadow-md transition-all hover:-translate-y-0.5">
                    <CardContent className="pt-5 pb-5">
                      <div className="flex items-start gap-3">
                        <div className="size-10 rounded-xl bg-accent flex items-center justify-center shrink-0">
                          <GraduationCapIcon className="size-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold text-sm">{edu.degree || '—'}</div>
                          <div className="text-sm text-muted-foreground mt-0.5">{edu.institution || '—'}</div>
                          {edu.year && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1.5">
                              <Calendar className="size-3" />
                              {edu.year}
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* Skills */}
          {skills.length > 0 && (
            <section className="animate-fade-in">
              <SectionHeading icon={CodeIcon} title="Skills" />
              <div className="mt-6 space-y-5">
                {Object.entries(skillsByCategory).map(([cat, catSkills]) => (
                  <div key={cat}>
                    <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">{cat}</div>
                    <div className="flex flex-wrap gap-2">
                      {catSkills.map(skill => (
                        <span
                          key={skill.id}
                          className={`text-sm font-medium px-3 py-1 rounded-full ${CATEGORY_COLORS[skill.category] ?? CATEGORY_COLORS['Other']}`}
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Experience */}
          {experience.some(e => e.role || e.company) && (
            <section className="animate-fade-in">
              <SectionHeading icon={BriefcaseIcon} title="Experience" />
              <div className="mt-6 space-y-4 relative">
                {/* Timeline line */}
                <div className="absolute left-5 top-6 bottom-6 w-px bg-border hidden sm:block" />

                {experience.filter(e => e.role || e.company).map((exp) => (
                  <Card key={exp.id} className="sm:ml-14 border border-border/50 hover:border-primary/30 hover:shadow-md transition-all group">
                    {/* Timeline dot */}
                    <div className="hidden sm:flex absolute -left-[1.45rem] top-6 size-4 rounded-full bg-primary ring-4 ring-background items-center justify-center" style={{ left: '1.2rem' }}>
                      <div className="size-1.5 rounded-full bg-primary-foreground" />
                    </div>
                    <CardContent className="pt-5 pb-5">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                        <div>
                          <div className="font-semibold">{exp.role || '—'}</div>
                          <div className="text-sm text-primary font-medium mt-0.5">{exp.company}</div>
                        </div>
                        {exp.duration && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0 mt-1 sm:mt-0">
                            <Calendar className="size-3" />
                            {exp.duration}
                          </div>
                        )}
                      </div>
                      {exp.description && (
                        <p className="text-sm text-muted-foreground leading-relaxed mt-3">{exp.description}</p>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* Projects */}
          {projects.some(p => p.title) && (
            <section className="animate-fade-in">
              <SectionHeading icon={FolderIcon} title="Projects" />
              <div className="mt-6 grid sm:grid-cols-2 gap-5">
                {projects.filter(p => p.title).map(proj => (
                  <Card key={proj.id} className="group flex flex-col border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all hover:-translate-y-1">
                    <CardContent className="pt-5 pb-5 flex flex-col flex-1 space-y-3">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-semibold text-base">{proj.title}</h3>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {proj.githubUrl && (
                              <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="size-7 rounded-lg bg-muted hover:bg-accent flex items-center justify-center transition-colors">
                                <GithubIcon className="size-3.5 text-muted-foreground hover:text-foreground" />
                              </a>
                            )}
                            {proj.liveUrl && (
                              <a href={proj.liveUrl} target="_blank" rel="noreferrer" className="size-7 rounded-lg bg-muted hover:bg-accent flex items-center justify-center transition-colors">
                                <ExternalLink className="size-3.5 text-muted-foreground hover:text-foreground" />
                              </a>
                            )}
                          </div>
                        </div>
                        {proj.description && (
                          <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{proj.description}</p>
                        )}
                      </div>

                      {proj.technologies && (
                        <div className="flex flex-wrap gap-1.5 pt-1 mt-auto">
                          {proj.technologies.split(',').map(t => t.trim()).filter(Boolean).map(tech => (
                            <span key={tech} className="text-xs px-2 py-0.5 rounded-md bg-accent text-accent-foreground font-medium">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          )}

          {/* Contact */}
          {hasContact && (
            <section className="animate-fade-in">
              <SectionHeading icon={MailIcon} title="Get In Touch" />
              <div className="mt-6">
                <Card className="border border-border/50 bg-gradient-to-br from-primary/5 to-background">
                  <CardContent className="pt-6 pb-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      {contact.email && (
                        <ContactItem href={`mailto:${contact.email}`} icon={MailSmIcon} label="Email" value={contact.email} />
                      )}
                      {contact.phone && (
                        <ContactItem href={`tel:${contact.phone}`} icon={PhoneIcon} label="Phone" value={contact.phone} />
                      )}
                      {contact.linkedin && (
                        <ContactItem href={contact.linkedin} icon={LinkedinIcon} label="LinkedIn" value="LinkedIn Profile" external />
                      )}
                      {contact.github && (
                        <ContactItem href={contact.github} icon={GithubIcon} label="GitHub" value="GitHub Profile" external />
                      )}
                      {contact.website && (
                        <ContactItem href={contact.website} icon={GlobeIcon} label="Website" value={contact.website} external />
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          )}

          <Separator className="my-8" />

          {/* Footer */}
          <div className="text-center text-sm text-muted-foreground pb-4">
            <p>Portfolio generated with <span className="text-gradient-brand font-semibold">PortfolioGen</span></p>
          </div>
        </div>
      </div>
    </div>
  )
}

function SectionHeading({ icon: Icon, title }: { icon: React.FC<React.SVGProps<SVGSVGElement>>; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="size-9 rounded-xl gradient-brand flex items-center justify-center shadow-sm">
        <Icon className="size-4 text-white" />
      </div>
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight">{title}</h2>
    </div>
  )
}

function ContactItem({ href, icon: Icon, label, value, external }: {
  href: string; icon: (props: React.SVGProps<SVGSVGElement>) => React.ReactElement; label: string; value: string; external?: boolean
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className="flex items-center gap-3 p-3 rounded-xl hover:bg-accent/60 transition-colors group"
    >
      <div className="size-9 rounded-lg bg-accent flex items-center justify-center shrink-0 group-hover:bg-primary/10 transition-colors">
        <Icon className="size-4 text-primary" />
      </div>
      <div className="min-w-0">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm font-medium truncate group-hover:text-primary transition-colors">{value}</div>
      </div>
      {external && <ExternalLink className="size-3 text-muted-foreground ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />}
    </a>
  )
}

// Local icon components
function GraduationCapIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  )
}
function CodeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
    </svg>
  )
}
function BriefcaseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  )
}
function FolderIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  )
}
function MailIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function MailSmIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}
function PhoneIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 17z" />
    </svg>
  )
}
function GlobeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  )
}
function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}
function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  )
}

