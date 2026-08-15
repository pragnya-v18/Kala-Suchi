'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Target,
  ArrowRight,
  TrendingDown,
  Lightbulb,
  Zap,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Sparkles,
} from 'lucide-react'
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts'
import Link from 'next/link'
import { GlassCard } from '@/components/glass-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { roleSkillGapDatasets } from '@/lib/data'
import { cn } from '@/lib/utils'

export function SkillGapPreview() {
  const [selectedRoleKey, setSelectedRoleKey] = useState<'ml-engineer' | 'cloud-architect' | 'fullstack-engineer'>('ml-engineer')

  const currentDataset = roleSkillGapDatasets[selectedRoleKey]
  const avgGap = Math.round(
    currentDataset.skills.reduce((acc, s) => acc + s.gap, 0) / currentDataset.skills.length,
  )

  return (
    <section id="skill-gap" className="scroll-mt-24 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <Badge variant="cyan" className="mb-3 px-3.5 py-1">
            <Target className="size-3.5 text-brand-cyan" />
            Live Skill Gap Delta Engine
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance md:text-4xl">
            Current vs. Required vs. Missing Skills
          </h2>
          <p className="mt-3 text-muted-foreground text-pretty">
            Identify exact skill deficits between your current academic abilities and what top tech
            companies require. Switch roles to see live multi-dimensional radar metrics.
          </p>
        </motion.div>

        {/* Role Switcher Pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {Object.entries(roleSkillGapDatasets).map(([key, data]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedRoleKey(key as any)}
              className={cn(
                'px-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2',
                selectedRoleKey === key
                  ? 'border-primary gradient-brand text-white shadow-glow'
                  : 'border-border/60 bg-card/60 text-muted-foreground hover:border-border hover:text-foreground',
              )}
            >
              <Zap className="size-3.5" />
              {data.role}
            </button>
          ))}
        </div>

        {/* Dynamic Display Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedRoleKey}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="mt-8 grid gap-6 lg:grid-cols-12"
          >
            {/* Left: Radar Chart & Missing Skills */}
            <div className="lg:col-span-5 space-y-4">
              <GlassCard className="p-6" hover={false}>
                <div className="flex items-center justify-between pb-3 border-b border-border/50">
                  <div>
                    <h3 className="font-display font-semibold text-base">{currentDataset.role}</h3>
                    <p className="text-xs text-muted-foreground">Target Role Benchmark</p>
                  </div>
                  <Badge variant={avgGap > 20 ? 'destructive' : 'success'}>
                    {avgGap}% Avg Deficit
                  </Badge>
                </div>

                {/* Radar Chart */}
                <div className="mt-4 h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={currentDataset.skills}>
                      <PolarGrid stroke="var(--border)" />
                      <PolarAngleAxis
                        dataKey="skill"
                        tick={{ fill: 'var(--muted-foreground)', fontSize: 9.5 }}
                      />
                      <Radar
                        name="Required"
                        dataKey="required"
                        stroke="var(--chart-4)"
                        fill="var(--chart-4)"
                        fillOpacity={0.15}
                      />
                      <Radar
                        name="Current"
                        dataKey="current"
                        stroke="var(--chart-1)"
                        fill="var(--chart-1)"
                        fillOpacity={0.45}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>

                <div className="mt-1 flex justify-center gap-5 text-xs">
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <span className="size-2.5 rounded-full bg-chart-1" /> Current Skills
                  </span>
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <span className="size-2.5 rounded-full bg-chart-4" /> Required Benchmark
                  </span>
                </div>

                {/* Missing Skills Box */}
                <div className="mt-5 p-4 rounded-2xl bg-destructive/10 border border-destructive/20 space-y-2">
                  <p className="text-xs font-semibold text-destructive flex items-center gap-1.5">
                    <AlertTriangle className="size-3.5" />
                    Missing Critical Skills (Immediate Deficits)
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {currentDataset.missingSkills.map((ms) => (
                      <span
                        key={ms}
                        className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-background/60 border border-destructive/30 text-foreground"
                      >
                        {ms}
                      </span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </div>

            {/* Right: Detailed Progress Bars & Actionable Learning Recommendations */}
            <div className="lg:col-span-7 space-y-4">
              <GlassCard className="p-6 md:p-7" hover={false}>
                <div className="flex items-center justify-between pb-4 border-b border-border/50">
                  <h4 className="font-display font-semibold text-sm">
                    Detailed Skill Gap & Learning Recommendations
                  </h4>
                  <span className="text-xs text-muted-foreground">
                    Role Match: <strong className="text-gradient-brand">{currentDataset.overallReadiness}%</strong>
                  </span>
                </div>

                <div className="mt-4 space-y-3.5">
                  {currentDataset.skills.map((s, idx) => (
                    <motion.div
                      key={s.skill}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      className="p-3 rounded-2xl bg-card/40 border border-border/50 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-xs sm:text-sm">
                        <span className="font-semibold flex items-center gap-1.5">
                          {s.gap === 0 ? (
                            <CheckCircle2 className="size-3.5 text-success" />
                          ) : s.priority === 'High' ? (
                            <AlertTriangle className="size-3.5 text-destructive" />
                          ) : (
                            <TrendingDown className="size-3.5 text-chart-4" />
                          )}
                          {s.skill}
                        </span>
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              'text-[10px] px-2 py-0.5 rounded-full font-semibold',
                              s.priority === 'High'
                                ? 'bg-destructive/15 text-destructive'
                                : s.priority === 'Medium'
                                  ? 'bg-chart-4/15 text-chart-4'
                                  : 'bg-success/15 text-success',
                            )}
                          >
                            {s.priority} Gap
                          </span>
                          <span className="font-bold text-xs">
                            {s.gap > 0 ? `-${s.gap}%` : 'On Target'}
                          </span>
                        </div>
                      </div>

                      {/* Dual Layer Progress Bar */}
                      <div className="relative h-2 rounded-full bg-muted overflow-hidden">
                        <div
                          className="absolute inset-y-0 left-0 bg-chart-4/25 rounded-full"
                          style={{ width: `${s.required}%` }}
                        />
                        <motion.div
                          className="absolute inset-y-0 left-0 gradient-brand rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${s.current}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: idx * 0.04 }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>Current: {s.current}% · Target: {s.required}%</span>
                        <span className="text-primary flex items-center gap-1 text-[11px]">
                          <BookOpen className="size-2.5" />
                          {s.recommendation}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-6 pt-4 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <p className="text-xs text-muted-foreground">
                    Get custom verified certification paths for every high priority gap.
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    nativeButton={false}
                    className="w-full sm:w-auto"
                    render={<Link href="/dashboard/skill-gap" />}
                  >
                    Open Deep Gap Analysis
                    <ArrowRight className="size-3.5 ml-1" />
                  </Button>
                </div>
              </GlassCard>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
