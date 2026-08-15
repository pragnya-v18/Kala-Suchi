'use client'

import { motion } from 'framer-motion'
import { TrendingUp, CheckCircle2, ArrowUpRight, Sparkles, DollarSign, Lock, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { PageHeader } from '@/components/dashboard/page-header'
import { GlassCard } from '@/components/glass-card'
import { ProgressRing } from '@/components/progress-ring'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useCareer } from '@/lib/career-store'

const demandColor: Record<string, string> = {
  'Very High': 'text-chart-2',
  High: 'text-chart-4',
  Medium: 'text-muted-foreground',
}

export default function RecommendationsPage() {
  const { state } = useCareer()

  if (!state.assessmentCompleted) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Personalized Career Recommendations"
          description="Complete your Career Assessment to unlock ranked career matches tailored to your skills and interests."
        />
        <GlassCard className="p-8 text-center max-w-xl mx-auto space-y-4" hover={false}>
          <div className="size-14 rounded-2xl bg-muted/80 flex items-center justify-center mx-auto text-muted-foreground">
            <Lock className="size-7" />
          </div>
          <h3 className="text-lg font-bold">Recommendations Locked</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Our AI engine requires your 5-step assessment data to rank career trajectories against tier-1 hiring benchmarks.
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

  return (
    <div className="space-y-6">
      <PageHeader
        title="Personalized Career Recommendations"
        description="Ranked career paths matched dynamically to your assessed skills, interests, and target timeline."
      />

      <div className="flex flex-col gap-6">
        {state.recommendations.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
          >
            <GlassCard className="p-6">
              <div className="flex flex-col gap-6 lg:flex-row">
                {/* Match ring */}
                <div className="flex items-center gap-4 lg:w-56 lg:flex-col lg:items-start lg:justify-center">
                  <ProgressRing value={c.match} size={104} sublabel="Match" />
                  <div className="lg:mt-2">
                    <h3 className="text-lg font-bold leading-tight">{c.title}</h3>
                    <div className="mt-1 flex items-center gap-1.5 text-sm">
                      <TrendingUp className={`size-4 ${demandColor[c.demand] || 'text-chart-2'}`} />
                      <span className={demandColor[c.demand] || 'text-chart-2'}>{c.demand} demand</span>
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <DollarSign className="size-4" />
                      {c.salary}
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="flex-1 border-t border-border/50 pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-chart-2">
                        <CheckCircle2 className="size-4" />
                        Identified Strengths
                      </p>
                      <ul className="flex flex-col gap-1.5">
                        {c.strengths.map((s) => (
                          <li key={s} className="flex items-center gap-2 text-xs sm:text-sm">
                            <span className="size-1.5 rounded-full bg-chart-2" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-chart-4">
                        <ArrowUpRight className="size-4" />
                        Key Focus / Growth Areas
                      </p>
                      <ul className="flex flex-col gap-1.5">
                        {c.improvements.map((s) => (
                          <li key={s} className="flex items-center gap-2 text-xs sm:text-sm">
                            <span className="size-1.5 rounded-full bg-chart-4" />
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-2 rounded-xl border border-primary/20 bg-primary/5 p-3">
                    <Sparkles className="mt-0.5 size-4 shrink-0 text-primary" />
                    <div>
                      <span className="text-xs sm:text-sm font-semibold text-primary">AI Career Analysis: </span>
                      <span className="text-xs sm:text-sm text-muted-foreground">{c.scope}</span>
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
