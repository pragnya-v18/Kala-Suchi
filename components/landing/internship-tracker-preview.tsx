'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Briefcase,
  Building2,
  MapPin,
  Calendar,
  DollarSign,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Clock,
  Send,
  Trophy,
  Bookmark,
  FileCode,
} from 'lucide-react'
import Link from 'next/link'
import { GlassCard } from '@/components/glass-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { internships, internshipStages, type InternshipStage } from '@/lib/data'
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

export function InternshipTrackerPreview() {
  const [activeItems, setActiveItems] = useState(internships)
  const [selectedFilter, setSelectedFilter] = useState<string>('All')

  const moveStage = (id: string, nextStage: InternshipStage) => {
    setActiveItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, stage: nextStage } : item)),
    )
  }

  const filtered =
    selectedFilter === 'All'
      ? activeItems
      : activeItems.filter((i) => i.stage === selectedFilter)

  return (
    <section id="internships" className="scroll-mt-24 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <Badge variant="purple" className="mb-3 px-3.5 py-1">
            <Briefcase className="size-3.5" />
            Kanban Internship Pipeline
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance md:text-4xl">
            Saved → Applied → OA → Interview → Offer
          </h2>
          <p className="mt-3 text-muted-foreground text-pretty">
            Never miss an online assessment or interview round again. Manage and visualize every
            tech internship opportunity through a Kanban pipeline built for engineering students.
          </p>
        </motion.div>

        {/* Pipeline Conversion Metrics Bar */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <GlassCard className="p-4 text-center" hover={false}>
            <p className="text-xs text-muted-foreground">Total In Pipeline</p>
            <p className="font-display text-2xl font-bold text-foreground mt-1">
              {activeItems.length}
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5">Active Tech Roles</p>
          </GlassCard>

          <GlassCard className="p-4 text-center" hover={false}>
            <p className="text-xs text-muted-foreground">OA Stage</p>
            <p className="font-display text-2xl font-bold text-chart-4 mt-1">
              {activeItems.filter((i) => i.stage === 'OA').length}
            </p>
            <p className="text-[11px] text-chart-4 mt-0.5">Nimbus OA Due in 2d</p>
          </GlassCard>

          <GlassCard className="p-4 text-center" hover={false}>
            <p className="text-xs text-muted-foreground">Live Interviews</p>
            <p className="font-display text-2xl font-bold text-primary mt-1">
              {activeItems.filter((i) => i.stage === 'Interview').length}
            </p>
            <p className="text-[11px] text-primary mt-0.5">Nexus Labs Round 2</p>
          </GlassCard>

          <GlassCard className="p-4 text-center" hover={false}>
            <p className="text-xs text-muted-foreground">Offers Secured</p>
            <p className="font-display text-2xl font-bold text-success mt-1">
              {activeItems.filter((i) => i.stage === 'Offer').length}
            </p>
            <p className="text-[11px] text-success mt-0.5">₹50k/mo Stipend</p>
          </GlassCard>
        </div>

        {/* 5-Column Kanban Board */}
        <div className="mt-8 overflow-x-auto pb-4">
          <div className="grid grid-cols-5 gap-3.5 min-w-[960px]">
            {internshipStages.map((stage) => {
              const meta = stageMeta[stage]
              const StageIcon = meta.icon
              const stageItems = activeItems.filter((i) => i.stage === stage)

              return (
                <div
                  key={stage}
                  className="rounded-3xl bg-card/40 border border-border/60 p-3.5 flex flex-col min-h-[380px]"
                >
                  {/* Column Header */}
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-border/50">
                    <div className="flex items-center gap-1.5">
                      <StageIcon className={cn('size-4', meta.color)} />
                      <span className="font-display font-semibold text-xs text-foreground">
                        {stage}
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
                          transition={{ duration: 0.2 }}
                          className="p-3.5 rounded-2xl bg-card/80 border border-border/60 shadow-sm hover:border-primary/50 transition-all group"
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
                                <p className="text-[10px] text-muted-foreground flex items-center gap-0.5 mt-0.5">
                                  <MapPin className="size-2.5" />
                                  {job.location.split(' ')[0]}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="mt-2.5">
                            <p className="font-semibold text-xs text-foreground line-clamp-1">
                              {job.role}
                            </p>
                            <p className="text-[11px] font-bold text-gradient-brand mt-0.5">
                              {job.stipend}
                            </p>
                          </div>

                          {/* Deadline chip */}
                          <div className="mt-2.5 p-1.5 rounded-lg bg-muted/60 text-[10px] text-muted-foreground flex items-center gap-1">
                            <Clock className="size-3 text-primary shrink-0" />
                            <span className="truncate">{job.deadline}</span>
                          </div>

                          {/* Quick Move Trigger */}
                          <div className="mt-3 pt-2 border-t border-border/40 flex items-center justify-between">
                            <span className="text-[9px] text-muted-foreground uppercase tracking-wider font-semibold">
                              Move:
                            </span>
                            <div className="flex gap-1">
                              {internshipStages
                                .filter((s) => s !== stage)
                                .slice(0, 2)
                                .map((targetStage) => (
                                  <button
                                    key={targetStage}
                                    type="button"
                                    onClick={() => moveStage(job.id, targetStage)}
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
                      <div className="h-32 border-2 border-dashed border-border/40 rounded-2xl flex items-center justify-center text-xs text-muted-foreground/60">
                        Drop / Move here
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Footer Callout */}
        <div className="mt-8 p-6 rounded-3xl glass-strong flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="font-display font-semibold text-base">
              Synchronize applications with AI mock interview prep
            </h4>
            <p className="text-xs text-muted-foreground mt-0.5">
              Kalasuchi automatically suggests tailored technical questions when an application moves to Interview stage.
            </p>
          </div>
          <Button
            size="sm"
            nativeButton={false}
            className="gradient-brand text-white shrink-0 shadow-glow"
            render={<Link href="/dashboard/internships" />}
          >
            Open Full Internship Board
            <ArrowRight className="size-3.5 ml-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}
