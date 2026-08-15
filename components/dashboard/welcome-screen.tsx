'use client'

import { motion } from 'framer-motion'
import {
  Sparkles,
  ArrowRight,
  Lock,
  Target,
  Route,
  Briefcase,
  Bot,
  Layers,
  GraduationCap,
  Award,
  CheckCircle2,
  PlayCircle,
  BrainCircuit,
  CalendarDays,
} from 'lucide-react'
import Link from 'next/link'
import { GlassCard } from '@/components/glass-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useCareer } from '@/lib/career-store'

const lockedModules = [
  {
    title: 'Career Readiness Score',
    desc: 'Dynamic composite score calculated from your skills, goals, certifications, and internship progress.',
    icon: Target,
    category: 'Readiness Metrics',
  },
  {
    title: 'Skill Gap Analysis',
    desc: 'Exact delta metrics comparing your current competencies against tier-1 industry benchmarks.',
    icon: Layers,
    category: 'Competency Delta',
  },
  {
    title: 'Personalized Career Recommendations',
    desc: 'AI-ranked career paths with strengths, salary expectations, and improvement roadmaps.',
    icon: BrainCircuit,
    category: 'Role Discovery',
  },
  {
    title: '6-Stage Learning Roadmap',
    desc: 'Structured progression from academic learning to projects, certifications, and placement.',
    icon: Route,
    category: 'Execution Plan',
  },
  {
    title: 'Kanban Internship Tracker',
    desc: 'Manage your tech application pipeline: Saved → Applied → OA → Interview → Offer.',
    icon: Briefcase,
    category: 'Pipeline Tracker',
  },
  {
    title: '24/7 AI Mentor Coaching',
    desc: 'Personalized career coaching in context with your target role, resume, and study velocity.',
    icon: Bot,
    category: 'Live AI Guidance',
  },
]

const assessmentSteps = [
  { step: '01', title: 'Personal Details', desc: 'Name, university, and year of study' },
  { step: '02', title: 'Academic Background', desc: 'Degree, GPA, and practical projects' },
  { step: '03', title: 'Technical Skills', desc: 'Languages, domain ratings, certifications' },
  { step: '04', title: 'Interests & Passions', desc: 'Primary tech domain and work culture' },
  { step: '05', title: 'Career Goals', desc: 'Target dream role and placement timeline' },
]

export function WelcomeScreen() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto py-2">
      {/* Primary Hero Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl gradient-brand p-8 text-white md:p-12 shadow-2xl"
      >
        <div className="relative z-10 max-w-2xl">
          <Badge className="mb-4 border-white/30 bg-white/15 text-white px-3.5 py-1">
            <Sparkles className="size-3.5 mr-1.5" />
            AI Career Operating System
          </Badge>
          
          <h1 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
            Welcome to Kalasuchi
          </h1>
          
          <p className="mt-4 text-base sm:text-lg text-white/90 leading-relaxed text-pretty">
            Complete your Career Assessment to unlock personalized career guidance, calculate your
            Career Readiness Score, map skill gaps, and generate your placement roadmap.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              size="lg"
              nativeButton={false}
              className="bg-white text-primary hover:bg-white/90 font-bold px-8 h-13 rounded-2xl shadow-xl text-sm sm:text-base"
              render={<Link href="/dashboard/assessment" />}
            >
              Start Career Assessment
              <ArrowRight className="size-4.5 ml-2" />
            </Button>
          </div>
        </div>

        {/* Ambient Decorative Watermark */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-10 hidden md:block select-none pointer-events-none">
          <BrainCircuit className="size-72 text-white" />
        </div>
      </motion.div>

      {/* 5-Step Assessment Roadmap Callout */}
      <div className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-foreground">
            5-Step Personalized Career Evaluation
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
            Takes ~3 minutes to complete. All recommendations and metrics are computed dynamically from your responses.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {assessmentSteps.map((s, idx) => (
            <GlassCard key={s.step} className="p-4 relative" hover={false}>
              <span className="text-xs font-bold text-primary font-mono block mb-1">
                Step {s.step}
              </span>
              <p className="font-semibold text-sm text-foreground">{s.title}</p>
              <p className="text-xs text-muted-foreground mt-1 leading-normal">{s.desc}</p>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Locked Capability Modules */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
              <Lock className="size-4.5 text-chart-4" />
              Locked Dynamic Dashboard Modules
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              These systems will be unlocked and populated automatically once your assessment is submitted.
            </p>
          </div>

          <Badge variant="purple" className="hidden sm:inline-flex">
            Assessment Required
          </Badge>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {lockedModules.map((mod) => {
            const ModIcon = mod.icon
            return (
              <GlassCard
                key={mod.title}
                className="p-6 relative overflow-hidden opacity-85 border-dashed border-border/80"
                hover={false}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="size-10 rounded-xl bg-muted/80 text-muted-foreground flex items-center justify-center">
                    <ModIcon className="size-5" />
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                    <Lock className="size-3" /> Locked
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                    {mod.category}
                  </p>
                  <h3 className="font-display font-semibold text-base text-foreground mt-0.5">
                    {mod.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {mod.desc}
                  </p>
                </div>
              </GlassCard>
            )
          })}
        </div>
      </div>

      {/* Footer Start CTA Card */}
      <GlassCard className="p-8 text-center glass-strong border-primary/30 shadow-glow" hover={false}>
        <h3 className="font-display text-xl font-bold text-foreground">
          Ready to discover your career readiness score?
        </h3>
        <p className="text-sm text-muted-foreground mt-1 max-w-lg mx-auto">
          Start your assessment now to calculate your skill deltas and generate your personalized placement roadmap.
        </p>
        <div className="mt-6 flex justify-center">
          <Button
            size="lg"
            nativeButton={false}
            className="gradient-brand text-white font-bold px-8 shadow-glow rounded-2xl"
            render={<Link href="/dashboard/assessment" />}
          >
            Begin Step 1: Personal Details
            <ArrowRight className="size-4 ml-2" />
          </Button>
        </div>
      </GlassCard>
    </div>
  )
}
