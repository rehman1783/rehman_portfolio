export const developerInfo = {
  name: "Abdul Rehman",
  shortName: "AR",
  role: "Senior Flutter Developer",
  roles: [
    "Senior Flutter Developer",
    "Mobile App Developer",
    "Cross-Platform App Developer",
    "Firebase Specialist",
    "Clean Architecture Expert",
  ],
  experience: "2+",
  email: "abdulrehman78ali@gmail.com",
  phone: "+92 305 4000178",
  github: "https://github.com/rehman1783",
  githubUsername: "rehman1783",
  about: `I am a passionate Flutter Developer with more than 2 years of experience building scalable, high-performance cross-platform mobile applications. I specialize in Feature-First Architecture, Clean Architecture, and modern state management solutions including GetX, BLoC, and Riverpod.

I focus on writing clean, maintainable, reusable code while creating beautiful user experiences. I enjoy solving complex problems and building production-ready applications with Firebase, REST APIs, and modern development practices.

I am also experienced in AI Automation, Python backend development, WhatsApp AI chatbots, API integrations, and workflow automation.`,
};

export const primarySkills = [
  { name: "Flutter", level: 95, icon: "📱", color: "#54c5f8" },
  { name: "Dart", level: 93, icon: "🎯", color: "#0553b1" },
  { name: "Firebase", level: 88, icon: "🔥", color: "#ffca28" },
  { name: "GetX", level: 92, icon: "⚡", color: "#8b5cf6" },
  { name: "BLoC", level: 85, icon: "🧱", color: "#a78bfa" },
  { name: "Riverpod", level: 83, icon: "🔄", color: "#38bdf8" },
  { name: "REST APIs", level: 90, icon: "🌐", color: "#34d399" },
  { name: "Clean Architecture", level: 87, icon: "🏛️", color: "#f472b6" },
  { name: "Git & GitHub", level: 88, icon: "📦", color: "#f97316" },
  { name: "Material Design", level: 91, icon: "🎨", color: "#ec4899" },
];

export const additionalSkills = [
  { name: "Python", level: 78, icon: "🐍", color: "#4584b6" },
  { name: "FastAPI", level: 74, icon: "⚡", color: "#009688" },
  { name: "AI Automation", level: 76, icon: "🤖", color: "#f59e0b" },
  { name: "Docker", level: 68, icon: "🐳", color: "#2496ed" },
  { name: "PostgreSQL", level: 70, icon: "🗄️", color: "#336791" },
  { name: "OpenAI API", level: 78, icon: "🧠", color: "#74aa9c" },
];

export const techStack = [
  { name: "Flutter", color: "#54c5f8", glyph: "Fl" },
  { name: "Dart", color: "#0553b1", glyph: "Dt" },
  { name: "Firebase", color: "#ffca28", glyph: "Fb" },
  { name: "GetX", color: "#8b5cf6", glyph: "Gx" },
  { name: "BLoC", color: "#a78bfa", glyph: "Bl" },
  { name: "Riverpod", color: "#38bdf8", glyph: "Rv" },
  { name: "Python", color: "#4584b6", glyph: "Py" },
  { name: "FastAPI", color: "#009688", glyph: "FA" },
  { name: "Docker", color: "#2496ed", glyph: "Dk" },
  { name: "OpenAI", color: "#74aa9c", glyph: "AI" },
  { name: "Git", color: "#f97316", glyph: "Gt" },
  { name: "PostgreSQL", color: "#336791", glyph: "PG" },
  { name: "REST API", color: "#34d399", glyph: "API" },
  { name: "Material 3", color: "#ec4899", glyph: "M3" },
  { name: "Playwright", color: "#2dd4bf", glyph: "Pw" },
  { name: "WhatsApp API", color: "#25d366", glyph: "WA" },
];

export const projects = [
  {
    id: 1,
    title: "E-Commerce App",
    category: "Mobile App",
    description:
      "A modern eCommerce application featuring authentication, product browsing, categories, shopping cart, wishlist, payment integration, order management, and Firebase backend.",
    longDescription:
      "Full-featured eCommerce platform with real-time inventory management, secure payment gateway integration, push notifications for order updates, and a beautiful Material Design 3 interface.",
    tech: ["Flutter", "Firebase", "GetX", "REST API"],
    techTags: ["tag-flutter", "tag-firebase", "tag-getx"],
    icon: "🛒",
    gradient: "from-violet-600/20 to-purple-900/20",
    border: "border-violet-500/20",
    glow: "rgba(139, 92, 246, 0.15)",
    accentColor: "#8b5cf6",
    features: [
      "Authentication & Authorization",
      "Product Catalog & Search",
      "Shopping Cart & Wishlist",
      "Payment Integration",
      "Order Management",
      "Push Notifications",
    ],
    status: "Completed",
  },
  {
    id: 2,
    title: "Educational App",
    category: "Mobile App",
    description:
      "An educational platform where students can access courses, track progress, watch video lessons, complete quizzes, and manage their learning journey.",
    longDescription:
      "Comprehensive e-learning platform with video streaming, interactive quizzes, progress tracking, certificates, and a modern learning dashboard designed for the best user experience.",
    tech: ["Flutter", "Firebase", "Riverpod"],
    techTags: ["tag-flutter", "tag-firebase"],
    icon: "📚",
    gradient: "from-sky-600/20 to-blue-900/20",
    border: "border-sky-500/20",
    glow: "rgba(56, 189, 248, 0.15)",
    accentColor: "#38bdf8",
    features: [
      "Course Management",
      "Video Lessons",
      "Progress Tracking",
      "Interactive Quizzes",
      "Student Dashboard",
      "Certificates",
    ],
    status: "Completed",
  },
  {
    id: 3,
    title: "AI WhatsApp Chatbot",
    category: "AI & Automation",
    description:
      "An intelligent WhatsApp chatbot powered by AI capable of automating conversations, customer support, and business workflows.",
    longDescription:
      "Production-grade AI chatbot leveraging OpenAI GPT models for natural conversation, automated customer support, lead generation, and seamless business process automation via WhatsApp.",
    tech: ["Python", "FastAPI", "OpenAI", "WhatsApp API"],
    techTags: ["tag-python", "tag-fastapi", "tag-openai"],
    icon: "🤖",
    gradient: "from-emerald-600/20 to-green-900/20",
    border: "border-emerald-500/20",
    glow: "rgba(52, 211, 153, 0.15)",
    accentColor: "#34d399",
    features: [
      "AI-Powered Conversations",
      "Customer Support Automation",
      "Lead Generation",
      "Business Workflow Integration",
      "Real-time Messaging",
      "Analytics Dashboard",
    ],
    status: "Completed",
  },
  {
    id: 4,
    title: "AI Automation System",
    category: "AI & Automation",
    description:
      "An automation platform integrating AI models with external APIs to automate repetitive business workflows and improve productivity.",
    longDescription:
      "Enterprise-grade automation platform that connects AI capabilities with business tools, automating data processing, report generation, and cross-platform workflow execution.",
    tech: ["Python", "FastAPI", "Docker", "PostgreSQL"],
    techTags: ["tag-python", "tag-fastapi", "tag-docker"],
    icon: "⚙️",
    gradient: "from-orange-600/20 to-red-900/20",
    border: "border-orange-500/20",
    glow: "rgba(251, 146, 60, 0.15)",
    accentColor: "#fb923c",
    features: [
      "AI Model Integration",
      "Workflow Automation",
      "API Orchestration",
      "Data Processing Pipeline",
      "Docker Containerization",
      "PostgreSQL Database",
    ],
    status: "Completed",
  },
];

