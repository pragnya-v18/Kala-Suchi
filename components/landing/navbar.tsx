'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/logo'
import { ThemeToggle } from '@/components/theme-toggle'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how' },
  { label: 'Dashboard', href: '/dashboard' },
]

export function Navbar() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
    >
      <div className="glass-strong mx-auto flex max-w-5xl items-center justify-between rounded-2xl px-4 py-2.5 shadow-md">
        <Link href="/" aria-label="Kalasuchi home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-2 sm:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="sm"
            nativeButton={false}
            className="text-xs font-medium"
            render={<Link href="/login" />}
          >
            Login
          </Button>
          <Button
            size="sm"
            nativeButton={false}
            className="gradient-brand text-white text-xs font-semibold shadow-glow px-4"
            render={<Link href="/dashboard/assessment" />}
          >
            Start Assessment
            <ArrowRight className="size-3 ml-1" />
          </Button>
        </div>
      </div>
    </motion.header>
  )
}
