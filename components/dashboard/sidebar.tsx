'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { LogOut, Sparkles, Lock } from 'lucide-react'
import { Logo } from '@/components/logo'
import { Badge } from '@/components/ui/badge'
import { navGroups } from '@/components/dashboard/nav-items'
import { useCareer } from '@/lib/career-store'
import { cn } from '@/lib/utils'

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const { state } = useCareer()

  const displayName = state.formData?.personal.name || 'New Student'
  const displayInitials = state.formData?.personal.avatarInitials || 'ST'
  const displaySubtitle = state.assessmentCompleted
    ? state.formData?.goals.targetRole || 'Assessed Candidate'
    : 'Assessment Pending'

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center px-5">
        <Link href="/dashboard" onClick={onNavigate}>
          <Logo />
        </Link>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
        {navGroups.map((group) => (
          <div key={group.title}>
            <p className="px-3 pb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              {group.title}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const active =
                  item.href === '/dashboard'
                    ? pathname === '/dashboard'
                    : pathname.startsWith(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    className={cn(
                      'relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                      active
                        ? 'text-primary-foreground'
                        : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground',
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="sidebar-active"
                        className="absolute inset-0 -z-10 rounded-xl gradient-brand"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <item.icon className="size-4.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                    {item.badge ? (
                      <Badge
                        variant={active ? 'secondary' : 'default'}
                        className="ml-auto px-1.5 py-0"
                      >
                        {item.badge}
                      </Badge>
                    ) : null}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User Card */}
      <div className="border-t border-sidebar-border p-3">
        <div className="flex items-center gap-3 rounded-xl px-2 py-2">
          <span className="grid size-9 shrink-0 place-items-center rounded-full gradient-brand text-sm font-semibold text-white">
            {displayInitials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{displayName}</p>
            <p className="truncate text-[11px] text-muted-foreground flex items-center gap-1">
              {state.assessmentCompleted ? (
                <span className="size-1.5 rounded-full bg-success inline-block" />
              ) : (
                <Lock className="size-2.5 text-chart-4 inline-block" />
              )}
              {displaySubtitle}
            </p>
          </div>
          <Link
            href="/"
            aria-label="Log out"
            className="grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
          >
            <LogOut className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
