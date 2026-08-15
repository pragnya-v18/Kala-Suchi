export const student = {
  name: 'Aarav Sharma',
  firstName: 'Aarav',
  program: 'B.Tech Computer Science & Engineering',
  year: '3rd Year (Semester 6)',
  university: 'National Institute of Technology',
  email: 'aarav.sharma@university.edu',
  avatarInitials: 'AS',
  targetRole: 'Machine Learning Engineer',
  careerReadiness: 77, // Weighted composite
  scoreBreakdown: {
    skills: 78,
    goals: 84,
    certifications: 70,
    internships: 75,
  },
  weeklyProductivity: 86,
  internshipReadiness: 75,
  resumeReadiness: 82,
  activeStreak: 5,
  totalHoursThisWeek: 34.6,
}

export const features = [
  {
    title: 'AI Career Assessment',
    desc: 'Deep multi-factor evaluation of cognitive strengths, technical depth, and industry role alignment.',
    icon: 'BrainCircuit',
  },
  {
    title: 'Skill Gap Engine',
    desc: 'Real-time delta analysis comparing your current abilities against live employer benchmarks.',
    icon: 'Target',
  },
  {
    title: 'Sprint & Goal Operating System',
    desc: 'Structured weekly sprints and monthly milestones that keep you consistently executing.',
    icon: 'ListChecks',
  },
  {
    title: 'Kanban Internship Pipeline',
    desc: 'Track every application from Saved to OA, Interview, and Offer with deadline countdowns.',
    icon: 'Briefcase',
  },
  {
    title: '6-Stage Placement Roadmap',
    desc: 'End-to-end guidance from initial assessment to final campus placement offer acceptance.',
    icon: 'Route',
  },
  {
    title: '24/7 AI Career Mentor',
    desc: 'Contextual mentor that analyzes your profile, audits your resume, and coaches you for interviews.',
    icon: 'Bot',
  },
]

export const careerAssessmentPreviewData = [
  {
    domain: 'ai-ml',
    title: 'Artificial Intelligence & Machine Learning',
    description: 'Design and train predictive models, neural networks, and scalable AI inference pipelines.',
    matchScore: 94,
    readiness: 78,
    demand: 'High Growth',
    avgSalary: '$120k - $165k',
    topSkills: ['Python', 'PyTorch / TensorFlow', 'Mathematics & Stats', 'MLOps'],
    strengths: ['Analytical Thinking', 'Problem Solving', 'Data Manipulation'],
    gapSummary: 'Close the MLOps and Distributed Systems gap with hands-on projects.',
    recommendedRoadmap: 'Machine Learning Specialist Track',
  },
  {
    domain: 'cloud-devops',
    title: 'Cloud Architecture & DevOps',
    description: 'Architect resilient cloud infrastructure, CI/CD pipelines, and microservices.',
    matchScore: 88,
    readiness: 72,
    demand: 'Very High',
    avgSalary: '$125k - $170k',
    topSkills: ['AWS / GCP', 'Docker & Kubernetes', 'Terraform (IaC)', 'CI/CD Pipelines'],
    strengths: ['Systems Thinking', 'Automation Mindset', 'Networking Basics'],
    gapSummary: 'Achieve AWS Solutions Architect certification and deploy multi-tier clusters.',
    recommendedRoadmap: 'Cloud & Infrastructure Engineer Track',
  },
  {
    domain: 'fullstack',
    title: 'Full-Stack Software Engineering',
    description: 'Build end-to-end web and mobile applications with modern frameworks and robust APIs.',
    matchScore: 91,
    readiness: 85,
    demand: 'High',
    avgSalary: '$105k - $145k',
    topSkills: ['TypeScript / Next.js', 'Node.js & GraphQL', 'PostgreSQL / Redis', 'System Design'],
    strengths: ['UI/UX Craft', 'API Development', 'Clean Architecture'],
    gapSummary: 'Focus on distributed caching, microservice scalability, and automated testing.',
    recommendedRoadmap: 'Modern Full-Stack Architect Track',
  },
  {
    domain: 'data-engineering',
    title: 'Data Engineering & Analytics',
    description: 'Construct real-time data pipelines, warehouse architectures, and analytics engines.',
    matchScore: 86,
    readiness: 69,
    demand: 'High Growth',
    avgSalary: '$115k - $155k',
    topSkills: ['SQL & Query Optimization', 'Apache Spark / Kafka', 'Snowflake / BigQuery', 'Data Modeling'],
    strengths: ['Statistical Intuition', 'Data Pipelines', 'ETL Architecture'],
    gapSummary: 'Strengthen stream processing with Kafka and distributed query optimization.',
    recommendedRoadmap: 'Big Data & Pipeline Specialist Track',
  },
]

export const roleSkillGapDatasets: Record<
  string,
  {
    role: string
    description: string
    overallReadiness: number
    skills: {
      skill: string
      current: number
      required: number
      gap: number
      priority: 'High' | 'Medium' | 'Low'
      recommendation: string
    }[]
    missingSkills: string[]
    recommendedAction: string
  }
