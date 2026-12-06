// Portfolio copy shared by seed.ts (fresh database) and update-content.ts (existing database).

export const site = {
  siteTitle: "Pratyush Narayan | Full-Stack AI Engineer · MERN & MEAN",
  siteDescription:
    "Full-stack AI engineer in Noida building LLM apps, agentic workflows and RAG systems on the MERN and MEAN stacks. Helped ship 12+ products at Quess Corp.",
  sections: [
    { key: "hero", title: "Hero", subtitle: "" },
    { key: "shipped", title: "Helped ship to production", subtitle: "" },
    { key: "metrics", title: "Metrics", subtitle: "", enabled: false },
    { key: "about", title: "About", subtitle: "" },
    {
      key: "projects",
      title: "Selected work.",
      subtitle: "AI systems and production apps, newest first.",
    },
    {
      key: "approach",
      title: "From brief to production.",
      subtitle: "The process I follow on every project, whether it ships an LLM feature or a login page.",
    },
    {
      key: "experience",
      title: "Where I've built.",
      subtitle: "Full-stack and AI engineering across product teams.",
    },
    {
      key: "skills",
      title: "Models, stack, tools.",
      subtitle: "AI, MERN, MEAN and everything around them.",
    },
    {
      key: "achievements",
      title: "Recognition",
      subtitle: "Awards, letters of recommendation and certifications.",
    },
    { key: "education", title: "Education", subtitle: "" },
    { key: "testimonials", title: "What people say", subtitle: "", enabled: false },
    {
      key: "contact",
      title: "Have an AI idea? Let's ship it.",
      subtitle: "Full-time roles, freelance builds, or a second pair of eyes on an LLM feature.",
    },
  ],
};

export const profile = {
  headline: "Full-stack AI, shipped to production.",
  positioningStatement:
    "Full-stack AI engineer with 3+ years across the MERN and MEAN stacks. I build LLM-powered products end to end, from agentic workflows and RAG pipelines to the React, Angular, Next.js and Node.js apps they run in. Helped ship 12+ production products at Quess Corp.",
  bio: "I build AI into products people actually use. At Quess Corp I'm part of the product team behind the company's hiring, HR and benefits platforms, where I've helped ship 12+ products to production and own frontends and secure API integrations. Before that I worked on AppStorys, Appversal's in-app engagement platform. Outside work I build LLM systems like CareerPulse, an agentic job-search assistant that reads Gmail, classifies updates with Gemini and keeps an application board current on its own.",
  journey:
    "I've been building production software since 2023. At MyCTO Innovations I delivered client web products end to end on the MERN stack. At Stanza Logistics I rebuilt a real-time logistics tracking portal over WebSockets and cut page load time by 35%. At Appversal I worked on AppStorys, building SDK-style UI components and data-heavy dashboards in React, Next.js and TypeScript. Since July 2025 I've been at Quess Corp, helping ship hiring, HR and benefits products used across the company. Alongside that I build applied AI: LLM pipelines, agent workflows, retrieval and the guardrails that make them safe to put in front of users.",
  currentFocus:
    "Agentic AI workflows, RAG over real user and enterprise data, structured LLM outputs and evals, plus the unglamorous parts that make AI reliable in production: rate limits, retries, fallback models and audit trails.",
  philosophy:
    "Product first, code second. I ship a small working version fast, then make it secure and easy to maintain. AI handles the messy text; anything that has to be right lives in tested code.",
  availabilityMessage: "Open to full-stack AI engineering roles",
  profileImage: "/images/pratyush-portrait.png",
  resumeUrl: "/Pratyush_Narayan_Resume.pdf",
  metrics: [
    { label: "Products helped ship", value: "12+" },
    { label: "Years building", value: "3+" },
    { label: "Awards in year one", value: "3" },
    { label: "Companies", value: "4" },
  ],
};

