'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Check,
  Loader2,
  Lock,
  Calendar,
  BrainCircuit,
  GraduationCap,
  Layers,
  Award,
  Briefcase,
  Trophy,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Clock,
  Target,
  Zap,
  BookOpen,
  HelpCircle,
  TrendingUp,
} from 'lucide-react'
import Link from 'next/link'
import { PageHeader } from '@/components/dashboard/page-header'
import { GlassCard } from '@/components/glass-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useCareer } from '@/lib/career-store'
import { cn } from '@/lib/utils'

const stageIcons: Record<string, React.ElementType> = {
  1: GraduationCap,
  2: BrainCircuit,
  3: Layers,
  4: Award,
  5: Briefcase,
  6: Trophy,
}

export default function RoadmapPage() {
  const { state } = useCareer()
  const [activeStageStep, setActiveStageStep] = useState(2)

  if (!state.assessmentCompleted || !state.formData) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="6-Stage Placement Roadmap"
          description="Complete your Career Assessment to generate your personalized step-by-step career milestones."
        />
        <GlassCard className="p-8 text-center max-w-xl mx-auto space-y-4" hover={false}>
          <div className="size-14 rounded-2xl bg-muted/80 flex items-center justify-center mx-auto text-muted-foreground">
            <Lock className="size-7" />
          </div>
          <h3 className="text-lg font-bold">Roadmap Locked</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Kalasuchi generates tailored milestones from baseline discovery to final placement based on your target role and study commitment.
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

  const domainRoadmap = state.domainRoadmap
  const stages = domainRoadmap.stages
  const activeStage = stages.find((s) => s.step === activeStageStep) || stages[0]
  const ActiveIcon = stageIcons[activeStage.step] || BrainCircuit

  return (
    <div className="space-y-6">
      <PageHeader
        title={`6-Stage Placement Roadmap · ${domainRoadmap.domainTitle}`}
        description={`Mentor-guided progression for ${state.formData.goals.targetRole}: Foundations → Core Domain → Projects → Certifications → Pipeline → Placement.`}
        action={
          <Badge variant="cyan" className="px-3 py-1 text-xs">
            <Clock className="size-3 mr-1" />
            Target: {state.formData.goals.timeline}
          </Badge>
        }
      />

      {/* Horizontal Timeline Stage Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {stages.map((stage) => {
          const Icon = stageIcons[stage.step] || BrainCircuit
          const isSelected = stage.step === activeStageStep
          const isDone = stage.status === 'completed'
          const isActive = stage.status === 'in-progress'

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStageStep(stage.step)}
              className={cn(
                'p-3.5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between h-28 group',
                isSelected
                  ? 'border-primary gradient-brand text-white shadow-glow'
                  : isDone
                    ? 'border-success/40 bg-success/10 text-foreground'
                    : isActive
                      ? 'border-primary/50 bg-card text-foreground'
                      : 'border-border/60 bg-card/40 text-muted-foreground hover:text-foreground',
              )}
            >
              <div className="flex items-center justify-between w-full">
                <span
                  className={cn(
                    'size-7 rounded-lg flex items-center justify-center text-xs font-bold',
                    isSelected ? 'bg-white/20 text-white' : 'bg-muted text-foreground',
                  )}
                >
                  <Icon className="size-3.5" />
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider font-mono">
                  0{stage.step}
                </span>
              </div>
              <div>
                <p className="font-semibold text-xs leading-tight line-clamp-1">{stage.title}</p>
                <span
                  className={cn(
                    'text-[10px] font-semibold mt-0.5 inline-block',
                    isSelected
                      ? 'text-white/90'
                      : isDone
                        ? 'text-success'
                        : isActive
                          ? 'text-primary'
                          : 'text-muted-foreground',
                  )}
                >
                  {isDone ? '✓ Completed' : isActive ? '● In Progress' : '○ Upcoming'}
                </span>
              </div>
            </button>
          )
        })}
      </div>

      {/* Active Stage Detailed Mentor Breakdown */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="space-y-6"
        >
          {/* Main Stage Header Card */}
          <GlassCard className="p-6 md:p-8 space-y-6" hover={false}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-border/50">
              <div className="flex items-center gap-3.5">
                <span className="size-12 rounded-2xl gradient-brand text-white flex items-center justify-center shadow-glow shrink-0">
                  <ActiveIcon className="size-6" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-primary uppercase tracking-wider font-mono">
                      Stage 0{activeStage.step}
                    </span>
                    <Badge
                      variant={
                        activeStage.status === 'completed'
                          ? 'success'
                          : activeStage.status === 'in-progress'
                            ? 'purple'
                            : 'secondary'
                      }
                    >
                      {activeStage.status === 'completed'
                        ? 'Completed'
                        : activeStage.status === 'in-progress'
                          ? 'In Progress'
                          : 'Upcoming'}
                    </Badge>
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold mt-0.5">
                    {activeStage.title}
                  </h2>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-card/60 border border-border/40 text-left sm:text-right">
                <p className="text-[11px] text-muted-foreground">Estimated Duration</p>
                <p className="text-xs font-bold text-gradient-brand mt-0.5 flex items-center gap-1 sm:justify-end">
                  <Clock className="size-3 text-primary" />
                  {activeStage.duration}
                </p>
              </div>
            </div>

            {/* Structured Stage Deep-Dive Grid */}
            <div className="grid gap-6 md:grid-cols-12">
              {/* Left Column: Objective, Why it Matters, Outcome */}
              <div className="md:col-span-6 space-y-5">
                {/* Objective */}
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                    <Target className="size-3.5" /> Stage Objective:
                  </p>
                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed bg-card/40 p-3 rounded-xl border border-border/40">
                    {activeStage.objective}
                  </p>
                </div>

                {/* Why It Matters */}
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-chart-4 uppercase tracking-wider flex items-center gap-1.5">
                    <HelpCircle className="size-3.5" /> Why It Matters:
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed bg-card/40 p-3 rounded-xl border border-border/40">
                    {activeStage.whyItMatters}
                  </p>
                </div>

                {/* Expected Outcome */}
                <div className="space-y-1.5">
                  <p className="text-xs font-bold text-success uppercase tracking-wider flex items-center gap-1.5">
                    <TrendingUp className="size-3.5" /> Expected Outcome:
                  </p>
                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed bg-success/10 p-3 rounded-xl border border-success/30">
                    {activeStage.expectedOutcome}
                  </p>
                </div>
              </div>

              {/* Right Column: Skills to Learn & Actionable Milestones */}
              <div className="md:col-span-6 space-y-5">
                {/* Skills to Learn */}
                <div className="space-y-2">
                  <p className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen className="size-3.5" /> Core Skills To Master:
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {activeStage.skills.map((skill) => (
                      <div
                        key={skill}
                        className="p-2.5 rounded-xl bg-card/60 border border-border/50 text-xs font-medium text-foreground flex items-center gap-2"
                      >
                        <span className="size-1.5 rounded-full bg-primary shrink-0" />
                        <span className="truncate">{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actionable Milestones & Checkpoints */}
                <div className="space-y-2.5">
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                    Milestone Checkpoints:
                  </p>
                  <div className="space-y-2.5">
                    {activeStage.milestones.map((m, idx) => (
                      <div
                        key={m.title}
                        className="p-3 rounded-xl bg-card/40 border border-border/50 space-y-1"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-foreground flex items-center gap-2">
                            {m.done ? (
                              <CheckCircle2 className="size-4 text-success shrink-0" />
                            ) : (
                              <Loader2 className="size-4 text-primary shrink-0" />
                            )}
                            {m.title}
                          </span>
                          <span className="text-[10px] text-muted-foreground font-mono">
                            Step 0{idx + 1}
                          </span>
                        </div>
                        <p className="text-[11px] text-muted-foreground pl-6">{m.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Next Action Box (Mentor Guidance) */}
          <GlassCard className="p-6 border-primary/40 gradient-brand/10 space-y-4" hover={false}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="size-8 rounded-xl gradient-brand text-white flex items-center justify-center shadow-sm">
                  <Zap className="size-4" />
                </span>
                <div>
                  <h3 className="font-display font-semibold text-sm sm:text-base">
                    Next Recommended Action
                  </h3>
                  <p className="text-xs text-muted-foreground">Immediate high-leverage focus item</p>
                </div>
              </div>
              <Badge
                variant={
                  activeStage.nextAction.impact === 'Critical'
                    ? 'destructive'
                    : activeStage.nextAction.impact === 'High'
                      ? 'purple'
                      : 'cyan'
                }
              >
                {activeStage.nextAction.impact} Impact
              </Badge>
            </div>

            <div className="grid gap-4 sm:grid-cols-12 bg-card/60 p-4 rounded-2xl border border-border/50 items-center">
              <div className="sm:col-span-7 space-y-1">
                <p className="text-xs font-bold text-foreground sm:text-sm">
                  {activeStage.nextAction.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  <strong>Reason:</strong> {activeStage.nextAction.reason}
                </p>
              </div>

              <div className="sm:col-span-3 space-y-0.5">
                <p className="text-[11px] text-muted-foreground">Estimated Time:</p>
                <p className="text-xs font-bold text-primary flex items-center gap-1">
                  <Clock className="size-3" /> {activeStage.nextAction.estimatedTime}
                </p>
              </div>

              <div className="sm:col-span-2 flex justify-end">
                <Button
                  size="sm"
                  nativeButton={false}
                  className="gradient-brand text-white text-xs px-4 shadow-glow"
                  render={<Link href="/dashboard/tasks" />}
                >
                  Start Task
                  <ArrowRight className="size-3 ml-1" />
                </Button>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
