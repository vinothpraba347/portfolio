export interface Project {
  slug: string;
  name: string;
  tagline: string;
  domain: string;
  tech: string[];
  overview: string;
  problem: string;
  approach: string;
  contribution: string[];
  architecture: string;
  keyDecisions: string[];
  technologies: string[];
  challenges: string[];
  impact: string[];
  reflection: string;
  timeline: string;
}

export const projects: Project[] = [
  {
    slug: "identity-admin-portals",
    name: "Identity Admin & Agency Portals",
    tagline: "Role-based identity management with SSO/MFA and RBAC",
    domain: "Identity & Access",
    tech: ["Next.js"],
    overview:
      "Enterprise identity management portals enabling multi-agency onboarding, SSO/MFA configuration, and Role-Based Access Control (RBAC) for healthcare organizations.",
    problem:
      "Healthcare organizations needed a centralized identity management system to handle multi-agency onboarding with strict security requirements including SSO, MFA, and granular role-based permissions.",
    approach:
      "Modeled access as a hierarchical permission tree first, then built the UI around it — so global and product-level overrides share one mental model instead of two separate systems.",
    contribution: [
      "Developed role-based identity management portals with multi-agency onboarding capabilities",
      "Implemented SSO/MFA configuration flows",
      "Built Role-Based Access Control (RBAC) system with product-level permission overrides",
      "Added strict IP restrictions and comprehensive audit history tracking",
    ],
    architecture:
      "Next.js App Router with server-side authentication, middleware-based route protection, and client-side permission management. RBAC implemented through a hierarchical permission tree with override capabilities at the product level.",
    keyDecisions: [
      "Hierarchical permission tree over flat role lists — one model covers global and product-level overrides",
      "Middleware-level route protection so unauthorized paths never render",
      "Audit events captured at the action layer for complete compliance trails",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "React Hook Form",
      "Zod",
    ],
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
    reflection:
      "The hardest part wasn't the permission logic — it was making a deeply hierarchical system feel simple to an admin who just wants to grant access. Modeling the domain before the UI paid off.",
    timeline: "2024",
  },
  {
    slug: "member-service-ux",
    name: "Member Service UX",
    tagline: "Member management workflows for healthcare operations",
    domain: "Member Operations",
    tech: ["Next.js"],
    overview:
      "Comprehensive member management platform handling onboarding, eligibility verification, authorization management, and cost-share processing for healthcare members.",
    problem:
      "Healthcare administrators needed a unified platform to manage the complete member lifecycle — from onboarding through eligibility verification to authorization and cost-share processing — with support for complex CDS workflows and bulk operations.",
    approach:
      "Broke the member lifecycle into feature modules with strict boundaries, then standardized every form on React Hook Form + Zod so validation rules live with the schema, not scattered across components.",
    contribution: [
      "Built member onboarding workflows with eligibility verification",
      "Developed authorization management and cost-share processing modules",
      "Integrated complex CDS workflows into the member service pipeline",
      "Streamlined bulk data operations with robust file import/export capabilities",
    ],
    architecture:
      "Next.js with modular feature-based architecture. TanStack Query for server state management, React Hook Form + Zod for complex form validation, and bulk operations handled through streaming file processing.",
    keyDecisions: [
      "Feature-based module boundaries so lifecycle stages evolve independently",
      "Schema-first forms — Zod schemas drive both UI validation and payload shape",
      "Streaming file processing for bulk imports instead of loading entire files into memory",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "React Hook Form",
      "Zod",
      "Axios",
    ],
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
    reflection:
      "Multi-step workflows taught me that form state is application state — once validation, persistence, and step navigation were treated as one system, the complexity flattened out.",
    timeline: "2024",
  },
  {
    slug: "referral-ux-service",
    name: "Referral UX Service",
    tagline: "End-to-end referral lifecycle management",
    domain: "Referral Pipeline",
    tech: ["React.js", "Vite"],
    overview:
      "Referral lifecycle management platform supporting digital inbox processing, email/fax triage, clinician matching, and automated family intake with drag-and-drop stage management.",
    problem:
      "The referral process involved manual triage of emails and faxes, time-consuming clinician matching, and lacked a structured pipeline for tracking referral stages from intake to completion.",
    approach:
      "Designed the pipeline as a visible system: every referral lives on a stage board, so triage, matching, and intake read as one continuous flow rather than disconnected screens.",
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
    keyDecisions: [
      "Custom drag-and-drop over a library — full control over stage semantics and keyboard behavior",
      "Saved views as persisted user preferences rather than URL-only state",
      "TanStack Query caching layer between the board and REST APIs to keep interactions instant",
    ],
    technologies: [
      "React.js",
      "Vite",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "Axios",
    ],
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
    reflection:
      "A board UI only works if state transitions are trustworthy. Getting drag interactions right meant modeling stages as data first — the visuals followed from the state machine.",
    timeline: "2024",
  },
  {
    slug: "timesheet-ux-service",
    name: "Timesheet UX Service",
    tagline: "Timesheet and payroll management with dynamic field mapping",
    domain: "Payroll & Time",
    tech: ["Next.js"],
    overview:
      "Timesheet and payroll management platform covering caregiver visit tracking, manual entry overrides, overtime monitoring, and vendor file import with complex dynamic field-level mapping.",
    problem:
      "Payroll management required tracking caregiver visits, handling manual corrections, monitoring overtime, and importing vendor files with varying formats — all within a single cohesive interface.",
    approach:
      "Treated vendor file imports as a mapping problem, not a parsing problem — a dynamic field-mapping engine lets each vendor format declare how its columns land in the timesheet model.",
    contribution: [
      "Built timesheet and payroll management workflows",
      "Developed caregiver visit tracking with manual entry overrides",
      "Implemented overtime monitoring system",
      "Designed robust vendor file import features with complex dynamic field-level mapping",
    ],
    architecture:
      "Next.js with dynamic field mapping engine for vendor file imports. Visit tracking through real-time data synchronization. Overtime calculations performed client-side with server validation.",
    keyDecisions: [
      "Dynamic field-mapping engine — new vendor formats configure mappings instead of requiring code changes",
      "Manual overrides modeled as first-class entries alongside tracked visits",
      "Client-side overtime calculation mirrored by server validation for correctness",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "React Hook Form",
      "Zod",
    ],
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
    reflection:
      "Payroll software earns trust by being boring — every edge case in overrides and overtime had to be explicit. The field-mapping engine turned what would have been per-vendor code into configuration.",
    timeline: "2024",
  },
];
