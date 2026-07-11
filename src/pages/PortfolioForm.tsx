import { useState, useCallback } from 'react'
import { User, GraduationCap, Code as Code2, Briefcase, FolderGit2, Mail, ChevronRight, ChevronLeft, Plus, Trash2, Check, Loader as Loader2, Image as ImageIcon, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { savePortfolio, updatePortfolio, getPortfolioById } from '@/lib/storage'
import type { Portfolio, PortfolioFormData, Education, Experience, Project } from '@/types/portfolio'
import type { Route } from '@/hooks/use-router'

interface PortfolioFormProps {
  navigate: (r: Route) => void
  editId?: string
}

const STEPS = [
  { id: 'personal', label: 'Personal', icon: User },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'skills', label: 'Skills', icon: Code2 },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'contact', label: 'Contact', icon: Mail },
]

const SKILL_CATEGORIES = ['Web Dev', 'AI/ML', 'Programming', 'Design', 'DevOps', 'Mobile', 'Database', 'Other']

function uid() {
  return Math.random().toString(36).slice(2, 9)
}

function getBlankForm(): PortfolioFormData {
  return {
    fullName: '',
    title: '',
    bio: '',
    profileImage: '',
    education: [{ id: uid(), degree: '', institution: '', year: '' }],
    skills: [],
    experience: [{ id: uid(), role: '', company: '', description: '', duration: '' }],
    projects: [{ id: uid(), title: '', description: '', technologies: '', githubUrl: '', liveUrl: '' }],
    contact: { email: '', phone: '', linkedin: '', github: '', website: '' },
  }
}

function formFromPortfolio(p: Portfolio): PortfolioFormData {
  const { id: _id, createdAt: _c, updatedAt: _u, ...rest } = p
  return rest
}