> = {
  'ml-engineer': {
    role: 'Machine Learning Engineer',
    description: 'Deploying neural networks, ML pipelines, and production inference engines.',
    overallReadiness: 76,
    skills: [
      {
        skill: 'Python Programming',
        current: 88,
        required: 92,
        gap: 4,
        priority: 'Low',
        recommendation: 'Solve advanced algorithmic challenges on LeetCode.',
      },
      {
        skill: 'Machine Learning Core',
        current: 65,
        required: 88,
        gap: 23,
        priority: 'High',
        recommendation: 'Complete Coursera ML Specialization and validate math foundations.',
      },
      {
        skill: 'Data Structures & Algorithms',
        current: 78,
        required: 85,
        gap: 7,
        priority: 'Medium',
        recommendation: 'Practice 20 Tree and Graph questions.',
      },
      {
        skill: 'MLOps & CI/CD Pipelines',
        current: 35,
        required: 75,
        gap: 40,
        priority: 'High',
        recommendation: 'Build Dockerized model inference with FastAPI & GitHub Actions.',
      },
      {
        skill: 'Deep Learning (PyTorch)',
        current: 52,
        required: 80,
        gap: 28,
        priority: 'High',
        recommendation: 'Implement CNN and Transformer architectures from scratch.',
      },
      {
        skill: 'Cloud Deployment (AWS)',
        current: 58,
        required: 78,
        gap: 20,
        priority: 'Medium',
        recommendation: 'Deploy microservices to AWS ECS/EC2 with Terraform.',
      },
    ],
    missingSkills: ['Distributed Model Training (Ray/DDP)', 'Model Monitoring (EvidentlyAI)', 'Vector Databases (Pinecone/Milvus)'],
    recommendedAction: 'Focus on MLOps model serving containerization and complete Deep Learning Specialization.',
  },
  'cloud-architect': {
    role: 'Cloud Solutions Architect',
    description: 'Designing fault-tolerant, scalable multi-cloud architectures.',
    overallReadiness: 71,
    skills: [
      {
        skill: 'AWS / GCP Core Services',
        current: 60,
        required: 90,
        gap: 30,
        priority: 'High',
        recommendation: 'Prepare for AWS Solutions Architect Associate exam.',
      },
      {
        skill: 'Infrastructure as Code (Terraform)',
        current: 40,
        required: 80,
        gap: 40,
        priority: 'High',
        recommendation: 'Write modular Terraform templates for multi-tier VPCs.',
      },
      {
        skill: 'Containerization (Docker/K8s)',
        current: 55,
        required: 85,
        gap: 30,
        priority: 'High',
        recommendation: 'Deploy a Kubernetes cluster on AWS EKS with ingress controllers.',
      },
      {
        skill: 'System Design & Networking',
        current: 68,
        required: 85,
        gap: 17,
        priority: 'Medium',
        recommendation: 'Study DNS, CDN, load balancing, and multi-region failover.',
      },
      {
        skill: 'Cloud Security & IAM',
        current: 48,
        required: 78,
        gap: 30,
        priority: 'Medium',
        recommendation: 'Implement least-privilege IAM policies and KMS encryption.',
      },
      {
        skill: 'Monitoring & Observability',
        current: 62,
        required: 75,
        gap: 13,
        priority: 'Low',
        recommendation: 'Configure Prometheus and Grafana dashboards for metrics.',
      },
    ],
    missingSkills: ['Site Reliability Engineering (SRE)', 'Cost Optimization (FinOps)', 'Service Mesh (Istio)'],
    recommendedAction: 'Build automated Terraform infrastructure scripts and clear AWS Solutions Architect Associate.',
  },
  'fullstack-engineer': {
    role: 'Full-Stack Developer',
    description: 'Creating high-performance web applications, APIs, and scalable backends.',
    overallReadiness: 84,
    skills: [
      {
        skill: 'React & Next.js Ecosystem',
        current: 90,
        required: 90,
        gap: 0,
        priority: 'Low',
        recommendation: 'Master React Server Components and performance budgets.',
      },
      {
        skill: 'TypeScript & JavaScript Core',
        current: 85,
        required: 90,
        gap: 5,
        priority: 'Low',
        recommendation: 'Deep dive into generics and AST transformations.',
      },
      {
        skill: 'Backend APIs (Node/Express/Go)',
        current: 75,
        required: 85,
        gap: 10,
        priority: 'Medium',
        recommendation: 'Build rate-limited REST and GraphQL endpoints.',
      },
      {
        skill: 'Database Optimization (SQL/NoSQL)',
        current: 70,
        required: 82,
        gap: 12,
        priority: 'Medium',
        recommendation: 'Write complex indexing, CTEs, and connection pooling.',
      },
      {
        skill: 'System Design & Caching (Redis)',
        current: 50,
        required: 78,
        gap: 28,
        priority: 'High',
        recommendation: 'Implement distributed cache-aside patterns with Redis.',
      },
      {
        skill: 'Testing & CI/CD Pipelines',
        current: 60,
        required: 78,
        gap: 18,
        priority: 'Medium',
        recommendation: 'Write Vitest unit tests and Playwright E2E smoke tests.',
      },
    ],
    missingSkills: ['WebSockets & Real-time State', 'Distributed Event Buses (Kafka/RabbitMQ)', 'Edge Computing (Cloudflare Workers)'],
    recommendedAction: 'Implement Redis caching layers and write end-to-end integration test suites.',
  },
}

