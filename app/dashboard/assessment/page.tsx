'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User,
  GraduationCap,
  Gauge,
  Heart,
  Flag,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  BrainCircuit,
  Plus,
  Trash2,
  Search,
  RotateCcw,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { PageHeader } from '@/components/dashboard/page-header'
import { GlassCard } from '@/components/glass-card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCareer, type AssessmentFormData } from '@/lib/career-store'
import { cn } from '@/lib/utils'

const semesters = [
  { id: '1-1', label: '1-1 (1st Year, Sem 1)', year: '1st Year' },
  { id: '1-2', label: '1-2 (1st Year, Sem 2)', year: '1st Year' },
  { id: '2-1', label: '2-1 (2nd Year, Sem 1)', year: '2nd Year' },
  { id: '2-2', label: '2-2 (2nd Year, Sem 2)', year: '2nd Year' },
  { id: '3-1', label: '3-1 (3rd Year, Sem 1)', year: '3rd Year' },
  { id: '3-2', label: '3-2 (3rd Year, Sem 2)', year: '3rd Year' },
  { id: '4-1', label: '4-1 (Final Year, Sem 1)', year: '4th Year' },
  { id: '4-2', label: '4-2 (Final Year, Sem 2)', year: '4th Year' },
  { id: 'Post-Graduate', label: 'Post-Graduate / Masters', year: 'Post-Graduate' },
]

const commonDegrees = [
  'B.Tech / B.E. (Engineering)',
  'B.Sc / BCA (Computer Science)',
  'B.S. in Computer Science',
  'M.Tech / M.E.',
  'MCA / M.Sc Computer Science',
  'M.S. in Software Engineering',
  'B.Pharm / M.Pharm',
  'B.Sc / M.Sc Biotechnology',
  'Dual Degree B.Tech + M.Tech',
  'Diploma in Engineering',
]

const commonMajors = [
  'Computer Science & Engineering',
  'Electronics & Communication (ECE)',
  'VLSI & Embedded Systems',
  'Mechanical Engineering',
  'Robotics & Automation',
  'Civil & Structural Engineering',
  'Biotechnology & Bioengineering',
  'Electrical & Computer Engineering',
  'Data Science & Analytics',
  'Artificial Intelligence & Machine Learning',
  'Chemical / Pharmaceutical Engineering',
]

const multiDomains = [
  'Software Engineering & Cloud',
  'VLSI & Semiconductor Design',
  'Embedded Systems & IoT',
  'Robotics & Automation',
  'Electronics & Communication (ECE)',
  'Data Science & AI',
  'Cybersecurity & Network Defense',
  'Mechanical Engineering & CAD/FEA',
  'Civil & Structural Engineering',
  'Biotechnology & Pharmaceutical Sciences',
  'Research & Higher Studies',
  'Entrepreneurship & Tech Innovation',
]

const commonRolesByDomain: Record<string, string[]> = {
  'VLSI & Semiconductor Design': [
    'VLSI Design Engineer',
    'ASIC Verification Engineer',
    'Physical Design (PD) Engineer',
    'FPGA Prototyping Engineer',
    'STA & Timing Closure Engineer',
  ],
  'Embedded Systems & IoT': [
    'Embedded Software Engineer',
    'Firmware Engineer',
    'Automotive Embedded Systems Engineer',
    'IoT Solutions Architect',
    'Bare-Metal / RTOS Developer',
  ],
  'Robotics & Automation': [
    'Robotics Software Engineer (ROS2)',
    'Autonomous Navigation / SLAM Engineer',
    'Control Systems Engineer',
    'Computer Vision & Perception Engineer',
    'Automation & Mechatronics Specialist',
  ],
  'Software Engineering & Cloud': [
    'Full-Stack Software Engineer',
    'Backend Systems Engineer',
    'Cloud Solutions Architect (AWS/GCP)',
    'DevOps & Platform Engineer',
    'Frontend / UI Engineer',
  ],
  'Data Science & AI': [
    'Machine Learning Engineer',
    'Data Scientist & Analytics Architect',
    'MLOps & AI Infrastructure Engineer',
    'Deep Learning / NLP Specialist',
  ],
}

