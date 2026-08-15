'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2,
  MapPin,
  Calendar,
  DollarSign,
  Plus,
  Clock,
  Send,
  Bookmark,
  FileCode,
  Trophy,
  CheckCircle2,
  Lock,
  ArrowRight,
  Trash2,
  Edit2,
  X,
} from 'lucide-react'
import Link from 'next/link'
import { PageHeader } from '@/components/dashboard/page-header'
import { GlassCard } from '@/components/glass-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCareer, type UserInternship } from '@/lib/career-store'
import { internshipStages, type InternshipStage } from '@/lib/data'
import { cn } from '@/lib/utils'

const stageMeta: Record<
  InternshipStage,
  { label: string; icon: React.ElementType; color: string; badgeVariant: 'secondary' | 'purple' | 'cyan' | 'destructive' | 'success' }
> = {
  Saved: { label: 'Saved', icon: Bookmark, color: 'text-muted-foreground', badgeVariant: 'secondary' },
  Applied: { label: 'Applied', icon: Send, color: 'text-chart-1', badgeVariant: 'secondary' },
  OA: { label: 'Online Assessment', icon: FileCode, color: 'text-chart-4', badgeVariant: 'purple' },
  Interview: { label: 'Interview', icon: Clock, color: 'text-primary', badgeVariant: 'cyan' },
  Offer: { label: 'Offer', icon: Trophy, color: 'text-success', badgeVariant: 'success' },
}

const logoGradients = [
  'from-blue-600 to-indigo-600',
  'from-purple-600 to-pink-600',
  'from-emerald-600 to-teal-600',
  'from-amber-600 to-orange-600',
  'from-cyan-600 to-blue-600',
]

