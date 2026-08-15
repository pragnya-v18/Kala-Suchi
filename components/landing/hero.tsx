'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Sparkles,
  Award,
  Target,
  Briefcase,
  TrendingUp,
  Zap,
  CheckCircle2,
  Layers,
  ChevronRight,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { GlassCard } from '@/components/glass-card'
import { ProgressRing } from '@/components/progress-ring'
import { ProgressBar } from '@/components/progress-bar'
import { ParticlesBackground } from '@/components/particles-background'

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pt-32 pb-16 md:pt-36 md:pb-20">
      <ParticlesBackground count={16} />
      <div className="relative mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left: Clear Value Proposition */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Badge variant="purple" className="mb-4 px-3.5 py-1">
            <Sparkles className="size-3.5 text-brand-cyan mr-1.5" />
            Student Career Operating System
          </Badge>

          <h1 className="font-display text-3xl font-extrabold tracking-tight text-balance sm:text-4xl md:text-5xl lg:text-[3.25rem] leading-[1.15]">
            The Career Operating System for{' '}
            <span className="text-gradient-brand">Engineering Students</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-muted-foreground text-pretty">
            Discover tailored career paths, analyze skill gaps against industry benchmarks, track weekly goals, and manage your placement pipeline in one focused workspace.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              nativeButton={false}
              className="gradient-brand h-11 px-6 text-white shadow-glow hover:opacity-95 text-xs sm:text-sm font-semibold"
              render={<Link href="/dashboard/assessment" />}
            >
              Start Career Assessment
              <ArrowRight className="size-4 ml-1.5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              className="h-11 px-6 text-xs sm:text-sm font-semibold border-border/80 bg-card/60 hover:bg-card"
              render={<Link href="/dashboard" />}
            >
              Open Dashboard
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-border/40 pt-5">
            <div>
              <p className="font-display font-bold text-sm text-foreground">5-Step Assessment</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">Skills & Goals</p>
            </div>
            <div>
              <p className="font-display font-bold text-sm text-gradient-brand">Live Skill Delta</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">Industry Standards</p>
            </div>
            <div>
              <p className="font-display font-bold text-sm text-foreground">Kanban Pipeline</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">Internships</p>
            </div>
          </div>
        </motion.div>

        {/* Right: Focused Productivity Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="relative"
        >
          <GlassCard className="p-6 space-y-4 border-border/80 shadow-2xl" hover={false}>
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-border/50">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-success animate-pulse" />
                <span className="text-xs font-semibold text-foreground">
                  Student Placement Dashboard
                </span>
              </div>
              <Badge variant="cyan" className="text-[10px] px-2 py-0.5">
                Target: ML Engineer
              </Badge>
            </div>

            {/* Score Ring + Key Stats */}
            <div className="flex items-center justify-around gap-4 p-3.5 rounded-2xl bg-card/60 border border-border/40">
              <ProgressRing
                value={78}
                sublabel="Readiness"
                size={88}
                strokeWidth={8}
                gradientId="hero-preview-ring"
              />
              <div className="space-y-1 text-left">
                <p className="text-[11px] text-muted-foreground">Composite Index</p>
                <p className="font-display text-xl font-bold text-gradient-brand">78% Ready</p>
                <p className="text-[11px] text-success font-medium flex items-center gap-1">
                  <TrendingUp className="size-3" /> Tier-1 Eligible
                </p>
              </div>
            </div>

            {/* 3 Key Operational Rows */}
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-card/40 border border-border/40 flex items-center justify-between">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Layers className="size-3.5 text-primary" /> Active Skill Delta
                </span>
                <span className="font-semibold text-foreground">Python · MLOps</span>
              </div>

              <div className="p-2.5 rounded-xl bg-card/40 border border-border/40 flex items-center justify-between">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Zap className="size-3.5 text-chart-4" /> Weekly Velocity
                </span>
                <span className="font-semibold text-foreground">30 hrs/week target</span>
              </div>

              <div className="p-2.5 rounded-xl bg-card/40 border border-border/40 flex items-center justify-between">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Briefcase className="size-3.5 text-success" /> Internship Board
                </span>
                <span className="font-semibold text-foreground">Saved → Applied → OA</span>
              </div>
            </div>

            {/* Quick Action Footer */}
            <div className="pt-2 border-t border-border/40 flex items-center justify-between">
              <span className="text-[11px] text-muted-foreground">Self-rated & goal-driven</span>
              <Link
                href="/dashboard"
                className="text-xs font-semibold text-primary hover:underline flex items-center gap-0.5"
              >
                Inspect Workspace <ChevronRight className="size-3.5" />
              </Link>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  )
}