export const sixStageCareerRoadmap = [
  {
    step: 1,
    id: 'assessment',
    title: 'Career Assessment',
    status: 'completed' as const,
    badge: '100% Verified',
    desc: 'Evaluate cognitive skills, coding baseline, and academic strengths to pinpoint your best tech career match.',
    deliverable: 'Verified Career Match: Machine Learning Engineer (94% Match)',
    milestones: [
      'Interest & Cognitive Aptitude Mapping',
      'Technical Baseline Benchmarking',
      'Top 3 High-Growth Career Alignments',
    ],
  },
  {
    step: 2,
    id: 'learning',
    title: 'Core Learning Paths',
    status: 'in-progress' as const,
    badge: '82% Completed',
    desc: 'Structured curriculum closing foundational gaps across Data Structures, Algorithms, and ML mathematics.',
    deliverable: '120 DSA Problems Solved + ML Math Toolkit Completed',
    milestones: [
      'Advanced Trees, Graphs & Dynamic Programming',
      'Multivariable Calculus & Linear Algebra for ML',
      'Python Object-Oriented Design & Clean Code',
    ],
  },
  {
    step: 3,
    id: 'projects',
    title: 'Flagship Portfolio Projects',
    status: 'in-progress' as const,
    badge: 'In Progress (60%)',
    desc: 'Build 3 production-grade, deployable applications with live cloud URLs, CI/CD, and documented architecture.',
    deliverable: 'Real-Time Neural Recommendation Engine deployed on AWS',
    milestones: [
      'Full-Stack ML Microservice with FastAPI',
      'Docker Containerization & GitHub Actions CI/CD',
      'Comprehensive Technical Documentation & Demo Video',
    ],
  },
  {
    step: 4,
    id: 'certifications',
    title: 'Industry Certifications',
    status: 'in-progress' as const,
    badge: '2 / 3 Earned',
    desc: 'Earn globally recognized certifications from AWS, DeepLearning.AI, and Google to validate your competencies.',
    deliverable: 'AWS Certified Cloud Practitioner + Coursera ML Specialization',
    milestones: [
      'AWS Cloud Practitioner (Passed · Score 890/1000)',
      'Coursera Deep Learning Specialization (Completed)',
      'AWS Solutions Architect Associate (Target: Nov 2026)',
    ],
  },
  {
    step: 5,
    id: 'internship',
    title: 'Internship & OA Pipeline',
    status: 'active' as const,
    badge: 'Active Applications',
    desc: 'Execute a structured application sprint across verified tech internships with OA and technical interview prep.',
    deliverable: 'Nexus Labs ML Research Intern Interview Scheduled',
    milestones: [
      'Resume Audit & LinkedIn Optimization (82% Readiness)',
      '15 Targeted Applications submitted via Kanban Tracker',
      'Technical & Behavioral Mock Interviews with AI Mentor',
    ],
  },
  {
    step: 6,
    id: 'placement',
    title: 'Placement & Job Ready',
    status: 'upcoming' as const,
    badge: 'Final Goal',
    desc: 'Final round technical interview mastery, offer evaluation, compensation benchmarks, and placement conversion.',
    deliverable: 'Tier-1 Product Placement Offer ($120k+ Base Package)',
    milestones: [
      'System Design Live Whiteboarding Mastery',
      'Offer Negotiation & Compensation Benchmarking',
      'Full Placement Readiness Certification',
    ],
  },
]

export const interactiveMonthlyRoadmaps = [
  {
    month: 'Month 1',
    theme: 'Core Foundations & DSA Mastery',
    badge: 'Completed',
    progress: 100,
    status: 'completed',
    milestones: [
      { title: 'Master Advanced Data Structures (Trees, Graphs, DP)', done: true },
      { title: 'Python for Data Science & Numerical Computing', done: true },
      { title: 'Linear Algebra & Multivariate Calculus Foundations', done: true },
    ],
    deliverable: 'Solved 120 DSA Problems + Built Numerical Linear Algebra Toolkit',
  },
  {
    month: 'Month 2',
    theme: 'ML Specialization & Cloud Deployment',
    badge: 'In Progress',
    progress: 68,
    status: 'in-progress',
    milestones: [
      { title: 'Coursera Supervised & Unsupervised Machine Learning', done: true },
      { title: 'AWS Certified Cloud Practitioner Exam Preparation', done: true },
      { title: 'Containerize ML Inference with Docker & FastAPI', done: false },
    ],
    deliverable: 'Live Inference Microservice Deployed on AWS with 99.2% Uptime',
  },
  {
    month: 'Month 3',
    theme: 'End-to-End Capstone & Interview Sprint',
    badge: 'Next Up',
    progress: 25,
    status: 'upcoming',
    milestones: [
      { title: 'Deploy Scalable Recommendation Engine with Redis & Vector DB', done: false },
      { title: 'Complete 10 System Design & Behavioral Mock Interviews', done: false },
      { title: 'Tailor & Submit Applications to 20 Verified Internships', done: false },
    ],
    deliverable: 'Production Portfolio + 5 Live Technical Interview Applications',
  },
]

