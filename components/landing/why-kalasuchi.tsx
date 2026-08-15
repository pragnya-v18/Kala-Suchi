'use client'

import { motion } from 'framer-motion'
import {
  Sparkles,
  CheckCircle2,
  XCircle,
  Zap,
  Target,
  Layers,
  ArrowRight,
  TrendingUp,
} from 'lucide-react'
import Link from 'next/link'
import { GlassCard } from '@/components/glass-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const comparisons = [
  {
    title: 'Career Assessment',
    traditional: 'Static multiple-choice quiz ending with a one-time generic report.',
    kalasuchi: 'Continuous 5-factor evaluation mapping real-time industry fit & readiness score.',
  },
  {
    title: 'Skill Gap Closing',
    traditional: 'Generic list of course recommendations with no verified progress checks.',
    kalasuchi: 'Dynamic delta engine comparing your code/projects against employer requirements.',
  },
  {
    title: 'Goal & Sprint Execution',
    traditional: 'Disjointed notes, spreadsheets, and lost motivation after week 2.',
    kalasuchi: 'Weekly sprints, daily study velocity hours, and verified milestone deliverables.',
  },
  {
    title: 'Internship Pipeline',
    traditional: 'Scattered bookmarks across job portals with missed deadlines and OAs.',
    kalasuchi: 'Unified Kanban pipeline (Saved → Applied → OA → Interview → Offer) with countdowns.',
  },
  {
    title: 'Mentorship',
    traditional: 'Expensive occasional sessions with mentors lacking your technical context.',
    kalasuchi: '24/7 AI Career Mentor Kala analyzing your code, resume, and interview answers.',
  },
]

export function WhyKalasuchi() {
  return (
    <section id="why" className="scroll-mt-24 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <Badge variant="cyan" className="mb-3 px-3.5 py-1">
            <Zap className="size-3.5 text-brand-cyan" />
            The Execution Advantage
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance md:text-4xl">
            Why Engineering Students Choose Kalasuchi
          </h2>

          {/* Core Philosophy Banner */}
          <div className="mt-6 p-6 sm:p-8 rounded-3xl glass-strong border border-primary/30 relative overflow-hidden shadow-glow">
            <div className="absolute -left-12 -bottom-12 size-36 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
            <p className="font-display text-lg sm:text-xl md:text-2xl font-semibold leading-snug text-gradient-brand text-balance">
              “Most career platforms stop at recommendations. Kalasuchi guides students through
              execution, tracking, and continuous improvement until they reach their career goals.”
            </p>
          </div>
        </motion.div>

        {/* Side-by-Side System Comparison */}
        <div className="mt-14 grid gap-4">
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 pb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <div className="col-span-3">Capability</div>
            <div className="col-span-4">Traditional Career Portals</div>
            <div className="col-span-5 text-primary">Kalasuchi Career Operating System</div>
          </div>

          {comparisons.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <GlassCard className="p-5 md:p-6" hover={false}>
                <div className="grid md:grid-cols-12 gap-4 items-center">
                  {/* Title */}
                  <div className="md:col-span-3">
                    <h3 className="font-display font-semibold text-sm sm:text-base text-foreground flex items-center gap-2">
                      <span className="size-2 rounded-full gradient-brand shrink-0" />
                      {item.title}
                    </h3>
                  </div>

                  {/* Traditional */}
                  <div className="md:col-span-4 p-3 rounded-2xl bg-destructive/5 border border-destructive/15">
                    <p className="text-xs text-muted-foreground flex items-start gap-2 leading-relaxed">
                      <XCircle className="size-4 text-destructive shrink-0 mt-0.5" />
                      <span>{item.traditional}</span>
                    </p>
                  </div>

                  {/* Kalasuchi */}
                  <div className="md:col-span-5 p-3 rounded-2xl bg-primary/10 border border-primary/25 shadow-sm">
                    <p className="text-xs font-medium text-foreground flex items-start gap-2 leading-relaxed">
                      <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                      <span>{item.kalasuchi}</span>
                    </p>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Action Callout */}
        <div className="mt-10 text-center">
          <Button
            size="lg"
            nativeButton={false}
            className="gradient-brand text-white shadow-glow px-8 h-12 text-sm sm:text-base font-semibold"
            render={<Link href="/dashboard" />}
          >
            Experience The Operating System
            <ArrowRight className="size-4 ml-1.5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
