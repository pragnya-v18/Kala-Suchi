'use client'

import { motion } from 'framer-motion'
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { Lock, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { PageHeader } from '@/components/dashboard/page-header'
import { GlassCard } from '@/components/glass-card'
import { Button } from '@/components/ui/button'
import { useCareer } from '@/lib/career-store'
import {
  weeklyProductivity,
  monthlyPerformance,
  goalCompletion,
  skillProgressTrend,
  heatmap,
} from '@/lib/data'

const pieColors = ['var(--chart-2)', 'var(--chart-4)', 'var(--muted-foreground)']
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const heatColors = ['bg-muted', 'bg-primary/25', 'bg-primary/50', 'bg-primary/75', 'bg-primary']

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-border/60 bg-popover/95 px-3 py-2 text-xs shadow-lg backdrop-blur">
      <p className="mb-1 font-semibold">{label}</p>
      {payload.map((p: any) => (
        <p key={p.name} style={{ color: p.color || p.fill }}>
          {p.name}: {p.value}
        </p>
      ))}
    </div>
  )
}

export default function AnalyticsPage() {
  const { state } = useCareer()

  if (!state.assessmentCompleted) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Productivity & Placement Analytics"
          description="Complete your Career Assessment to unlock personalized study velocity and skill growth metrics."
        />
        <GlassCard className="p-8 text-center max-w-xl mx-auto space-y-4" hover={false}>
          <div className="size-14 rounded-2xl bg-muted/80 flex items-center justify-center mx-auto text-muted-foreground">
            <Lock className="size-7" />
          </div>
          <h3 className="text-lg font-bold">Analytics Locked</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Analytics are generated from your assessed baseline skills, weekly study velocity, and placement timeline.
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
        title="Productivity & Placement Analytics"
        description="Track weekly performance, study velocity, goal completion, and skill growth trajectory."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Weekly performance */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <GlassCard className="p-6">
            <h3 className="mb-4 font-semibold">Weekly Study Hours Logged</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyProductivity}>
                  <defs>
                    <linearGradient id="anGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.4} />
                      <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="hours"
                    name="Hours"
                    stroke="var(--chart-1)"
                    strokeWidth={2}
                    fill="url(#anGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>

        {/* Monthly velocity */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.08 }}>
          <GlassCard className="p-6">
            <h3 className="mb-4 font-semibold">Monthly Progress Trend</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis dataKey="month" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} />
                  <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} />
                  <Tooltip content={<ChartTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="score"
                    name="Readiness Score"
                    stroke="var(--chart-2)"
                    strokeWidth={2.5}
                    dot={{ fill: 'var(--chart-2)', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>

        {/* Goal completion */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.16 }}>
          <GlassCard className="p-6">
            <h3 className="mb-4 font-semibold">Goal Status Distribution</h3>
            <div className="flex h-64 items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={goalCompletion}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    innerRadius={45}
                    paddingAngle={4}
                  >
                    {goalCompletion.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </GlassCard>
        </motion.div>

        {/* Study heatmap */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.24 }}>
          <GlassCard className="p-6">
            <h3 className="mb-4 font-semibold">Weekly Study Heatmap (Last 12 Weeks)</h3>
            <div className="space-y-2">
              <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted-foreground">
                {days.map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1.5">
                {heatmap.map((dayCols, dayIdx) =>
                  dayCols.slice(0, 4).map((cell, weekIdx) => (
                    <div
                      key={`${dayIdx}-${weekIdx}`}
                      className={`h-7 rounded-lg transition-transform hover:scale-110 ${heatColors[cell.value] || heatColors[0]}`}
                      title={`${cell.value * 2}h logged on ${days[dayIdx]}`}
                    />
                  )),
                )}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </div>
  )
}
