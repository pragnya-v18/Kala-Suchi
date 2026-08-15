'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Building2,
  Sparkles,
  ArrowRight,
  Target,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Briefcase,
  FileText,
  Lock,
  Layers,
  Zap,
  TrendingUp,
  Cpu,
  Bot,
  Plus,
} from 'lucide-react'
import Link from 'next/link'
import { PageHeader } from '@/components/dashboard/page-header'
import { GlassCard } from '@/components/glass-card'
import { ProgressRing } from '@/components/progress-ring'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCareer } from '@/lib/career-store'
import { cn } from '@/lib/utils'

const popularCompanies = [
  'Qualcomm',
  'Texas Instruments',
  'Nvidia',
  'Google',
  'Microsoft',
  'Bosch',
  'L&T Technology',
  'Biocon',
  'Pfizer',
  'ISRO',
  'Tata Consultancy Services',
  'Amazon',
]

export default function PlacementAcceleratorPage() {
  const { state, analyzeCompanyPrep } = useCareer()

  const [company, setCompany] = useState(state.accelerator.targetCompany || '')
  const [jobDescription, setJobDescription] = useState(state.accelerator.jobDescription || '')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analyzed, setAnalyzed] = useState(Boolean(state.accelerator.targetCompany))

  if (!state.assessmentCompleted || !state.formData) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Placement Accelerator"
          description="Complete your Career Assessment to unlock customized company-specific preparation and job description matching."
        />
        <GlassCard className="p-8 text-center max-w-xl mx-auto space-y-4" hover={false}>
          <div className="size-14 rounded-2xl bg-muted/80 flex items-center justify-center mx-auto text-muted-foreground">
            <Lock className="size-7" />
          </div>
          <h3 className="text-lg font-bold">Placement Accelerator Locked</h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Your assessed domain and competencies are required to generate company readiness benchmarks.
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

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault()
    if (!company.trim()) return

    setIsAnalyzing(true)
    setTimeout(() => {
      analyzeCompanyPrep(company.trim(), jobDescription.trim())
      setIsAnalyzing(false)
      setAnalyzed(true)
    }, 1200)
  }

  const accelerator = state.accelerator
  const domain = state.formData.interests.primaryDomain

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <PageHeader
        title="Placement Accelerator · Company & Role Preparation"
        description={`Target specific company hiring bars in ${domain} with role-tailored skill sequencing and interview plans.`}
        action={
          <Badge variant="purple" className="px-3 py-1 text-xs">
            {state.userMode}
          </Badge>
        }
      />

      {/* Target Company & Job Description Input */}
      <GlassCard className="p-6 md:p-7 space-y-5" hover={false}>
        <div className="flex items-center justify-between pb-3 border-b border-border/50">
          <div className="flex items-center gap-2">
            <span className="size-9 rounded-xl gradient-brand text-white flex items-center justify-center shadow-sm">
              <Building2 className="size-4.5" />
            </span>
            <div>
              <h3 className="font-display font-semibold text-base">Select Target Company & Role</h3>
              <p className="text-xs text-muted-foreground">
                Paste job description or select high-growth recruiters in {domain}
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleAnalyze} className="space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Target Company Name *</label>
            <Input
              placeholder="e.g. Qualcomm, Texas Instruments, Nvidia, Google, Biocon, L&T..."
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="h-11 bg-card/60"
              required
            />
            {/* Quick company pills */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <span className="text-[11px] text-muted-foreground py-1">Quick Select:</span>
              {popularCompanies.slice(0, 7).map((comp) => (
                <button
                  key={comp}
                  type="button"
                  onClick={() => setCompany(comp)}
                  className={cn(
                    'px-2.5 py-1 rounded-lg text-xs border transition-all',
                    company === comp
                      ? 'border-primary gradient-brand text-white font-semibold'
                      : 'border-border/60 bg-card/40 text-muted-foreground hover:text-foreground',
                  )}
                >
                  {comp}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">
              Paste Job Description / Requirements (Optional)
            </label>
            <textarea
              placeholder="Paste job description text, required skills, or responsibilities from LinkedIn/Naukri..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              rows={3}
              className="w-full rounded-2xl border border-border bg-card/60 p-3 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="flex justify-end pt-1">
            <Button
              type="submit"
              size="sm"
              disabled={isAnalyzing || !company.trim()}
              className="gradient-brand text-white text-xs px-6 h-10 shadow-glow font-bold"
            >
              {isAnalyzing ? 'Analyzing Company Hiring Bar...' : 'Run Company Placement Analysis'}
              <Sparkles className="size-3.5 ml-1.5" />
            </Button>
          </div>
        </form>
      </GlassCard>

      {/* Generated Company Readiness & Preparation Roadmap */}
      {analyzed && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-6"
        >
          {/* Top Company Readiness Metric */}
          <GlassCard className="p-6 md:p-8" hover={false}>
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-border/50">
              <div className="space-y-2 text-center sm:text-left">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <Badge variant="cyan">Target Recruiter</Badge>
                  <span className="text-xs text-muted-foreground">Domain: {domain}</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  {accelerator.targetCompany || company} Preparation Bar
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
                  Evaluated against hiring requirements for {state.formData.goals.targetRole}.
                </p>
              </div>

              <div className="shrink-0 flex items-center gap-4 p-4 rounded-2xl bg-card/60 border border-border/40">
                <ProgressRing
                  value={accelerator.companyReadiness || 78}
                  sublabel="Match"
                  size={100}
                  strokeWidth={9}
                  gradientId="company-readiness-ring"
                />
                <div className="text-left">
                  <p className="text-[11px] text-muted-foreground uppercase font-semibold">
                    Company Readiness
                  </p>
                  <p className="font-display text-xl font-bold text-gradient-brand">
                    {accelerator.companyReadiness || 78}%
                  </p>
                  <span className="text-[11px] text-success font-medium">Eligible for Screening</span>
                </div>
              </div>
            </div>

            {/* Preparation Order & Missing Skills Grid */}
            <div className="grid gap-6 md:grid-cols-12 pt-6">
              {/* Left Column: Recommended Preparation Order */}
              <div className="md:col-span-7 space-y-4">
                <p className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1.5">
                  <Zap className="size-3.5" /> Recommended Preparation Sequence:
                </p>
                <div className="space-y-2.5">
                  {accelerator.recommendedOrder.map((stepName, idx) => (
                    <div
                      key={stepName}
                      className="p-3.5 rounded-2xl bg-card/40 border border-border/50 flex items-center justify-between gap-3 text-xs sm:text-sm"
                    >
                      <div className="flex items-center gap-3">
                        <span className="size-6 rounded-lg gradient-brand text-white text-[11px] font-bold flex items-center justify-center font-mono">
                          0{idx + 1}
                        </span>
                        <span className="font-semibold text-foreground">{stepName}</span>
                      </div>
                      <span className="text-[10px] text-muted-foreground font-semibold uppercase">
                        {idx === 0 ? 'Priority Focus' : `Phase ${idx + 1}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: Missing Skills & Interview Plan */}
              <div className="md:col-span-5 space-y-4">
                {/* Missing Skills */}
                <div className="p-4 rounded-2xl bg-destructive/10 border border-destructive/20 space-y-2">
                  <p className="text-xs font-bold text-destructive flex items-center gap-1.5">
                    <AlertTriangle className="size-3.5" /> Key Skill Deficits Identified:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {accelerator.missingSkills.map((sk) => (
                      <span
                        key={sk}
                        className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-background/60 border border-destructive/30 text-foreground"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Interview Prep Plan */}
                <div className="p-4 rounded-2xl bg-card/60 border border-border/50 space-y-2.5">
                  <p className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Target className="size-3.5 text-primary" /> 3-Step Interview Action Plan:
                  </p>
                  <ul className="space-y-2 text-xs text-muted-foreground">
                    {accelerator.interviewPrepPlan.map((planItem, idx) => (
                      <li key={planItem} className="flex items-start gap-2">
                        <CheckCircle2 className="size-3.5 text-success shrink-0 mt-0.5" />
                        <span>{planItem}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  size="sm"
                  nativeButton={false}
                  className="w-full gradient-brand text-white shadow-glow text-xs h-10 font-bold"
                  render={<Link href="/dashboard/roadmap" />}
                >
                  View Tailored Placement Roadmap
                  <ArrowRight className="size-3.5 ml-1.5" />
                </Button>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      )}

      {/* Empty State before analysis */}
      {!analyzed && (
        <GlassCard className="p-10 text-center space-y-3" hover={false}>
          <div className="size-12 rounded-2xl bg-muted flex items-center justify-center mx-auto text-muted-foreground">
            <Building2 className="size-6" />
          </div>
          <h4 className="font-display font-semibold text-base">No Target Company Selected</h4>
          <p className="text-xs text-muted-foreground max-w-md mx-auto">
            Select or enter your dream company above to analyze their exact hiring bar and generate your tailored preparation order.
          </p>
        </GlassCard>
      )}
    </div>
  )
}
