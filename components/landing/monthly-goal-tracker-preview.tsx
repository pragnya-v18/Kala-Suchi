'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Trophy,
  Milestone,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  Layers,
  Award,
} from 'lucide-react'
import Link from 'next/link'
import { GlassCard } from '@/components/glass-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ProgressRing } from '@/components/progress-ring'
import { ProgressBar } from '@/components/progress-bar'
import { interactiveMonthlyRoadmaps } from '@/lib/data'
import { cn } from '@/lib/utils'

export function MonthlyGoalTrackerPreview() {
  const [activeMonthIdx, setActiveMonthIdx] = useState(1) // Month 2 active

  const activeRoadmap = interactiveMonthlyRoadmaps[activeMonthIdx]

  return (
    <section id="monthly-goals" className="scroll-mt-24 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <Badge variant="cyan" className="mb-3 px-3 py-1">
            <Milestone className="size-3.5" />
            Monthly Goal Tracker
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance md:text-4xl">
            Track Major Milestones Across Your 90-Day Journey
          </h2>
          <p className="mt-3 text-muted-foreground text-pretty">
            Align high-level skill goals, capstone deliverables, and certifications into
            clear month-by-month objectives. Explore each monthly checkpoint below.
          </p>
        </motion.div>

        {/* Month Selector Tabs */}
        <div className="mt-10 grid grid-cols-3 gap-3 max-w-2xl mx-auto">
          {interactiveMonthlyRoadmaps.map((m, idx) => (
            <button
              key={m.month}
              type="button"
              onClick={() => setActiveMonthIdx(idx)}
              className={cn(
                'p-3.5 rounded-2xl border text-center transition-all duration-200',
                activeMonthIdx === idx
                  ? 'border-primary gradient-brand text-white shadow-glow'
                  : 'border-border/60 bg-card/60 text-muted-foreground hover:border-border hover:text-foreground',
              )}
            >
              <p className="text-xs font-bold uppercase tracking-wider">{m.month}</p>
              <p className="text-xs sm:text-sm font-semibold truncate mt-0.5">{m.theme.split('&')[0]}</p>
            </button>
          ))}
        </div>

        {/* Active Month Detailed Card */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRoadmap.month}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className="p-6 md:p-8" hover={false}>
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-border/50">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant={activeRoadmap.status === 'completed' ? 'success' : activeRoadmap.status === 'in-progress' ? 'purple' : 'secondary'}>
                        {activeRoadmap.badge}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{activeRoadmap.month} Focus</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-tight">
                      {activeRoadmap.theme}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">
                      Key Target: <strong>{activeRoadmap.deliverable}</strong>
                    </p>
                  </div>

                  <div className="shrink-0 flex items-center gap-4 p-3 rounded-2xl bg-card/60 border border-border/40">
                    <ProgressRing
                      value={activeRoadmap.progress}
                      sublabel="Complete"
                      size={90}
                      strokeWidth={8}
                      gradientId="monthly-milestone-ring"
                    />
                  </div>
                </div>

                {/* Milestone Checkpoints */}
                <div className="mt-6">
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                    Month Objectives & Actionable Checkpoints
                  </p>

                  <div className="grid gap-3 md:grid-cols-3">
                    {activeRoadmap.milestones.map((m, idx) => (
                      <motion.div
                        key={m.title}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.08 }}
                        className={cn(
                          'p-4 rounded-2xl border flex flex-col justify-between transition-all',
                          m.done
                            ? 'border-success/30 bg-success/10'
                            : 'border-border/60 bg-card/40 hover:border-border',
                        )}
                      >
                        <div className="flex items-start gap-2.5">
                          {m.done ? (
                            <CheckCircle2 className="size-4 text-success shrink-0 mt-0.5" />
                          ) : (
                            <Clock className="size-4 text-chart-4 shrink-0 mt-0.5" />
                          )}
                          <p className="text-xs sm:text-sm font-medium leading-snug">
                            {m.title}
                          </p>
                        </div>
                        <div className="mt-4 flex items-center justify-between text-[11px] text-muted-foreground pt-2 border-t border-border/40">
                          <span>Checkpoint 0{idx + 1}</span>
                          <span className={cn('font-semibold', m.done ? 'text-success' : 'text-chart-4')}>
                            {m.done ? 'Verified' : 'Target Pending'}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Deliverable Callout */}
                <div className="mt-6 p-4 rounded-2xl bg-muted/40 border border-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="size-10 rounded-xl gradient-brand flex items-center justify-center text-white shrink-0">
                      <Trophy className="size-5" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-foreground">Monthly Capstone Deliverable</p>
                      <p className="text-xs text-muted-foreground">{activeRoadmap.deliverable}</p>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    variant="outline"
                    nativeButton={false}
                    className="shrink-0 w-full sm:w-auto"
                    render={<Link href="/dashboard/roadmap" />}
                  >
                    View Complete Roadmap
                    <ArrowRight className="size-3.5" />
                  </Button>
                </div>
              </GlassCard>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
