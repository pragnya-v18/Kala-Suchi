'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bot,
  Send,
  User,
  Sparkles,
  ArrowRight,
  BrainCircuit,
  FileText,
  Calendar,
  Award,
} from 'lucide-react'
import Link from 'next/link'
import { GlassCard } from '@/components/glass-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { aiMentorPrompts, getAiMentorReply } from '@/lib/data'
import { cn } from '@/lib/utils'

type Message = {
  id: string
  from: 'ai' | 'user'
  text: string
  time?: string
}

const promptIconMap: Record<string, React.ElementType> = {
  BrainCircuit,
  FileText,
  Calendar,
  Award,
}

const initialMessages: Message[] = [
  {
    id: 'm1',
    from: 'ai',
    text: "Hello! I'm Kala, your 24/7 AI Career Mentor. Ask me anything about career matching, closing your skill gaps, technical interview prep, or reviewing your resume.",
    time: 'Just now',
  },
]

export function AiMentorPreview() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [inputVal, setInputVal] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatScrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    chatScrollRef.current?.scrollTo({
      top: chatScrollRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages, isTyping])

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputVal
    if (!text.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      from: 'user',
      text: text.trim(),
      time: 'Just now',
    }

    setMessages((prev) => [...prev, userMessage])
    setInputVal('')
    setIsTyping(true)

    setTimeout(() => {
      setIsTyping(false)
      const aiReply: Message = {
        id: (Date.now() + 1).toString(),
        from: 'ai',
        text: getAiMentorReply(text),
        time: 'Just now',
      }
      setMessages((prev) => [...prev, aiReply])
    }, 850)
  }

  return (
    <section id="mentor" className="scroll-mt-24 px-4 py-16 md:py-24">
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
            <Bot className="size-3.5 text-brand-cyan" />
            24/7 AI Career Mentor
          </Badge>
          <h2 className="font-display text-3xl font-bold tracking-tight text-balance md:text-4xl">
            Live AI Career Coaching Tailored to Your Goals
          </h2>
          <p className="mt-3 text-muted-foreground text-pretty">
            Experience instant, high-yield mentorship. Click any prompt below to get tailored
            advice on becoming an AI Engineer, resume audits, study plans, or top certifications.
          </p>
        </motion.div>

        {/* Live Chat Showcase */}
        <div className="mt-12 max-w-4xl mx-auto">
          <GlassCard className="p-0 overflow-hidden shadow-2xl border-border/80" hover={false}>
            {/* Header */}
            <div className="p-4 md:px-6 bg-card/80 border-b border-border/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <motion.div
                  animate={{ boxShadow: ['0 0 0 0 rgba(139,92,246,0.4)', '0 0 0 8px rgba(139,92,246,0)'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="size-10 rounded-2xl gradient-brand flex items-center justify-center text-white shadow-glow"
                >
                  <Bot className="size-5" />
                </motion.div>
                <div>
                  <h3 className="font-display font-semibold text-sm">Kala · AI Career Mentor</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-success animate-pulse" />
                    Online & Ready to Guide You
                  </p>
                </div>
              </div>

              <Badge variant="cyan" className="hidden sm:inline-flex">
                Powered by Career Engine
              </Badge>
            </div>

            {/* Prompt Buttons Grid */}
            <div className="p-3.5 bg-muted/40 border-b border-border/40">
              <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Click a suggested prompt:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {aiMentorPrompts.map((p) => {
                  const PromptIcon = promptIconMap[p.icon] || Sparkles
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSend(p.prompt)}
                      className="flex items-center gap-2 p-2.5 rounded-xl text-left text-xs font-medium bg-card/80 border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/60 hover:bg-card transition-all"
                    >
                      <span className="size-6 rounded-lg gradient-brand text-white flex items-center justify-center shrink-0">
                        <PromptIcon className="size-3.5" />
                      </span>
                      <span className="font-semibold text-foreground truncate">{p.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Chat Container */}
            <div
              ref={chatScrollRef}
              className="h-[380px] p-4 md:p-6 overflow-y-auto space-y-4 bg-background/30"
            >
              <AnimatePresence initial={false}>
                {messages.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className={cn(
                      'flex items-start gap-3 max-w-[90%]',
                      m.from === 'user' ? 'ml-auto flex-row-reverse' : '',
                    )}
                  >
                    <div
                      className={cn(
                        'size-8 rounded-xl shrink-0 flex items-center justify-center text-xs font-bold',
                        m.from === 'ai'
                          ? 'gradient-brand text-white shadow-sm'
                          : 'bg-secondary text-secondary-foreground',
                      )}
                    >
                      {m.from === 'ai' ? <Bot className="size-4" /> : <User className="size-4" />}
                    </div>

                    <div
                      className={cn(
                        'p-4 rounded-3xl text-xs sm:text-sm leading-relaxed whitespace-pre-line',
                        m.from === 'ai'
                          ? 'glass-strong border-border/60 text-foreground rounded-tl-sm shadow-sm'
                          : 'gradient-brand text-white font-medium rounded-tr-sm shadow-sm',
                      )}
                    >
                      {m.text}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-3"
                >
                  <div className="size-8 rounded-xl gradient-brand text-white flex items-center justify-center">
                    <Bot className="size-4" />
                  </div>
                  <div className="glass px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1.5">
                    <span className="size-2 rounded-full bg-primary/70 animate-bounce [animation-delay:-0.3s]" />
                    <span className="size-2 rounded-full bg-primary/70 animate-bounce [animation-delay:-0.15s]" />
                    <span className="size-2 rounded-full bg-primary/70 animate-bounce" />
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="p-3 md:p-4 bg-card/80 border-t border-border/50 flex items-center gap-2"
            >
              <Input
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Ask Kala about career paths, resume feedback, interview coaching..."
                className="h-11 text-xs sm:text-sm bg-background/60"
              />
              <Button
                type="submit"
                size="icon"
                className="size-11 gradient-brand text-white shrink-0 rounded-2xl shadow-glow"
              >
                <Send className="size-4" />
              </Button>
            </form>
          </GlassCard>

          {/* Footer Callout */}
          <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <p className="text-xs text-muted-foreground">
              Always in context with your verified student roadmap, skill deltas, and pending tasks.
            </p>
            <Button
              size="sm"
              variant="outline"
              nativeButton={false}
              className="shrink-0"
              render={<Link href="/dashboard/mentor" />}
            >
              Open Full AI Mentor Suite
              <ArrowRight className="size-3.5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
