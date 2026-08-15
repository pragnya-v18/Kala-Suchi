'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Award, Clock, ExternalLink, Lock, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { PageHeader } from '@/components/dashboard/page-header'
import { GlassCard } from '@/components/glass-card'
import { Button } from '@/components/ui/button'
import { useCareer } from '@/lib/career-store'
import { certifications } from '@/lib/data'
import { cn } from '@/lib/utils'

const providers = ['All', 'Coursera', 'NPTEL', 'Udemy', 'AWS', 'Microsoft', 'Google']

const providerColor: Record<string, string> = {
  Coursera: 'bg-chart-1/15 text-chart-1',
  NPTEL: 'bg-chart-5/15 text-chart-5',
  Udemy: 'bg-chart-4/15 text-chart-4',
  AWS: 'bg-chart-4/15 text-chart-4',
  Microsoft: 'bg-chart-1/15 text-chart-1',
  Google: 'bg-chart-2/15 text-chart-2',
}

const levelColor: Record<string, string> = {
  Beginner: 'text-chart-2',
  Intermediate: 'text-chart-1',
  Advanced: 'text-chart-5',
}

export default function CertificationsPage() {
  const { state } = useCareer()
  const [filter, setFilter] = useState('All')

  if (!state.assessmentCompleted || !state.formData) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Certification Recommendations"
          description="Complete your Career Assessment to unlock role-matched certifications."
        />
        <GlassCard className="p-8 text-center max-w-xl mx-auto space-y-4" hover={false}>
          <div className="size-14 rounded-2xl bg-muted/80 flex items-center justify-center mx-auto text-muted-foreground">
            <Lock className="size-7" />
          </div>
          <h3 className="text-lg font-bold">Certifications Gated</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Please complete your assessment so we can recommend relevant credentials for your target role.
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

  const list = certifications.filter((c) => filter === 'All' || c.provider === filter)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Certification Recommendations"
        description={`Targeted credentials aligned with ${state.formData.goals.targetRole}.`}
      />

      <div className="flex flex-wrap gap-2">
        {providers.map((p) => (
          <button
            key={p}
            onClick={() => setFilter(p)}
            className={cn(
              'rounded-full border px-4 py-1.5 text-xs font-semibold transition-all',
              filter === p
                ? 'border-transparent gradient-brand text-white shadow-sm'
                : 'border-border/60 bg-card/40 text-muted-foreground hover:text-foreground',
            )}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((c, i) => (
          <motion.div
            key={c.name}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.04 }}
          >
            <GlassCard className="flex h-full flex-col p-5 space-y-3" hover={false}>
              <div className="flex items-start justify-between">
                <span
                  className={cn(
                    'rounded-lg px-2.5 py-1 text-xs font-semibold',
                    providerColor[c.provider] || 'bg-muted text-foreground',
                  )}
                >
                  {c.provider}
                </span>
                <div className="flex items-center gap-1 text-xs font-bold text-primary">
                  <span>{c.match}%</span>
                  <span className="text-[10px] font-normal text-muted-foreground">match</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Award className="mt-0.5 size-5 shrink-0 text-primary" />
                <h3 className="font-semibold text-sm leading-tight text-foreground">{c.name}</h3>
              </div>

              <div className="mt-auto flex items-center justify-between text-xs pt-2">
                <span className={cn('font-semibold', levelColor[c.level] || 'text-foreground')}>
                  {c.level}
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="size-3.5" />
                  {c.duration}
                </span>
              </div>

              <Button variant="outline" size="sm" className="w-full text-xs h-9">
                Enroll / View Course
                <ExternalLink className="size-3 ml-1.5" />
              </Button>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
