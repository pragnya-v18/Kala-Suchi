'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Route,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
  Trophy,
  Briefcase,
  Layers,
  Award,
  BrainCircuit,
  GraduationCap,
} from 'lucide-react'
import Link from 'next/link'
import { GlassCard } from '@/components/glass-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { sixStageCareerRoadmap } from '@/lib/data'
import { cn } from '@/lib/utils'

const stageIcons: Record<string, React.ElementType> = {
  assessment: BrainCircuit,
  learning: GraduationCap,
  projects: Layers,
  certifications: Award,
  internship: Briefcase,
  placement: Trophy,
}

export function CareerRoadmapPreview() {
  const [selectedStageIdx, setSelectedStageIdx] = useState(4) // Internship active by default

  const currentStage = sixStageCareerRoadmap[selectedStageIdx]
  const IconComponent = stageIcons[currentStage.id] || Route

  return (
    <section id="roadmap" className="scroll-mt-24 px-4 py-16 md:py-24">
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
            <Route className="size-3.5" />
            6-Stage Career Roadmap
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance md:text-4xl">
            The Complete Student-to-Placement Journey
          </h2>
          <p className="mt-3 text-muted-foreground text-pretty">
            A battle-tested progression framework designed to take you from foundational
            self-discovery to top-tier technical placement. Click any stage to inspect milestones.
          </p>
        </motion.div>

        {/* 6-Stage Timeline Stepper */}
        <div className="mt-12 overflow-x-auto pb-4">
          <div className="flex min-w-[720px] items-center justify-between relative px-4">
            {/* Background Connecting Line */}
            <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-1 bg-border/60 -z-0" />
            <motion.div
              className="absolute left-8 top-1/2 -translate-y-1/2 h-1 gradient-brand -z-0"
              animate={{ width: `${(selectedStageIdx / (sixStageCareerRoadmap.length - 1)) * 92}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />

            {sixStageCareerRoadmap.map((stage, idx) => {
              const StageIcon = stageIcons[stage.id] || Route
              const isSelected = selectedStageIdx === idx
              const isDone = stage.status === 'completed'
              const isActive = stage.status === 'active' || stage.status === 'in-progress'

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStageIdx(idx)}
                  className="relative z-10 flex flex-col items-center group focus:outline-none"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={cn(
                      'size-12 sm:size-14 rounded-2xl flex items-center justify-center border-2 transition-all duration-300 shadow-md',
                      isSelected
                        ? 'border-primary gradient-brand text-white shadow-glow scale-110'
                        : isDone
                          ? 'border-success bg-card text-success'
                          : isActive
                            ? 'border-primary/60 bg-card text-primary'
                            : 'border-border/80 bg-muted/80 text-muted-foreground',
                    )}
                  >
                    <StageIcon className="size-5 sm:size-6" />
                  </motion.div>

                  <p
                    className={cn(
                      'mt-2.5 text-xs font-semibold tracking-tight transition-colors text-center max-w-[90px]',
                      isSelected ? 'text-foreground font-bold' : 'text-muted-foreground group-hover:text-foreground',
                    )}
                  >
                    {stage.title.split(' ')[0]}
                  </p>
                  <span
                    className={cn(
                      'text-[10px] font-medium',
                      isDone ? 'text-success' : isActive ? 'text-primary' : 'text-muted-foreground/60',
                    )}
                  >
                    Stage 0{stage.step}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Selected Stage Detail Showcase */}
        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className="p-6 md:p-8 relative overflow-hidden" hover={false}>
                {/* Header */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-border/50">
                  <div className="flex items-center gap-4">
                    <div className="size-14 rounded-2xl gradient-brand text-white flex items-center justify-center shrink-0 shadow-glow">
                      <IconComponent className="size-7" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-primary uppercase tracking-wider">
                          Stage 0{currentStage.step} of 06
                        </span>
                        <Badge
                          variant={
                            currentStage.status === 'completed'
                              ? 'success'
                              : currentStage.status === 'active'
                                ? 'purple'
                                : currentStage.status === 'in-progress'
                                  ? 'cyan'
                                  : 'secondary'
                          }
                        >
                          {currentStage.badge}
                        </Badge>
                      </div>
                      <h3 className="font-display text-2xl font-bold tracking-tight mt-1">
                        {currentStage.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-3 rounded-2xl bg-card/60 border border-border/50 text-right shrink-0">
                    <p className="text-[11px] text-muted-foreground">Key Stage Deliverable</p>
                    <p className="text-xs font-semibold text-gradient-brand mt-0.5">
                      {currentStage.deliverable}
                    </p>
                  </div>
                </div>

                {/* Body Details */}
                <div className="mt-6 grid gap-6 md:grid-cols-12">
                  <div className="md:col-span-5 space-y-4">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      Stage Focus & Scope
                    </p>
                    <p className="text-sm text-foreground/90 leading-relaxed">
                      {currentStage.desc}
                    </p>

                    <div className="p-4 rounded-2xl bg-muted/40 border border-border/50">
                      <p className="text-xs font-semibold text-primary flex items-center gap-1.5 mb-1">
                        <Sparkles className="size-3.5" />
                        AI Placement Objective
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Completing all milestones in this stage guarantees eligibility for high-yield tier-1 technical interviews.
                      </p>
                    </div>
                  </div>

                  {/* Milestones Checklist */}
                  <div className="md:col-span-7 space-y-3">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                      Verified Milestones & Requirements
                    </p>

                    {currentStage.milestones.map((m, idx) => (
                      <motion.div
                        key={m}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.06 }}
                        className="p-3.5 rounded-2xl bg-card/50 border border-border/50 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-center gap-3">
                          {currentStage.status === 'completed' ? (
                            <CheckCircle2 className="size-4.5 text-success shrink-0" />
                          ) : idx === 0 && currentStage.status !== 'upcoming' ? (
                            <CheckCircle2 className="size-4.5 text-success shrink-0" />
                          ) : (
                            <Clock className="size-4.5 text-chart-4 shrink-0" />
                          )}
                          <span className="text-xs sm:text-sm font-medium">{m}</span>
                        </div>

                        <span className="text-[10px] text-muted-foreground font-mono">
                          Checkpoint {idx + 1}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Footer CTA */}
                <div className="mt-8 pt-5 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <p className="text-xs text-muted-foreground">
                    Follow your custom generated roadmap on your dashboard.
                  </p>
                  <Button
                    size="sm"
                    nativeButton={false}
                    className="gradient-brand text-white w-full sm:w-auto"
                    render={<Link href="/dashboard/roadmap" />}
                  >
                    View Interactive Placement Roadmap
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