export const services = [
  {
    icon: "📱",
    title: "Flutter App Development",
    description:
      "End-to-end Flutter application development with clean architecture, beautiful UI, and optimal performance.",
    gradient: "from-violet-500/10 to-purple-600/10",
    border: "border-violet-500/20",
  },
  {
    icon: "🤖",
    title: "Android App Development",
    description:
      "Native Android experience built with Flutter, optimized for all Android devices and screen sizes.",
    gradient: "from-green-500/10 to-emerald-600/10",
    border: "border-green-500/20",
  },
  {
    icon: "🍎",
    title: "iOS App Development",
    description:
      "Polished iOS applications following Apple Human Interface Guidelines with Flutter.",
    gradient: "from-sky-500/10 to-blue-600/10",
    border: "border-sky-500/20",
  },
  {
    icon: "🔥",
    title: "Firebase Integration",
    description:
      "Complete Firebase setup including Authentication, Firestore, Storage, Cloud Functions, and Push Notifications.",
    gradient: "from-orange-500/10 to-amber-600/10",
    border: "border-orange-500/20",
  },
  {
    icon: "🌐",
    title: "API Integration",
    description:
      "Seamless REST API and third-party service integration with proper error handling and caching.",
    gradient: "from-teal-500/10 to-cyan-600/10",
    border: "border-teal-500/20",
  },
  {
    icon: "🐛",
    title: "Bug Fixing & Optimization",
    description:
      "Identifying and resolving complex bugs, memory leaks, and performance bottlenecks.",
    gradient: "from-red-500/10 to-pink-600/10",
    border: "border-red-500/20",
  },
  {
    icon: "🎨",
    title: "UI Implementation",
    description:
      "Pixel-perfect implementation of Figma or design mockups into beautiful Flutter widgets.",
    gradient: "from-pink-500/10 to-rose-600/10",
    border: "border-pink-500/20",
  },
  {
    icon: "⚡",
    title: "App Performance Optimization",
    description:
      "Profiling, optimizing render performance, reducing app size, and improving startup time.",
    gradient: "from-yellow-500/10 to-amber-600/10",
    border: "border-yellow-500/20",
  },
  {
    icon: "🤖",
    title: "AI Automation",
    description:
      "Building intelligent automation systems using AI models, chatbots, and workflow orchestration.",
    gradient: "from-indigo-500/10 to-violet-600/10",
    border: "border-indigo-500/20",
  },
  {
    icon: "🐍",
    title: "Python Backend Development",
    description:
      "Scalable FastAPI backends, data pipelines, web scraping, and automation scripts.",
    gradient: "from-blue-500/10 to-indigo-600/10",
    border: "border-blue-500/20",
  },
];

export const achievements = [
  { value: 2, suffix: "+", label: "Years Experience", icon: "🏆" },
  { value: 20, suffix: "+", label: "Mobile Screens Developed", icon: "📱" },
  { value: 10, suffix: "+", label: "Completed Projects", icon: "✅" },
  { value: 100, suffix: "%", label: "Responsive Designs", icon: "🎯" },
];

export const experience = {
  title: "Flutter Developer",
  period: "2+ Years Professional Experience",
  responsibilities: [
    "Developed cross-platform mobile applications for Android & iOS",
    "Built scalable architectures using Clean & Feature-First patterns",
    "Integrated Firebase Authentication, Firestore & Cloud Functions",
    "Consumed and integrated RESTful APIs with clean error handling",
    "Implemented state management using GetX, BLoC & Riverpod",
    "Collaborated with teams using Git, GitHub & agile workflows",
    "Built responsive, pixel-perfect UI following Material Design 3",
    "Optimized application performance and reduced bundle sizes",
    "Developed AI automation scripts and WhatsApp chatbots",
    "Built FastAPI backends integrated with AI models",
  ],
};
