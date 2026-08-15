'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  TrendingDown,
  Lock,
  ArrowRight,
  Target,
  Sparkles,
  Plus,
  Trash2,
  Edit2,
  X,
} from 'lucide-react'
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts'
import Link from 'next/link'
import { PageHeader } from '@/components/dashboard/page-header'
import { GlassCard } from '@/components/glass-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCareer } from '@/lib/career-store'
import { cn } from '@/lib/utils'

export default function SkillGapPage() {
  const { state, addCustomSkill, editSkill, deleteSkill } = useCareer()

  const [showAddSkill, setShowAddSkill] = useState(false)
  const [newSkill, setNewSkill] = useState('')
  const [newRating, setNewRating] = useState(70)

  if (!state.assessmentCompleted || !state.formData) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Dynamic Skill Gap Delta Engine"
          description="Complete your Career Assessment to analyze exact competency deficits against industry benchmarks."
        />
        <GlassCard className="p-8 text-center max-w-xl mx-auto space-y-4" hover={false}>
          <div className="size-14 rounded-2xl bg-muted/80 flex items-center justify-center mx-auto text-muted-foreground">
            <Lock className="size-7" />
          </div>
          <h3 className="text-lg font-bold">Skill Gap Analysis Locked</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Your self-rated skills and target role from the 5-step assessment are required to compute real-time delta metrics.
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

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newSkill.trim()) return
    addCustomSkill(newSkill.trim(), newRating)
    setNewSkill('')
    setNewRating(70)
    setShowAddSkill(false)
  }

  const { goals } = state.formData
  const skillGaps = state.skillGaps
  const avgGap =
    skillGaps.length > 0
      ? Math.round(skillGaps.reduce((acc, s) => acc + s.gap, 0) / skillGaps.length)
      : 0

  return (
    <div className="space-y-6">
      <PageHeader
        title="Live Skill Gap Delta Engine"
        description={`Current competencies vs required industry benchmark for ${goals.targetRole}.`}
        action={
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={() => setShowAddSkill(!showAddSkill)}
              className="gradient-brand text-white text-xs shadow-glow"
            >
              <Plus className="size-3.5 mr-1" />
              {showAddSkill ? 'Close Form' : 'Add Custom Skill'}
            </Button>
            <Badge variant={avgGap > 20 ? 'destructive' : 'success'}>
              {avgGap}% Avg Competency Deficit
            </Badge>
          </div>
        }
      />

      {/* Add Custom Skill Drawer */}
      <AnimatePresence>
        {showAddSkill && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <GlassCard className="p-5 border-primary/40 space-y-3" hover={false}>
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm">Add & Track Custom Skill</h4>
                <button
                  type="button"
                  onClick={() => setShowAddSkill(false)}
                  className="p-1 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              </div>

              <form onSubmit={handleAddSkill} className="flex flex-col sm:flex-row gap-3">
                <Input
                  placeholder="Skill name (e.g. PyTorch, Next.js, Kubernetes)..."
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  className="h-10 text-xs bg-background/60 flex-1"
                  required
                />
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-muted-foreground">Self-Rating:</span>
                  <input
                    type="range"
                    min={20}
                    max={98}
                    value={newRating}
                    onChange={(e) => setNewRating(parseInt(e.target.value))}
                    className="w-24 accent-primary"
                  />
                  <span className="text-xs font-bold text-primary w-8">{newRating}%</span>
                  <Button type="submit" size="sm" className="gradient-brand text-white text-xs px-5 shadow-glow">
                    Save Skill
                  </Button>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Dynamic Radar Chart & Missing Skills */}
        <div className="lg:col-span-5 space-y-6">
          <GlassCard className="p-6" hover={false}>
            <div className="flex items-center justify-between pb-3 border-b border-border/50">
              <div>
                <h3 className="font-display font-semibold text-base">{goals.targetRole}</h3>
                <p className="text-xs text-muted-foreground">Assessed Competency Spider</p>
              </div>
              <Badge variant="purple">{skillGaps.length} Skills</Badge>
            </div>

            <div className="mt-4 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={skillGaps}>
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

            <div className="mt-2 flex justify-center gap-5 text-xs">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <span className="size-2.5 rounded-full bg-chart-1" /> Your Assessed Rating
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <span className="size-2.5 rounded-full bg-chart-4" /> Role Benchmark
              </span>
            </div>

            {/* Missing Skills Box */}
            <div className="mt-5 p-4 rounded-2xl bg-destructive/10 border border-destructive/20 space-y-2">
              <p className="text-xs font-semibold text-destructive flex items-center gap-1.5">
                <AlertTriangle className="size-3.5" />
                Immediate Skill Deficits Identified:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {state.missingSkills.map((ms) => (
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

        {/* Right: Detailed Skill Gap Progress Bars & In-place Edit/Delete */}
        <div className="lg:col-span-7 space-y-4">
          <GlassCard className="p-6 md:p-7" hover={false}>
            <div className="flex items-center justify-between pb-4 border-b border-border/50">
              <h4 className="font-display font-semibold text-sm">
                Assessed Skills & Targeted Learning Steps
              </h4>
              <span className="text-xs text-muted-foreground">
                Readiness Index: <strong className="text-gradient-brand">{state.readiness.overall}%</strong>
              </span>
            </div>

            <div className="mt-4 space-y-3.5">
              <AnimatePresence>
                {skillGaps.map((s, idx) => (
                  <motion.div
                    key={s.skill}
                    layout
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: idx * 0.04 }}
                    className="p-3.5 rounded-2xl bg-card/40 border border-border/50 space-y-1.5 group"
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
                        <button
                          type="button"
                          onClick={() => deleteSkill(s.skill)}
                          className="p-1 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                          aria-label={`Delete ${s.skill}`}
                        >
                          <Trash2 className="size-3.5" />
                        </button>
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
                      <span className="text-primary flex items-center gap-1 text-[11px] max-w-[60%] truncate">
                        <BookOpen className="size-2.5 shrink-0" />
                        {s.recommendation}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="mt-6 pt-4 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground">
                Follow your verified milestone checklist on the 6-stage placement roadmap.
              </p>
              <Button
                size="sm"
                nativeButton={false}
                className="gradient-brand text-white shadow-glow w-full sm:w-auto"
                render={<Link href="/dashboard/roadmap" />}
              >
                Go to Placement Roadmap
                <ArrowRight className="size-3.5 ml-1" />
              </Button>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