export type InternshipStage = 'Saved' | 'Applied' | 'OA' | 'Interview' | 'Offer'

export const internshipStages: InternshipStage[] = [
  'Saved',
  'Applied',
  'OA',
  'Interview',
  'Offer',
]

export const internships: {
  id: string
  company: string
  logoBg: string
  role: string
  stage: InternshipStage
  date: string
  location: string
  stipend: string
  deadline: string
  tags: string[]
}[] = [
  {
    id: 'i1',
    company: 'Nexus AI Labs',
    logoBg: 'from-blue-600 to-indigo-600',
    role: 'ML Engineering Intern',
    stage: 'Interview',
    date: 'Aug 10, 2026',
    location: 'Bangalore (Hybrid)',
    stipend: '₹45,000 / mo',
    deadline: 'Technical Round 2: Aug 18',
    tags: ['PyTorch', 'Computer Vision', 'FastAPI'],
  },
  {
    id: 'i2',
    company: 'Nimbus Cloud Technologies',
    logoBg: 'from-purple-600 to-pink-600',
    role: 'Cloud Infrastructure Intern',
    stage: 'OA',
    date: 'Aug 06, 2026',
    location: 'Remote',
    stipend: '₹40,000 / mo',
    deadline: 'OA Due: Aug 17, 11:59 PM',
    tags: ['AWS', 'Docker', 'Terraform'],
  },
  {
    id: 'i3',
    company: 'DataForge Systems',
    logoBg: 'from-emerald-600 to-teal-600',
    role: 'Data Science Intern',
    stage: 'Offer',
    date: 'Jul 28, 2026',
    location: 'Hyderabad',
    stipend: '₹50,000 / mo',
    deadline: 'Offer Acceptance by Aug 25',
    tags: ['SQL', 'Python', 'Tableau'],
  },
  {
    id: 'i4',
    company: 'PixelWorks Studios',
    logoBg: 'from-amber-600 to-orange-600',
    role: 'Frontend Engineering Intern',
    stage: 'Applied',
    date: 'Aug 12, 2026',
    location: 'Remote',
    stipend: '₹35,000 / mo',
    deadline: 'Awaiting Application Review',
    tags: ['Next.js', 'Tailwind CSS', 'TypeScript'],
  },
  {
    id: 'i5',
    company: 'Quanta Distributed Systems',
    logoBg: 'from-cyan-600 to-blue-600',
    role: 'Backend Systems Intern',
    stage: 'Saved',
    date: 'Aug 14, 2026',
    location: 'Chennai (Hybrid)',
    stipend: '₹42,000 / mo',
    deadline: 'Apply before Aug 22',
    tags: ['Go / Node', 'PostgreSQL', 'Kafka'],
  },
  {
    id: 'i6',
    company: 'CoreAI Research Group',
    logoBg: 'from-rose-600 to-red-600',
    role: 'NLP & LLM Research Intern',
    stage: 'Saved',
    date: 'Aug 15, 2026',
    location: 'Pune (Remote)',
    stipend: '₹48,000 / mo',
    deadline: 'Applications close in 4 days',
    tags: ['HuggingFace', 'Transformers', 'LangChain'],
  },
]

export const interactiveInternships = internships

export const todaysFocus = [
  {
    id: 'f1',
    title: 'Solve 3 Dynamic Programming problems on LeetCode',
    priority: 'high' as const,
    category: 'DSA Sprint',
    estimatedTime: '1.5 hrs',
    done: true,
  },
  {
    id: 'f2',
    title: 'Prepare Nexus Labs Round 2 System Design Questions',
    priority: 'high' as const,
    category: 'Interview Prep',
    estimatedTime: '2.0 hrs',
    done: false,
  },
  {
    id: 'f3',
    title: 'Complete AWS Cloud Practitioner practice exam #3',
    priority: 'medium' as const,
    category: 'Certification',
    estimatedTime: '1.0 hr',
    done: false,
  },
]

