'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Plus,
  Flame,
  ArrowRight,
  Sparkles,
  BarChart2,
  Trash2,
  Award,
  Trophy,
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import Link from 'next/link'
import { GlassCard } from '@/components/glass-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ProgressRing } from '@/components/progress-ring'
import { ProgressBar } from '@/components/progress-bar'
import { weeklyProductivity, recentAchievements } from '@/lib/data'
import { cn } from '@/lib/utils'

type GoalItem = {
  id: string
  title: string
  category: string
  hours: number
  done: boolean
}

const initialWeeklyGoals: GoalItem[] = [
  { id: '1', title: 'Solve 15 LeetCode DP & Graph Problems', category: 'DSA', hours: 4.5, done: true },
  { id: '2', title: 'Finish Neural Networks & Backprop Lab', category: 'AI/ML', hours: 6.0, done: true },
  { id: '3', title: 'Deploy FastAPI Microservice to AWS EC2', category: 'Cloud', hours: 3.5, done: false },
  { id: '4', title: 'Draft ML Engineer Resume & Polish GitHub', category: 'Career', hours: 2.0, done: false },
]

export function WeeklyGoalTrackerPreview() {
  const [goals, setGoals] = useState<GoalItem[]>(initialWeeklyGoals)
  const [newTitle, setNewTitle] = useState('')

  const toggleGoal = (id: string) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, done: !g.done } : g)),
    )
  }

  const addGoal = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return
    const newItem: GoalItem = {
      id: Date.now().toString(),
      title: newTitle.trim(),
      category: 'Sprint Goal',
      hours: 2.0,
      done: false,
    }
    setGoals((prev) => [newItem, ...prev])
    setNewTitle('')
  }

  const deleteGoal = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id))
  }

  const completedCount = goals.filter((g) => g.done).length
  const totalCount = goals.length
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0
  const totalHoursLogged = goals.filter((g) => g.done).reduce((acc, g) => acc + g.hours, 0)

  return (
    <section id="weekly-goals" className="scroll-mt-24 px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <Badge variant="purple" className="mb-3 px-3.5 py-1">
            <CalendarDays className="size-3.5 text-brand-cyan" />
            Sprint & Goal Execution System
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance md:text-4xl">
            Track Weekly Sprints, Streaks & Achievement Badges
          </h2>
          <p className="mt-3 text-muted-foreground text-pretty">
            Transform big ambitions into actionable daily execution. Check off tasks below to
            see your sprint progress bar, study velocity, and streak multipliers update live.
          </p>
        </motion.div>

        {/* Main Tracker Card */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Left: Interactive Checklist */}
          <div className="lg:col-span-7 space-y-4">
            <GlassCard className="p-6 md:p-7" hover={false}>
              <div className="flex items-center justify-between pb-4 border-b border-border/50">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-xl gradient-brand text-white shadow-glow">
                    <CalendarDays className="size-4.5" />
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-base">Weekly Placement Sprint</h3>
                    <p className="text-xs text-muted-foreground">Week 34 · Active Sprint</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-chart-4/15 text-chart-4 text-xs font-bold border border-chart-4/30 shadow-sm animate-pulse">
                    <Flame className="size-4 fill-chart-4" />
                    5-Day Streak
                  </span>
                </div>
              </div>

              {/* Add Goal Input */}
              <form onSubmit={addGoal} className="mt-4 flex gap-2">
                <Input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Add a new weekly sprint target..."
                  className="h-10 text-xs sm:text-sm bg-card/60"
                />
                <Button type="submit" size="sm" className="gradient-brand text-white shrink-0 px-4">
                  <Plus className="size-4 mr-1" /> Add Goal
                </Button>
              </form>

              {/* Goal Items */}
              <div className="mt-4 space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
                <AnimatePresence initial={false}>
                  {goals.map((g) => (
                    <motion.div
                      key={g.id}
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className={cn(
                        'group p-3 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-3',
                        g.done
                          ? 'border-success/30 bg-success/10 text-foreground'
                          : 'border-border/60 bg-card/40 hover:border-border hover:bg-card/70',
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => toggleGoal(g.id)}
                        className="flex items-center gap-3 text-left flex-1"
                      >
                        {g.done ? (
                          <CheckCircle2 className="size-5 text-success shrink-0" />
                        ) : (
                          <Circle className="size-5 text-muted-foreground/60 shrink-0 group-hover:text-primary transition-colors" />
                        )}
                        <div>
                          <p
                            className={cn(
                              'text-xs sm:text-sm font-medium transition-all',
                              g.done && 'line-through text-muted-foreground opacity-75',
                            )}
                          >
                            {g.title}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[10px] text-muted-foreground">{g.category}</span>
                            <span className="text-[10px] text-muted-foreground">·</span>
                            <span className="text-[10px] text-muted-foreground">{g.hours}h target</span>
                          </div>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteGoal(g.id)}
                        aria-label="Delete goal"
                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Progress Summary Footer */}
              <div className="mt-5 pt-4 border-t border-border/50">
                <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                  <span>Sprint Completion</span>
                  <span className="font-semibold text-foreground">
                    {completedCount} of {totalCount} completed ({completionPercentage}%)
                  </span>
                </div>
                <ProgressBar value={completionPercentage} />
              </div>
            </GlassCard>
          </div>

          {/* Right: Daily Productivity Breakdown & Badges */}
          <div className="lg:col-span-5 space-y-4">
            <GlassCard className="p-6 h-full flex flex-col justify-between" hover={false}>
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-border/50">
                  <div className="flex items-center gap-2">
                    <BarChart2 className="size-4 text-primary" />
                    <h4 className="font-display font-semibold text-sm">Study Velocity & Hours</h4>
                  </div>
                  <Badge variant="cyan">34.6 hrs logged</Badge>
                </div>

                {/* Ring + Key stats */}
                <div className="mt-5 flex items-center justify-around gap-4 p-4 rounded-2xl bg-card/40 border border-border/50">
                  <ProgressRing
                    value={completionPercentage}
                    sublabel="Sprint Pace"
                    size={96}
                    strokeWidth={8}
                    gradientId="weekly-pace-ring"
                  />
                  <div className="space-y-1.5">
                    <p className="text-xs text-muted-foreground">Sprint Hours Done</p>
                    <p className="font-display text-2xl font-bold text-gradient-brand">
                      {totalHoursLogged.toFixed(1)} hrs
                    </p>
                    <p className="text-[11px] text-success flex items-center gap-1 font-medium">
                      <Sparkles className="size-3" /> Velocity: 86% Optimal
                    </p>
                  </div>
                </div>

                {/* Achievement Badges Row */}
                <div className="mt-5 space-y-2">
                  <p className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                    <Trophy className="size-3.5 text-chart-4" />
                    Sprint Achievement Badges
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {recentAchievements.slice(0, 2).map((ach) => (
                      <div
                        key={ach.badge}
                        className="p-2.5 rounded-xl bg-card/60 border border-border/40 flex items-center gap-2"
                      >
                        <span className="size-7 rounded-lg gradient-brand text-white flex items-center justify-center shrink-0">
                          <Award className="size-3.5" />
                        </span>
                        <div>
                          <p className="text-xs font-bold text-foreground truncate">{ach.badge}</p>
                          <p className="text-[10px] text-muted-foreground truncate">{ach.desc.slice(0, 20)}...</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Manage sprint board & to-dos</span>
                <Button
                  size="sm"
                  nativeButton={false}
                  className="gradient-brand text-white shadow-glow"
                  render={<Link href="/dashboard/tasks" />}
                >
                  Open Task Manager
                  <ArrowRight className="size-3.5 ml-1" />
                </Button>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  )
}
