'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { getDomainRoadmap, type DomainRoadmapSet } from './domain-roadmaps'

export type UserPersonal = {
  name: string
  firstName: string
  email: string
  university: string
  year: string
  semester: string // e.g. 1-1, 1-2, 2-1, 2-2, 3-1, 3-2, 4-1, 4-2
  avatarInitials: string
}

export type UserAcademic = {
  degree: string
  major: string
  gpa: string
  projectExperience: string
}

export type UserSkills = {
  languages: string[]
  domains: string[]
  ratings: Record<string, number>
  certifications: string[]
}

export type UserInterests = {
  primaryDomain: string
  workStyle: string
  passionNote: string
}

export type UserGoals = {
  targetRole: string
  timeline: string
  weeklyHours: number
  primaryFocus: string
}

export type AssessmentFormData = {
  personal: UserPersonal
  academic: UserAcademic
  skills: UserSkills
  interests: UserInterests
  goals: UserGoals
}

export type CareerReadinessBreakdown = {
  skills: number
  goals: number
  projects: number
  experience: number
  certifications: number
  internships: number
  overall: number
}

export type GeneratedRecommendation = {
  title: string
  match: number
  demand: string
  salary: string
  strengths: string[]
  improvements: string[]
  scope: string
}

export type GeneratedSkillGapItem = {
  skill: string
  current: number
  required: number
  gap: number
  priority: 'High' | 'Medium' | 'Low'
  recommendation: string
}

export type UserInternship = {
  id: string
  company: string
  logoBg: string
  role: string
  stage: 'Saved' | 'Applied' | 'OA' | 'Interview' | 'Offer'
  date: string
  location: string
  stipend: string
  deadline: string
  tags: string[]
}

export type UserTask = {
  id: string
  title: string
  priority: 'high' | 'medium' | 'low'
  category: string
  due: string
  column: 'todo' | 'in-progress' | 'done'
}

export type UserGoalItem = {
  id: string
  title: string
  horizon: 'weekly' | 'monthly' | 'long-term'
  progress: number
  targetDate?: string
}

export type UserAchievement = {
  id: string
  title: string
  desc: string
  badge: string
  date: string
}

export type UserDeadline = {
  id: string
  title: string
  date: string // YYYY-MM-DD or formatted date
  priority: 'high' | 'medium' | 'low'
  category?: string
  notes?: string
  completed: boolean
}

export type AppNotification = {
  id: string
  type: 'deadline' | 'goal' | 'internship' | 'system'
  title: string
  desc: string
  time: string
  read: boolean
  urgent?: boolean
}

export type PlacementAcceleratorState = {
  targetCompany: string
  jobDescription: string
  companyReadiness: number
  missingSkills: string[]
  recommendedOrder: string[]
  interviewPrepPlan: string[]
  placementTimeline: string
}

export type CareerState = {
  assessmentCompleted: boolean
  formData: AssessmentFormData | null
  userMode: 'Skill Development Mode' | 'Placement Ready Mode'
  readiness: CareerReadinessBreakdown
  domainRoadmap: DomainRoadmapSet
  recommendations: GeneratedRecommendation[]
  skillGaps: GeneratedSkillGapItem[]
  missingSkills: string[]
  internships: UserInternship[]
  tasks: UserTask[]
  goals: UserGoalItem[]
  achievements: UserAchievement[]
  deadlines: UserDeadline[]
  readNotificationIds: string[]
  accelerator: PlacementAcceleratorState
}

export function determineUserMode(semester: string): 'Skill Development Mode' | 'Placement Ready Mode' {
  if (['3-2', '4-1', '4-2', 'Final Year', 'Post-Graduate'].includes(semester)) {
    return 'Placement Ready Mode'
  }
  return 'Skill Development Mode'
}

const defaultEmptyState: CareerState = {
  assessmentCompleted: false,
  formData: null,
  userMode: 'Skill Development Mode',
  readiness: {
    skills: 0,
    goals: 0,
    projects: 0,
    experience: 0,
    certifications: 0,
    internships: 0,
    overall: 0,
  },
  domainRoadmap: getDomainRoadmap('software'),
  recommendations: [],
  skillGaps: [],
  missingSkills: [],
  internships: [],
  tasks: [],
  goals: [],
  achievements: [],
  deadlines: [],
  readNotificationIds: [],
  accelerator: {
    targetCompany: '',
    jobDescription: '',
    companyReadiness: 0,
    missingSkills: [],
    recommendedOrder: [],
    interviewPrepPlan: [],
    placementTimeline: '6 Months',
  },
}

