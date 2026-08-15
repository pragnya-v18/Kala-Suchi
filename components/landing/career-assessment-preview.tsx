'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  BrainCircuit,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Award,
  DollarSign,
  CheckCircle2,
  Sliders,
} from 'lucide-react'
import Link from 'next/link'
import { GlassCard } from '@/components/glass-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ProgressRing } from '@/components/progress-ring'
import { careerAssessmentPreviewData } from '@/lib/data'
import { cn } from '@/lib/utils'

export function CareerAssessmentPreview() {
  const [selectedDomainIndex, setSelectedDomainIndex] = useState(0)
  const [skillLevel, setSkillLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate')
  const [passionArea, setPassionArea] = useState<'algorithms' | 'systems' | 'products' | 'data'>('algorithms')

  const profile = careerAssessmentPreviewData[selectedDomainIndex]

  // Calculate dynamic match adjustments based on selections
  const calculatedMatch = Math.min(
    98,
    Math.max(
      74,
      profile.matchScore +
        (skillLevel === 'advanced' ? 3 : skillLevel === 'intermediate' ? 0 : -4) +
        (passionArea === 'algorithms' && profile.domain === 'ai-ml' ? 2 : 0) +
        (passionArea === 'systems' && profile.domain === 'cloud-devops' ? 3 : 0) +
        (passionArea === 'products' && profile.domain === 'fullstack' ? 3 : 0) +
        (passionArea === 'data' && profile.domain === 'data-engineering' ? 3 : 0),
    ),
  )

  const calculatedReadiness = Math.min(
    95,
    Math.max(
      55,
      profile.readiness +
        (skillLevel === 'advanced' ? 10 : skillLevel === 'intermediate' ? 0 : -8),
    ),
  )

  return (
    <section id="assessment" className="scroll-mt-24 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <Badge variant="purple" className="mb-3 px-3 py-1">
            <BrainCircuit className="size-3.5" />
            AI Career Assessment
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance md:text-4xl">
            Match Your Strengths to High-Growth Tech Careers
          </h2>
          <p className="mt-3 text-muted-foreground text-pretty">
            Test the live assessment engine. Select your preferred domain, self-rate your
            technical baseline, and see our AI compute your career alignment in real time.
          </p>
        </motion.div>

        {/* Interactive Workspace */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12 items-start">
          {/* Controls & Inputs */}
          <div className="space-y-6 lg:col-span-5">
            <GlassCard className="p-6">
              <div className="flex items-center gap-2 pb-4 border-b border-border/50">
                <Sliders className="size-4 text-primary" />
                <h3 className="font-display font-semibold text-sm">1. Select Target Domain</h3>
              </div>

              <div className="mt-4 space-y-2">
                {careerAssessmentPreviewData.map((d, idx) => (
                  <button
                    key={d.domain}
                    type="button"
                    onClick={() => setSelectedDomainIndex(idx)}
                    className={cn(
                      'w-full text-left p-3.5 rounded-2xl border transition-all duration-200 flex items-center justify-between',
                      selectedDomainIndex === idx
                        ? 'border-primary/80 bg-primary/15 shadow-glow ring-1 ring-primary/40'
                        : 'border-border/60 bg-card/40 hover:border-border hover:bg-card/70',
                    )}
                  >
                    <div>
                      <p className="text-sm font-semibold leading-tight">{d.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{d.demand} · {d.avgSalary}</p>
                    </div>
                    {selectedDomainIndex === idx && (
                      <span className="size-2 rounded-full gradient-brand shrink-0" />
                    )}
                  </button>
                ))}
              </div>

              {/* Skill Baseline selector */}
              <div className="mt-6 pt-5 border-t border-border/50">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
                  2. Current Technical Level
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(['beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setSkillLevel(lvl)}
                      className={cn(
                        'py-2 px-1 text-xs rounded-xl border font-medium capitalize transition-all',
                        skillLevel === lvl
                          ? 'border-primary bg-primary/20 text-foreground font-semibold shadow-sm'
                          : 'border-border/60 bg-muted/40 text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Passion Area */}
              <div className="mt-5">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
                  3. Primary Passion Focus
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'algorithms', label: 'Algorithms & AI' },
                    { id: 'systems', label: 'Cloud & Infrastructure' },
                    { id: 'products', label: 'Product & UI Web' },
                    { id: 'data', label: 'Data & Pipelines' },
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPassionArea(p.id as any)}
                      className={cn(
                        'py-2 px-2.5 text-xs text-left rounded-xl border transition-all truncate',
                        passionArea === p.id
                          ? 'border-primary bg-primary/15 text-foreground font-semibold'
                          : 'border-border/60 bg-muted/30 text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>

          {/* AI Output Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${profile.domain}-${skillLevel}-${passionArea}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
              >
                <GlassCard className="p-6 md:p-8 relative overflow-hidden" hover={false}>
                  {/* Subtle Background Glow */}
                  <div className="absolute -right-16 -top-16 size-48 rounded-full bg-primary/15 blur-3xl pointer-events-none" />

                  {/* Match Header */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-border/50">
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="cyan">AI Computed Match</Badge>
                        <span className="text-xs text-muted-foreground">Confidence: 98%</span>
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">
                        {profile.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground max-w-md">
                        {profile.description}
                      </p>
                    </div>

                    <div className="shrink-0 p-2 rounded-2xl bg-card/60 border border-border/40 backdrop-blur">
                      <ProgressRing
                        value={calculatedMatch}
                        sublabel="Match Score"
                        size={110}
                        strokeWidth={9}
                        gradientId="assessment-match-ring"
                      />
                    </div>
                  </div>

                  {/* Metric Chips */}
                  <div className="mt-6 grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-2xl bg-muted/50 border border-border/40 text-center">
                      <p className="text-[11px] text-muted-foreground flex items-center justify-center gap-1">
                        <TrendingUp className="size-3 text-primary" /> Demand
                      </p>
                      <p className="mt-1 font-display font-semibold text-sm text-foreground">
                        {profile.demand}
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl bg-muted/50 border border-border/40 text-center">
                      <p className="text-[11px] text-muted-foreground flex items-center justify-center gap-1">
                        <DollarSign className="size-3 text-chart-2" /> Est. Salary
                      </p>
                      <p className="mt-1 font-display font-semibold text-sm text-foreground">
                        {profile.avgSalary}
                      </p>
                    </div>
                    <div className="p-3 rounded-2xl bg-muted/50 border border-border/40 text-center">
                      <p className="text-[11px] text-muted-foreground flex items-center justify-center gap-1">
                        <Award className="size-3 text-chart-3" /> Readiness
                      </p>
                      <p className="mt-1 font-display font-semibold text-sm text-gradient-brand">
                        {calculatedReadiness}%
                      </p>
                    </div>
                  </div>

                  {/* Skills & Strengths */}
                  <div className="mt-6 space-y-4">
                    <div>
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                        Key Competencies Assessed
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {profile.topSkills.map((sk) => (
                          <span
                            key={sk}
                            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20"
                          >
                            <CheckCircle2 className="size-3" />
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-card/60 border border-border/60">
                      <p className="text-xs font-semibold text-primary mb-1 flex items-center gap-1.5">
                        <Sparkles className="size-3.5" />
                        AI Action Plan Recommendation
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {profile.gapSummary}
                      </p>
                    </div>
                  </div>

                  {/* CTA link to full assessment */}
                  <div className="mt-6 pt-5 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-muted-foreground">
                      Ready for the comprehensive 5-factor assessment?
                    </p>
                    <Button
                      size="sm"
                      nativeButton={false}
                      className="gradient-brand text-white w-full sm:w-auto"
                      render={<Link href="/dashboard/assessment" />}
                    >
                      Take Full Assessment
                      <ArrowRight className="size-3.5" />
                    </Button>
                  </div>
                </GlassCard>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
