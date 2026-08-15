'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Check,
  Rocket,
  Lock,
  ArrowRight,
  Sparkles,
  Target,
  BookOpen,
  Layers,
  Award,
  Users,
  Send,
  MessageSquare,
  Trophy,
  CheckCircle2,
  Clock,
  ChevronRight,
  Zap,
} from 'lucide-react'
import Link from 'next/link'
import { PageHeader } from '@/components/dashboard/page-header'
import { GlassCard } from '@/components/glass-card'
import { ProgressRing } from '@/components/progress-ring'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useCareer } from '@/lib/career-store'
import { cn } from '@/lib/utils'

export type JourneyMilestoneItem = {
  id: string
  step: number
  title: string
  icon: React.ElementType
  description: string
  recommendedActions: string[]
  successCriteria: string
  status: 'completed' | 'in-progress' | 'upcoming'
  badgeText: string
}

export default function JourneyPage() {
  const { state } = useCareer()
  const [selectedMilestoneId, setSelectedMilestoneId] = useState('discover-interests')

  if (!state.assessmentCompleted || !state.formData) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Career Journey Progression"
          description="Complete your Career Assessment to track your end-to-end placement journey and milestone checkpoints."
        />
        <GlassCard className="p-8 text-center max-w-xl mx-auto space-y-4" hover={false}>
          <div className="size-14 rounded-2xl bg-muted/80 flex items-center justify-center mx-auto text-muted-foreground">
            <Lock className="size-7" />
          </div>
          <h3 className="text-lg font-bold">Journey Tracker Locked</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Your personalized milestones and placement timeline are initialized from your 5-step career evaluation.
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

  const { readiness } = state

  const dynamicStats = [
    { label: 'Overall Readiness', value: readiness.overall },
    { label: 'Skills Index', value: readiness.skills },
    { label: 'Sprint Velocity', value: readiness.goals },
    { label: 'Internship Pipeline', value: readiness.internships },
  ]

  const journeyMilestones: JourneyMilestoneItem[] = [
    {
      id: 'discover-interests',
      step: 1,
      title: 'Discover Interests',
      icon: Sparkles,
      description:
        'Explore engineering domains, evaluate personal strengths, and select a target career trajectory.',
      recommendedActions: [
        'Complete the 5-step Student Career Assessment',
        'Review industry role match benchmarks and compensation expectations',
        'Define a realistic placement preparation timeline (e.g. 6 Months)',
      ],
      successCriteria: 'Clear target career role and placement timeline established.',
      status: 'completed',
      badgeText: 'Completed',
    },
    {
      id: 'build-foundations',
      step: 2,
      title: 'Build Foundations',
      icon: BookOpen,
      description:
        'Master core programming syntax, computational thinking, and clean code principles.',
      recommendedActions: [
        'Practice 50+ fundamental algorithmic exercises in Python, Java, or C++',
        'Learn version control workflows with Git and GitHub',
        'Understand memory management, scoping, and modular design patterns',
      ],
      successCriteria: 'Able to write clean, modular, and error-free code without assistance.',
      status: readiness.skills >= 60 ? 'completed' : 'in-progress',
      badgeText: readiness.skills >= 60 ? 'Completed' : 'In Progress',
    },
    {
      id: 'develop-skills',
      step: 3,
      title: 'Develop Skills',
      icon: Target,
      description:
        'Master core Data Structures, Algorithms (DSA), and Object-Oriented Programming (OOP) paradigms.',
      recommendedActions: [
        'Solve 75+ LeetCode Medium problems covering Trees, Graphs, and Dynamic Programming',
        'Implement fundamental data structures from scratch',
        'Analyze time and space complexity (Big-O notation) for every solution',
      ],
      successCriteria: '80%+ average score on technical coding mock assessments within 30 minutes.',
      status: readiness.skills >= 75 ? 'completed' : 'in-progress',
      badgeText: readiness.skills >= 75 ? 'Completed' : 'In Progress',
    },
    {
      id: 'complete-projects',
      step: 4,
      title: 'Complete Projects',
      icon: Layers,
      description:
        'Architect and deploy production-grade software applications and real-world domain solutions.',
      recommendedActions: [
        'Build 2 full-stack or AI/ML applications with database integrations',
        'Containerize applications with Docker and configure automated CI/CD pipelines',
        'Deploy projects live to cloud platforms (AWS, Vercel) with custom domains',
      ],
      successCriteria:
        '2 verified GitHub repositories with active live URLs and comprehensive architectural READMEs.',
      status: state.formData.academic.projectExperience.includes('3+') ? 'completed' : 'in-progress',
      badgeText: state.formData.academic.projectExperience.includes('3+') ? 'Completed' : 'In Progress',
    },
    {
      id: 'earn-certifications',
      step: 5,
      title: 'Earn Certifications',
      icon: Award,
      description:
        'Validate industry knowledge and cloud architecture competence through recognized credentials.',
      recommendedActions: [
        'Complete cloud certification labs (AWS Solutions Architect, Google Cloud, Azure)',
        'Pass timed practice exams scoring >80%',
        'Publish verified digital credential badges on LinkedIn and your resume',
      ],
      successCriteria: 'At least 1 verified cloud or specialization certification badge.',
      status: readiness.certifications > 0 ? 'completed' : 'upcoming',
      badgeText: readiness.certifications > 0 ? 'Completed' : 'Upcoming',
    },
    {
      id: 'gain-experience',
      step: 6,
      title: 'Gain Practical Experience',
      icon: Users,
      description:
        'Engage in open-source contributions, technical hackathons, and collaborative engineering builds.',
      recommendedActions: [
        'Contribute to 2 open-source software repositories with merged pull requests',
        'Participate in a 24-hour hackathon building cross-functional solutions',
        'Write technical blogs or case studies documenting system architecture decisions',
      ],
      successCriteria: 'Documented real-world collaboration experience with public commit histories.',
      status: 'upcoming',
      badgeText: 'Upcoming',
    },
    {
      id: 'apply-opportunities',
      step: 7,
      title: 'Apply for Opportunities',
      icon: Send,
      description:
        'Strategically apply to campus placement drives, internships, and entry-level engineering roles.',
      recommendedActions: [
        'Tailor ATS resumes using the Google XYZ impact formula',
        'Seek employee and alumni referrals through structured cold outreach',
        'Track 20+ applications actively in the Kanban Internship Tracker',
      ],
      successCriteria: '20+ applications submitted with at least 3 interview or OA callbacks.',
      status: state.internships.length >= 3 ? 'in-progress' : 'upcoming',
      badgeText: state.internships.length >= 3 ? 'In Progress' : 'Upcoming',
    },
    {
      id: 'interview-prep',
      step: 8,
      title: 'Interview Preparation',
      icon: MessageSquare,
      description:
        'Intensive mock interviews covering live coding, system design, and STAR behavioral questions.',
      recommendedActions: [
        'Conduct 5 mock technical and behavioral interviews with AI Mentor Kala',
        'Prepare 5 structured STAR-format stories for leadership and conflict resolution questions',
        'Practice timed whiteboard system design and problem walkthroughs',
      ],
      successCriteria: 'Consistent pass marks on mock behavioral and technical evaluations.',
      status: 'upcoming',
      badgeText: 'Upcoming',
    },
    {
      id: 'career-launch',
      step: 9,
      title: 'Career Launch',
      icon: Trophy,
      description:
        'Evaluate job offers, negotiate compensation, sign placement agreements, and launch your career.',
      recommendedActions: [
        'Compare total compensation (base, bonuses, equity, and benefits)',
        'Review team culture, tech stack growth, and mentorship opportunities',
        'Sign formal offer letter and complete onboarding preparation checklist',
      ],
      successCriteria: 'Signed placement offer letter for target engineering role at target salary.',
      status: 'upcoming',
      badgeText: 'Final Goal',
    },
  ]

  const activeMilestone =
    journeyMilestones.find((m) => m.id === selectedMilestoneId) || journeyMilestones[0]
  const ActiveIcon = activeMilestone.icon

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Career Journey Progression · ${state.formData.goals.targetRole}`}
        description="A 9-stage mentor progression framework guiding you step-by-step from interest discovery to your final placement launch."
      />

      {/* 4 Score Gauges */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {dynamicStats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <GlassCard className="flex items-center gap-4 p-5" hover={false}>
              <ProgressRing value={s.value} size={70} strokeWidth={7} showValue={false} />
              <div>
                <p className="text-2xl font-bold text-foreground">{s.value}%</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* 9-Stage Linear Progression Stepper Grid */}
      <GlassCard className="p-6 md:p-8 space-y-6" hover={false}>
        <div className="flex items-center justify-between pb-4 border-b border-border/50">
          <div>
            <h3 className="font-display font-semibold text-lg flex items-center gap-2">
              <Rocket className="size-5 text-primary" />
              9-Stage Career Progression Framework
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Click any stage to inspect mentor guidance, recommended actions, and success criteria
            </p>
          </div>
          <Badge variant="purple" className="text-xs">
            {journeyMilestones.filter((m) => m.status === 'completed').length} of 9 Completed
          </Badge>
        </div>

        {/* Milestone Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-2.5">
          {journeyMilestones.map((m) => {
            const Icon = m.icon
            const isSelected = m.id === selectedMilestoneId
            const isDone = m.status === 'completed'
            const isInProgress = m.status === 'in-progress'

            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setSelectedMilestoneId(m.id)}
                className={cn(
                  'p-3 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between h-24 group',
                  isSelected
                    ? 'border-primary gradient-brand text-white shadow-glow'
                    : isDone
                      ? 'border-success/40 bg-success/10 text-foreground'
                      : isInProgress
                        ? 'border-primary/50 bg-card text-foreground'
                        : 'border-border/60 bg-card/40 text-muted-foreground hover:text-foreground',
                )}
              >
                <div className="flex items-center justify-between w-full">
                  <span
                    className={cn(
                      'size-6 rounded-lg flex items-center justify-center text-xs font-bold',
                      isSelected ? 'bg-white/20 text-white' : 'bg-muted text-foreground',
                    )}
                  >
                    <Icon className="size-3" />
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-wider font-mono">
                    0{m.step}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-[11px] leading-tight line-clamp-1">{m.title}</p>
                  <span
                    className={cn(
                      'text-[9px] font-semibold mt-0.5 inline-block',
                      isSelected
                        ? 'text-white/90'
                        : isDone
                          ? 'text-success'
                          : isInProgress
                            ? 'text-primary'
                            : 'text-muted-foreground',
                    )}
                  >
                    {isDone ? '✓ Done' : isInProgress ? '● Active' : '○ Pending'}
                  </span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Selected Milestone Detailed Breakdown Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMilestone.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="p-6 rounded-2xl bg-card/60 border border-border/60 space-y-5 mt-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/50">
              <div className="flex items-center gap-3">
                <span className="size-11 rounded-2xl gradient-brand text-white flex items-center justify-center shadow-glow shrink-0">
                  <ActiveIcon className="size-5" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-primary uppercase tracking-wider">
                      Stage 0{activeMilestone.step}
                    </span>
                    <Badge
                      variant={
                        activeMilestone.status === 'completed'
                          ? 'success'
                          : activeMilestone.status === 'in-progress'
                            ? 'purple'
                            : 'secondary'
                      }
                    >
                      {activeMilestone.badgeText}
                    </Badge>
                  </div>
                  <h4 className="font-display text-lg sm:text-xl font-bold mt-0.5 text-foreground">
                    {activeMilestone.title}
                  </h4>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  nativeButton={false}
                  className="gradient-brand text-white text-xs px-4 shadow-glow"
                  render={<Link href="/dashboard/roadmap" />}
                >
                  View Learning Roadmap
                  <ArrowRight className="size-3 ml-1" />
                </Button>
              </div>
            </div>

            {/* Description & Objective */}
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                Stage Overview:
              </p>
              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                {activeMilestone.description}
              </p>
            </div>

            {/* Recommended Actions */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="size-3.5" /> Recommended Actions:
              </p>
              <div className="grid gap-2 sm:grid-cols-3">
                {activeMilestone.recommendedActions.map((act, idx) => (
                  <div
                    key={act}
                    className="p-3 rounded-xl bg-card border border-border/50 space-y-1"
                  >
                    <span className="text-[10px] font-bold text-primary font-mono block">
                      Action 0{idx + 1}
                    </span>
                    <p className="text-xs text-foreground/90 leading-snug">{act}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Success Criteria */}
            <div className="p-4 rounded-xl bg-success/10 border border-success/30 space-y-1">
              <p className="text-xs font-bold text-success flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5" /> Verified Success Criteria:
              </p>
              <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                {activeMilestone.successCriteria}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </GlassCard>
    </div>
  )
}