/**
 * Dynamic calculation engine strictly using actual user inputs.
 */
export function calculateStrictReadiness(
  skillsRatings: Record<string, number>,
  certificationsList: string[],
  userGoalsList: UserGoalItem[],
  userInternshipsList: UserInternship[],
  weeklyHoursTarget?: number,
  projectExperience?: string,
): CareerReadinessBreakdown {
  const ratings = Object.values(skillsRatings)
  const skillsScore =
    ratings.length > 0 ? Math.round(ratings.reduce((a, b) => a + b, 0) / ratings.length) : 0

  const validCerts = (certificationsList || []).filter((c) => c && !c.toLowerCase().includes('none'))
  const certScore = Math.min(100, validCerts.length * 35)

  let goalsScore = 0
  if (userGoalsList.length > 0) {
    goalsScore = Math.round(
      userGoalsList.reduce((acc, g) => acc + g.progress, 0) / userGoalsList.length,
    )
  } else if (weeklyHoursTarget && weeklyHoursTarget > 0) {
    goalsScore = Math.min(100, Math.round((weeklyHoursTarget / 40) * 100))
  }

  let projectsScore = 50
  if (projectExperience) {
    if (projectExperience.includes('Advanced')) projectsScore = 95
    else if (projectExperience.includes('3+')) projectsScore = 80
    else if (projectExperience.includes('1-2')) projectsScore = 65
    else projectsScore = 40
  }

  let internshipsScore = 0
  if (userInternshipsList.length > 0) {
    const stageWeights: Record<string, number> = {
      Saved: 20,
      Applied: 40,
      OA: 60,
      Interview: 80,
      Offer: 100,
    }
    const totalWeighted = userInternshipsList.reduce(
      (acc, item) => acc + (stageWeights[item.stage] || 30),
      0,
    )
    internshipsScore = Math.min(100, Math.round(totalWeighted / userInternshipsList.length))
  }

  const experienceScore = Math.round((projectsScore + internshipsScore) / (internshipsScore > 0 ? 2 : 1.5))

  // Transparent weighted composite
  let totalWeight = 0
  let weightedSum = 0

  if (ratings.length > 0) {
    weightedSum += skillsScore * 0.40
    totalWeight += 0.40
  }
  if (goalsScore > 0) {
    weightedSum += goalsScore * 0.25
    totalWeight += 0.25
  }
  if (projectsScore > 0) {
    weightedSum += projectsScore * 0.20
    totalWeight += 0.20
  }
  if (experienceScore > 0) {
    weightedSum += experienceScore * 0.15
    totalWeight += 0.15
  }

  const overall = totalWeight > 0 ? Math.round(weightedSum / totalWeight) : skillsScore

  return {
    skills: skillsScore,
    goals: goalsScore,
    projects: projectsScore,
    experience: experienceScore,
    certifications: certScore,
    internships: internshipsScore,
    overall,
  }
}

