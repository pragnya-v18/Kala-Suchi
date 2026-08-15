'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ClipboardCheck, Sparkles, Rocket } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GlassCard } from '@/components/glass-card'
import { ParticlesBackground } from '@/components/particles-background'

const steps = [
  {
    icon: ClipboardCheck,
    title: 'Complete Assessment',
    desc: 'Self-rate your skills, select your target tech domain, and set your placement timeline.',
  },
  {
    icon: Sparkles,
    title: 'Identify Gaps & Goals',
    desc: 'Inspect your exact competency deficits and organize your weekly study sprint targets.',
  },
  {
    icon: Rocket,
    title: 'Execute Placement Pipeline',
    desc: 'Follow milestone checkpoints, track job applications, and prepare with 24/7 AI mentoring.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 px-4 py-16 md:py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-wider text-primary uppercase">
            Simple Workflow
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-balance">
            Three steps to structured career execution
          </h2>
        </div>

        <div className="relative mt-10 grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <GlassCard key={s.title} delay={i * 0.08} className="p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl gradient-brand text-white shadow-sm">
                  <s.icon className="size-5" />
                </span>
                <span className="font-display text-xl font-bold text-muted-foreground/30 font-mono">
                  0{i + 1}
                </span>
              </div>
              <h3 className="font-display text-base font-semibold text-foreground">
                {s.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {s.desc}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CtaSection() {
  return (
    <section className="px-4 py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl gradient-brand p-8 text-center text-white md:p-12 shadow-2xl"
      >
        <ParticlesBackground count={12} />
        <div className="relative z-10 max-w-2xl mx-auto space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-balance">
            Streamline your student placement journey today
          </h2>
          <p className="text-xs sm:text-sm text-white/85 text-pretty leading-relaxed">
            Take charge of your engineering career with intelligent assessments, real-time
            goal tracking, and personalized placement roadmaps.
          </p>
          <div className="pt-3 flex flex-wrap justify-center gap-3">
            <Button
              size="lg"
              nativeButton={false}
              className="h-11 bg-white px-7 text-primary hover:bg-white/90 font-bold text-xs sm:text-sm shadow-md"
              render={<Link href="/dashboard/assessment" />}
            >
              Start Career Assessment
              <ArrowRight className="size-4 ml-1.5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              className="h-11 border-white/40 bg-white/10 px-6 text-white hover:bg-white/20 text-xs sm:text-sm"
              render={<Link href="/dashboard" />}
            >
              Open Dashboard
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-border/50 px-4 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
        <p>© 2026 Kalasuchi. Student Career Operating System.</p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#how" className="hover:text-foreground transition-colors">How It Works</a>
          <Link href="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
          <Link href="/dashboard/assessment" className="hover:text-foreground transition-colors">Assessment</Link>
        </div>
      </div>
    </footer>
  )
}
