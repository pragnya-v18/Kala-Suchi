'use client'

import { motion } from 'framer-motion'
import {
  BrainCircuit,
  Target,
  Route,
  Award,
  Briefcase,
  Bot,
  CalendarDays,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react'
import { GlassCard } from '@/components/glass-card'

const coreFeatures = [
  {
    icon: Target,
    title: '5-Step Career Assessment',
    desc: 'Evaluate your academic background, programming languages, self-rated skills, and placement timeline.',
  },
  {
    icon: BrainCircuit,
    title: 'Skill Gap Delta Engine',
    desc: 'Compare your assessed competencies against real-time industry benchmarks to identify exact deficits.',
  },
  {
    icon: CalendarDays,
    title: 'Sprint & Goal Execution',
    desc: 'Track Weekly Sprints, Monthly Milestones, and Long-Term vision goals with interactive progress sliders.',
  },
  {
    icon: Briefcase,
    title: 'Kanban Internship Tracker',
    desc: 'Organize applications across 5 stages: Saved → Applied → Online Assessment → Interview → Offer.',
  },
  {
    icon: Route,
    title: '6-Stage Placement Roadmap',
    desc: 'Follow structured milestones from baseline discovery to projects, certifications, and final placement.',
  },
  {
    icon: Bot,
    title: 'Context-Aware AI Mentor',
    desc: 'Get 24/7 coaching on technical interview questions, study plans, and resume improvements in context with your role.',
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-24 px-4 py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-bold tracking-wider text-primary uppercase">
            Core Platform Capabilities
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-balance">
            Everything you need to become placement-ready
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-muted-foreground text-pretty">
            A unified operating system replacing fragmented spreadsheets, disparate roadmaps, and manual tracking.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {coreFeatures.map((f, i) => {
            const Icon = f.icon
            return (
              <GlassCard key={f.title} delay={i * 0.05} className="p-5 space-y-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-display text-base font-semibold text-foreground">
                  {f.title}
                </h3>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {f.desc}
                </p>
              </GlassCard>
            )
          })}
        </div>
      </div>
    </section>
  )
}
