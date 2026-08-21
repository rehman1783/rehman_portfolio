export const developerInfo = {
  name: "Abdul Rehman",
  shortName: "AR",
  role: "Senior Flutter & Mobile Engineer",
  roles: [
    "Senior Flutter Developer",
    "Cross-Platform Mobile Engineer",
    "Clean Architecture Specialist",
    "Firebase & Backend Integrator",
    "AI & Workflow Automation Developer",
  ],
  experience: "2+",
  email: "abdulrehman78ali@gmail.com",
  phone: "+92 305 4000178",
  location: "Pakistan (Open to Remote Globally)",
  github: "https://github.com/rehman1783",
  githubUsername: "rehman1783",
  headline: "Crafting High-Performance, Scalable Mobile Applications with Flutter & Clean Architecture",
  about: `I am a dedicated Flutter Developer with over 2 years of professional experience engineering production-grade, high-performance cross-platform applications for iOS and Android.

My engineering philosophy centers around Clean Architecture, Feature-First modularity, and rock-solid state management (GetX, BLoC, Riverpod). I focus on maintainability, testability, and delivering pixel-perfect user interfaces aligned with Material Design 3 and Apple Human Interface Guidelines.

Beyond mobile engineering, I build robust backend APIs with Python and FastAPI, develop AI-driven automation workflows, and integrate complex third-party services including Firebase, Payment Gateways, and OpenAI.`,
};

export interface SkillItem {
  name: string;
  level: number;
  category: "mobile" | "architecture" | "backend" | "ai";
  color: string;
}

export const skillCategories = [
  { id: "mobile", label: "Core Mobile & UI" },
  { id: "architecture", label: "State & Architecture" },
  { id: "backend", label: "Backend & Cloud" },
  { id: "ai", label: "AI & Automation" },
];

export const skillsList: SkillItem[] = [
  // Core Mobile
  { name: "Flutter SDK", level: 95, category: "mobile", color: "#38bdf8" },
  { name: "Dart Language", level: 92, category: "mobile", color: "#0284c7" },
  { name: "Material Design 3", level: 90, category: "mobile", color: "#ec4899" },
  { name: "iOS & Android UI/UX", level: 88, category: "mobile", color: "#818cf8" },
  { name: "Responsive Layouts", level: 95, category: "mobile", color: "#34d399" },

  // Architecture & State
  { name: "Clean Architecture", level: 90, category: "architecture", color: "#a78bfa" },
  { name: "GetX Pattern", level: 92, category: "architecture", color: "#c084fc" },
  { name: "BLoC / Cubit", level: 86, category: "architecture", color: "#818cf8" },
  { name: "Riverpod 2.0", level: 84, category: "architecture", color: "#38bdf8" },
  { name: "Feature-First Modularity", level: 90, category: "architecture", color: "#f472b6" },

  // Backend & Cloud
  { name: "Firebase (Auth, Firestore, Cloud)", level: 90, category: "backend", color: "#fbbf24" },
  { name: "RESTful API Integration", level: 92, category: "backend", color: "#34d399" },
  { name: "FastAPI & Python", level: 80, category: "backend", color: "#0ea5e9" },
  { name: "PostgreSQL & SQLite", level: 75, category: "backend", color: "#38bdf8" },
  { name: "Git & Version Control", level: 90, category: "backend", color: "#fb923c" },

  // AI & Automation
  { name: "OpenAI API Integration", level: 82, category: "ai", color: "#2dd4bf" },
  { name: "WhatsApp AI Chatbots", level: 85, category: "ai", color: "#4ade80" },
  { name: "Business Process Automation", level: 80, category: "ai", color: "#f59e0b" },
  { name: "Docker Containerization", level: 72, category: "ai", color: "#60a5fa" },
];