export const pendingTasks = [
  {
    id: 't1',
    title: 'Review MLOps model serving architecture lecture',
    priority: 'high' as const,
    category: 'Learning',
    due: 'Today, 8:00 PM',
  },
  {
    id: 't2',
    title: 'Submit Nimbus Cloud Online Assessment (OA)',
    priority: 'high' as const,
    category: 'Internship',
    due: 'Tomorrow, 11:59 PM',
  },
  {
    id: 't3',
    title: 'Add live demo GIF & documentation to GitHub Portfolio',
    priority: 'medium' as const,
    category: 'Portfolio',
    due: 'Aug 19',
  },
  {
    id: 't4',
    title: 'Mock Interview with AI Mentor Kala on CNN Architectures',
    priority: 'medium' as const,
    category: 'Interview',
    due: 'Aug 20',
  },
]

export const upcomingDeadlines = [
  {
    id: 'd1',
    title: 'Nimbus Cloud OA Submission',
    date: 'Aug 17 · 11:59 PM',
    type: 'oa' as const,
    urgent: true,
  },
  {
    id: 'd2',
    title: 'Nexus Labs Technical Interview Round 2',
    date: 'Aug 18 · 11:00 AM',
    type: 'interview' as const,
    urgent: true,
  },
  {
    id: 'd3',
    title: 'Coursera ML Specialization Assignment #4',
    date: 'Aug 20 · 6:00 PM',
    type: 'academic' as const,
    urgent: false,
  },
  {
    id: 'd4',
    title: 'DataForge Internship Offer Acceptance Deadline',
    date: 'Aug 25 · 5:00 PM',
    type: 'offer' as const,
    urgent: false,
  },
]

export const recentAchievements = [
  {
    id: 'a1',
    title: 'AWS Certified Cloud Practitioner',
    desc: 'Scored 890/1000 on official certification',
    date: 'Yesterday',
    badge: 'Cloud Pioneer',
    icon: 'Award',
  },
  {
    id: 'a2',
    title: '5-Day Study Sprint Streak',
    desc: 'Maintained 4.5+ hours of focused daily study',
    date: '2 days ago',
    badge: 'Sprint Master',
    icon: 'Flame',
  },
  {
    id: 'a3',
    title: '94% Career Match Achieved',
    desc: 'Unlocked Top Match for ML Engineer',
    date: '3 days ago',
    badge: 'AI Aligned',
    icon: 'Sparkles',
  },
  {
    id: 'a4',
    title: '120 DSA Problems Solved',
    desc: 'Completed Binary Trees & Graphs module',
    date: '5 days ago',
    badge: 'DSA Grinder',
    icon: 'Target',
  },
]

export const aiMentorPrompts = [
  {
    id: 'p1',
    icon: 'BrainCircuit',
    label: 'How do I become an AI Engineer?',
    prompt: 'How do I become an AI Engineer from a Computer Science student background?',
  },
  {
    id: 'p2',
    icon: 'FileText',
    label: 'Review my Resume',
    prompt: 'Review my current student resume and give me 3 high-impact improvements for tech placements.',
  },
  {
    id: 'p3',
    icon: 'Calendar',
    label: 'Create a 30-Day Study Plan',
    prompt: 'Create an intensive 30-day placement study plan balancing DSA, system design, and ML.',
  },
  {
    id: 'p4',
    icon: 'Award',
    label: 'Recommend Certifications',
    prompt: 'Recommend the top industry certifications that tech recruiters actually value for ML and Cloud.',
  },
]

export const aiMentorReplies: Record<string, string> = {
  ai_engineer: `### 🚀 Step-by-Step Path to Becoming an AI/ML Engineer

1. **Mathematical Foundations (Weeks 1–4)**
   - **Linear Algebra**: Matrix operations, Eigenvalues, SVD, Vector spaces.
   - **Calculus & Probability**: Gradients, chain rule, Bayes' theorem, distributions.
2. **Applied Modeling & Frameworks (Weeks 5–8)**
   - Master **PyTorch** & **Scikit-Learn**; build linear regression, random forests, and CNNs from scratch.
   - Train and fine-tune Transformer models on HuggingFace datasets.
3. **MLOps & Production Engineering (Weeks 9–12)**
   - Containerize inference endpoints with **Docker** and **FastAPI**.
   - Implement experiment tracking with **MLflow** or **Weights & Biases**.
   - Deploy model endpoints to AWS (EC2/ECS) behind load balancers.
4. **Flagship Capstone Project**
   - Build an end-to-end recommendation engine or multimodal search engine with Vector DB (Milvus/Pinecone).`,

  resume_review: `### 📄 High-Impact Student Resume Audit

Based on your current profile (82% Readiness), here are the top 3 high-leverage tweaks:

1. **Quantify Engineering Impact**
   - ❌ *Built ML model to predict customer churn.*
   - ✅ *Developed PyTorch churn classifier with 91.4% F1-score; deployed FastAPI service handling 250+ req/sec.*
2. **Lead with Production Technologies**
   - Group skills into *Core Languages (Python, TypeScript, SQL)*, *ML Frameworks (PyTorch, HuggingFace)*, and *Cloud/DevOps (AWS, Docker, CI/CD)*.
3. **Highlight Verified Badges & Github Links**
   - Add your **AWS Cloud Practitioner** credential ID and live demo link for your flagship portfolio project right beneath your education header.`,

  study_plan: `### ⚡ Intensive 30-Day Placement Prep Sprint

- **Days 1–10: DSA & Core Problem Solving**
  - Solve 4 problems daily: 2 Dynamic Programming, 1 Graph/Tree, 1 Sliding Window.
  - Review time & space complexity for every solution.
- **Days 11–20: System Design & Framework Depth**
  - Study scalable system design: Caching (Redis), Rate Limiters, Load Balancers, Sharding.
  - Deep-dive into PyTorch autograd mechanics and Transformer attention heads.
- **Days 21–25: Mock Interviews & Behavioral Prep**
  - Conduct 3 technical mock interviews on Kalasuchi.
  - Practice STAR-method responses for leadership and problem-solving scenarios.
- **Days 26–30: Application Sprint & OA Mastery**
  - Submit 15 targeted applications via the Internship Kanban tracker.
  - Complete timed OA test runs.`,

  certifications: `### 🏆 Top Industry Certifications Tech Recruiters Value

1. **AWS Certified Solutions Architect – Associate (SAA-C03)**
   - *Why*: The gold standard for cloud infrastructure, networking, and system design credibility.
   - *Match*: **94%** for Cloud and ML Engineering roles.
2. **DeepLearning.AI Machine Learning Specialization (Coursera)**
   - *Why*: Created by Andrew Ng; proves foundational mastery of supervised, unsupervised, and reinforcement algorithms.
   - *Match*: **96%** for AI Engineer roles.
3. **Google Professional Data Engineer / Cloud Developer**
   - *Why*: Highly respected for BigQuery, Dataflow, and scalable data pipeline architecture.
4. **NPTEL Deep Learning with PyTorch**
   - *Why*: Academic rigor backed by IIT professors, excellent for campus placement portfolios.`,
}

