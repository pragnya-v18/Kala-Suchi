'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Plus,
  Trash2,
  Target,
  Trophy,
  BookOpen,
  Clock,
  Edit2,
  CheckCircle2,
  Calendar,
  Lock,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import Link from 'next/link'
import { PageHeader } from '@/components/dashboard/page-header'
import { GlassCard } from '@/components/glass-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCareer, type UserGoalItem, type UserTask } from '@/lib/career-store'
import { cn } from '@/lib/utils'

const priorityColor: Record<string, string> = {
  high: 'bg-destructive/15 text-destructive',
  medium: 'bg-chart-4/15 text-chart-4',
  low: 'bg-chart-2/15 text-chart-2',
}

const columns: { key: 'todo' | 'in-progress' | 'done'; label: string }[] = [
  { key: 'todo', label: 'To Do' },
  { key: 'in-progress', label: 'In Progress' },
  { key: 'done', label: 'Done' },
]

export default function TasksPage() {
  const {
    state,
    addGoal,
    editGoal,
    deleteGoal,
    updateGoalProgress,
    addTask,
    editTask,
    deleteTask,
    moveTask,
  } = useCareer()

  // Horizon tab for goals
  const [selectedHorizon, setSelectedHorizon] = useState<'weekly' | 'monthly' | 'long-term'>('weekly')

  // New goal form state
  const [newGoalTitle, setNewGoalTitle] = useState('')
  const [newGoalTargetDate, setNewGoalTargetDate] = useState('')

  // New task form state
  const [showTaskForm, setShowTaskForm] = useState(false)
  const [taskTitle, setTaskTitle] = useState('')
  const [taskPriority, setTaskPriority] = useState<'high' | 'medium' | 'low'>('medium')
  const [taskCategory, setTaskCategory] = useState('')
  const [taskDue, setTaskDue] = useState('')

  if (!state.assessmentCompleted) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Goals & Task Manager"
          description="Complete your Career Assessment to unlock your personalized sprint and placement tracking system."
        />
        <GlassCard className="p-8 text-center max-w-xl mx-auto space-y-4" hover={false}>
          <div className="size-14 rounded-2xl bg-muted/80 flex items-center justify-center mx-auto text-muted-foreground">
            <Lock className="size-7" />
          </div>
          <h3 className="text-lg font-bold">Goal & Task Tracker Locked</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Please complete your assessment first to establish your target role and study commitment.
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

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newGoalTitle.trim()) return
    addGoal(newGoalTitle.trim(), selectedHorizon, 0, newGoalTargetDate || undefined)
    setNewGoalTitle('')
    setNewGoalTargetDate('')
  }

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!taskTitle.trim()) return
    addTask(taskTitle.trim(), taskPriority, taskCategory || 'General', taskDue || 'This Week', 'todo')
    setTaskTitle('')
    setTaskCategory('')
    setTaskDue('')
    setShowTaskForm(false)
  }

  const filteredGoals = state.goals.filter((g) => g.horizon === selectedHorizon)

  return (
    <div className="space-y-8">
      <PageHeader
        title="Goals & Task Manager"
        description="Create, track and manage your Weekly Sprints, Monthly Milestones, Long-Term Goals, and Daily Tasks."
      />

      {/* Goals Section (Weekly, Monthly, Long-Term) */}
      <GlassCard className="p-6 md:p-7" hover={false}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/50">
          <div className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl gradient-brand text-white shadow-glow">
              <Target className="size-4.5" />
            </span>
            <div>
              <h3 className="font-display font-semibold text-base">Goal Progression System</h3>
              <p className="text-xs text-muted-foreground">
                Track personal targets across distinct time horizons
              </p>
            </div>
          </div>

          {/* Horizon Switcher Pills */}
          <div className="flex gap-1.5 p-1 rounded-xl bg-card border border-border/50">
            {(
              [
                { id: 'weekly', label: 'Weekly Sprints' },
                { id: 'monthly', label: 'Monthly Milestones' },
                { id: 'long-term', label: 'Long-Term Goals' },
              ] as const
            ).map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setSelectedHorizon(h.id)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-semibold transition-all',
                  selectedHorizon === h.id
                    ? 'gradient-brand text-white shadow-sm'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {h.label}
              </button>
            ))}
          </div>
        </div>

        {/* Add Goal Input */}
        <form onSubmit={handleAddGoal} className="mt-5 flex flex-col sm:flex-row gap-2.5">
          <Input
            value={newGoalTitle}
            onChange={(e) => setNewGoalTitle(e.target.value)}
            placeholder={`Add a new ${selectedHorizon === 'weekly' ? 'weekly target' : selectedHorizon === 'monthly' ? 'monthly milestone' : 'long-term vision'}...`}
            className="h-10 text-xs sm:text-sm bg-card/60 flex-1"
          />
          <Input
            value={newGoalTargetDate}
            onChange={(e) => setNewGoalTargetDate(e.target.value)}
            placeholder="Target timeline (e.g. End of Week, Aug 30)..."
            className="h-10 text-xs sm:text-sm bg-card/60 sm:w-56"
          />
          <Button type="submit" size="sm" className="gradient-brand text-white shrink-0 px-4 h-10 shadow-glow">
            <Plus className="size-4 mr-1" /> Add Goal
          </Button>
        </form>

        {/* Goals List */}
        <div className="mt-5 space-y-3">
          <AnimatePresence>
            {filteredGoals.map((g) => (
              <motion.div
                key={g.id}
                layout
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-4 rounded-2xl border border-border/60 bg-card/50 space-y-2.5 group"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-foreground">{g.title}</p>
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5">
                      <Clock className="size-2.5" />
                      {g.targetDate || 'Active Sprint'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-bold text-primary">{g.progress}%</span>
                    <button
                      type="button"
                      onClick={() => deleteGoal(g.id)}
                      className="p-1 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label="Delete goal"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={g.progress}
                    onChange={(e) => updateGoalProgress(g.id, parseInt(e.target.value))}
                    className="w-full accent-primary h-1.5 bg-muted rounded-lg cursor-pointer"
                  />
                  {g.progress === 100 && (
                    <span className="text-[10px] font-bold text-success flex items-center gap-1 shrink-0">
                      <CheckCircle2 className="size-3" /> Completed
                    </span>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {filteredGoals.length === 0 && (
            <div className="p-8 text-center border-2 border-dashed border-border/40 rounded-2xl">
              <p className="text-xs text-muted-foreground">
                No {selectedHorizon} goals added yet. Type above to create your first trackable goal!
              </p>
            </div>
          )}
        </div>
      </GlassCard>

      {/* Placement Tasks / To-Do Kanban Board */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-semibold text-lg text-foreground">
              Placement Action Items & Tasks
            </h3>
            <p className="text-xs text-muted-foreground">
              Manage daily execution tasks with priority and due date tracking
            </p>
          </div>

          <Button
            size="sm"
            onClick={() => setShowTaskForm(!showTaskForm)}
            className="gradient-brand text-white shadow-glow"
          >
            <Plus className="size-3.5 mr-1.5" />
            {showTaskForm ? 'Close Form' : 'Create Task'}
          </Button>
        </div>

        {/* Task Creation Form Drawer */}
        <AnimatePresence>
          {showTaskForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <GlassCard className="p-5 border-primary/40 space-y-4" hover={false}>
                <h4 className="font-semibold text-sm">Create New Placement Task</h4>
                <form onSubmit={handleAddTask} className="grid gap-3 sm:grid-cols-12">
                  <div className="sm:col-span-6 space-y-1">
                    <label className="text-xs font-semibold text-foreground">Task Title *</label>
                    <Input
                      placeholder="e.g. Solve 5 LeetCode Dynamic Programming problems"
                      value={taskTitle}
                      onChange={(e) => setTaskTitle(e.target.value)}
                      className="h-10 text-xs bg-background/60"
                      required
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-xs font-semibold text-foreground">Priority</label>
                    <select
                      value={taskPriority}
                      onChange={(e) => setTaskPriority(e.target.value as any)}
                      className="h-10 w-full rounded-xl border border-border bg-card/60 px-2 text-xs text-foreground"
                    >
                      <option value="high">High Priority</option>
                      <option value="medium">Medium Priority</option>
                      <option value="low">Low Priority</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-xs font-semibold text-foreground">Category</label>
                    <Input
                      placeholder="e.g. DSA, ML, Resume"
                      value={taskCategory}
                      onChange={(e) => setTaskCategory(e.target.value)}
                      className="h-10 text-xs bg-background/60"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-xs font-semibold text-foreground">Due Date</label>
                    <Input
                      placeholder="e.g. Tomorrow, Aug 20"
                      value={taskDue}
                      onChange={(e) => setTaskDue(e.target.value)}
                      className="h-10 text-xs bg-background/60"
                    />
                  </div>

                  <div className="sm:col-span-12 flex justify-end gap-2 pt-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowTaskForm(false)}
                      className="text-xs"
                    >
                      Cancel
                    </Button>
                    <Button type="submit" size="sm" className="gradient-brand text-white text-xs px-5 shadow-glow">
                      Save Task
                    </Button>
                  </div>
                </form>
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3-Column Task Kanban */}
        <div className="grid gap-4 md:grid-cols-3">
          {columns.map((c) => {
            const columnTasks = state.tasks.filter((t) => t.column === c.key)
            return (
              <div
                key={c.key}
                className="rounded-3xl border border-border/60 bg-card/40 p-4 space-y-3 min-h-[320px] flex flex-col"
              >
                <div className="flex items-center justify-between pb-2 border-b border-border/40">
                  <span className="font-semibold text-sm text-foreground">{c.label}</span>
                  <span className="text-xs rounded-full bg-muted px-2 py-0.5 font-bold text-muted-foreground">
                    {columnTasks.length}
                  </span>
                </div>

                <div className="space-y-2.5 flex-1">
                  <AnimatePresence>
                    {columnTasks.map((t) => (
                      <motion.div
                        key={t.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="p-3.5 rounded-2xl border border-border/60 bg-card/80 shadow-sm space-y-2.5 group hover:border-primary/50 transition-all"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-xs sm:text-sm font-semibold text-foreground leading-tight">
                            {t.title}
                          </p>
                          <button
                            type="button"
                            onClick={() => deleteTask(t.id)}
                            className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity p-0.5"
                            aria-label="Delete task"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="size-2.5" /> {t.due}
                          </span>
                          <span
                            className={cn(
                              'rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider',
                              priorityColor[t.priority] || priorityColor.medium,
                            )}
                          >
                            {t.priority}
                          </span>
                        </div>

                        {/* Move Column triggers */}
                        <div className="pt-2 border-t border-border/40 flex items-center justify-between">
                          <span className="text-[9px] font-bold text-muted-foreground uppercase">
                            Move:
                          </span>
                          <div className="flex gap-1">
                            {columns
                              .filter((col) => col.key !== c.key)
                              .map((targetCol) => (
                                <button
                                  key={targetCol.key}
                                  type="button"
                                  onClick={() => moveTask(t.id, targetCol.key)}
                                  className="px-2 py-0.5 rounded text-[9px] font-medium bg-muted hover:bg-primary/20 hover:text-primary transition-colors border border-border/40"
                                >
                                  → {targetCol.label}
                                </button>
                              ))}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {columnTasks.length === 0 && (
                    <div className="h-32 border-2 border-dashed border-border/30 rounded-2xl flex items-center justify-center text-xs text-muted-foreground/60">
                      Empty column
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
