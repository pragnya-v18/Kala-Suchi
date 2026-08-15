'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Search, Bell } from 'lucide-react'
import { SidebarContent } from '@/components/dashboard/sidebar'
import { ThemeToggle } from '@/components/theme-toggle'
import { allNavItems } from '@/components/dashboard/nav-items'
import { useCareer } from '@/lib/career-store'

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { state, notifications } = useCareer()
  const [mobileOpen, setMobileOpen] = useState(false)
  const current = allNavItems.find((i) =>
    i.href === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(i.href),
  )

  const initials = state.formData?.personal.avatarInitials || 'ST'
  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-sidebar-border bg-sidebar lg:block">
        <SidebarContent />
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="fixed inset-y-0 left-0 z-50 w-72 border-r border-sidebar-border bg-sidebar lg:hidden"
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="absolute top-4 right-4 grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-sidebar-accent"
              >
                <X className="size-4" />
              </button>
              <SidebarContent onNavigate={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-72">
        {/* Topbar */}
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-xl md:px-6">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="grid size-9 place-items-center rounded-lg border border-border text-foreground lg:hidden"
          >
            <Menu className="size-4" />
          </button>

          <div className="hidden md:block">
            <h1 className="font-display text-lg font-semibold">
              {current?.label ?? 'Dashboard'}
            </h1>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <div className="relative hidden sm:block">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder="Search..."
                className="h-9 w-48 rounded-full border border-border bg-card/60 pl-9 pr-3 text-sm outline-none transition-all focus:w-64 focus:ring-3 focus:ring-ring/30"
              />
            </div>
            <Link
              href="/dashboard/notifications"
              aria-label="Notifications"
              className="relative grid size-9 place-items-center rounded-full border border-border bg-card/60 text-foreground transition-colors hover:bg-accent"
            >
              <Bell className="size-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-destructive animate-pulse" />
              )}
            </Link>
            <ThemeToggle />
            <span className="grid size-9 place-items-center rounded-full gradient-brand text-sm font-semibold text-white">
              {initials}
            </span>
          </div>
        </header>

        {/* Page content with transitions */}
        <AnimatePresence mode="wait">
          <motion.main
            key={pathname}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-7xl px-4 py-6 md:px-6 md:py-8"
          >
            {children}
          </motion.main>
        </AnimatePresence>
      </div>
    </div>
  )
}