export function getAiMentorReply(query: string): string {
  const q = query.toLowerCase()
  if (q.includes('ai engineer') || q.includes('become') || q.includes('machine learning')) {
    return aiMentorReplies.ai_engineer
  }
  if (q.includes('resume') || q.includes('cv') || q.includes('audit')) {
    return aiMentorReplies.resume_review
  }
  if (q.includes('study plan') || q.includes('30-day') || q.includes('plan') || q.includes('schedule')) {
    return aiMentorReplies.study_plan
  }
  if (q.includes('certif') || q.includes('recommend') || q.includes('credential') || q.includes('course')) {
    return aiMentorReplies.certifications
  }
  return `### 💡 AI Mentor Guidance

That is a fantastic question! Based on your target role as **Machine Learning Engineer** and your current **77% Career Readiness Score**, here is the recommended immediate step:

1. Prioritize closing your **MLOps** and **Deep Learning** gaps through hands-on project deployment.
2. Maintain your **5-Day Study Streak** by finishing today's DSA targets.
3. Prepare for your upcoming **Nexus Labs** interview on August 18th.

Would you like me to generate a tailored mock interview question or review your code implementation?`
}

export const skillRadar = [
  { skill: 'Programming', current: 88, target: 92 },
  { skill: 'ML Core', current: 65, target: 88 },
  { skill: 'Cloud (AWS)', current: 58, target: 78 },
  { skill: 'MLOps', current: 35, target: 75 },
  { skill: 'Data Structures', current: 78, target: 85 },
  { skill: 'System Design', current: 50, target: 78 },
]

export const skillProgressTrend = [
  { month: 'Jan', programming: 60, data: 40, cloud: 30 },
  { month: 'Feb', programming: 64, data: 46, cloud: 34 },
  { month: 'Mar', programming: 68, data: 52, cloud: 38 },
  { month: 'Apr', programming: 72, data: 58, cloud: 44 },
  { month: 'May', programming: 78, data: 62, cloud: 50 },
  { month: 'Jun', programming: 88, data: 68, cloud: 58 },
]

export const weeklyProductivity = [
  { day: 'Mon', hours: 4.5, score: 72 },
  { day: 'Tue', hours: 5.2, score: 80 },
  { day: 'Wed', hours: 3.8, score: 64 },
  { day: 'Thu', hours: 6.0, score: 90 },
  { day: 'Fri', hours: 5.5, score: 86 },
  { day: 'Sat', hours: 7.2, score: 95 },
  { day: 'Sun', hours: 2.4, score: 48 },
]

export const recentActivities = [
  {
    title: 'Completed "Python for Data Analysis" module',
    time: '2 hours ago',
    type: 'learning',
  },
  {
    title: 'Applied to Software Engineering Internship at Nexus Labs',
    time: '5 hours ago',
    type: 'internship',
  },
  {
    title: 'Earned AWS Cloud Practitioner badge',
    time: 'Yesterday',
    type: 'certification',
  },
  {
    title: 'Updated career assessment — new match: ML Engineer (94%)',
    time: '2 days ago',
    type: 'assessment',
  },
  {
    title: 'Reached weekly study goal of 30 hours',
    time: '3 days ago',
    type: 'goal',
  },
]