export const experience = [
  {
    company: "Quess Corp",
    role: "Software Developer",
    location: "Noida, India",
    startDate: "Jul 2025",
    current: true,
    description:
      "Full-stack and integration work in the product team behind Quess Corp's hiring, HR and benefits platforms, from candidate-facing job sites to internal admin tools.",
    achievements: [
      "Helped ship 12+ production products as part of the product team, building frontends for the Jobs site, Employer and Referral portals, ATS, QRM admin and vendor dashboards, Niyojan Setu app and dashboard, and the Hamara Suite, HR, Academy and Benefits sites in React.js, Next.js and Tailwind CSS.",
      "Migrated the company's Applicant Tracking System (ATS) to React.js: rebuilt the dashboard, campaigns, mandates, candidates and users modules, unified filters across menus, and added notifications, a joining tracker and bulk candidate upload.",
      "Built the Samsung DOST dashboard for an enterprise client and owned its REST API integration through production rollout.",
      "Integrated real-time and secure APIs: WebSocket and ONDC action APIs for the job apply flow, signed AES-256-CBC encrypted job APIs for Niyojan Setu, OTP login, DigiLocker and company verification, and Cashfree payments.",
      "Built a reusable component library with Zustand state management and API-ready UI modules, standardising UI and project structure across products.",
      "Delivered Manage Users, SMS recruiter invites, role-based wallet access, Mini ATS and digital agreement signing (pdf-lib, canvas signatures, AWS S3), plus SEO and page performance work for 4 company websites.",
      "Received 2 Performance Excellence Awards and 1 Innovation & Process Improvement Award within the first year.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "Node.js",
      "Tailwind CSS",
      "Zustand",
      "WebSockets",
      "ONDC",
      "AES-256-CBC",
      "AWS S3",
      "pdf-lib",
      "Cashfree",
    ],
    featured: true,
  },
  {
    company: "Appversal",
    role: "Full Stack Developer Intern",
    location: "Noida, Sector 126",
    startDate: "Nov 2024",
    endDate: "Jul 2025",
    current: false,
    description:
      "Worked on AppStorys, Appversal's no-code in-app engagement platform that delivers stories, banners, floaters and surveys into apps through a plug-and-play SDK.",
    achievements: [
      "Developed scalable, production-ready frontend systems for AppStorys using React.js, Next.js and TypeScript with 99.9% uptime.",
      "Built reusable SDK-style UI components and integrated secure RESTful APIs, improving maintainability by 40%.",
      "Enhanced responsive analytics dashboards with dynamic data visualisation using Redux and optimised state management.",
    ],
    technologies: ["React.js", "Next.js", "TypeScript", "Redux", "REST APIs", "SDK Development"],
    featured: true,
  },
  {
    company: "Stanza Logistics",
    role: "Frontend Developer Intern",
    location: "Mayur Vihar, Delhi",
    startDate: "Aug 2024",
    endDate: "Oct 2024",
    current: false,
    description: "Rebuilt the company website and its real-time logistics tracking portal.",
    achievements: [
      "Led a complete website redesign with cross-device responsive layouts on a modern JavaScript stack.",
      "Built custom real-time shipment tracking UI over WebSockets.",
      "Optimised and maintained the logistics dashboard portal, reducing page load time by 35%.",
    ],
    technologies: ["JavaScript", "React", "WebSockets", "Responsive Design", "Performance Optimisation"],
    featured: false,
  },
  {
    company: "MyCTO Innovations",
    role: "MERN Stack Developer Intern",
    location: "Ghaziabad, UP",
    startDate: "May 2023",
    endDate: "Aug 2024",
    current: false,
    description: "End-to-end delivery of client web products on the MERN stack.",
    achievements: [
      "Led end-to-end development of multiple client projects using MongoDB, Express.js, React, Node.js, Tailwind CSS and Firebase.",
      "Worked with backend developers and cross-functional teams on API integration and deployment.",
      "Contributed to agile delivery, code reviews and performance optimisation across client web apps.",
    ],
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS", "Firebase"],
    featured: false,
  },
];