export const techStack = [
  { name: "Flutter", color: "#38bdf8", glyph: "Fl" },
  { name: "Dart", color: "#0284c7", glyph: "Dt" },
  { name: "Firebase", color: "#fbbf24", glyph: "Fb" },
  { name: "GetX", color: "#c084fc", glyph: "Gx" },
  { name: "BLoC", color: "#818cf8", glyph: "Bl" },
  { name: "Riverpod", color: "#38bdf8", glyph: "Rv" },
  { name: "Python", color: "#38bdf8", glyph: "Py" },
  { name: "FastAPI", color: "#2dd4bf", glyph: "FA" },
  { name: "Docker", color: "#60a5fa", glyph: "Dk" },
  { name: "OpenAI", color: "#34d399", glyph: "AI" },
  { name: "Git", color: "#fb923c", glyph: "Gt" },
  { name: "PostgreSQL", color: "#38bdf8", glyph: "PG" },
  { name: "REST API", color: "#4ade80", glyph: "API" },
  { name: "Material 3", color: "#ec4899", glyph: "M3" },
  { name: "WhatsApp API", color: "#22c55e", glyph: "WA" },
];

export interface ProjectItem {
  id: number;
  title: string;
  category: "Mobile App" | "AI & Automation";
  tagline: string;
  description: string;
  tech: string[];
  features: string[];
  status: string;
  githubUrl: string;
  liveUrl?: string;
  accentColor: string;
}

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: "E-Commerce Mobile Suite",
    category: "Mobile App",
    tagline: "High-Performance Cross-Platform Shopping Application",
    description:
      "A complete commercial-grade eCommerce mobile application engineered with Flutter, GetX state management, and Firebase. Features real-time inventory updates, secure payment gateway integrations, seamless wishlist & cart workflows, and automated push notifications.",
    tech: ["Flutter", "Dart", "Firebase", "GetX", "Stripe API", "Cloud Functions"],
    features: [
      "JWT & Firebase Authentication with Multi-factor Support",
      "Dynamic Product Catalog with Advanced Multi-filter Search",
      "Real-time Cart & Persistent Wishlist Synchronization",
      "Secure In-App Checkout & Payment Processing",
      "Live Order Tracking with Automated Push Notifications",
      "Optimized Asset Caching & Offline State Resilience",
    ],
    status: "Production Ready",
    githubUrl: "https://github.com/rehman1783",
    accentColor: "#8b5cf6",
  },
  {
    id: 2,
    title: "EduLearn Video & Quiz Platform",
    category: "Mobile App",
    tagline: "Interactive E-Learning & Assessment Application",
    description:
      "An intuitive educational platform allowing students to stream HD video lessons, take timed interactive quizzes, track syllabus completion progress, and receive verifiable completion certificates with Riverpod state management.",
    tech: ["Flutter", "Riverpod", "Firebase Firestore", "Video Player", "Material 3"],
    features: [
      "Structured Course Curriculum with Video Streaming",
      "Interactive Timed Quizzes with Real-time Scoring",
      "Student Progress Analytics & Mastery Heatmaps",
      "Downloadable Course Resources & Offline Notes",
      "Automated Certificate Generation upon Course Completion",
      "Dark & Light Theme Mode Support with Adaptive Contrast",
    ],
    status: "Production Ready",
    githubUrl: "https://github.com/rehman1783",
    accentColor: "#38bdf8",
  },
  {
    id: 3,
    title: "Enterprise AI WhatsApp Bot",
    category: "AI & Automation",
    tagline: "Conversational AI & 24/7 Customer Support Agent",
    description:
      "A production-grade conversational AI assistant connecting WhatsApp Business API with OpenAI GPT-4. Automates customer inquiries, lead qualification, appointment bookings, and enterprise CRM data ingestion with zero manual intervention.",
    tech: ["Python", "FastAPI", "OpenAI GPT-4", "WhatsApp Business API", "PostgreSQL"],
    features: [
      "Natural Language Understanding with Custom Domain Context",
      "Automated Lead Capture & CRM Pipeline Ingestion",
      "Multi-turn Contextual Conversation Memory",
      "Real-time Webhook Processing with High Throughput",
      "Fallback Escalation to Human Support Agents",
      "Admin Analytics Dashboard for Inquiry Monitoring",
    ],
    status: "Active Deployment",
    githubUrl: "https://github.com/rehman1783",
    accentColor: "#34d399",
  },
  {
    id: 4,
    title: "AI Business Workflow Orchestrator",
    category: "AI & Automation",
    tagline: "Multi-Service Pipeline & Data Automation Platform",
    description:
      "An automated backend orchestration platform built with Python, FastAPI, and Docker. Ingests data from distributed third-party APIs, performs intelligent AI parsing, generates analytical summaries, and dispatches automated alerts.",
    tech: ["Python", "FastAPI", "Docker", "PostgreSQL", "OpenAI API", "Celery"],
    features: [
      "Automated Multi-API Ingestion & Data Transformation",
      "Intelligent Document Summarization & Entity Extraction",
      "Scheduled Background Worker Execution via Celery",
      "Containerized Multi-environment Docker Deployment",
      "Comprehensive Structured Logging & Error Alerting",
      "PostgreSQL Database with Optimized Indexing",
    ],
    status: "Completed",
    githubUrl: "https://github.com/rehman1783",
    accentColor: "#fb923c",
  },
];

