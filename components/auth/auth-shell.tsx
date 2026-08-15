'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { Logo } from '@/components/logo'
import { ThemeToggle } from '@/components/theme-toggle'
import { ParticlesBackground } from '@/components/particles-background'

const highlights = [
  'AI career match in under 5 minutes',
  'Personalized learning roadmaps',
  'Track internships, goals & skills',
  '24/7 AI mentor for interview prep',
]

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left brand panel */}
      <div className="relative hidden overflow-hidden gradient-brand p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <ParticlesBackground count={18} />
        <div className="relative">
          <Link href="/">
            <Logo className="[&_span]:text-white" />
          </Link>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <h2 className="font-display text-4xl font-bold tracking-tight text-balance">
            Your intelligent guide to the right career.
          </h2>
          <p className="mt-4 max-w-md text-white/80 text-pretty">
            Kalasuchi analyzes your strengths and goals to chart a clear,
            personalized path — from first assessment to job-ready.
          </p>
          <ul className="mt-8 space-y-3">
            {highlights.map((h, i) => (
              <motion.li
                key={h}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.12 }}
                className="flex items-center gap-3 text-white/90"
              >
                <CheckCircle2 className="size-5 shrink-0" />
                {h}
              </motion.li>
            ))}
          </ul>
        </motion.div>
        <p className="relative text-sm text-white/60">
          © 2026 Kalasuchi. Built for students.
        </p>
      </div>

      {/* Right form panel */}
      <div className="relative flex items-center justify-center overflow-hidden px-4 py-10">
        <ParticlesBackground count={10} className="lg:hidden" />
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative w-full max-w-md"
        >
          <div className="mb-6 lg:hidden">
            <Link href="/">
              <Logo />
            </Link>
          </div>
          {children}
        </motion.div>
      </div>
    </div>
  )
}