export default function InternshipsPage() {
  const { state, addInternship, editInternship, deleteInternship, moveInternship } = useCareer()

  // Form State
  const [showAddForm, setShowAddForm] = useState(false)
  const [company, setCompany] = useState('')
  const [role, setRole] = useState('')
  const [location, setLocation] = useState('')
  const [stipend, setStipend] = useState('')
  const [deadline, setDeadline] = useState('')
  const [stage, setStage] = useState<InternshipStage>('Saved')
  const [tagInput, setTagInput] = useState('')

  if (!state.assessmentCompleted) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Kanban Internship Pipeline"
          description="Complete your Career Assessment to unlock your personalized application tracker."
        />
        <GlassCard className="p-8 text-center max-w-xl mx-auto space-y-4" hover={false}>
          <div className="size-14 rounded-2xl bg-muted/80 flex items-center justify-center mx-auto text-muted-foreground">
            <Lock className="size-7" />
          </div>
          <h3 className="text-lg font-bold">Internship Pipeline Locked</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Please complete your assessment to align your internship tracker with your target role.
          </p>
          <div className="pt-2">
            <Button
              size="sm"
              nativeButton={false}
              className="gradient-brand text-white shadow-glow px-6"
              render={<Link href="/dashboard/assessment" />}
            >
              Start Career Assessment
              <ArrowRight className="size-3.5 ml-1.5" />
            </Button>
          </div>
        </GlassCard>
      </div>
    )
  }

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault()
    if (!company.trim() || !role.trim()) return

    const randomGradient = logoGradients[Math.floor(Math.random() * logoGradients.length)]
    const tags = tagInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)

    addInternship({
      company: company.trim(),
      role: role.trim(),
      location: location.trim() || 'Remote',
      stipend: stipend.trim() || 'Competitive',
      deadline: deadline.trim() || 'Open Application',
      stage,
      logoBg: randomGradient,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      tags: tags.length > 0 ? tags : ['Tech', 'Engineering'],
    })

    // Reset Form
    setCompany('')
    setRole('')
    setLocation('')
    setStipend('')
    setDeadline('')
    setTagInput('')
    setStage('Saved')
    setShowAddForm(false)
  }

  const items = state.internships

  const timeline = [...items].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  )

  return (
    <div className="space-y-6">
      <PageHeader
        title="Kanban Internship Pipeline"
        description="Track and manage tech opportunities: Saved → Applied → OA → Interview → Offer."
        action={
          <Button
            size="sm"
            onClick={() => setShowAddForm(!showAddForm)}
            className="gradient-brand text-white shadow-glow"
          >
            <Plus className="size-4 mr-1" />
            {showAddForm ? 'Close Form' : 'Add Opportunity'}
          </Button>
        }
      />

      {/* Add Opportunity Drawer */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <GlassCard className="p-6 border-primary/40 space-y-4" hover={false}>
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-base">Add New Internship Opportunity</h3>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="p-1 rounded-lg text-muted-foreground hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>

              <form onSubmit={handleCreateJob} className="grid gap-3 sm:grid-cols-12">
                <div className="sm:col-span-4 space-y-1">
                  <label className="text-xs font-semibold text-foreground">Company Name *</label>
                  <Input
                    placeholder="e.g. Google, Nexus AI, Microsoft"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="h-10 text-xs bg-background/60"
                    required
                  />
                </div>

                <div className="sm:col-span-4 space-y-1">
                  <label className="text-xs font-semibold text-foreground">Role Title *</label>
                  <Input
                    placeholder="e.g. Machine Learning Engineering Intern"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="h-10 text-xs bg-background/60"
                    required
                  />
                </div>

                <div className="sm:col-span-4 space-y-1">
                  <label className="text-xs font-semibold text-foreground">Initial Stage</label>
                  <select
                    value={stage}
                    onChange={(e) => setStage(e.target.value as any)}
                    className="h-10 w-full rounded-xl border border-border bg-card/60 px-3 text-xs text-foreground"
                  >
                    {internshipStages.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-4 space-y-1">
                  <label className="text-xs font-semibold text-foreground">Location</label>
                  <Input
                    placeholder="e.g. Bangalore (Hybrid), Remote"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="h-10 text-xs bg-background/60"
                  />
                </div>

                <div className="sm:col-span-4 space-y-1">
                  <label className="text-xs font-semibold text-foreground">Stipend / Salary</label>
                  <Input
                    placeholder="e.g. ₹45,000 / mo or $40/hr"
                    value={stipend}
                    onChange={(e) => setStipend(e.target.value)}
                    className="h-10 text-xs bg-background/60"
                  />
                </div>

                <div className="sm:col-span-4 space-y-1">
                  <label className="text-xs font-semibold text-foreground">Deadline / Next Round Date</label>
                  <Input
                    placeholder="e.g. OA Due: Aug 24"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="h-10 text-xs bg-background/60"
                  />
                </div>

                <div className="sm:col-span-12 space-y-1">
                  <label className="text-xs font-semibold text-foreground">Tags (comma separated)</label>
                  <Input
                    placeholder="e.g. Python, PyTorch, AWS"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    className="h-10 text-xs bg-background/60"
                  />
                </div>

                <div className="sm:col-span-12 flex justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAddForm(false)}
                    className="text-xs"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" size="sm" className="gradient-brand text-white text-xs px-6 shadow-glow">
                    Save Opportunity
                  </Button>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Conversion Statistics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <GlassCard className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Total In Pipeline</p>
          <p className="font-display text-2xl font-bold text-foreground mt-1">
            {items.length}
          </p>
          <p className="text-[11px] text-muted-foreground">Opportunities Tracked</p>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <p className="text-xs text-muted-foreground">OA Stage</p>
          <p className="font-display text-2xl font-bold text-chart-4 mt-1">
            {items.filter((i) => i.stage === 'OA').length}
          </p>
          <p className="text-[11px] text-chart-4">Online Assessments</p>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Live Interviews</p>
          <p className="font-display text-2xl font-bold text-primary mt-1">
            {items.filter((i) => i.stage === 'Interview').length}
          </p>
          <p className="text-[11px] text-primary">Technical Rounds</p>
        </GlassCard>
        <GlassCard className="p-4 text-center">
          <p className="text-xs text-muted-foreground">Offers Received</p>
          <p className="font-display text-2xl font-bold text-success mt-1">
            {items.filter((i) => i.stage === 'Offer').length}
          </p>
          <p className="text-[11px] text-success">Offers Secured</p>
        </GlassCard>
      </div>

      {/* 5-Column Kanban Board */}
      <div className="overflow-x-auto pb-4">
        <div className="grid grid-cols-5 gap-3.5 min-w-[960px]">
          {internshipStages.map((stageName) => {
            const meta = stageMeta[stageName]
            const StageIcon = meta.icon
            const stageItems = items.filter((i) => i.stage === stageName)

            return (
              <div
                key={stageName}
                className="rounded-3xl bg-card/40 border border-border/60 p-3.5 flex flex-col min-h-[420px]"
              >
                {/* Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-border/50">
                  <div className="flex items-center gap-1.5">
                    <StageIcon className={cn('size-4', meta.color)} />
                    <span className="font-display font-semibold text-xs text-foreground">
                      {stageName}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-muted text-[11px] font-bold text-muted-foreground">
                    {stageItems.length}
                  </span>
                </div>

                {/* Cards List */}
                <div className="space-y-3 flex-1">
                  <AnimatePresence>
                    {stageItems.map((job) => (
                      <motion.div
                        key={job.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="p-3.5 rounded-2xl bg-card/80 border border-border/60 shadow-sm hover:border-primary/50 transition-all space-y-2 group"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <div
                              className={cn(
                                'size-7 rounded-lg bg-gradient-to-br flex items-center justify-center text-white font-bold text-[10px] shrink-0',
                                job.logoBg,
                              )}
                            >
                              {job.company.slice(0, 2).toUpperCase()}
                            </div>
                            <div>
                              <p className="font-semibold text-xs leading-tight group-hover:text-primary transition-colors">
                                {job.company}
                              </p>
                              <p className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                                <MapPin className="size-2.5" />
                                {job.location}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => deleteInternship(job.id)}
                            className="p-0.5 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                            aria-label="Delete entry"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>

                        <div>
                          <p className="font-semibold text-xs text-foreground line-clamp-1">
                            {job.role}
                          </p>
                          <p className="text-[11px] font-bold text-gradient-brand mt-0.5">
                            {job.stipend}
                          </p>
                        </div>

                        <div className="p-1.5 rounded-lg bg-muted/60 text-[10px] text-muted-foreground flex items-center gap-1">
                          <Clock className="size-3 text-primary shrink-0" />
                          <span className="truncate">{job.deadline}</span>
                        </div>

                        {/* Move Stage triggers */}
                        <div className="pt-2 border-t border-border/40 flex items-center justify-between">
                          <span className="text-[9px] text-muted-foreground uppercase tracking-wider font-semibold">
                            Move:
                          </span>
                          <div className="flex gap-1">
                            {internshipStages
                              .filter((s) => s !== stageName)
                              .slice(0, 2)
                              .map((targetStage) => (
                                <button
                                  key={targetStage}
                                  type="button"
                                  onClick={() => moveInternship(job.id, targetStage)}
                                  className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-muted hover:bg-primary/20 hover:text-primary transition-colors border border-border/40"
                                >
                                  → {targetStage}
                                </button>
                              ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {stageItems.length === 0 && (
                    <div className="h-32 border-2 border-dashed border-border/40 rounded-2xl flex items-center justify-center text-xs text-muted-foreground/60 text-center p-2">
                      Empty {stageName} stage
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Activity Timeline */}
      {timeline.length > 0 && (
        <GlassCard className="p-6">
          <h3 className="font-display font-semibold text-base mb-4">Application History & Milestones</h3>
          <div className="relative flex flex-col gap-5">
            <div className="absolute bottom-2 left-[7px] top-2 w-px bg-border" />
            {timeline.map((i, idx) => (
              <motion.div
                key={i.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="relative flex items-start gap-4"
              >
                <span className="z-10 mt-1 size-3.5 shrink-0 rounded-full bg-primary ring-4 ring-background" />
                <div className="flex flex-1 flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-medium text-xs sm:text-sm">
                      {i.role} · <span className="text-muted-foreground">{i.company}</span>
                    </p>
                    <p className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5">
                      <Calendar className="size-3" />
                      Applied {i.date} · {i.location}
                    </p>
                  </div>
                  <Badge variant={stageMeta[i.stage]?.badgeVariant || 'secondary'}>
                    {i.stage}
                  </Badge>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  )
}