export function generateDynamicCareerData(data: AssessmentFormData): CareerState {
  const readiness = calculateStrictReadiness(
    data.skills.ratings,
    data.skills.certifications,
    [],
    [],
    data.goals.weeklyHours,
    data.academic.projectExperience,
  )

  const domainRoadmap = getDomainRoadmap(data.interests.primaryDomain || data.goals.targetRole)
  const userMode = determineUserMode(data.personal.semester)

  const skillGaps: GeneratedSkillGapItem[] = Object.entries(data.skills.ratings).map(([skill, current]) => {
    const required = 85
    const gap = Math.max(0, required - current)
    return {
      skill,
      current,
      required,
      gap,
      priority: gap >= 25 ? 'High' : gap >= 10 ? 'Medium' : 'Low',
      recommendation:
        gap >= 25
          ? `Complete dedicated project to close the competency gap in ${skill}.`
          : gap >= 10
            ? `Review best practices and challenges for ${skill}.`
            : `Maintain active practice in ${skill}.`,
    }
  })

  const targetRole = data.goals.targetRole || domainRoadmap.defaultRole

  const recommendations: GeneratedRecommendation[] = [
    {
      title: targetRole,
      match: Math.min(96, Math.max(70, readiness.overall + 10)),
      demand: 'High',
      salary: '$110k - $165k',
      strengths: [data.skills.languages[0] || 'Core Domain Competencies', 'Assessed Foundations'],
      improvements: skillGaps.filter((s) => s.priority === 'High').map((s) => s.skill).slice(0, 3),
      scope: `Directly tailored to your selected path in ${data.interests.primaryDomain}.`,
    },
    {
      title: `${data.interests.primaryDomain.split(' ')[0]} Systems Specialist`,
      match: Math.min(92, Math.max(65, readiness.overall + 5)),
      demand: 'High',
      salary: '$100k - $145k',
      strengths: ['Domain Passion', 'Applied Problem Solving'],
      improvements: skillGaps.filter((s) => s.priority !== 'Low').map((s) => s.skill).slice(0, 2),
      scope: `Complementary specialization aligned with your academic background.`,
    },
  ]

  const missingSkills = skillGaps
    .filter((s) => s.gap >= 15)
    .map((s) => `Advanced ${s.skill}`)

  return {
    assessmentCompleted: true,
    formData: data,
    userMode,
    readiness,
    domainRoadmap,
    recommendations,
    skillGaps,
    missingSkills: missingSkills.length > 0 ? missingSkills : domainRoadmap.essentialSkills.slice(0, 3),
    internships: [],
    tasks: [],
    goals: [],
    achievements: [],
    deadlines: [],
    readNotificationIds: [],
    accelerator: {
      targetCompany: '',
      jobDescription: '',
      companyReadiness: Math.min(92, Math.max(65, readiness.overall + 4)),
      missingSkills: domainRoadmap.essentialSkills.slice(0, 3),
      recommendedOrder: domainRoadmap.preparationOrder,
      interviewPrepPlan: [
        'Review Core Domain Foundations & Architecture Trade-offs',
        'Solve 15 Live Problem-Solving Scenarios',
        'Prepare 5 Impactful STAR Stories for Behavioral Rounds',
      ],
      placementTimeline: data.goals.timeline || '6 Months',
    },
  }
}

type CareerContextType = {
  state: CareerState
  completeAssessment: (data: AssessmentFormData) => void
  resetAssessment: () => void
  // Skills CRUD
  addCustomSkill: (skillName: string, rating: number) => void
  editSkill: (oldName: string, newName: string, rating: number) => void
  deleteSkill: (skillName: string) => void
  // Goals CRUD
  addGoal: (title: string, horizon: 'weekly' | 'monthly' | 'long-term', progress?: number, targetDate?: string) => void
  editGoal: (id: string, updates: Partial<UserGoalItem>) => void
  deleteGoal: (id: string) => void
  updateGoalProgress: (id: string, progress: number) => void
  // Tasks CRUD
  addTask: (title: string, priority: 'high' | 'medium' | 'low', category: string, due: string, column?: 'todo' | 'in-progress' | 'done') => void
  editTask: (id: string, updates: Partial<UserTask>) => void
  deleteTask: (id: string) => void
  moveTask: (id: string, column: 'todo' | 'in-progress' | 'done') => void
  // Achievements CRUD
  addAchievement: (title: string, desc: string, badge?: string) => void
  editAchievement: (id: string, updates: Partial<UserAchievement>) => void
  deleteAchievement: (id: string) => void
  // Internships CRUD
  addInternship: (job: Omit<UserInternship, 'id'>) => void
  editInternship: (id: string, updates: Partial<UserInternship>) => void
  deleteInternship: (id: string) => void
  moveInternship: (id: string, nextStage: 'Saved' | 'Applied' | 'OA' | 'Interview' | 'Offer') => void
  // Deadlines CRUD
  addDeadline: (deadline: Omit<UserDeadline, 'id' | 'completed'>) => void
  editDeadline: (id: string, updates: Partial<UserDeadline>) => void
  deleteDeadline: (id: string) => void
  toggleDeadline: (id: string) => void
  // Placement Accelerator
  analyzeCompanyPrep: (company: string, jd: string) => void
  // Notifications helpers
  notifications: AppNotification[]
  markNotificationRead: (id: string) => void
  clearAllNotifications: () => void
}

