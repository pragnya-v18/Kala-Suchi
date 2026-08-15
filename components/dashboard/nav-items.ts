import {
  LayoutDashboard,
  ClipboardList,
  Sparkles,
  Target,
  Route,
  Award,
  Briefcase,
  ListChecks,
  Milestone,
  Bot,
  BarChart3,
  Bell,
  Zap,
  type LucideIcon,
} from 'lucide-react'

export type NavItem = {
  label: string
  href: string
  icon: LucideIcon
  badge?: number
}

export const navGroups: { title: string; items: NavItem[] }[] = [
  {
    title: 'Overview',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { label: 'AI Assessment', href: '/dashboard/assessment', icon: ClipboardList },
      { label: 'AI Recommendations', href: '/dashboard/recommendations', icon: Sparkles },
    ],
  },
  {
    title: 'Growth & Preparation',
    items: [
      { label: 'Placement Accelerator', href: '/dashboard/accelerator', icon: Zap },
      { label: 'Skill Gap Analysis', href: '/dashboard/skill-gap', icon: Target },
      { label: 'Learning Roadmap', href: '/dashboard/roadmap', icon: Route },
      { label: 'Certifications', href: '/dashboard/certifications', icon: Award },
    ],
  },
  {
    title: 'Execution & Pipeline',
    items: [
      { label: 'Internship Tracker', href: '/dashboard/internships', icon: Briefcase },
      { label: 'Tasks & Goals', href: '/dashboard/tasks', icon: ListChecks },
      { label: 'Career Journey', href: '/dashboard/journey', icon: Milestone },
    ],
  },
  {
    title: 'Insights',
    items: [
      { label: 'AI Mentor', href: '/dashboard/mentor', icon: Bot },
      { label: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
      { label: 'Notifications', href: '/dashboard/notifications', icon: Bell },
    ],
  },
]

export const allNavItems = navGroups.flatMap((g) => g.items)