export const skillGap = [
  { skill: 'Python', current: 88, required: 92 },
  { skill: 'Machine Learning', current: 65, required: 88 },
  { skill: 'SQL & Databases', current: 72, required: 80 },
  { skill: 'Cloud (AWS)', current: 58, required: 78 },
  { skill: 'System Design', current: 50, required: 78 },
  { skill: 'Data Structures', current: 78, required: 85 },
  { skill: 'MLOps', current: 35, required: 75 },
  { skill: 'Deep Learning', current: 52, required: 80 },
]

export const certifications = [
  {
    name: 'Machine Learning Specialization',
    provider: 'Coursera',
    level: 'Intermediate',
    duration: '3 months',
    match: 96,
    tag: 'ML',
  },
  {
    name: 'Deep Learning with PyTorch',
    provider: 'NPTEL',
    level: 'Advanced',
    duration: '12 weeks',
    match: 91,
    tag: 'Deep Learning',
  },
  {
    name: 'AWS Certified Machine Learning',
    provider: 'AWS',
    level: 'Advanced',
    duration: '2 months',
    match: 88,
    tag: 'Cloud',
  },
  {
    name: 'AWS Solutions Architect Associate',
    provider: 'AWS',
    level: 'Intermediate',
    duration: '2 months',
    match: 94,
    tag: 'Cloud',
  },
  {
    name: 'Google Data Analytics',
    provider: 'Google',
    level: 'Beginner',
    duration: '6 months',
    match: 82,
    tag: 'Data',
  },
]

export const weeklyGoals = [
  { id: 'w1', title: 'Solve 15 LeetCode DP & Graph Problems', progress: 100 },
  { id: 'w2', title: 'Finish Neural Networks & Backprop Lab', progress: 80 },
  { id: 'w3', title: 'Deploy FastAPI Microservice to AWS EC2', progress: 60 },
  { id: 'w4', title: 'Draft ML Engineer Resume & Polish GitHub', progress: 75 },
]

export const monthlyGoals = [
  { id: 'm1', title: 'Finish ML Specialization Course 1', progress: 72, milestone: '4 / 6 modules' },
  { id: 'm2', title: 'Earn AWS Cloud Practitioner', progress: 100, milestone: 'Certified' },
  { id: 'm3', title: 'Build portfolio recommendation project', progress: 60, milestone: 'API deployed' },
]

export const subjects = [
  { name: 'Machine Learning', hours: 42, progress: 68, grade: 'A-' },
  { name: 'Data Structures', hours: 55, progress: 82, grade: 'A' },
  { name: 'Database Systems', hours: 30, progress: 74, grade: 'B+' },
  { name: 'Operating Systems', hours: 24, progress: 60, grade: 'B' },
  { name: 'Cloud Computing', hours: 18, progress: 45, grade: 'B-' },
]

export type TodoPriority = 'high' | 'medium' | 'low'
export type TodoColumn = 'todo' | 'in-progress' | 'done'

export const todos: {
  id: string
  title: string
  priority: TodoPriority
  category: string
  due: string
  column: TodoColumn
}[] = [
  { id: 't1', title: 'Revise linear algebra & gradient descent notes', priority: 'high', category: 'Study', due: 'Aug 16', column: 'todo' },
  { id: 't2', title: 'Mock interview with AI mentor Kala', priority: 'high', category: 'Career', due: 'Aug 17', column: 'todo' },
  { id: 't3', title: 'Submit Nimbus Cloud Online Assessment', priority: 'high', category: 'Internship', due: 'Aug 17', column: 'in-progress' },
  { id: 't4', title: 'Build and deploy recommendation microservice', priority: 'high', category: 'Project', due: 'Aug 19', column: 'in-progress' },
  { id: 't5', title: 'Read MLOps containerization best practices', priority: 'low', category: 'Learning', due: 'Aug 20', column: 'todo' },
  { id: 't6', title: 'Submit DSA Graph theory assignment', priority: 'medium', category: 'Study', due: 'Aug 14', column: 'done' },
  { id: 't7', title: 'Complete AWS IAM & Security Hands-on Lab', priority: 'medium', category: 'Learning', due: 'Aug 13', column: 'done' },
]

export const journeyMilestones = sixStageCareerRoadmap.map((s) => ({
  title: s.title,
  desc: s.deliverable,
  done: s.status === 'completed',
  active: s.status === 'active' || s.status === 'in-progress',
}))

export const journeyStats = [
  { label: 'Skills Mastered', value: 22, total: 30 },
  { label: 'Certifications Earned', value: 2, total: 3 },
  { label: 'Internships In Pipeline', value: 6, total: 6 },
  { label: 'Career Readiness', value: 77, total: 100, isPercent: true },
]

export const monthlyPerformance = [
  { month: 'Feb', goals: 62, skills: 48 },
  { month: 'Mar', goals: 70, skills: 56 },
  { month: 'Apr', goals: 65, skills: 62 },
  { month: 'May', goals: 80, skills: 70 },
  { month: 'Jun', goals: 88, skills: 76 },
  { month: 'Jul', goals: 92, skills: 82 },
]