const CareerContext = createContext<CareerContextType | null>(null)

const STORAGE_KEY = 'kalasuchi_user_career_state_v4'

export function CareerProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CareerState>(defaultEmptyState)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (parsed && typeof parsed === 'object') {
          setState({
            ...defaultEmptyState,
            ...parsed,
            deadlines: parsed.deadlines || [],
            readNotificationIds: parsed.readNotificationIds || [],
            accelerator: parsed.accelerator || defaultEmptyState.accelerator,
          })
        }
      }
    } catch {
      // ignore
    }
    setHydrated(true)
  }, [])

  const saveState = (newState: CareerState) => {
    setState(newState)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newState))
    } catch {
      // ignore
    }
  }

  const completeAssessment = (data: AssessmentFormData) => {
    const generated = generateDynamicCareerData(data)
    saveState(generated)
  }

  const resetAssessment = () => {
    saveState(defaultEmptyState)
  }

  const recomputeState = (base: CareerState): CareerState => {
    if (!base.formData) return base
    const readiness = calculateStrictReadiness(
      base.formData.skills.ratings,
      base.formData.skills.certifications,
      base.goals,
      base.internships,
      base.formData.goals.weeklyHours,
      base.formData.academic.projectExperience,
    )
    const userMode = determineUserMode(base.formData.personal.semester)
    const domainRoadmap = getDomainRoadmap(base.formData.interests.primaryDomain)
    return { ...base, readiness, userMode, domainRoadmap }
  }

  // Skills CRUD
  const addCustomSkill = (skillName: string, rating: number) => {
    if (!skillName.trim()) return
    setState((prev) => {
      if (!prev.formData) return prev
      const updatedRatings = { ...prev.formData.skills.ratings, [skillName.trim()]: rating }
      const updatedSkillGaps: GeneratedSkillGapItem[] = Object.entries(updatedRatings).map(([s, current]) => ({
        skill: s,
        current,
        required: 85,
        gap: Math.max(0, 85 - current),
        priority: 85 - current >= 25 ? 'High' : 85 - current >= 10 ? 'Medium' : 'Low',
        recommendation: `Target key competencies in ${s}.`,
      }))
      const updatedData: AssessmentFormData = {
        ...prev.formData,
        skills: {
          ...prev.formData.skills,
          ratings: updatedRatings,
        },
      }
      const nextState = recomputeState({
        ...prev,
        formData: updatedData,
        skillGaps: updatedSkillGaps,
      })
      saveState(nextState)
      return nextState
    })
  }

  const editSkill = (oldName: string, newName: string, rating: number) => {
    setState((prev) => {
      if (!prev.formData) return prev
      const updatedRatings = { ...prev.formData.skills.ratings }
      if (oldName !== newName) {
        delete updatedRatings[oldName]
      }
      updatedRatings[newName.trim()] = rating
      const updatedSkillGaps: GeneratedSkillGapItem[] = Object.entries(updatedRatings).map(([s, current]) => ({
        skill: s,
        current,
        required: 85,
        gap: Math.max(0, 85 - current),
        priority: 85 - current >= 25 ? 'High' : 85 - current >= 10 ? 'Medium' : 'Low',
        recommendation: `Target key competencies in ${s}.`,
      }))
      const updatedData: AssessmentFormData = {
        ...prev.formData,
        skills: {
          ...prev.formData.skills,
          ratings: updatedRatings,
        },
      }
      const nextState = recomputeState({
        ...prev,
        formData: updatedData,
        skillGaps: updatedSkillGaps,
      })
      saveState(nextState)
      return nextState
    })
  }

  const deleteSkill = (skillName: string) => {
    setState((prev) => {
      if (!prev.formData) return prev
      const updatedRatings = { ...prev.formData.skills.ratings }
      delete updatedRatings[skillName]
      const updatedSkillGaps = prev.skillGaps.filter((s) => s.skill !== skillName)
      const updatedData: AssessmentFormData = {
        ...prev.formData,
        skills: {
          ...prev.formData.skills,
          ratings: updatedRatings,
        },
      }
      const nextState = recomputeState({
        ...prev,
        formData: updatedData,
        skillGaps: updatedSkillGaps,
      })
      saveState(nextState)
      return nextState
    })
  }

  // Goals CRUD
  const addGoal = (
    title: string,
    horizon: 'weekly' | 'monthly' | 'long-term',
    progress: number = 0,
    targetDate?: string,
  ) => {
    if (!title.trim()) return
    const newGoal: UserGoalItem = {
      id: Date.now().toString(),
      title: title.trim(),
      horizon,
      progress,
      targetDate: targetDate || 'Active Sprint',
    }
    setState((prev) => {
      const nextState = recomputeState({
        ...prev,
        goals: [newGoal, ...prev.goals],
      })
      saveState(nextState)
      return nextState
    })
  }

  const editGoal = (id: string, updates: Partial<UserGoalItem>) => {
    setState((prev) => {
      const nextState = recomputeState({
        ...prev,
        goals: prev.goals.map((g) => (g.id === id ? { ...g, ...updates } : g)),
      })
      saveState(nextState)
      return nextState
    })
  }

  const deleteGoal = (id: string) => {
    setState((prev) => {
      const nextState = recomputeState({
        ...prev,
        goals: prev.goals.filter((g) => g.id !== id),
      })
      saveState(nextState)
      return nextState
    })
  }

  const updateGoalProgress = (id: string, progress: number) => {
    setState((prev) => {
      const nextState = recomputeState({
        ...prev,
        goals: prev.goals.map((g) => (g.id === id ? { ...g, progress } : g)),
      })
      saveState(nextState)
      return nextState
    })
  }

  // Tasks CRUD
  const addTask = (
    title: string,
    priority: 'high' | 'medium' | 'low',
    category: string,
    due: string,
    column: 'todo' | 'in-progress' | 'done' = 'todo',
  ) => {
    if (!title.trim()) return
    const newTask: UserTask = {
      id: Date.now().toString(),
      title: title.trim(),
      priority,
      category: category.trim() || 'General',
      due: due.trim() || 'This Week',
      column,
    }
    setState((prev) => {
      const updated = { ...prev, tasks: [newTask, ...prev.tasks] }
      saveState(updated)
      return updated
    })
  }

  const editTask = (id: string, updates: Partial<UserTask>) => {
    setState((prev) => {
      const updated = {
        ...prev,
        tasks: prev.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      }
      saveState(updated)
      return updated
    })
  }

  const deleteTask = (id: string) => {
    setState((prev) => {
      const updated = { ...prev, tasks: prev.tasks.filter((t) => t.id !== id) }
      saveState(updated)
      return updated
    })
  }

  const moveTask = (id: string, column: 'todo' | 'in-progress' | 'done') => {
    setState((prev) => {
      const updated = {
        ...prev,
        tasks: prev.tasks.map((t) => (t.id === id ? { ...t, column } : t)),
      }
      saveState(updated)
      return updated
    })
  }

  // Achievements CRUD
  const addAchievement = (title: string, desc: string, badge?: string) => {
    if (!title.trim()) return
    const newAch: UserAchievement = {
      id: Date.now().toString(),
      title: title.trim(),
      desc: desc.trim() || 'Verified Milestone',
      badge: badge?.trim() || 'Verified Badge',
      date: 'Just now',
    }
    setState((prev) => {
      const updated = { ...prev, achievements: [newAch, ...prev.achievements] }
      saveState(updated)
      return updated
    })
  }

  const editAchievement = (id: string, updates: Partial<UserAchievement>) => {
    setState((prev) => {
      const updated = {
        ...prev,
        achievements: prev.achievements.map((a) => (a.id === id ? { ...a, ...updates } : a)),
      }
      saveState(updated)
      return updated
    })
  }

  const deleteAchievement = (id: string) => {
    setState((prev) => {
      const updated = {
        ...prev,
        achievements: prev.achievements.filter((a) => a.id !== id),
      }
      saveState(updated)
      return updated
    })
  }

  // Internships CRUD
  const addInternship = (job: Omit<UserInternship, 'id'>) => {
    const newJob: UserInternship = {
      ...job,
      id: Date.now().toString(),
    }
    setState((prev) => {
      const nextState = recomputeState({
        ...prev,
        internships: [newJob, ...prev.internships],
      })
      saveState(nextState)
      return nextState
    })
  }

  const editInternship = (id: string, updates: Partial<UserInternship>) => {
    setState((prev) => {
      const nextState = recomputeState({
        ...prev,
        internships: prev.internships.map((item) =>
          item.id === id ? { ...item, ...updates } : item,
        ),
      })
      saveState(nextState)
      return nextState
    })
  }

  const deleteInternship = (id: string) => {
    setState((prev) => {
      const nextState = recomputeState({
        ...prev,
        internships: prev.internships.filter((item) => item.id !== id),
      })
      saveState(nextState)
      return nextState
    })
  }

  const moveInternship = (
    id: string,
    nextStage: 'Saved' | 'Applied' | 'OA' | 'Interview' | 'Offer',
  ) => {
    setState((prev) => {
      const nextState = recomputeState({
        ...prev,
        internships: prev.internships.map((item) =>
          item.id === id ? { ...item, stage: nextStage } : item,
        ),
      })
      saveState(nextState)
      return nextState
    })
  }

  // Deadlines CRUD
  const addDeadline = (deadline: Omit<UserDeadline, 'id' | 'completed'>) => {
    if (!deadline.title.trim() || !deadline.date.trim()) return
    const newDeadline: UserDeadline = {
      ...deadline,
      id: Date.now().toString(),
      completed: false,
    }
    setState((prev) => {
      const updated = {
        ...prev,
        deadlines: [newDeadline, ...prev.deadlines],
      }
      saveState(updated)
      return updated
    })
  }

  const editDeadline = (id: string, updates: Partial<UserDeadline>) => {
    setState((prev) => {
      const updated = {
        ...prev,
        deadlines: prev.deadlines.map((d) => (d.id === id ? { ...d, ...updates } : d)),
      }
      saveState(updated)
      return updated
    })
  }

  const deleteDeadline = (id: string) => {
    setState((prev) => {
      const updated = {
        ...prev,
        deadlines: prev.deadlines.filter((d) => d.id !== id),
      }
      saveState(updated)
      return updated
    })
  }

  const toggleDeadline = (id: string) => {
    setState((prev) => {
      const updated = {
        ...prev,
        deadlines: prev.deadlines.map((d) =>
          d.id === id ? { ...d, completed: !d.completed } : d,
        ),
      }
      saveState(updated)
      return updated
    })
  }

  // Placement Accelerator
  const analyzeCompanyPrep = (company: string, jd: string) => {
    const domainRoadmap = state.domainRoadmap || getDomainRoadmap(state.formData?.interests.primaryDomain)
    const companyReadiness = Math.min(95, Math.max(68, state.readiness.overall + 6))

    const missingSkills = domainRoadmap.essentialSkills.slice(0, 3)
    const recommendedOrder = domainRoadmap.preparationOrder

    const prepPlan = [
      `Master ${recommendedOrder[0]} & core architectural trade-offs`,
      `Practice ${recommendedOrder[1]} problem walkthroughs with time constraints`,
      `Structure 5 behavioral STAR stories tailored for ${company || 'your target company'}`,
    ]

    const nextAccelerator: PlacementAcceleratorState = {
      targetCompany: company,
      jobDescription: jd,
      companyReadiness,
      missingSkills,
      recommendedOrder,
      interviewPrepPlan: prepPlan,
      placementTimeline: state.formData?.goals.timeline || '3–6 Months',
    }

    setState((prev) => {
      const updated = { ...prev, accelerator: nextAccelerator }
      saveState(updated)
      return updated
    })
  }

  // Generate dynamic contextual notifications
  const notifications: AppNotification[] = []

  // 1. Deadline notifications
  state.deadlines
    .filter((d) => !d.completed)
    .forEach((d) => {
      const isUrgent = d.priority === 'high'
      notifications.push({
        id: `deadline-${d.id}`,
        type: 'deadline',
        title: `Deadline: ${d.title}`,
        desc: `Target date: ${d.date}${d.notes ? ` · ${d.notes}` : ''}`,
        time: 'Action Item',
        read: state.readNotificationIds.includes(`deadline-${d.id}`),
        urgent: isUrgent,
      })
    })

  // 2. Internship OA / Interview reminders
  state.internships
    .filter((i) => i.stage === 'OA' || i.stage === 'Interview')
    .forEach((i) => {
      notifications.push({
        id: `internship-${i.id}`,
        type: 'internship',
        title: `${i.company} — ${i.stage} Stage`,
        desc: `${i.role} · ${i.deadline}`,
        time: 'Upcoming Round',
        read: state.readNotificationIds.includes(`internship-${i.id}`),
        urgent: true,
      })
    })

  // 3. Goal reminders
  state.goals
    .filter((g) => g.progress < 100)
    .forEach((g) => {
      notifications.push({
        id: `goal-${g.id}`,
        type: 'goal',
        title: `Active Goal: ${g.title}`,
        desc: `${g.horizon.toUpperCase()} · ${g.progress}% completed`,
        time: g.targetDate || 'In Progress',
        read: state.readNotificationIds.includes(`goal-${g.id}`),
      })
    })

  // 4. Welcome / Assessment notification
  if (state.assessmentCompleted && state.formData) {
    notifications.push({
      id: 'system-profile-ready',
      type: 'system',
      title: `${state.userMode} Initialized`,
      desc: `Calibrated for ${state.formData.goals.targetRole}. Career Readiness at ${state.readiness.overall}%.`,
      time: 'Verified',
      read: state.readNotificationIds.includes('system-profile-ready'),
    })
  }

  const markNotificationRead = (id: string) => {
    setState((prev) => {
      if (prev.readNotificationIds.includes(id)) return prev
      const updated = {
        ...prev,
        readNotificationIds: [...prev.readNotificationIds, id],
      }
      saveState(updated)
      return updated
    })
  }

  const clearAllNotifications = () => {
    const allIds = notifications.map((n) => n.id)
    setState((prev) => {
      const updated = {
        ...prev,
        readNotificationIds: Array.from(new Set([...prev.readNotificationIds, ...allIds])),
      }
      saveState(updated)
      return updated
    })
  }

  return (
    <CareerContext.Provider
      value={{
        state,
        completeAssessment,
        resetAssessment,
        addCustomSkill,
        editSkill,
        deleteSkill,
        addGoal,
        editGoal,
        deleteGoal,
        updateGoalProgress,
        addTask,
        editTask,
        deleteTask,
        moveTask,
        addAchievement,
        editAchievement,
        deleteAchievement,
        addInternship,
        editInternship,
        deleteInternship,
        moveInternship,
        addDeadline,
        editDeadline,
        deleteDeadline,
        toggleDeadline,
        analyzeCompanyPrep,
        notifications,
        markNotificationRead,
        clearAllNotifications,
      }}
    >
      {children}
    </CareerContext.Provider>
  )
}

export function useCareer() {
  const context = useContext(CareerContext)
  if (!context) {
    return {
      state: defaultEmptyState,
      completeAssessment: () => {},
      resetAssessment: () => {},
      addCustomSkill: () => {},
      editSkill: () => {},
      deleteSkill: () => {},
      addGoal: () => {},
      editGoal: () => {},
      deleteGoal: () => {},
      updateGoalProgress: () => {},
      addTask: () => {},
      editTask: () => {},
      deleteTask: () => {},
      moveTask: () => {},
      addAchievement: () => {},
      editAchievement: () => {},
      deleteAchievement: () => {},
      addInternship: () => {},
      editInternship: () => {},
      deleteInternship: () => {},
      moveInternship: () => {},
      addDeadline: () => {},
      editDeadline: () => {},
      deleteDeadline: () => {},
      toggleDeadline: () => {},
      analyzeCompanyPrep: () => {},
      notifications: [],
      markNotificationRead: () => {},
      clearAllNotifications: () => {},
    }
  }
  return context
}
