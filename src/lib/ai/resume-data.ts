export const resumeData = {
  name: "Vinoth P",
  title: "Software Engineer",
  subtitle: "Building Enterprise Frontend Systems",
  location: "Bangalore, India",
  phone: "+91 8883333842",
  email: "vinothpraba347@gmail.com",
  linkedin: "https://www.linkedin.com/in/vinoth-praba",
  github: "https://github.com/vinoth-praba",
  summary:
    "Software Engineer with 2 years of experience building scalable web applications using React.js, Next.js, TypeScript, and Vite. Skilled in developing reusable components, optimizing application performance, managing server state, and creating clean, maintainable, user-friendly interfaces.",
  skills: {
    languagesAndFrameworks: ["React.js", "Next.js", "TypeScript", "JavaScript", "Vite"],
    stateAndForms: ["TanStack Query", "Zustand", "React Hook Form", "Zod"],
    stylingAndTooling: ["Tailwind CSS", "Storybook", "REST APIs / Axios", "Git / GitHub", "JIRA"],
  },
  experience: {
    company: "Grasko Solutions",
    role: "Software Engineer",
    period: "2024 – Present",
    location: "Bangalore, India",
    highlights: [
      "Developed enterprise healthcare applications using React.js, Next.js, TypeScript, Tailwind CSS, and Vite.",
      "Built reusable shared library components and documented them using Storybook, improving cross-team consistency.",
      "Reduced redundant API calls by implementing TanStack Query caching and optimized data-fetching strategies.",
      "Developed complex, validated forms using React Hook Form and Zod, improving data integrity across workflows.",
      "Integrated REST APIs and managed server state with TanStack Query across multiple product portals.",
      "Improved application performance through code splitting, lazy loading, and dynamic imports.",
      "Collaborated cross-functionally with backend, QA, and product teams to deliver scalable solutions.",
      "Worked on shared libraries and integrated across 4 projects.",
    ],
  },
  projects: [
    {
      slug: "identity-admin-portals",
      name: "Identity Admin & Agency Portals",
      tagline: "Role-based identity management with SSO/MFA and RBAC",
      tech: ["Next.js"],
      overview:
        "Enterprise identity management portals enabling multi-agency onboarding, SSO/MFA configuration, and Role-Based Access Control (RBAC) for healthcare organizations.",
      problem:
        "Healthcare organizations needed a centralized identity management system to handle multi-agency onboarding with strict security requirements including SSO, MFA, and granular role-based permissions.",
      contribution: [
        "Developed role-based identity management portals with multi-agency onboarding capabilities",
        "Implemented SSO/MFA configuration flows",
        "Built Role-Based Access Control (RBAC) system with product-level permission overrides",
        "Added strict IP restrictions and comprehensive audit history tracking",
      ],
      architecture:
        "Next.js App Router with server-side authentication, middleware-based route protection, and client-side permission management. RBAC implemented through a hierarchical permission tree with override capabilities at the product level.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "TanStack Query", "React Hook Form", "Zod"],
      challenges: [
        "Designing a flexible RBAC system that supports both global and product-level permission overrides",
        "Implementing IP-based restrictions without impacting user experience",
        "Building comprehensive audit trails that capture all identity-related actions",
      ],
      impact: [
        "Enabled secure multi-agency onboarding with granular access control",
        "Improved security posture with SSO/MFA and IP restrictions",
        "Provided complete audit visibility for compliance requirements",
      ],
      timeline: "2024",
    },
    {
      slug: "member-service-ux",
      name: "Member Service UX",
      tagline: "Member management workflows for healthcare operations",
      tech: ["Next.js"],
      overview:
        "Comprehensive member management platform handling onboarding, eligibility verification, authorization management, and cost-share processing for healthcare members.",
      problem:
        "Healthcare administrators needed a unified platform to manage the complete member lifecycle — from onboarding through eligibility verification to authorization and cost-share processing — with support for complex CDS workflows and bulk operations.",
      contribution: [
        "Built member onboarding workflows with eligibility verification",
        "Developed authorization management and cost-share processing modules",
        "Integrated complex CDS workflows into the member service pipeline",
        "Streamlined bulk data operations with robust file import/export capabilities",
      ],
      architecture:
        "Next.js with modular feature-based architecture. TanStack Query for server state management, React Hook Form + Zod for complex form validation, and bulk operations handled through streaming file processing.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "TanStack Query", "React Hook Form", "Zod", "Axios"],
      challenges: [
        "Handling complex CDS workflow integrations with multiple conditional paths",
        "Building robust bulk file import/export with data validation",
        "Managing form state across multi-step authorization workflows",
      ],
      impact: [
        "Streamlined member onboarding and verification processes",
        "Enabled efficient bulk data operations for administrators",
        "Improved data integrity through validated form workflows",
      ],
      timeline: "2024",
    },
    {
      slug: "referral-ux-service",
      name: "Referral UX Service",
      tagline: "End-to-end referral lifecycle management",
      tech: ["React.js", "Vite"],
      overview:
        "Referral lifecycle management platform supporting digital inbox processing, email/fax triage, clinician matching, and automated family intake with drag-and-drop stage management.",
      problem:
        "The referral process involved manual triage of emails and faxes, time-consuming clinician matching, and lacked a structured pipeline for tracking referral stages from intake to completion.",
      contribution: [
        "Developed end-to-end referral lifecycle management system",
        "Built digital inbox processing with email/fax triage capabilities",
        "Implemented automated clinician matching algorithms",
        "Created automated family intake forms",
        "Built drag-and-drop stage management boards",
        "Designed customizable saved dashboard views",
      ],
      architecture:
        "React.js with Vite for fast development. Drag-and-drop powered by custom DnD implementation. Saved views persisted through user preference management. Dashboard data served via REST APIs with TanStack Query caching.",
      technologies: ["React.js", "Vite", "TypeScript", "Tailwind CSS", "TanStack Query", "Zustand", "Axios"],
      challenges: [
        "Building an intuitive drag-and-drop board that handles complex referral stages",
        "Implementing email/fax triage with automated categorization",
        "Designing flexible saved dashboard views that adapt to user preferences",
      ],
      impact: [
        "Reduced manual referral triage time with automated inbox processing",
        "Improved clinician matching accuracy and speed",
        "Enhanced user productivity with customizable dashboard views",
      ],
      timeline: "2024",
    },
    {
      slug: "timesheet-ux-service",
      name: "Timesheet UX Service",
      tagline: "Timesheet and payroll management with dynamic field mapping",
      tech: ["Next.js"],
      overview:
        "Timesheet and payroll management platform covering caregiver visit tracking, manual entry overrides, overtime monitoring, and vendor file import with complex dynamic field-level mapping.",
      problem:
        "Payroll management required tracking caregiver visits, handling manual corrections, monitoring overtime, and importing vendor files with varying formats — all within a single cohesive interface.",
      contribution: [
        "Built timesheet and payroll management workflows",
        "Developed caregiver visit tracking with manual entry overrides",
        "Implemented overtime monitoring system",
        "Designed robust vendor file import features with complex dynamic field-level mapping",
      ],
      architecture:
        "Next.js with dynamic field mapping engine for vendor file imports. Visit tracking through real-time data synchronization. Overtime calculations performed client-side with server validation.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "TanStack Query", "React Hook Form", "Zod"],
      challenges: [
        "Building a dynamic field mapping engine that adapts to different vendor file formats",
        "Handling real-time visit tracking with manual override capabilities",
        "Calculating overtime with complex business rules",
      ],
      impact: [
        "Streamlined payroll management with automated visit tracking",
        "Reduced manual data entry errors with dynamic field mapping",
        "Improved overtime monitoring and compliance",
      ],
      timeline: "2024",
    },
  ],
  education: {
    degree: "Bachelor of Computer Science Engineering",
    institution: "Jeppiaar Institute of Technology",
    period: "2019 – 2023",
    location: "Chennai, Tamil Nadu",
    cgpa: "7.5",
  },
  hobbies: ["Poker"],
  aiTools: [
    {
      name: "Windsurf",
      capabilities: ["Code Generation", "Debugging", "Refactoring", "Architecture", "Code Reviews"],
      description: "AI-powered IDE that accelerates full-cycle development from code generation to architectural planning.",
    },
    {
      name: "GitHub Copilot",
      capabilities: ["Code Completion", "Test Generation", "Documentation", "Boilerplate Reduction"],
      description: "Inline AI pair programmer that suggests code completions and generates tests in real-time.",
    },
    {
      name: "ChatGPT",
      capabilities: ["Problem Solving", "Code Explanation", "Architecture Design", "Learning"],
      description: "Conversational AI for complex problem-solving, architecture discussions, and rapid learning.",
    },
    {
      name: "Claude",
      capabilities: ["Code Analysis", "Long Context Reasoning", "Refactoring", "Documentation"],
      description: "AI assistant excelling at deep code analysis, long-context reasoning, and comprehensive documentation.",
    },
    {
      name: "Cursor",
      capabilities: ["Code Generation", "Multi-file Editing", "Codebase Understanding", "Refactoring"],
      description: "AI-first code editor with deep codebase understanding and multi-file editing capabilities.",
    },
  ],
  navLinks: [
    { label: "Home", href: "/", icon: "Home" },
    { label: "AI Chat", href: "/chat", icon: "MessageSquare" },
    { label: "Projects", href: "/projects", icon: "FolderGit2" },
    { label: "Skills", href: "/skills", icon: "Network" },
    { label: "Experience", href: "/experience", icon: "GitBranch" },
    { label: "AI Engineering", href: "/ai-engineering", icon: "Bot" },
    { label: "Micro Frontend", href: "/micro-frontend", icon: "Boxes" },
    { label: "Shared Library", href: "/shared-library", icon: "Library" },
    { label: "GitHub", href: "/github", icon: "Github" },
    { label: "Resume", href: "/resume", icon: "FileText" },
    { label: "Contact", href: "/contact", icon: "Mail" },
  ],
};

export type ResumeData = typeof resumeData;