export const projects = [
  {
    title: "CareerPulse",
    slug: "careerpulse",
    shortDescription:
      "An agentic AI job-search copilot. It reads your Gmail, tracks every application automatically, scores job fit against your real experience and preps you for the next interview.",
    description:
      "CareerPulse connects to Gmail with read-only access and runs a multi-step LLM pipeline over job emails: fetch, filter, classify with Google Gemini, then match each update to the right application card. On top of the tracker sits Career DNA: a resume-backed profile with evidence for every skill, job-fit analysis, an action plan, a career timeline and AI interview prep grounded in the user's own projects and notes.",
    problem:
      "Job hunting runs on email. Confirmations, test links, interview invites and rejections arrive from Naukri, LinkedIn and dozens of company domains, and a hand-kept tracker falls apart within a week. Generic AI advice doesn't help either, because it knows nothing about the candidate.",
    solution:
      "A Gmail sync agent: rule-based filters drop alerts and newsletters, Gemini classifies the rest in batches of 10 using JSON mode and few-shot prompts, and a fuzzy matcher (normalised company names, Levenshtein similarity, forward-only stages) updates the Kanban board. Career DNA parses PDF and DOCX resumes into a reviewable profile, retrieves the user's stored evidence, notes and saved jobs into each prompt (retrieval-augmented generation), and produces fit analyses, practice plans and interview questions from that context.",
    challenges:
      "Free-tier quotas and hallucinations. Every Gemini call goes through one shared client with request spacing, exponential backoff, automatic fallback models and a hard daily cap. Generated reviews must cite the stored facts behind each point; anything that can't be traced, or uses a number that isn't in its facts, is dropped before it reaches the screen.",
    results:
      "10x fewer AI calls by batching 10 emails per request and rule-filtering newsletters. 45+ REST endpoints over 13 MongoDB models with per-account data isolation, session auth and per-user rate limiting, tested with the Node.js test runner on an in-memory MongoDB. Email bodies are never stored, only extracted fields and the Gmail message ID.",
    learnings:
      "LLMs are great at turning messy text into structure and bad at being the source of truth. Keep decisions, scores and state in code, ground every generated claim in a stored record, and design the rate-limit and failure paths before the happy path.",
    technologies: [
      "Gemini API",
      "Agentic AI",
      "RAG",
      "Structured Outputs",
      "Prompt Engineering",
      "Node.js",
      "Express",
      "React",
      "MongoDB",
      "Gmail API",
      "OAuth 2.0",
      "Recharts",
    ],
    category: "AI / LLM",
    githubUrl: "https://github.com/Pratyush0026/CareerPulse",
    coverImage: "/images/careerpulse-dashboard.png",
    role: "Solo build: product, AI pipeline, backend and frontend",
    teamSize: "1",
    date: "Sep – Oct 2026",
    status: "completed",
    featured: true,
    published: true,
  },
  {
    title: "LevelUp",
    slug: "levelup",
    shortDescription:
      "An AI employee-benefits platform with a financial-advisor chatbot built on OpenAI function calling, 14 custom tools and a streaming chat UI.",
    description:
      "LevelUp brings an employee's benefits into one place: wallet, rewards, wellness and tax filing, across 15+ modules. At its centre is an AI financial advisor that answers questions by calling into the platform through function calling, rather than guessing from general knowledge.",
    problem:
      "Employee benefits are spread across wallets, reward programmes, wellness schemes and tax paperwork, and most employees never find out what they're entitled to or how to use it.",
    solution:
      "A MERN platform with 15+ benefit modules and an AI advisor built on OpenAI function calling with GPT-4o-mini. The model works through 14 custom tools to reach the platform's data and actions, and replies stream into a chat UI with guardrails.",
    challenges:
      "Keeping a finance chatbot useful without letting it improvise. The model only reaches data through defined tools, and guardrails keep its answers in scope. Payments and authentication sit outside the model entirely.",
    results:
      "15+ modules with Razorpay payments and JWT authentication, and APIs hardened with Helmet, rate limiting and CORS.",
    learnings:
      "Tool design is prompt design. Small, well-named tools with strict inputs make the model far more reliable than a longer system prompt.",
    technologies: [
      "OpenAI API",
      "Function Calling",
      "GPT-4o-mini",
      "Streaming",
      "React 19",
      "Redux Toolkit",
      "Node.js",
      "Express",
      "MongoDB",
      "Razorpay",
    ],
    category: "AI / LLM",
    githubUrl: "https://github.com/Pratyush0026/level-up",
    role: "Full-stack and AI development",
    date: "May – Jul 2026",
    status: "completed",
    featured: true,
    published: true,
  },
  {
    title: "EaseLearn",
    slug: "easelearn",
    shortDescription:
      "A MERN e-learning platform with course management, progress tracking, role-based access and secure payments.",
    description:
      "A comprehensive e-learning platform enabling course management, progress tracking, and secure payment integration, built on the MERN stack.",
    problem:
      "Learners and instructors needed a single platform to manage course content, track progress, and handle payments securely.",
    solution:
      "Built on MongoDB, Express.js, React and Node.js with JWT authentication, role-based access for learners and instructors, optimised MongoDB queries, and a responsive Redux + Tailwind CSS front end.",
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "Redux", "Tailwind CSS", "JWT"],
    category: "Full Stack",
    role: "Developer",
    date: "Aug 2024 – Sep 2024",
    status: "completed",
    featured: true,
    published: true,
  },
];

