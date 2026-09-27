export const skillGroups = [
  {
    index: "01",
    title: "Frontend Systems",
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "Vite"],
    proof: "Shared component library integrated across 4 production products",
  },
  {
    index: "02",
    title: "Interface Engineering",
    skills: ["Tailwind CSS", "Storybook", "Responsive UI", "Accessibility"],
    proof:
      "Reusable components documented in Storybook for cross-team consistency",
  },
  {
    index: "03",
    title: "Data & State",
    skills: ["TanStack Query", "Zustand", "React Hook Form", "Zod"],
    proof:
      "TanStack Query caching cut redundant API calls; RHF + Zod validated complex forms",
  },
  {
    index: "04",
    title: "Product Engineering",
    skills: [
      "REST APIs / Axios",
      "Code splitting",
      "Lazy loading",
      "Git / GitHub",
      "JIRA",
    ],
    proof:
      "Shipped performance improvements via code splitting and dynamic imports",
  },
] as const;

export const aiTools = [
  {
    name: "Windsurf",
    capabilities: [
      "Code Generation",
      "Debugging",
      "Refactoring",
      "Architecture",
      "Code Reviews",
    ],
    description:
      "AI-powered IDE that accelerates full-cycle development from code generation to architectural planning.",
  },
  {
    name: "GitHub Copilot",
    capabilities: [
      "Code Completion",
      "Test Generation",
      "Documentation",
      "Boilerplate Reduction",
    ],
    description:
      "Inline AI pair programmer that suggests code completions and generates tests in real-time.",
  },
  {
    name: "ChatGPT",
    capabilities: [
      "Problem Solving",
      "Code Explanation",
      "Architecture Design",
      "Learning",
    ],
    description:
      "Conversational AI for complex problem-solving, architecture discussions, and rapid learning.",
  },
  {
    name: "Claude",
    capabilities: [
      "Code Analysis",
      "Long Context Reasoning",
      "Refactoring",
      "Documentation",
    ],
    description:
      "AI assistant excelling at deep code analysis, long-context reasoning, and comprehensive documentation.",
  },
  {
    name: "Cursor",
    capabilities: [
      "Code Generation",
      "Multi-file Editing",
      "Codebase Understanding",
      "Refactoring",
    ],
    description:
      "AI-first code editor with deep codebase understanding and multi-file editing capabilities.",
  },
] as const;
