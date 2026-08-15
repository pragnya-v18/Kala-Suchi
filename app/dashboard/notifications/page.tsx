'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bell,
  Calendar,
  Target,
  Briefcase,
  Sparkles,
  CheckCircle2,
  Clock,
  AlertCircle,
  Trash2,
  ArrowRight,
  Plus,
  Check,
} from 'lucide-react'
import Link from 'next/link'
import { PageHeader } from '@/components/dashboard/page-header'
import { GlassCard } from '@/components/glass-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useCareer, type AppNotification } from '@/lib/career-store'
import { cn } from '@/lib/utils'

export default function NotificationsPage() {
  const { notifications, markNotificationRead, clearAllNotifications } = useCareer()
  const [filter, setFilter] = useState<'all' | 'deadline' | 'goal' | 'internship'>('all')

  const filtered = notifications.filter((n) => (filter === 'all' ? true : n.type === filter))
  const unreadCount = notifications.filter((n) => !n.read).length

  const getIcon = (type: AppNotification['type']) => {
    switch (type) {
      case 'deadline':
        return Calendar
      case 'goal':
        return Target
      case 'internship':
        return Briefcase
      default:
        return Sparkles
    }
  }

  const getRoute = (type: AppNotification['type']) => {
    switch (type) {
      case 'deadline':
        return '/dashboard'
      case 'goal':
        return '/dashboard/tasks'
      case 'internship':
        return '/dashboard/internships'
      default:
        return '/dashboard'
    }
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <PageHeader
        title="Notifications & Alerts"
        description="Stay updated with upcoming deadlines, goal sprint milestones, and internship interview rounds."
        action={
          notifications.length > 0 ? (
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={clearAllNotifications}
                className="text-xs"
              >
                <Check className="size-3.5 mr-1" />
                Mark All as Read
              </Button>
            </div>
          ) : undefined
        }
      />

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 p-1 rounded-2xl bg-card/60 border border-border/50 w-fit">
        {[
          { id: 'all', label: `All (${notifications.length})` },
          { id: 'deadline', label: 'Deadlines' },
          { id: 'internship', label: 'Internships' },
          { id: 'goal', label: 'Goals' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id as any)}
            className={cn(
              'px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all',
              filter === tab.id
                ? 'gradient-brand text-white shadow-sm'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        <AnimatePresence>
          {filtered.map((item) => {
            const Icon = getIcon(item.type)
            const targetRoute = getRoute(item.type)

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <GlassCard
                  className={cn(
                    'p-4 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 group',
                    !item.read
                      ? 'border-primary/40 bg-primary/5'
                      : 'border-border/50 bg-card/40 opacity-90',
                  )}
                  hover={false}
                >
                  <div className="flex items-start sm:items-center gap-3.5 flex-1">
                    <span
                      className={cn(
                        'size-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm',
                        item.urgent
                          ? 'bg-destructive/15 text-destructive'
                          : 'gradient-brand text-white',
                      )}
                    >
                      <Icon className="size-5" />
                    </span>

                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-xs sm:text-sm font-semibold text-foreground">
                          {item.title}
                        </p>
                        {item.urgent && (
                          <Badge variant="destructive" className="text-[10px] px-1.5 py-0">
                            Urgent
                          </Badge>
                        )}
                        {!item.read && (
                          <span className="size-2 rounded-full bg-primary" />
                        )}
                      </div>

                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      nativeButton={false}
                      className="text-xs h-8 px-3"
                      render={<Link href={targetRoute} />}
                    >
                      View
                      <ArrowRight className="size-3 ml-1" />
                    </Button>

                    {!item.read && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => markNotificationRead(item.id)}
                        className="text-xs h-8 px-2 text-muted-foreground hover:text-foreground"
                      >
                        <CheckCircle2 className="size-3.5" />
                      </Button>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            )
          })}
        </AnimatePresence>

        {filtered.length === 0 && (
          <GlassCard className="p-10 text-center space-y-4 max-w-lg mx-auto" hover={false}>
            <div className="size-14 rounded-2xl bg-muted/80 flex items-center justify-center mx-auto text-muted-foreground">
              <Bell className="size-7" />
            </div>
            <h3 className="font-display font-semibold text-base">You&apos;re All Caught Up!</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              No active {filter !== 'all' ? filter : ''} notifications right now. Deadlines, OA
              rounds, and sprint reminders will automatically appear here.
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <Button
                size="sm"
                nativeButton={false}
                className="gradient-brand text-white shadow-glow text-xs px-5"
                render={<Link href="/dashboard" />}
              >
                Back to Dashboard
              </Button>
            </div>
          </GlassCard>
        )}
      </div>
    </div>
  )
}