export const goalCompletion = [
  { name: 'Completed', value: 68 },
  { name: 'In Progress', value: 22 },
  { name: 'Pending', value: 10 },
]

export const heatmap = Array.from({ length: 7 }).map((_, day) =>
  Array.from({ length: 12 }).map((_, week) => ({
    day,
    week,
    value: Math.round(Math.abs(Math.sin(day * 1.3 + week * 0.7)) * 4),
  })),
)

export const notifications = [
  {
    id: 'n1',
    title: 'Nexus Labs Technical Interview Round 2',
    desc: 'ML Engineering Intern interview scheduled for tomorrow at 11:00 AM',
    type: 'internship',
    time: '1h ago',
    unread: true,
  },
  {
    id: 'n2',
    title: 'Nimbus Cloud OA Deadline Approaching',
    desc: 'Complete your Online Assessment by tomorrow 11:59 PM',
    type: 'internship',
    time: '3h ago',
    unread: true,
  },
  {
    id: 'n3',
    title: '5-Day Streak Milestone Reached!',
    desc: 'You logged 34.6 hours this week — Sprint Master badge unlocked',
    type: 'goal',
    time: '6h ago',
    unread: true,
  },
  {
    id: 'n4',
    title: 'New AI Placement Roadmap Generated',
    desc: 'Your updated assessment unlocked a 94% ML Engineer match',
    type: 'assessment',
    time: 'Yesterday',
    unread: false,
  },
]

export const assessmentSections = [
  {
    id: 'interests',
    title: 'Interest Assessment',
    desc: 'What genuinely excites you?',
    icon: 'Heart',
    questions: [
      'I enjoy solving complex algorithmic and logical problems',
      'I like training AI models and finding patterns in high-dimensional data',
      'I prefer building full-stack applications with modern UI frameworks',
      'I enjoy designing resilient cloud networks and distributed infrastructure',
    ],
  },
  {
    id: 'skills',
    title: 'Skill Assessment',
    desc: 'Rate your current technical depth',
    icon: 'Gauge',
    questions: [
      'Python programming, OOP, and data structures',
      'Machine Learning mathematics and statistics',
      'Cloud platforms (AWS/GCP) and containerization',
      'System design, APIs, and database optimization',
    ],
  },
  {
    id: 'academic',
    title: 'Academic Background',
    desc: 'Your education context',
    icon: 'GraduationCap',
    questions: [
      'Strong performance in core engineering subjects',
      'Practical lab and independent project experience',
      'Relevant coursework in algorithms and operating systems',
      'Hackathons and technical coding competition experience',
    ],
  },
  {
    id: 'domains',
    title: 'Target Tech Domains',
    desc: 'Where do you see yourself excelling?',
    icon: 'Layers',
    questions: [
      'Artificial Intelligence & Machine Learning',
      'Cloud Solutions & DevOps Engineering',
      'Full-Stack Software Development',
      'Data Engineering & Large-Scale Pipelines',
    ],
  },
  {
    id: 'goals',
    title: 'Placement Goals',
    desc: 'Your ambition and priority timeline',
    icon: 'Flag',
    questions: [
      'I aim to land a high-growth tier-1 tech engineering role',
      'Securing a competitive paid internship this semester is my priority',
      'I want a structured daily roadmap to stay accountable',
      'I want personalized 24/7 AI coaching for technical interviews',
    ],
  },
]

export const careerRecommendations = [
  {
    title: 'Machine Learning Engineer',
    match: 94,
    demand: 'Very High',
    salary: '$120k–$165k',
    strengths: ['Strong Python', 'Math aptitude', 'Problem solving'],
    improvements: ['MLOps', 'System design', 'Cloud deployment'],
    scope: 'Explosive growth in AI adoption across every industry through 2030.',
  },
  {
    title: 'Data Scientist',
    match: 89,
    demand: 'High',
    salary: '$110k–$150k',
    strengths: ['Statistics', 'Data storytelling', 'SQL'],
    improvements: ['Deep learning', 'Big data tools', 'A/B testing'],
    scope: 'Consistently ranked among top emerging roles with strong salaries.',
  },
  {
    title: 'Cloud Solutions Architect',
    match: 82,
    demand: 'High',
    salary: '$125k–$170k',
    strengths: ['Systems thinking', 'Networking basics', 'Curiosity'],
    improvements: ['AWS depth', 'Security', 'IaC (Terraform)'],
    scope: 'Cloud migration continues to drive massive demand for architects.',
  },
  {
    title: 'Full-Stack Developer',
    match: 78,
    demand: 'High',
    salary: '$105k–$145k',
    strengths: ['JavaScript / TypeScript', 'UI sense', 'APIs'],
    improvements: ['Testing', 'DevOps', 'Distributed Caching'],
    scope: 'Backbone of product teams — versatile and always in high demand.',
  },
]