export const skillGroups: Record<string, string[]> = {
  "AI & LLMs": [
    "LLM Application Development",
    "Agentic AI Workflows",
    "RAG",
    "Prompt Engineering",
    "Structured Outputs (JSON mode)",
    "Function / Tool Calling",
    "Embeddings & Vector Search",
    "LLM Evals & Guardrails",
    "Google Gemini API",
    "OpenAI API",
  ],
  "Full Stack & Mobile": [
    "MERN Stack",
    "MEAN Stack",
    "React Native",
    "Progressive Web Apps (PWA)",
    "Server-Side Rendering",
  ],
  Frontend: [
    "React.js",
    "Next.js",
    "Angular",
    "Redux Toolkit",
    "Zustand",
    "Tailwind CSS",
    "HTML5",
    "CSS3",
    "Responsive Design",
  ],
  Backend: [
    "Node.js",
    "Express.js",
    "RESTful APIs",
    "WebSockets",
    "OAuth 2.0",
    "JWT Authentication",
    "AES-256 Encryption",
    "Firebase",
  ],
  Database: ["MongoDB", "PostgreSQL", "MySQL", "Database Design", "Query Optimisation"],
  Languages: ["JavaScript (ES6+)", "TypeScript", "Python", "SQL", "C/C++"],
  "Cloud & Tools": ["AWS (Cloud Practitioner)", "AWS S3", "Microsoft Azure", "Vercel", "Netlify", "Git", "GitHub", "Postman"],
};

export const featuredSkills = new Set([
  "LLM Application Development",
  "Agentic AI Workflows",
  "RAG",
  "MERN Stack",
  "MEAN Stack",
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
]);

export function skillDocuments() {
  let order = 0;
  return Object.entries(skillGroups).flatMap(([category, names]) =>
    names.map((name) => ({
      name,
      category,
      featured: featuredSkills.has(name),
      displayOrder: order++,
    }))
  );
}

export const achievements = [
  {
    kind: "award",
    title: "Performance Excellence Award",
    organization: "Quess Corp",
    date: "Q3 FY25-26",
    description: "For demonstrating continued commitment to excellence and success.",
    image: "/images/recognition/quess-performance-excellence-q3-fy26.jpg",
  },
  {
    kind: "award",
    title: "Innovation & Process Improvement Award",
    organization: "Billion Careers, a Quess company",
    date: "Q1 FY26-27",
    description: "For demonstrating continued commitment to excellence and success.",
    image: "/images/recognition/quess-innovation-award-q1-fy27.jpg",
  },
  {
    kind: "award",
    title: "Performance Excellence Certificate",
    organization: "Quess Corp",
    date: "",
    description: "Presented by Quess Corp's CEO for consistent effort during the quarter.",
    image: "/images/recognition/quess-performance-excellence.jpg",
  },
  {
    kind: "letter",
    title: "Letter of Recommendation",
    organization: "AppVersal",
    date: "Jul 2025",
    description:
      "“His strong technical skills, quick problem-solving ability, and collaborative attitude made him a valuable member of our team.” — Satakshi Dewedi, Chief Operating Officer",
    image: "/images/recognition/appversal-recommendation.jpg",
  },
  {
    kind: "letter",
    title: "Internship Completion Certificate",
    organization: "Stanza Logistics",
    date: "Oct 2024",
    description:
      "Commended for responsive development, testing and debugging, deploying the site with optimised performance, and contributing to code reviews. Signed by the Director.",
    image: "/images/recognition/stanza-completion-letter.jpg",
  },
  {
    kind: "letter",
    title: "Letter of Recommendation: Microsoft Azure",
    organization: "ABES Engineering College (Salaah)",
    date: "Aug 2024",
    description:
      "Cloud industrial training on Azure VMs, storage, App Service, Data Factory and Synapse. Scored 10.73/15 and was selected for the Salaah Mentorship Program.",
    image: "/images/recognition/abes-azure-recommendation.jpg",
  },
];

export const socialLinks = [
  { platform: "github", url: "https://github.com/Pratyush0026" },
  { platform: "linkedin", url: "https://www.linkedin.com/in/pratyush-narayan-1bb2bb227" },
];