export function PortfolioForm({ navigate, editId }: PortfolioFormProps) {
  const existing = editId ? getPortfolioById(editId) : null
  const [form, setForm] = useState<PortfolioFormData>(
    existing ? formFromPortfolio(existing) : getBlankForm()
  )
  const [step, setStep] = useState(0)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [newSkill, setNewSkill] = useState('')
  const [newSkillCategory, setNewSkillCategory] = useState('Web Dev')

  const totalSteps = STEPS.length

  // Generic field updater
  const setField = useCallback(<K extends keyof PortfolioFormData>(key: K, value: PortfolioFormData[K]) => {
    setForm(f => ({ ...f, [key]: value }))
  }, [])

  // ---- Education helpers ----
  const addEducation = () => setField('education', [...form.education, { id: uid(), degree: '', institution: '', year: '' }])
  const removeEducation = (id: string) => setField('education', form.education.filter(e => e.id !== id))
  const updateEducation = (id: string, patch: Partial<Education>) =>
    setField('education', form.education.map(e => e.id === id ? { ...e, ...patch } : e))

  // ---- Skill helpers ----
  const addSkill = () => {
    if (!newSkill.trim()) return
    setField('skills', [...form.skills, { id: uid(), name: newSkill.trim(), category: newSkillCategory }])
    setNewSkill('')
  }
  const removeSkill = (id: string) => setField('skills', form.skills.filter(s => s.id !== id))

  // ---- Experience helpers ----
  const addExperience = () => setField('experience', [...form.experience, { id: uid(), role: '', company: '', description: '', duration: '' }])
  const removeExperience = (id: string) => setField('experience', form.experience.filter(e => e.id !== id))
  const updateExperience = (id: string, patch: Partial<Experience>) =>
    setField('experience', form.experience.map(e => e.id === id ? { ...e, ...patch } : e))

  // ---- Project helpers ----
  const addProject = () => setField('projects', [...form.projects, { id: uid(), title: '', description: '', technologies: '', githubUrl: '', liveUrl: '' }])
  const removeProject = (id: string) => setField('projects', form.projects.filter(p => p.id !== id))
  const updateProject = (id: string, patch: Partial<Project>) =>
    setField('projects', form.projects.map(p => p.id === id ? { ...p, ...patch } : p))

  // ---- Handle image upload ----
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setField('profileImage', ev.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  // ---- Submit ----
  const handleSubmit = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 600))
    let saved: Portfolio
    if (editId) {
      saved = updatePortfolio(editId, form)!
    } else {
      saved = savePortfolio(form)
    }
    setSaving(false)
    setSaved(true)
    await new Promise(r => setTimeout(r, 800))
    navigate({ name: 'view', id: saved.id })
  }

  const currentStep = STEPS[step]

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8 space-y-1 animate-fade-in">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {editId ? 'Edit Portfolio' : 'Create Portfolio'}
          </h1>
          <p className="text-muted-foreground">
            {editId ? 'Update your portfolio details below.' : 'Fill in your details to generate a professional portfolio.'}
          </p>
        </div>

        {/* Progress Stepper */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center gap-1 overflow-x-auto pb-2">
            {STEPS.map((s, i) => {
              const Icon = s.icon
              const isActive = i === step
              const isDone = i < step
              return (
                <button
                  key={s.id}
                  onClick={() => setStep(i)}
                  className={`
                    flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all
                    ${isActive ? 'bg-primary text-primary-foreground shadow-sm' : ''}
                    ${isDone ? 'bg-accent text-accent-foreground hover:bg-accent/80' : ''}
                    ${!isActive && !isDone ? 'text-muted-foreground hover:text-foreground hover:bg-muted' : ''}
                  `}
                >
                  {isDone ? <Check className="size-3.5" /> : <Icon className="size-3.5" />}
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
              )
            })}
          </div>
          <div className="mt-3 h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full gradient-brand rounded-full transition-all duration-500"
              style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
            />
          </div>
          <div className="mt-1.5 text-xs text-muted-foreground">
            Step {step + 1} of {totalSteps} — {currentStep.label}
          </div>
        </div>

        {/* Form Card */}
        <Card className="border border-border/60 shadow-sm animate-slide-up">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-xl bg-accent flex items-center justify-center">
                <currentStep.icon className="size-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-lg">{currentStep.label}</CardTitle>
                <CardDescription className="text-sm mt-0.5">
                  {step === 0 && 'Your basic identity — name, role, and a brief bio.'}
                  {step === 1 && 'Add your academic background and qualifications.'}
                  {step === 2 && 'List your technical and professional skills.'}
                  {step === 3 && 'Describe your work history and achievements.'}
                  {step === 4 && 'Showcase your notable projects and work.'}
                  {step === 5 && 'How can potential employers reach you?'}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <Separator />
          <CardContent className="pt-6 pb-6 space-y-6">

            {/* ---- STEP 0: Personal ---- */}
            {step === 0 && (
              <div className="space-y-5">
                {/* Profile Image */}
                <div className="space-y-2">
                  <Label>Profile Image (optional)</Label>
                  <div className="flex items-center gap-4">
                    <div className="size-20 rounded-2xl border-2 border-dashed border-border overflow-hidden bg-muted flex items-center justify-center shrink-0">
                      {form.profileImage ? (
                        <img src={form.profileImage} alt="Profile" className="size-full object-cover" />
                      ) : (
                        <ImageIcon className="size-8 text-muted-foreground" />
                      )}
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="profile-img-upload">
                        <Button variant="outline" size="sm" className="gap-1.5 cursor-pointer" asChild>
                          <span>
                            <ImageIcon className="size-3.5" />
                            Upload Photo
                          </span>
                        </Button>
                      </label>
                      <input
                        id="profile-img-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageUpload}
                      />
                      {form.profileImage && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-1.5 text-destructive hover:text-destructive"
                          onClick={() => setField('profileImage', '')}
                        >
                          <Trash2 className="size-3.5" />
                          Remove
                        </Button>
                      )}
                      <p className="text-xs text-muted-foreground">JPG, PNG or GIF. Max 2MB recommended.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name <span className="text-destructive">*</span></Label>
                  <Input
                    id="fullName"
                    placeholder="e.g. Alex Johnson"
                    value={form.fullName}
                    onChange={e => setField('fullName', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Professional Title <span className="text-destructive">*</span></Label>
                  <Input
                    id="title"
                    placeholder="e.g. Full Stack Developer · AI Engineer"
                    value={form.title}
                    onChange={e => setField('title', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Short Bio <span className="text-destructive">*</span></Label>
                  <Textarea
                    id="bio"
                    placeholder="Write 2–3 sentences about yourself, your passions, and what makes you unique…"
                    className="min-h-[100px] resize-none"
                    value={form.bio}
                    onChange={e => setField('bio', e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">{form.bio.length}/500 characters</p>
                </div>
              </div>
            )}

            {/* ---- STEP 1: Education ---- */}
            {step === 1 && (
              <div className="space-y-5">
                {form.education.map((edu, i) => (
                  <div key={edu.id} className="relative space-y-4 p-4 rounded-xl border border-border/60 bg-muted/30">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Education #{i + 1}</span>
                      {form.education.length > 1 && (
                        <Button variant="ghost" size="icon-sm" className="text-destructive hover:text-destructive" onClick={() => removeEducation(edu.id)}>
                          <Trash2 className="size-3.5" />
                        </Button>
                      )}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label className="text-xs">Degree / Certification</Label>
                        <Input placeholder="e.g. B.Sc. Computer Science" value={edu.degree} onChange={e => updateEducation(edu.id, { degree: e.target.value })} />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs">Institution</Label>
                        <Input placeholder="e.g. MIT" value={edu.institution} onChange={e => updateEducation(edu.id, { institution: e.target.value })} />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Year / Period</Label>
                      <Input placeholder="e.g. 2020–2024" value={edu.year} onChange={e => updateEducation(edu.id, { year: e.target.value })} />
                    </div>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="gap-1.5 w-full border-dashed" onClick={addEducation}>
                  <Plus className="size-4" />
                  Add Another Education
                </Button>
              </div>
            )}

            {/* ---- STEP 2: Skills ---- */}
            {step === 2 && (
              <div className="space-y-5">
                {/* Skill display */}
                {form.skills.length > 0 && (
                  <div className="space-y-3">
                    {SKILL_CATEGORIES.filter(cat => form.skills.some(s => s.category === cat)).map(cat => (
                      <div key={cat}>
                        <div className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">{cat}</div>
                        <div className="flex flex-wrap gap-2">
                          {form.skills.filter(s => s.category === cat).map(skill => (
                            <Badge key={skill.id} variant="secondary" className="gap-1.5 pr-1 pl-3 py-1 bg-accent text-accent-foreground">
                              {skill.name}
                              <button onClick={() => removeSkill(skill.id)} className="size-4 rounded-full hover:bg-destructive/20 flex items-center justify-center">
                                <X className="size-2.5" />
                              </button>
                            </Badge>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <Separator />

                {/* Add skill */}
                <div className="space-y-3">
                  <Label>Add a Skill</Label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="e.g. React, Python, Figma…"
                      value={newSkill}
                      onChange={e => setNewSkill(e.target.value)}
                      onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill() } }}
                      className="flex-1"
                    />
                    <Button onClick={addSkill} disabled={!newSkill.trim()} className="gap-1.5 gradient-brand border-0 text-white hover:opacity-90">
                      <Plus className="size-4" />
                      Add
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {SKILL_CATEGORIES.map(cat => (
                      <button
                        key={cat}
                        onClick={() => setNewSkillCategory(cat)}
                        className={`text-xs px-2.5 py-1 rounded-md border transition-all ${
                          newSkillCategory === cat
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'bg-transparent text-muted-foreground border-border hover:bg-muted'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">Press Enter to add quickly. Select a category first.</p>
                </div>
              </div>
            )}

            {/* ---- STEP 3: Experience ---- */}
            {step === 3 && (
              <div className="space-y-5">
                {form.experience.map((exp, i) => (
                  <div key={exp.id} className="space-y-4 p-4 rounded-xl border border-border/60 bg-muted/30">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Experience #{i + 1}</span>
                      {form.experience.length > 1 && (
                        <Button variant="ghost" size="icon-sm" className="text-destructive hover:text-destructive" onClick={() => removeExperience(exp.id)}>
                          <Trash2 className="size-3.5" />
                        </Button>
                      )}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label className="text-xs">Role / Position</Label>
                        <Input placeholder="e.g. Senior Frontend Engineer" value={exp.role} onChange={e => updateExperience(exp.id, { role: e.target.value })} />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs">Company / Organization</Label>
                        <Input placeholder="e.g. Google" value={exp.company} onChange={e => updateExperience(exp.id, { company: e.target.value })} />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Duration</Label>
                      <Input placeholder="e.g. Jan 2022 – Present" value={exp.duration} onChange={e => updateExperience(exp.id, { duration: e.target.value })} />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Description / Achievements</Label>
                      <Textarea
                        placeholder="Describe your key responsibilities and achievements…"
                        className="min-h-[80px] resize-none"
                        value={exp.description}
                        onChange={e => updateExperience(exp.id, { description: e.target.value })}
                      />
                    </div>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="gap-1.5 w-full border-dashed" onClick={addExperience}>
                  <Plus className="size-4" />
                  Add Another Experience
                </Button>
              </div>
            )}

            {/* ---- STEP 4: Projects ---- */}
            {step === 4 && (
              <div className="space-y-5">
                {form.projects.map((proj, i) => (
                  <div key={proj.id} className="space-y-4 p-4 rounded-xl border border-border/60 bg-muted/30">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Project #{i + 1}</span>
                      {form.projects.length > 1 && (
                        <Button variant="ghost" size="icon-sm" className="text-destructive hover:text-destructive" onClick={() => removeProject(proj.id)}>
                          <Trash2 className="size-3.5" />
                        </Button>
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Project Title</Label>
                      <Input placeholder="e.g. AI Resume Builder" value={proj.title} onChange={e => updateProject(proj.id, { title: e.target.value })} />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Description</Label>
                      <Textarea
                        placeholder="What does this project do? What problem does it solve?"
                        className="min-h-[70px] resize-none"
                        value={proj.description}
                        onChange={e => updateProject(proj.id, { description: e.target.value })}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Technologies Used</Label>
                      <Input placeholder="e.g. React, Node.js, PostgreSQL, Docker" value={proj.technologies} onChange={e => updateProject(proj.id, { technologies: e.target.value })} />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <Label className="text-xs">GitHub URL</Label>
                        <Input placeholder="https://github.com/…" value={proj.githubUrl} onChange={e => updateProject(proj.id, { githubUrl: e.target.value })} />
                      </div>
                      <div className="space-y-1.5">
                        <Label className="text-xs">Live Demo URL</Label>
                        <Input placeholder="https://…" value={proj.liveUrl} onChange={e => updateProject(proj.id, { liveUrl: e.target.value })} />
                      </div>
                    </div>
                  </div>
                ))}
                <Button variant="outline" size="sm" className="gap-1.5 w-full border-dashed" onClick={addProject}>
                  <Plus className="size-4" />
                  Add Another Project
                </Button>
              </div>
            )}

            {/* ---- STEP 5: Contact ---- */}
            {step === 5 && (
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="alex@gmail.com" value={form.contact.email} onChange={e => setField('contact', { ...form.contact, email: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" value={form.contact.phone} onChange={e => setField('contact', { ...form.contact, phone: e.target.value })} />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="linkedin">LinkedIn URL</Label>
                  <Input id="linkedin" placeholder="https://linkedin.com/in/yourname" value={form.contact.linkedin} onChange={e => setField('contact', { ...form.contact, linkedin: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="github">GitHub URL</Label>
                  <Input id="github" placeholder="https://github.com/yourname" value={form.contact.github} onChange={e => setField('contact', { ...form.contact, github: e.target.value })} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Personal Website</Label>
                  <Input id="website" placeholder="https://yourwebsite.com" value={form.contact.website} onChange={e => setField('contact', { ...form.contact, website: e.target.value })} />
                </div>

                <div className="mt-2 p-4 rounded-xl bg-accent/60 border border-border/40">
                  <p className="text-sm text-muted-foreground">
                    All contact fields are optional. Only add what you want displayed publicly on your portfolio.
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="mt-6 flex items-center justify-between gap-4">
          <Button
            variant="outline"
            size="lg"
            className="gap-2"
            onClick={() => step > 0 ? setStep(s => s - 1) : navigate({ name: editId ? 'view' : 'dashboard' } as Route)}
          >
            <ChevronLeft className="size-4" />
            {step === 0 ? 'Cancel' : 'Back'}
          </Button>

          {step < totalSteps - 1 ? (
            <Button
              size="lg"
              className="gap-2 gradient-brand border-0 text-white hover:opacity-90 transition-all shadow-sm"
              onClick={() => setStep(s => s + 1)}
            >
              Next
              <ChevronRight className="size-4" />
            </Button>
          ) : (
            <Button
              size="lg"
              className="gap-2 gradient-brand border-0 text-white hover:opacity-90 transition-all shadow-sm min-w-[160px]"
              onClick={handleSubmit}
              disabled={saving || saved || !form.fullName.trim()}
            >
              {saving ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Saving…
                </>
              ) : saved ? (
                <>
                  <Check className="size-4" />
                  Saved!
                </>
              ) : (
                <>
                  <Check className="size-4" />
                  {editId ? 'Save Changes' : 'Generate Portfolio'}
                </>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