export const services = [
  {
    category: "Mobile Engineering",
    title: "Cross-Platform Flutter Development",
    description:
      "End-to-end development of high-performance mobile applications for Android & iOS from a single codebase, delivering native 60/120 FPS speed.",
    skills: ["Flutter", "Dart", "iOS", "Android", "Material 3"],
  },
  {
    category: "Mobile Engineering",
    title: "Clean Architecture & State Management",
    description:
      "Architecting robust, modular, and testable codebases using Feature-First Clean Architecture and modern state management (GetX, BLoC, Riverpod).",
    skills: ["BLoC", "GetX", "Riverpod", "Clean Code", "SOLID"],
  },
  {
    category: "Backend & Cloud",
    title: "Firebase & Cloud Infrastructure",
    description:
      "Full backend setup including Authentication, Firestore real-time databases, Cloud Storage, Security Rules, and automated Cloud Functions.",
    skills: ["Firebase Auth", "Firestore", "Cloud Functions", "FCM"],
  },
  {
    category: "Backend & Cloud",
    title: "RESTful API & Gateway Integrations",
    description:
      "Seamless integration of payment gateways (Stripe), third-party REST APIs, background data synchronization, caching, and robust error handling.",
    skills: ["REST APIs", "Stripe", "OAuth", "Dio", "Caching"],
  },
  {
    category: "AI & Automation",
    title: "AI Chatbots & Conversational Agents",
    description:
      "Building intelligent WhatsApp & web chatbots powered by OpenAI GPT models to automate customer onboarding, support, and lead qualification.",
    skills: ["OpenAI", "WhatsApp API", "FastAPI", "Prompt Engineering"],
  },
  {
    category: "Quality & Performance",
    title: "Performance Optimization & Auditing",
    description:
      "App profiling, memory leak detection, render thread optimization, app bundle size reduction, and strict code quality reviews.",
    skills: ["DevTools", "Memory Profiling", "App Size Reduction"],
  },
];

export const achievements = [
  { value: 2, suffix: "+", label: "Years Experience", description: "Professional Mobile Engineering" },
  { value: 20, suffix: "+", label: "Production Screens", description: "Pixel-Perfect, Responsive UIs" },
  { value: 10, suffix: "+", label: "Completed Projects", description: "Delivered on Schedule" },
  { value: 100, suffix: "%", label: "Client Satisfaction", description: "Clean, Maintainable Code" },
];

export const experience = {
  title: "Senior Flutter & Mobile Developer",
  period: "2+ Years Professional Experience",
  highlights: [
    "Engineered robust cross-platform mobile applications for iOS & Android utilizing Flutter and Dart",
    "Architected scalable systems following Feature-First Clean Architecture with strict separation of concerns",
    "Implemented high-reliability state management using GetX, BLoC, and Riverpod based on project requirements",
    "Integrated Firebase suites (Authentication, Firestore, Cloud Functions, and Firebase Cloud Messaging)",
    "Engineered RESTful API communication layers with structured error handling, token refresh, and offline caching",
    "Implemented automated Python and FastAPI microservices connected with OpenAI LLM endpoints",
    "Conducted performance profiling, memory optimization, and bundle reduction to ensure 60+ FPS fluidity",
  ],
};