const defaultDomainSkills: Record<string, Record<string, number>> = {
  'VLSI & Semiconductor Design': {
    'Digital Logic & CMOS': 75,
    'Verilog / SystemVerilog': 60,
    'Static Timing Analysis (STA)': 45,
    'FPGA Prototyping': 50,
  },
  'Embedded Systems & IoT': {
    'Embedded C / C++': 80,
    'ARM Cortex-M (STM32)': 65,
    'Serial Protocols (I2C/SPI/UART)': 70,
    'FreeRTOS Multi-Threading': 50,
  },
  'Robotics & Automation': {
    'Modern C++ & Kinematics': 70,
    'ROS2 Framework': 60,
    'Sensor Fusion & LiDAR': 50,
    'Control Systems (PID/MPC)': 55,
  },
  'Software Engineering & Cloud': {
    'Python / TypeScript': 80,
    'Data Structures & Algorithms': 75,
    'REST APIs & Databases': 70,
    'Cloud Deployment (AWS/Docker)': 55,
  },
}

export default function AssessmentPage() {
  const router = useRouter()
  const { state, completeAssessment, resetAssessment } = useCareer()

  const [step, setStep] = useState(1)
  const totalSteps = 5

  const [formData, setFormData] = useState<AssessmentFormData>(() => {
    if (state.formData) return state.formData
    return {
      personal: {
        name: '',
        firstName: '',
        email: '',
        university: '',
        year: '3rd Year',
        semester: '3-1',
        avatarInitials: '',
      },
      academic: {
        degree: 'B.Tech / B.E. (Engineering)',
        major: 'Computer Science & Engineering',
        gpa: '',
        projectExperience: '1-2 Independent Projects',
      },
      skills: {
        languages: ['Python', 'C / C++', 'Verilog'],
        domains: ['VLSI & Semiconductor Design', 'Embedded Systems & IoT'],
        ratings: {
          'Digital Logic Design': 75,
          'C / Embedded C': 70,
          'Problem Solving & Logic': 65,
          'Hardware Description Language': 50,
        },
        certifications: [],
      },
      interests: {
        primaryDomain: 'Software Engineering & Cloud',
        workStyle: 'High-Growth Tech Startup',
        passionNote: '',
      },
      goals: {
        targetRole: 'Software Engineer',
        timeline: '6 Months (Upcoming Campus Placement)',
        weeklyHours: 30,
        primaryFocus: 'Tier-1 Tech Placement',
      },
    }
  })

  // Search & custom inputs state
  const [degreeSearch, setDegreeSearch] = useState('')
  const [isCustomDegree, setIsCustomDegree] = useState(false)

  const [majorSearch, setMajorSearch] = useState('')
  const [isCustomMajor, setIsCustomMajor] = useState(false)

  const [domainSearch, setDomainSearch] = useState('')
  const [isCustomDomain, setIsCustomDomain] = useState(false)

  const [roleSearch, setRoleSearch] = useState('')
  const [isCustomRole, setIsCustomRole] = useState(false)

  // Custom skill input state
  const [newSkillName, setNewSkillName] = useState('')
  const [newSkillRating, setNewSkillRating] = useState(70)

  // Calculating state
  const [isCalculating, setIsCalculating] = useState(false)
  const [calcStatus, setCalcStatus] = useState('Evaluating multi-domain profile...')

  // Handlers
  const updatePersonal = (field: keyof typeof formData.personal, val: string) => {
    setFormData((prev) => {
      let year = prev.personal.year
      if (field === 'semester') {
        const found = semesters.find((s) => s.id === val)
        if (found) year = found.year
      }

      const name = field === 'name' ? val : prev.personal.name
      const firstName = name.trim().split(' ')[0] || ''
      const parts = name.trim().split(' ')
      const avatarInitials =
        parts.length > 1
          ? (parts[0][0] + parts[1][0]).toUpperCase()
          : name.slice(0, 2).toUpperCase() || 'ST'

      return {
        ...prev,
        personal: {
          ...prev.personal,
          [field]: val,
          year,
          firstName,
          avatarInitials,
        },
      }
    })
  }

  const updateAcademic = (field: keyof typeof formData.academic, val: string) => {
    setFormData((prev) => ({
      ...prev,
      academic: { ...prev.academic, [field]: val },
    }))
  }

  const setDomain = (domain: string) => {
    const defaultRatings = defaultDomainSkills[domain] || {
      'Core Domain Foundations': 75,
      'Applied Problem Solving': 65,
      'Domain Tooling & Software': 55,
      'System Architecture': 50,
    }

    const defaultRoles = commonRolesByDomain[domain] || ['Specialist Engineer', 'Domain Consultant']

    setFormData((prev) => ({
      ...prev,
      interests: { ...prev.interests, primaryDomain: domain },
      goals: { ...prev.goals, targetRole: defaultRoles[0] || prev.goals.targetRole },
      skills: {
        ...prev.skills,
        ratings: defaultRatings,
      },
    }))
  }

  const addCustomSkill = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newSkillName.trim()) return
    setFormData((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        ratings: {
          ...prev.skills.ratings,
          [newSkillName.trim()]: newSkillRating,
        },
      },
    }))
    setNewSkillName('')
    setNewSkillRating(70)
  }

  const updateSkillRating = (skill: string, rating: number) => {
    setFormData((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        ratings: {
          ...prev.skills.ratings,
          [skill]: rating,
        },
      },
    }))
  }

  const removeSkill = (skillName: string) => {
    setFormData((prev) => {
      const updated = { ...prev.skills.ratings }
      delete updated[skillName]
      return {
        ...prev,
        skills: {
          ...prev.skills,
          ratings: updated,
        },
      }
    })
  }

  const handleSubmit = () => {
    setIsCalculating(true)
    setCalcStatus(`Calibrating ${formData.interests.primaryDomain} curriculum...`)

    setTimeout(() => {
      setCalcStatus('Synthesizing academic semester mode & benchmarks...')
    }, 600)

    setTimeout(() => {
      setCalcStatus('Generating customized career operating system...')
    }, 1200)

    setTimeout(() => {
      const finalData = {
        ...formData,
        personal: {
          ...formData.personal,
          name: formData.personal.name || 'Candidate',
          firstName: formData.personal.firstName || 'Candidate',
          university: formData.personal.university || 'University',
          avatarInitials: formData.personal.avatarInitials || 'CA',
        },
      }
      completeAssessment(finalData)
      router.push('/dashboard')
    }, 1800)
  }

  const filteredDegrees = commonDegrees.filter((d) =>
    d.toLowerCase().includes(degreeSearch.toLowerCase()),
  )

  const filteredMajors = commonMajors.filter((m) =>
    m.toLowerCase().includes(majorSearch.toLowerCase()),
  )

  const filteredDomains = multiDomains.filter((d) =>
    d.toLowerCase().includes(domainSearch.toLowerCase()),
  )

  const currentDomainRoles =
    commonRolesByDomain[formData.interests.primaryDomain] || [
      `${formData.interests.primaryDomain.split(' ')[0]} Engineer`,
      'Domain Specialist',
      'Technical Consultant',
    ]

  const filteredRoles = currentDomainRoles.filter((r) =>
    r.toLowerCase().includes(roleSearch.toLowerCase()),
  )

  if (isCalculating) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
          className="size-16 rounded-2xl gradient-brand text-white flex items-center justify-center shadow-glow mb-5"
        >
          <BrainCircuit className="size-8" />
        </motion.div>

        <h2 className="font-display text-xl md:text-2xl font-bold tracking-tight text-foreground">
          Calibrating Career Operating System
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-primary font-semibold animate-pulse">{calcStatus}</p>

        <div className="mt-5 w-56 h-2 rounded-full bg-muted overflow-hidden">
          <motion.div
            className="h-full gradient-brand"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.7 }}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <PageHeader
        title="Student Career Assessment"
        description="Complete this 5-step evaluation to calibrate your multi-domain Career Operating System and placement roadmap."
        action={
          state.assessmentCompleted ? (
            <Button
              variant="outline"
              size="sm"
              onClick={resetAssessment}
              className="text-xs text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="size-3.5 mr-1" />
              Reset Assessment
            </Button>
          ) : undefined
        }
      />

      {/* Stepper Progress Bar */}
      <GlassCard className="p-4 md:p-6" hover={false}>
        <div className="flex items-center justify-between text-xs font-semibold mb-3">
          <span className="text-muted-foreground">
            Step 0{step} of 0{totalSteps}
          </span>
          <span className="text-primary font-bold">{Math.round((step / totalSteps) * 100)}% Completed</span>
        </div>

        <div className="h-2 rounded-full bg-muted overflow-hidden mb-6">
          <motion.div
            className="h-full gradient-brand rounded-full"
            animate={{ width: `${(step / totalSteps) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Step Icons Pill Selector */}
        <div className="grid grid-cols-5 gap-2">
          {[
            { s: 1, label: 'Academic Pos', icon: User },
            { s: 2, label: 'Degree & Branch', icon: GraduationCap },
            { s: 3, label: 'Domain Field', icon: Heart },
            { s: 4, label: 'Proficiencies', icon: Gauge },
            { s: 5, label: 'Target Goals', icon: Flag },
          ].map((item) => {
            const Icon = item.icon
            const isCurrent = step === item.s
            const isPast = step > item.s

            return (
              <button
                key={item.s}
                type="button"
                onClick={() => setStep(item.s)}
                className={cn(
                  'p-2.5 rounded-2xl border text-center transition-all flex flex-col items-center gap-1',
                  isCurrent
                    ? 'border-primary gradient-brand text-white shadow-glow'
                    : isPast
                      ? 'border-success/40 bg-success/10 text-success'
                      : 'border-border/50 bg-card/40 text-muted-foreground',
                )}
              >
                <Icon className="size-4" />
                <span className="text-[11px] font-semibold hidden sm:inline">{item.label}</span>
              </button>
            )
          })}
        </div>
      </GlassCard>

      {/* Dynamic Form Step Card */}
      <GlassCard className="p-6 md:p-8" hover={false}>
        <AnimatePresence mode="wait">
          {/* STEP 1: ACADEMIC POSITION & SEMESTER */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <div className="border-b border-border/50 pb-4">
                <Badge variant="purple" className="mb-2">
                  Step 01 · Academic Position
                </Badge>
                <h2 className="font-display text-xl sm:text-2xl font-bold">
                  Personal Details & Current Semester
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  We dynamically enable <strong>Skill Development Mode</strong> (1-1 to 3-1) or{' '}
                  <strong>Placement Ready Mode</strong> (3-2 to 4-2) based on your semester.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Full Name *</label>
                  <Input
                    placeholder="Enter your full name"
                    value={formData.personal.name}
                    onChange={(e) => updatePersonal('name', e.target.value)}
                    className="h-11 bg-card/60"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Email Address</label>
                  <Input
                    placeholder="e.g. student@college.edu"
                    type="email"
                    value={formData.personal.email}
                    onChange={(e) => updatePersonal('email', e.target.value)}
                    className="h-11 bg-card/60"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">University / College *</label>
                  <Input
                    placeholder="e.g. National Institute of Technology"
                    value={formData.personal.university}
                    onChange={(e) => updatePersonal('university', e.target.value)}
                    className="h-11 bg-card/60"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Current Semester (Position) *</label>
                  <select
                    value={formData.personal.semester}
                    onChange={(e) => updatePersonal('semester', e.target.value)}
                    className="h-11 w-full rounded-2xl border border-border bg-card/60 px-3.5 text-xs sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {semesters.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-card/60 border border-border/50 flex items-center justify-between">
                <div>
                  <span className="text-xs text-muted-foreground block">Assigned Operating Mode:</span>
                  <span className="text-sm font-bold text-gradient-brand">
                    {['3-2', '4-1', '4-2', 'Post-Graduate'].includes(formData.personal.semester)
                      ? 'Placement Ready Mode (Interview Loops & Company Accelerator)'
                      : 'Skill Development Mode (Foundations, Projects & Certifications)'}
                  </span>
                </div>
                <Badge variant="cyan">Dynamic Adaptation</Badge>
              </div>
            </motion.div>
          )}

          {/* STEP 2: DEGREE & BRANCH SPECIALIZATION */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <div className="border-b border-border/50 pb-4">
                <Badge variant="cyan" className="mb-2">
                  Step 02 · Academics
                </Badge>
                <h2 className="font-display text-xl sm:text-2xl font-bold">
                  Degree & Engineering Branch
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  Select your program or type any custom specialization.
                </p>
              </div>

              <div className="space-y-4">
                {/* Degree Section */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-foreground">Degree Program *</label>
                    <button
                      type="button"
                      onClick={() => setIsCustomDegree(!isCustomDegree)}
                      className="text-[11px] font-semibold text-primary hover:underline"
                    >
                      {isCustomDegree ? '← Select from list' : '+ Enter custom degree'}
                    </button>
                  </div>

                  {isCustomDegree ? (
                    <Input
                      placeholder="Type your degree (e.g. B.S. in Cognitive Science, Dual Degree...)"
                      value={formData.academic.degree}
                      onChange={(e) => updateAcademic('degree', e.target.value)}
                      className="h-11 bg-card/60"
                      autoFocus
                    />
                  ) : (
                    <div className="space-y-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                        <Input
                          placeholder="Search degree..."
                          value={degreeSearch}
                          onChange={(e) => setDegreeSearch(e.target.value)}
                          className="h-9 pl-9 text-xs bg-card/40"
                        />
                      </div>
                      <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto p-1 border border-border/40 rounded-xl bg-card/30">
                        {filteredDegrees.map((deg) => (
                          <button
                            key={deg}
                            type="button"
                            onClick={() => updateAcademic('degree', deg)}
                            className={cn(
                              'px-3 py-1.5 rounded-xl border text-xs text-left transition-all',
                              formData.academic.degree === deg
                                ? 'border-primary gradient-brand text-white font-semibold shadow-sm'
                                : 'border-border/60 bg-card/60 text-muted-foreground hover:text-foreground',
                            )}
                          >
                            {formData.academic.degree === deg ? '✓ ' : ''}
                            {deg}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Major Section */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-foreground">Branch / Specialization *</label>
                    <button
                      type="button"
                      onClick={() => setIsCustomMajor(!isCustomMajor)}
                      className="text-[11px] font-semibold text-primary hover:underline"
                    >
                      {isCustomMajor ? '← Select from list' : '+ Enter custom branch'}
                    </button>
                  </div>

                  {isCustomMajor ? (
                    <Input
                      placeholder="Type your branch..."
                      value={formData.academic.major}
                      onChange={(e) => updateAcademic('major', e.target.value)}
                      className="h-11 bg-card/60"
                      autoFocus
                    />
                  ) : (
                    <div className="space-y-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                        <Input
                          placeholder="Search major..."
                          value={majorSearch}
                          onChange={(e) => setMajorSearch(e.target.value)}
                          className="h-9 pl-9 text-xs bg-card/40"
                        />
                      </div>
                      <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto p-1 border border-border/40 rounded-xl bg-card/30">
                        {filteredMajors.map((maj) => (
                          <button
                            key={maj}
                            type="button"
                            onClick={() => updateAcademic('major', maj)}
                            className={cn(
                              'px-3 py-1.5 rounded-xl border text-xs text-left transition-all',
                              formData.academic.major === maj
                                ? 'border-primary gradient-brand text-white font-semibold shadow-sm'
                                : 'border-border/60 bg-card/60 text-muted-foreground hover:text-foreground',
                            )}
                          >
                            {formData.academic.major === maj ? '✓ ' : ''}
                            {maj}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* GPA & Experience */}
                <div className="grid gap-4 sm:grid-cols-2 pt-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Current GPA / Percentage</label>
                    <Input
                      placeholder="e.g. 8.5 / 10.0 or 85%"
                      value={formData.academic.gpa}
                      onChange={(e) => updateAcademic('gpa', e.target.value)}
                      className="h-11 bg-card/60"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Practical Projects Experience</label>
                    <select
                      value={formData.academic.projectExperience}
                      onChange={(e) => updateAcademic('projectExperience', e.target.value)}
                      className="h-11 w-full rounded-2xl border border-border bg-card/60 px-3.5 text-xs sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="Beginner (Coursework labs only)">Beginner (Coursework labs only)</option>
                      <option value="1-2 Independent Projects">1-2 Independent Projects</option>
                      <option value="3+ Projects & Hackathons">3+ Projects & Hackathons</option>
                      <option value="Advanced (Production deployment & Open Source)">Advanced (Production deployment & Open Source)</option>
                    </select>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 3: CAREER DOMAIN SELECTION */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <div className="border-b border-border/50 pb-4">
                <Badge variant="purple" className="mb-2">
                  Step 03 · Domain Track
                </Badge>
                <h2 className="font-display text-xl sm:text-2xl font-bold">
                  Select Your Career Field / Domain
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  Kalasuchi will dynamically tailor all roadmaps, skill gaps, and prep steps to your selected domain.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-foreground">Primary Domain *</label>
                    <button
                      type="button"
                      onClick={() => setIsCustomDomain(!isCustomDomain)}
                      className="text-[11px] font-semibold text-primary hover:underline"
                    >
                      {isCustomDomain ? '← Select from list' : '+ Enter custom domain'}
                    </button>
                  </div>

                  {isCustomDomain ? (
                    <Input
                      placeholder="Type your domain (e.g. Bioinformatics, Quantum, Mechatronics...)"
                      value={formData.interests.primaryDomain}
                      onChange={(e) => setDomain(e.target.value)}
                      className="h-11 bg-card/60"
                      autoFocus
                    />
                  ) : (
                    <div className="space-y-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                        <Input
                          placeholder="Search domain..."
                          value={domainSearch}
                          onChange={(e) => setDomainSearch(e.target.value)}
                          className="h-9 pl-9 text-xs bg-card/40"
                        />
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {filteredDomains.map((dom) => (
                          <button
                            key={dom}
                            type="button"
                            onClick={() => setDomain(dom)}
                            className={cn(
                              'p-3 rounded-2xl border text-xs text-left transition-all flex items-center justify-between',
                              formData.interests.primaryDomain === dom
                                ? 'border-primary gradient-brand text-white font-semibold shadow-sm'
                                : 'border-border/60 bg-card/60 text-muted-foreground hover:text-foreground',
                            )}
                          >
                            <span>{dom}</span>
                            {formData.interests.primaryDomain === dom && <CheckCircle2 className="size-4 shrink-0" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 4: BEGINNER-FRIENDLY SKILL RATING */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <div className="border-b border-border/50 pb-4">
                <Badge variant="cyan" className="mb-2">
                  Step 04 · Competencies
                </Badge>
                <h2 className="font-display text-xl sm:text-2xl font-bold">
                  {formData.interests.primaryDomain} Skills
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  Select your current comfort level for each skill. Beginners can choose simple options or skip if unsure.
                </p>
              </div>

              {/* Add Custom Skill Form */}
              <form onSubmit={addCustomSkill} className="p-4 rounded-2xl bg-card/60 border border-border/60 space-y-3">
                <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  <Plus className="size-3.5 text-primary" /> Add Custom Skill:
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Input
                    placeholder="Skill name (e.g. Verilog, ROS2, PyTorch, C++)..."
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                    className="h-10 text-xs sm:text-sm bg-background/60 flex-1"
                  />
                  <div className="flex items-center gap-2 shrink-0">
                    <Button type="submit" size="sm" className="gradient-brand text-white text-xs px-4">
                      Add Skill
                    </Button>
                  </div>
                </div>
              </form>

              {/* Beginner-Friendly Skill Cards */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-foreground block">
                    Domain Skills ({Object.keys(formData.skills.ratings).length} evaluated):
                  </label>
                  <span className="text-[11px] text-muted-foreground">Click an option to rate</span>
                </div>

                <div className="space-y-3">
                  {Object.entries(formData.skills.ratings).map(([skill, val]) => (
                    <div
                      key={skill}
                      className="p-3.5 rounded-2xl bg-card/40 border border-border/50 space-y-2 group"
                    >
                      <div className="flex items-center justify-between text-xs font-medium">
                        <span className="font-semibold text-foreground">{skill}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-primary">{val}%</span>
                          <button
                            type="button"
                            onClick={() => removeSkill(skill)}
                            className="p-1 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* 3 Beginner Friendly Buttons */}
                      <div className="grid grid-cols-3 gap-2 pt-1">
                        {[
                          { label: 'Not Started', value: 20, color: 'border-border/60 hover:bg-muted' },
                          { label: 'Learning (50%)', value: 50, color: 'border-chart-4/40 hover:bg-chart-4/10' },
                          { label: 'Know Well (85%)', value: 85, color: 'border-success/40 hover:bg-success/10' },
                        ].map((btn) => (
                          <button
                            key={btn.label}
                            type="button"
                            onClick={() => updateSkillRating(skill, btn.value)}
                            className={cn(
                              'py-1.5 rounded-xl border text-[11px] font-semibold transition-all',
                              val === btn.value
                                ? 'gradient-brand text-white shadow-sm'
                                : 'bg-card/40 text-muted-foreground hover:text-foreground',
                            )}
                          >
                            {btn.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 5: CAREER GOALS & TARGET ROLE */}
          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-6"
            >
              <div className="border-b border-border/50 pb-4">
                <Badge variant="purple" className="mb-2">
                  Step 05 · Target Goals
                </Badge>
                <h2 className="font-display text-xl sm:text-2xl font-bold">
                  Target Dream Role & Placement Horizon
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  Set your dream role in {formData.interests.primaryDomain} to initialize your sprint milestones.
                </p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-foreground">Target Role Title *</label>
                    <button
                      type="button"
                      onClick={() => setIsCustomRole(!isCustomRole)}
                      className="text-[11px] font-semibold text-primary hover:underline"
                    >
                      {isCustomRole ? '← Select from list' : '+ Enter custom title'}
                    </button>
                  </div>

                  {isCustomRole ? (
                    <Input
                      placeholder="Type your dream job title..."
                      value={formData.goals.targetRole}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          goals: { ...prev.goals, targetRole: e.target.value },
                        }))
                      }
                      className="h-11 bg-card/60"
                      autoFocus
                    />
                  ) : (
                    <div className="space-y-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                        <Input
                          placeholder="Search target role..."
                          value={roleSearch}
                          onChange={(e) => setRoleSearch(e.target.value)}
                          className="h-9 pl-9 text-xs bg-card/40"
                        />
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {filteredRoles.map((role) => (
                          <button
                            key={role}
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({
                                ...prev,
                                goals: { ...prev.goals, targetRole: role },
                              }))
                            }
                            className={cn(
                              'p-3 rounded-2xl border text-xs text-left transition-all flex items-center justify-between',
                              formData.goals.targetRole === role
                                ? 'border-primary gradient-brand text-white font-semibold shadow-sm'
                                : 'border-border/60 bg-card/60 text-muted-foreground hover:text-foreground',
                            )}
                          >
                            <span>{role}</span>
                            {formData.goals.targetRole === role && <CheckCircle2 className="size-4 shrink-0" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2 pt-2">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Placement Timeline</label>
                    <select
                      value={formData.goals.timeline}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          goals: { ...prev.goals, timeline: e.target.value },
                        }))
                      }
                      className="h-11 w-full rounded-2xl border border-border bg-card/60 px-3.5 text-xs sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="Immediate (Actively Interviewing)">Immediate (Actively Interviewing)</option>
                      <option value="3 Months (Upcoming Drive)">3 Months (Upcoming Drive)</option>
                      <option value="6 Months (Upcoming Campus Placement)">6 Months (Upcoming Campus Placement)</option>
                      <option value="1 Year+ (Long-Term Prep)">1 Year+ (Long-Term Prep)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Weekly Study Hours</label>
                    <select
                      value={formData.goals.weeklyHours}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          goals: { ...prev.goals, weeklyHours: parseInt(e.target.value) },
                        }))
                      }
                      className="h-11 w-full rounded-2xl border border-border bg-card/60 px-3.5 text-xs sm:text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value={15}>15 hrs/week (Light Pace)</option>
                      <option value={25}>25 hrs/week (Balanced Pace)</option>
                      <option value={35}>35 hrs/week (High Velocity Sprint)</option>
                      <option value={45}>45+ hrs/week (Intensive Placement Prep)</option>
                    </select>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-success/10 border border-success/30 flex items-center gap-3 mt-4">
                  <ShieldCheck className="size-5 text-success shrink-0" />
                  <p className="text-xs text-foreground">
                    Your assessment inputs will calibrate your Career Operating System for {formData.interests.primaryDomain}.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Stepper Navigation Buttons */}
        <div className="mt-8 pt-5 border-t border-border/50 flex items-center justify-between">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            disabled={step === 1}
            className="rounded-xl px-4"
          >
            <ChevronLeft className="size-4 mr-1" />
            Previous
          </Button>

          {step < totalSteps ? (
            <Button
              type="button"
              size="sm"
              onClick={() => setStep((s) => Math.min(totalSteps, s + 1))}
              className="gradient-brand text-white rounded-xl px-5 shadow-glow"
            >
              Next Step
              <ChevronRight className="size-4 ml-1" />
            </Button>
          ) : (
            <Button
              type="button"
              size="sm"
              onClick={handleSubmit}
              className="gradient-brand text-white rounded-xl px-6 font-bold shadow-glow"
            >
              Finish & Calibrate Career OS
              <Sparkles className="size-4 ml-1.5" />
            </Button>
          )}
        </div>
      </GlassCard>
    </div>
  )
}
