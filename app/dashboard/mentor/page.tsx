'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bot,
  Send,
  User,
  BrainCircuit,
  Sparkles,
  Zap,
  Target,
  Award,
  HelpCircle,
  Clock,
  ShieldCheck,
  Building2,
} from 'lucide-react'
import { PageHeader } from '@/components/dashboard/page-header'
import { GlassCard } from '@/components/glass-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useCareer } from '@/lib/career-store'

type Msg = { id: string; from: 'ai' | 'user'; text: string }

const defaultSuggestedPrompts = [
  { id: '1', label: 'What should I learn next?', prompt: 'What should I learn next for my domain?' },
  { id: '2', label: 'Am I placement ready?', prompt: 'Am I placement ready for my target role?' },
  { id: '3', label: 'Which certification should I pursue?', prompt: 'Which certification should I pursue for my career path?' },
  { id: '4', label: 'Review my roadmap & milestones', prompt: 'Review my roadmap and next recommended steps.' },
  { id: '5', label: 'How do I prepare for interviews?', prompt: 'How do I prepare for technical and behavioral interviews?' },
]

export default function MentorPage() {
  const { state } = useCareer()
  const studentName = state.formData?.personal.firstName || 'Student'
  const targetRole = state.formData?.goals.targetRole || 'Engineering Specialist'
  const domain = state.formData?.interests.primaryDomain || 'Technical Engineering'
  const semester = state.formData?.personal.semester || '3-1'
  const userMode = state.userMode
  const readiness = state.readiness

  const generateContextualReply = (query: string): string => {
    const q = query.toLowerCase()

    if (q.includes('learn next') || q.includes('next skill') || q.includes('what should i learn')) {
      const nextSkill = state.domainRoadmap.essentialSkills[0] || 'Core Domain Problem Solving'
      const nextAction = state.domainRoadmap.stages[1]?.nextAction.title || 'Advance to next phase'
      return `Based on your ${domain} assessment in ${userMode}:\n\n1. **Immediate Focus**: Master **${nextSkill}**.\n2. **High-Impact Task**: ${nextAction}.\n3. **Why it Matters**: Closing this competency deficit directly raises your readiness from ${readiness.overall}% towards your target bar for ${targetRole}.`
    }

    if (q.includes('placement ready') || q.includes('am i ready') || q.includes('eligib')) {
      if (readiness.overall >= 80) {
        return `🎉 **You are in strong shape!** Your Career Readiness Score is **${readiness.overall}%**.\n\n- **Skills Index**: ${readiness.skills}%\n- **Study Velocity**: ${readiness.goals}%\n- **Project Depth**: ${readiness.projects}%\n\n**Next Priority**: Leverage the Placement Accelerator to analyze target recruiters like Qualcomm, Nvidia, Google, or Texas Instruments and begin active interview sprints!`
      }
      return `📊 **Your Readiness is currently ${readiness.overall}%** (Target: 80%+).\n\nHere is your bridge plan:\n- **Skills**: Add practice in your core domain deficit areas (+${85 - readiness.skills}% gap).\n- **Projects**: Ship at least 1 deployed/verified project with public documentation.\n- **Sprint Pace**: Maintain your target ${state.formData?.goals.weeklyHours || 25} hrs/week study velocity.`
    }

    if (q.includes('certif') || q.includes('credential') || q.includes('exam')) {
      const certs = state.domainRoadmap.recommendedCertifications
      return `🏆 **Recommended Certifications for ${domain}**:\n\n${certs.map((c, i) => `${i + 1}. **${c}**`).join('\n')}\n\n*Why it matters*: Industry certifications pass automated ATS filters and provide verifiable third-party proof of domain proficiency on your resume.`
    }

    if (q.includes('roadmap') || q.includes('steps') || q.includes('milestone')) {
      const currentStage = state.domainRoadmap.stages[1] || state.domainRoadmap.stages[0]
      return `🗺️ **Roadmap Overview for ${targetRole}**:\n\n- **Current Stage**: ${currentStage.title}\n- **Objective**: ${currentStage.objective}\n- **Duration**: ${currentStage.duration}\n- **Expected Deliverable**: ${currentStage.expectedOutcome}\n\nCheck out the **Learning Roadmap** tab to track all 6 milestone checkpoints!`
    }

    if (q.includes('interview') || q.includes('prepare') || q.includes('behavioral')) {
      return `🎯 **Interview Strategy for ${targetRole} (${domain})**:\n\n1. **Technical Problem Solving**: Practice explaining your architecture and trade-offs out loud.\n2. **Behavioral (STAR Method)**: Prepare 5 structured stories: Situation, Task, Action, Result.\n3. **Domain Depth**: Review foundational timing, memory, and design trade-offs.\n\nWould you like me to simulate a mock technical or behavioral interview question right now?`
    }

    return `Hello ${studentName}! I have reviewed your ${domain} profile (Semester ${semester}, ${userMode}). Targeting ${targetRole} with an active readiness score of ${readiness.overall}%.\n\nFeel free to ask about:\n- Step-by-step roadmap milestones\n- Closing specific skill gap deficits\n- Company hiring bars in the Placement Accelerator\n- Reviewing resume impact bullet points`
  }

  const [messages, setMessages] = useState<Msg[]>([
    {
      id: '1',
      from: 'ai',
      text: `Hi ${studentName}! I'm Kala, your 24/7 AI Career Mentor. I'm calibrated to your profile:\n\n• **Domain**: ${domain}\n• **Semester**: ${semester} (${userMode})\n• **Target Goal**: ${targetRole}\n• **Readiness Score**: ${readiness.overall}%\n\nHow can I help you accelerate your career preparation today?`,
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  const send = (text: string) => {
    if (!text.trim()) return
    const userMsg: Msg = { id: crypto.randomUUID(), from: 'user', text: text.trim() }
    setMessages((m) => [...m, userMsg])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), from: 'ai', text: generateContextualReply(text) },
      ])
    }, 700)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="24/7 AI Career Mentor · Kala"
        description={`Context-aware AI mentorship calibrated to your academic position (${semester}), ${userMode}, and ${targetRole} goals.`}
        action={
          <Badge variant="purple" className="px-3 py-1 text-xs">
            <ShieldCheck className="size-3 mr-1 text-success" />
            {userMode}
          </Badge>
        }
      />

      <GlassCard className="flex h-[calc(100vh-14rem)] min-h-[520px] flex-col overflow-hidden p-0 border border-border/80 shadow-2xl">
        {/* Chat header */}
        <div className="flex items-center justify-between border-b border-border/50 p-4 bg-card/80">
          <div className="flex items-center gap-3">
            <div className="gradient-brand flex size-10 items-center justify-center rounded-2xl text-white shadow-glow">
              <Bot className="size-5" />
            </div>
            <div>
              <p className="font-semibold leading-tight text-sm">Kala · Multi-Domain AI Mentor</p>
              <p className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                <span className="size-2 rounded-full bg-success animate-pulse" />
                {state.assessmentCompleted
                  ? `Active Context · ${targetRole} (${readiness.overall}% Readiness)`
                  : 'Assessment Pending · Ready to Coach'}
              </p>
            </div>
          </div>

          <Badge variant="cyan" className="hidden sm:inline-flex text-xs">
            {domain}
          </Badge>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-4 overflow-y-auto p-4 md:p-6 bg-background/30">
          <AnimatePresence initial={false}>
            {messages.map((m) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex items-start gap-3 ${m.from === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`flex size-8 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                    m.from === 'ai' ? 'gradient-brand text-white shadow-sm' : 'bg-muted text-foreground'
                  }`}
                >
                  {m.from === 'ai' ? <Bot className="size-4" /> : <User className="size-4" />}
                </div>
                <div
                  className={`max-w-[85%] rounded-3xl px-4 py-3 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                    m.from === 'ai'
                      ? 'rounded-tl-sm glass-strong text-foreground border border-border/60 shadow-sm'
                      : 'gradient-brand rounded-tr-sm text-white font-medium shadow-sm'
                  }`}
                >
                  {m.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {typing && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3">
              <div className="gradient-brand flex size-8 items-center justify-center rounded-xl text-white">
                <Bot className="size-4" />
              </div>
              <div className="flex gap-1.5 rounded-2xl rounded-tl-sm glass px-4 py-3">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="size-2 rounded-full bg-primary/70"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </div>
            </motion.div>
          )}
          <div ref={endRef} />
        </div>

        {/* Suggested Prompts */}
        <div className="p-3 bg-muted/40 border-t border-border/40">
          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Suggested Mentor Questions:
          </p>
          <div className="flex flex-wrap gap-2">
            {defaultSuggestedPrompts.map((s) => (
              <button
                key={s.id}
                onClick={() => send(s.prompt)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border/60 bg-card/60 text-left text-xs font-medium text-muted-foreground hover:border-primary/60 hover:text-foreground hover:bg-card transition-all"
              >
                <Sparkles className="size-3 text-primary shrink-0" />
                <span>{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className="flex gap-2 p-4 bg-card/80 border-t border-border/50">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing && e.keyCode !== 229) send(input)
            }}
            placeholder="Ask Kala about career strategy, technical mock questions, resume bullets..."
            className="h-11 text-xs sm:text-sm bg-background/60"
          />
          <Button className="gradient-brand text-white shrink-0 size-11 rounded-2xl shadow-glow" onClick={() => send(input)}>
            <Send className="size-4" />
          </Button>
        </div>
      </GlassCard>
    </div>
  )
}
