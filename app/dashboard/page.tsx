'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  Sparkles,
  Award,
  Target,
  Zap,
  CheckCircle2,
  Circle,
  Clock,
  Flame,
  AlertCircle,
  Trophy,
  ArrowRight,
  ListChecks,
  Briefcase,
  RotateCcw,
  Plus,
  Trash2,
  Calendar,
  Layers,
  BookOpen,
  MessageSquare,
  Bot,
  ChevronRight,
} from 'lucide-react'
import Link from 'next/link'
import { GlassCard } from '@/components/glass-card'
import { ProgressRing } from '@/components/progress-ring'
import { ProgressBar } from '@/components/progress-bar'
import { AnimatedCounter } from '@/components/animated-counter'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ChartTooltip } from '@/components/dashboard/chart-tooltip'
import { WelcomeScreen } from '@/components/dashboard/welcome-screen'
import { useCareer } from '@/lib/career-store'
import { cn } from '@/lib/utils'

export default function DashboardPage() {
  const {
    state,
    resetAssessment,
    addTask,
    deleteTask,
    moveTask,
    addAchievement,
    deleteAchievement,
    addDeadline,
    deleteDeadline,
    toggleDeadline,
  } = useCareer()

  // Task creation state
  const [showTaskInput, setShowTaskInput] = useState(false)
  const [taskTitle, setTaskTitle] = useState('')

  // Achievement creation state
  const [showAchInput, setShowAchInput] = useState(false)
  const [achTitle, setAchTitle] = useState('')
  const [achDesc, setAchDesc] = useState('')

  // Deadline creation state
  const [showDeadlineInput, setShowDeadlineInput] = useState(false)
  const [dlTitle, setDlTitle] = useState('')
  const [dlDate, setDlDate] = useState('')
  const [dlPriority, setDlPriority] = useState<'high' | 'medium' | 'low'>('medium')
  const [dlNotes, setDlNotes] = useState('')

  if (!state.assessmentCompleted || !state.formData) {
    return <WelcomeScreen />
  }

  const { personal, goals, interests } = state.formData
  const readiness = state.readiness
  const tasks = state.tasks
  const achievements = state.achievements
  const userMode = state.userMode
  const domainRoadmap = state.domainRoadmap

  // Dynamic chart data calculated strictly from user's entered ratings
  const dynamicSkillData = Object.entries(state.formData.skills.ratings).map(([skill, val]) => ({
    skill: skill.length > 12 ? skill.split(' ')[0] : skill,
    current: val,
    target: 85,
  }))

  const handleQuickAddTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!taskTitle.trim()) return
    addTask(taskTitle.trim(), 'high', 'Priority', 'This Week', 'todo')
    setTaskTitle('')
    setShowTaskInput(false)
  }

  const handleAddAchievement = (e: React.FormEvent) => {
    e.preventDefault()
    if (!achTitle.trim()) return
    addAchievement(achTitle.trim(), achDesc.trim() || 'Verified Milestone', 'Placement Star')
    setAchTitle('')
    setAchDesc('')
    setShowAchInput(false)
  }

  const handleAddDeadline = (e: React.FormEvent) => {
    e.preventDefault()
    if (!dlTitle.trim() || !dlDate.trim()) return
    addDeadline({
      title: dlTitle.trim(),
      date: dlDate.trim(),
      priority: dlPriority,
      notes: dlNotes.trim() || undefined,
    })
    setDlTitle('')
    setDlDate('')
    setDlNotes('')
    setShowDeadlineInput(false)
  }

  // Deadlines breakdown
  const todayStr = new Date().toISOString().split('T')[0]
  const userDeadlines = state.deadlines

  const overdueDeadlines = userDeadlines.filter((d) => !d.completed && d.date < todayStr)
  const upcomingDeadlines = userDeadlines.filter((d) => !d.completed && d.date >= todayStr)

  // Priority task: top unfinished task or next action from roadmap
  const priorityTask =
    tasks.find((t) => t.column !== 'done') || {
      id: 'roadmap-next',
      title: domainRoadmap.stages[1]?.nextAction.title || 'Advance Core Domain Skills',
      priority: 'high' as const,
      category: 'Roadmap Milestone',
      due: 'This Week',
      column: 'todo' as const,
    }

  const nextRecommendedSkill =
    domainRoadmap.essentialSkills.find((s) => !state.formData?.skills.ratings[s]) ||
    domainRoadmap.essentialSkills[0]

  return (
    <div className="space-y-6">
      {/* Welcome Banner with Dynamic User Mode & Multi-Domain Calibration */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-3xl gradient-brand p-6 text-white md:p-8 shadow-2xl"
      >
        <div className="relative flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <Badge className="border-white/30 bg-white/15 text-white">
                <Sparkles className="size-3.5 mr-1" />
                {userMode}
              </Badge>
              <span className="text-xs text-white/80 font-medium">
                {personal.university} · Sem {personal.semester}
              </span>
              <span className="text-xs text-white/80 font-semibold px-2 py-0.5 rounded-full bg-white/10">
                {interests.primaryDomain}
              </span>
            </div>

            <h1 className="font-display text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl">
              Welcome back, {personal.firstName || personal.name} 👋
            </h1>

            <p className="mt-2 text-white/85 text-sm sm:text-base leading-relaxed text-pretty">
              Targeting <strong>{goals.targetRole}</strong>. Your Career Readiness Score is{' '}
              <strong>{readiness.overall}%</strong> based on verified competencies, goals, projects,
              and experience.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Button
                nativeButton={false}
                className="h-10 bg-white px-5 text-primary hover:bg-white/90 font-semibold shadow-md text-xs sm:text-sm"
                render={<Link href="/dashboard/accelerator" />}
              >
                Placement Accelerator
                <ArrowRight className="size-4 ml-1.5" />
              </Button>
              <Button
                nativeButton={false}
                variant="outline"
                className="h-10 border-white/40 bg-white/10 px-5 text-white hover:bg-white/20 font-medium text-xs sm:text-sm"
                render={<Link href="/dashboard/roadmap" />}
              >
                View Roadmap
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={resetAssessment}
                className="text-xs text-white/80 hover:text-white hover:bg-white/10 h-10 px-3"
              >
                <RotateCcw className="size-3.5 mr-1" />
                Retake Assessment
              </Button>
            </div>
          </div>

          {/* Dynamic Career Readiness Gauge with Transparent Breakdown */}
          <div className="shrink-0 p-4 rounded-2xl bg-white/10 border border-white/20 backdrop-blur text-center w-full sm:w-auto flex sm:flex-col items-center justify-around gap-4">
            <ProgressRing
              value={readiness.overall}
              sublabel="Readiness"
              size={136}
              strokeWidth={11}
              gradientId="real-dashboard-ring"
            />
            <div className="text-left sm:text-center space-y-0.5">
              <span className="text-[11px] text-white/70 block uppercase tracking-wider font-semibold">
                Score Transparency
              </span>
              <span className="text-[11px] text-white/95 font-medium block">
                Skills: {readiness.skills}% · Goals: {readiness.goals}%
              </span>
              <span className="text-[11px] text-white/95 font-medium block">
                Projects: {readiness.projects}% · Exp: {readiness.experience}%
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* 4 Score Metrics (Skills, Goals, Projects, Experience) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <GlassCard delay={0.05} hover={false}>
          <div className="flex items-center justify-between">
            <span className="grid size-10 place-items-center rounded-xl bg-chart-1/10 text-chart-1">
              <Target className="size-5" />
            </span>
            <Badge variant="purple">{Object.keys(state.formData.skills.ratings).length} Skills</Badge>
          </div>
          <p className="mt-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Assessed Skills Index (40%)
          </p>
          <p className="font-display text-3xl font-bold mt-1">
            <AnimatedCounter value={readiness.skills} suffix="%" />
          </p>
          <ProgressBar value={readiness.skills} className="mt-3" />
          <p className="mt-2 text-xs text-muted-foreground">Assessed {interests.primaryDomain} skills</p>
        </GlassCard>

        <GlassCard delay={0.1} hover={false}>
          <div className="flex items-center justify-between">
            <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
              <Zap className="size-5" />
            </span>
            <Badge variant="cyan">{goals.weeklyHours}h/wk Pace</Badge>
          </div>
          <p className="mt-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Study Velocity & Goals (25%)
          </p>
          <p className="font-display text-3xl font-bold mt-1">
            <AnimatedCounter value={readiness.goals} suffix="%" />
          </p>
          <ProgressBar value={readiness.goals} className="mt-3" />
          <p className="mt-2 text-xs text-muted-foreground">{goals.weeklyHours} hrs/week target commitment</p>
        </GlassCard>

        <GlassCard delay={0.15} hover={false}>
          <div className="flex items-center justify-between">
            <span className="grid size-10 place-items-center rounded-xl bg-chart-4/10 text-chart-4">
              <Layers className="size-5" />
            </span>
            <Badge variant="cyan">Projects</Badge>
          </div>
          <p className="mt-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Practical Projects (20%)
          </p>
          <p className="font-display text-3xl font-bold mt-1">
            <AnimatedCounter value={readiness.projects} suffix="%" />
          </p>
          <ProgressBar value={readiness.projects} className="mt-3" />
          <p className="mt-2 text-xs text-muted-foreground">{state.formData.academic.projectExperience}</p>
        </GlassCard>

        <GlassCard delay={0.2} hover={false}>
          <div className="flex items-center justify-between">
            <span className="grid size-10 place-items-center rounded-xl bg-success/10 text-success">
              <Briefcase className="size-5" />
            </span>
            <Badge variant="success">{state.internships.length} Pipeline</Badge>
          </div>
          <p className="mt-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Experience & Pipeline (15%)
          </p>
          <p className="font-display text-3xl font-bold mt-1">
            <AnimatedCounter value={readiness.experience} suffix="%" />
          </p>
          <ProgressBar value={readiness.experience} className="mt-3" />
          <p className="mt-2 text-xs text-muted-foreground">
            {state.internships.length > 0 ? `${state.internships.length} active opportunities` : 'Add opportunities in tracker'}
          </p>
        </GlassCard>
      </div>

      {/* Priority Action Items: Today's Priority Task & Next Recommended Skill */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* 1. Today's Priority Task */}
        <GlassCard className="p-5 border-primary/40 space-y-3" hover={false}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="size-3.5" /> Today&apos;s Priority Task
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-destructive/15 text-destructive uppercase">
              {priorityTask.priority}
            </span>
          </div>
          <div>
            <p className="font-semibold text-sm text-foreground leading-snug">
              {priorityTask.title}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Category: {priorityTask.category} · Due: {priorityTask.due}
            </p>
          </div>
          <Button
            size="sm"
            nativeButton={false}
            className="w-full gradient-brand text-white text-xs h-8 font-semibold shadow-sm"
            render={<Link href="/dashboard/tasks" />}
          >
            Execute Task in Tracker
            <ArrowRight className="size-3 ml-1" />
          </Button>
        </GlassCard>

        {/* 2. Next Recommended Skill */}
        <GlassCard className="p-5 space-y-3" hover={false}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-chart-4 uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="size-3.5" /> Next Recommended Skill
            </span>
            <Badge variant="purple">{interests.primaryDomain}</Badge>
          </div>
          <div>
            <p className="font-semibold text-sm text-foreground leading-snug">
              {nextRecommendedSkill}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Core skill required for {goals.targetRole} hiring bars.
            </p>
          </div>
          <Button
            size="sm"
            variant="outline"
            nativeButton={false}
            className="w-full text-xs h-8 font-semibold"
            render={<Link href="/dashboard/skill-gap" />}
          >
            Inspect Skill Gap Delta
            <ArrowRight className="size-3 ml-1" />
          </Button>
        </GlassCard>

        {/* 3. AI Mentor Suggestions */}
        <GlassCard className="p-5 space-y-3 sm:col-span-2 lg:col-span-1" hover={false}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-success uppercase tracking-wider flex items-center gap-1.5">
              <Bot className="size-3.5" /> AI Mentor Suggestions
            </span>
            <span className="text-[10px] text-muted-foreground">Kala 24/7</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            &quot;Ask me about {goals.targetRole} technical interview loops, resume tailoring, or your next roadmap milestone.&quot;
          </p>
          <Button
            size="sm"
            nativeButton={false}
            className="w-full gradient-brand text-white text-xs h-8 font-semibold shadow-glow"
            render={<Link href="/dashboard/mentor" />}
          >
            Ask AI Mentor Kala
            <MessageSquare className="size-3 ml-1" />
          </Button>
        </GlassCard>
      </div>

      {/* Operational Hub: User Tasks & Deadlines */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Placement Action Items */}
        <div className="lg:col-span-7 space-y-6">
          <GlassCard className="p-6" hover={false}>
            <div className="flex items-center justify-between pb-4 border-b border-border/50">
              <div className="flex items-center gap-2">
                <span className="size-8 rounded-xl gradient-brand text-white flex items-center justify-center">
                  <ListChecks className="size-4" />
                </span>
                <div>
                  <h3 className="font-display font-semibold text-base">Placement Action Items</h3>
                  <p className="text-xs text-muted-foreground">Your daily to-do execution checklist</p>
                </div>
              </div>

              <Button
                size="sm"
                onClick={() => setShowTaskInput(!showTaskInput)}
                className="gradient-brand text-white text-xs px-3 shadow-glow"
              >
                <Plus className="size-3.5 mr-1" />
                {showTaskInput ? 'Cancel' : 'Add Task'}
              </Button>
            </div>

            {/* Quick Add Task Form */}
            <AnimatePresence>
              {showTaskInput && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  onSubmit={handleQuickAddTask}
                  className="mt-3 flex gap-2 overflow-hidden"
                >
                  <Input
                    placeholder="Enter actionable task..."
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                    className="h-10 text-xs bg-card/60"
                    autoFocus
                  />
                  <Button type="submit" size="sm" className="gradient-brand text-white text-xs shrink-0 px-4">
                    Save Task
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Tasks List */}
            <div className="mt-4 space-y-2.5">
              <AnimatePresence>
                {tasks.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={cn(
                      'p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 group',
                      item.column === 'done'
                        ? 'border-success/30 bg-success/10'
                        : 'border-border/60 bg-card/40 hover:border-border hover:bg-card/70',
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => moveTask(item.id, item.column === 'done' ? 'todo' : 'done')}
                      className="flex items-center gap-3 text-left flex-1"
                    >
                      {item.column === 'done' ? (
                        <CheckCircle2 className="size-5 text-success shrink-0" />
                      ) : (
                        <Circle className="size-5 text-muted-foreground shrink-0" />
                      )}
                      <div>
                        <p
                          className={cn(
                            'text-xs sm:text-sm font-medium',
                            item.column === 'done' && 'line-through text-muted-foreground',
                          )}
                        >
                          {item.title}
                        </p>
                        <span className="text-[10px] text-muted-foreground">
                          {item.category} · {item.due}
                        </span>
                      </div>
                    </button>

                    <div className="flex items-center gap-2 shrink-0">
                      <span
                        className={cn(
                          'text-[10px] px-2 py-0.5 rounded-full font-semibold',
                          item.priority === 'high'
                            ? 'bg-destructive/15 text-destructive'
                            : 'bg-chart-4/15 text-chart-4',
                        )}
                      >
                        {item.priority}
                      </span>
                      <button
                        type="button"
                        onClick={() => deleteTask(item.id)}
                        className="p-1 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {tasks.length === 0 && (
                <div className="p-8 text-center border-2 border-dashed border-border/40 rounded-2xl space-y-2">
                  <p className="text-xs text-muted-foreground">
                    No active tasks yet. Click <strong>+ Add Task</strong> above to organize your daily sprint.
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setShowTaskInput(true)}
                    className="text-xs h-8"
                  >
                    <Plus className="size-3.5 mr-1" />
                    Create Your First Task
                  </Button>
                </div>
              )}
            </div>
          </GlassCard>
        </div>

        {/* Deadlines & Overdue Items */}
        <div className="lg:col-span-5 space-y-6">
          <GlassCard className="p-6" hover={false}>
            <div className="flex items-center justify-between pb-3 border-b border-border/50">
              <div className="flex items-center gap-2">
                <Calendar className="size-4 text-primary" />
                <h3 className="font-display font-semibold text-sm">Deadlines & Milestones</h3>
              </div>
              <div className="flex items-center gap-1.5">
                {overdueDeadlines.length > 0 && (
                  <Badge variant="destructive" className="text-[10px] px-1.5">
                    {overdueDeadlines.length} Overdue
                  </Badge>
                )}
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setShowDeadlineInput(!showDeadlineInput)}
                  className="text-xs h-7 px-2"
                >
                  <Plus className="size-3.5 mr-1" />
                  {showDeadlineInput ? 'Cancel' : 'Add'}
                </Button>
              </div>
            </div>

            {/* Add Deadline Drawer */}
            <AnimatePresence>
              {showDeadlineInput && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  onSubmit={handleAddDeadline}
                  className="mt-3 space-y-2.5 pb-3 border-b border-border/40"
                >
                  <Input
                    placeholder="Deadline title (e.g. Qualcomm OA Submission)..."
                    value={dlTitle}
                    onChange={(e) => setDlTitle(e.target.value)}
                    className="h-9 text-xs bg-card/60"
                    required
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <Input
                      type="date"
                      value={dlDate}
                      onChange={(e) => setDlDate(e.target.value)}
                      className="h-9 text-xs bg-card/60"
                      required
                    />
                    <select
                      value={dlPriority}
                      onChange={(e) => setDlPriority(e.target.value as any)}
                      className="h-9 w-full rounded-xl border border-border bg-card/60 px-2 text-xs text-foreground"
                    >
                      <option value="high">High Priority</option>
                      <option value="medium">Medium Priority</option>
                      <option value="low">Low Priority</option>
                    </select>
                  </div>
                  <Input
                    placeholder="Notes (optional e.g. 2 technical challenges)..."
                    value={dlNotes}
                    onChange={(e) => setDlNotes(e.target.value)}
                    className="h-9 text-xs bg-card/60"
                  />
                  <div className="flex justify-end gap-2">
                    <Button type="submit" size="sm" className="gradient-brand text-white text-xs h-8 px-4">
                      Save Deadline
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            <div className="mt-4 space-y-2.5 max-h-80 overflow-y-auto pr-1">
              {/* Overdue Items (Separated) */}
              {overdueDeadlines.length > 0 && (
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-destructive uppercase tracking-wider block">
                    Overdue ({overdueDeadlines.length})
                  </span>
                  {overdueDeadlines.map((d) => (
                    <div
                      key={d.id}
                      className="p-3 rounded-2xl border border-destructive/40 bg-destructive/10 flex items-center justify-between gap-2 group"
                    >
                      <button
                        type="button"
                        onClick={() => toggleDeadline(d.id)}
                        className="flex items-start gap-2.5 text-left flex-1"
                      >
                        <Circle className="size-4 text-destructive shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-foreground leading-tight">
                            {d.title}
                          </p>
                          <p className="text-[10px] text-destructive flex items-center gap-1 mt-0.5">
                            <AlertCircle className="size-2.5" /> Overdue since {d.date}
                          </p>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteDeadline(d.id)}
                        className="p-1 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Upcoming Deadlines */}
              {upcomingDeadlines.length > 0 && (
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider block">
                    Upcoming ({upcomingDeadlines.length})
                  </span>
                  {upcomingDeadlines.map((d) => (
                    <div
                      key={d.id}
                      className="p-3 rounded-2xl border border-border/60 bg-card/40 flex items-center justify-between gap-2 group hover:border-primary/40 transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => toggleDeadline(d.id)}
                        className="flex items-start gap-2.5 text-left flex-1"
                      >
                        <Circle className="size-4 text-muted-foreground shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs font-semibold text-foreground leading-tight">
                            {d.title}
                          </p>
                          <p className="text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5">
                            <Clock className="size-2.5 text-primary" /> Due: {d.date}
                          </p>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteDeadline(d.id)}
                        className="p-1 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Empty state */}
              {userDeadlines.length === 0 && (
                <div className="text-center py-6 space-y-2">
                  <p className="text-xs text-muted-foreground">
                    No deadlines yet. Click <strong>+ Add</strong> above to create your first deadline.
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setShowDeadlineInput(true)}
                    className="text-xs h-7"
                  >
                    <Plus className="size-3 mr-1" />
                    Create Your First Deadline
                  </Button>
                </div>
              )}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Analytics Charts based on real assessed competencies */}
      <div className="grid gap-4 lg:grid-cols-5">
        <GlassCard className="lg:col-span-3 p-6" hover={false}>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display font-semibold text-base">Assessed {interests.primaryDomain} Skills</h3>
              <p className="text-xs text-muted-foreground">Competency benchmarks for {goals.targetRole}</p>
            </div>
            <Badge variant="cyan">Verified Data</Badge>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={dynamicSkillData} margin={{ left: -20, right: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
              <XAxis dataKey="skill" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip content={<ChartTooltip unit="%" />} />
              <Bar dataKey="current" name="Your Rating" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard className="lg:col-span-2 p-6" hover={false}>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display font-semibold text-base">Study Velocity</h3>
              <p className="text-xs text-muted-foreground">Commitment tracking</p>
            </div>
            <span className="text-xs font-bold text-gradient-brand">{goals.weeklyHours}h Target</span>
          </div>
          <div className="flex flex-col items-center justify-center h-52 text-center space-y-3">
            <ProgressRing
              value={Math.min(100, Math.round((goals.weeklyHours / 40) * 100))}
              sublabel="Weekly Pace"
              size={116}
              strokeWidth={10}
              gradientId="study-velocity-pace"
            />
            <p className="text-xs text-muted-foreground">
              {goals.weeklyHours} hours per week target commitment
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
