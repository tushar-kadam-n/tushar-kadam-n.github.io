export interface ExpertiseItem {
  name: string;
  context:
    | "Professional experience"
    | "Personal projects"
    | "Additional toolkit"
    | "AI-assisted workflow";
}

export interface ExpertiseCategory {
  id: string;
  label: string;
  summary: string;
  evidence: string;
  items: ExpertiseItem[];
  tone?: "ai";
}

export const expertiseCategories: ExpertiseCategory[] = [
  {
    id: "mobile",
    label: "Mobile development",
    summary:
      "Cross-platform application development centered on reliable, well-structured mobile experiences.",
    evidence: "Production React Native CRM application at Tebillion Systems.",
    items: [
      { name: "React Native", context: "Professional experience" },
      { name: "TypeScript", context: "Professional experience" },
      { name: "JavaScript", context: "Professional experience" },
    ],
  },
  {
    id: "state-data",
    label: "State & data",
    summary:
      "Managing application state and local data so mobile workflows remain responsive and useful offline.",
    evidence:
      "Redux, Realm and local caching in professional mobile development; React Query in the broader toolkit.",
    items: [
      { name: "Redux", context: "Professional experience" },
      { name: "Realm", context: "Professional experience" },
      { name: "Local caching", context: "Professional experience" },
      {
        name: "React Query",
        context: "Professional experience",
      },
    ],
  },
  {
    id: "integrations",
    label: "Mobile integrations",
    summary:
      "Connecting mobile applications with APIs and the native capabilities users depend on.",
    evidence:
      "REST services, OCR, biometric authentication, and maps/location integrations in production work.",
    items: [
      { name: "REST API integration", context: "Professional experience" },
      { name: "Axios", context: "Professional experience" },
      { name: "Navigation", context: "Professional experience" },
      { name: "Biometrics", context: "Professional experience" },
      { name: "OCR", context: "Professional experience" },
      { name: "Maps & location", context: "Professional experience" },
    ],
  },
  {
    id: "engineering",
    label: "Application engineering",
    summary:
      "Building maintainable application behavior and working through issues that affect real users.",
    evidence:
      "Production CRM workflows including forms, automation, access controls, offline use and performance work.",
    items: [
      {
        name: "Offline-first functionality",
        context: "Professional experience",
      },
      { name: "Dynamic forms", context: "Professional experience" },
      { name: "Performance optimization", context: "Professional experience" },
      { name: "Production debugging", context: "Professional experience" },
      {
        name: "Authentication & role-based access",
        context: "Professional experience",
      },
    ],
  },
  {
    id: "full-stack",
    label: "Additional full-stack",
    summary:
      "Personal projects extend my work across backend services, databases, and web interfaces.",
    evidence:
      "Employee Management System and Transaction Ledger personal projects.",
    items: [
      { name: "Java · Spring Boot", context: "Personal projects" },
      { name: "Python · FastAPI", context: "Personal projects" },
      { name: "React", context: "Personal projects" },
      { name: "PostgreSQL · MySQL", context: "Personal projects" },
    ],
  },
  {
    id: "ai-assisted",
    label: "AI-Assisted Engineering",
    summary:
      "I use AI-powered development tools to accelerate implementation, explore technical solutions, investigate issues and improve development workflows. I review, understand and validate generated code rather than relying on it blindly.",
    evidence:
      "Used as a practical engineering aid across React Native, Java and Python development—not as AI/ML model development.",
    tone: "ai",
    items: [
      {
        name: "AI-assisted feature implementation",
        context: "AI-assisted workflow",
      },
      {
        name: "Prompt engineering for development tasks",
        context: "AI-assisted workflow",
      },
      {
        name: "Debugging and understanding unfamiliar code",
        context: "AI-assisted workflow",
      },
      {
        name: "AI-assisted refactoring and code analysis",
        context: "AI-assisted workflow",
      },
      {
        name: "Test generation and validation",
        context: "AI-assisted workflow",
      },
      {
        name: "Reviewing and correcting generated code",
        context: "AI-assisted workflow",
      },
      { name: "React Native · Java · Python", context: "AI-assisted workflow" },
    ],
  },
];

export interface PortfolioProject {
  id: string;
  number: string;
  name: string;
  description: string;
  stack: string[];
  href: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "employee-management",
    number: "01",
    name: "Employee Management System",
    description: "A full-stack employee management application.",
    stack: ["Java", "Spring Boot", "React", "TypeScript", "MySQL"],
    href: "https://github.com/tushar-kadam-n/employee-management",
  },
  {
    id: "transaction-ledger",
    number: "02",
    name: "Transaction Ledger",
    description:
      "A transaction ledger application with a Python API and web client.",
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "SQLAlchemy"],
    href: "https://github.com/tushar-kadam-n/transaction-ledger",
  },
];

export const aiAssistedDevelopmentDescription =
  "AI tools supported implementation assistance, debugging, code analysis, refactoring and testing. Generated solutions were reviewed and validated; these projects are not AI-powered applications.";

export interface EngineeringStory {
  id: string;
  number: string;
  category: string;
  title: string;
  problem: string;
  investigation: string;
  implementation: string;
  outcome: string;
}

export const engineeringStories: EngineeringStory[] = [
  {
    id: "list-performance",
    number: "01",
    category: "Performance optimization",
    title: "One shared modal instead of one per row",
    problem:
      "Multiple row-level modals inside a FlatList were contributing to UI lag.",
    investigation:
      "The repeated modal instances were tied to each item rendered in the scrolling list.",
    implementation: "Consolidated the row-level modals into one shared modal.",
    outcome:
      "Removed repeated modal instances from the list, addressing the source of the UI lag.",
  },
  {
    id: "timezone-display",
    number: "02",
    category: "Date and time correctness",
    title: "Tracing dates across UTC and local time",
    problem:
      "Date-time values were displaying incorrectly because of UTC and timezone handling.",
    investigation:
      "Followed the frontend date conversion logic between UTC values and their displayed local times.",
    implementation:
      "Corrected the frontend date conversion logic for timezone-aware display.",
    outcome:
      "Resolved the incorrect date-time display through the frontend conversion fix.",
  },
  {
    id: "offline-access",
    number: "03",
    category: "Offline-first data handling",
    title: "Keeping data accessible without connectivity",
    problem:
      "Application data needed to remain accessible when a network connection was unavailable.",
    investigation:
      "Worked with Realm and local caching as part of the offline data approach.",
    implementation:
      "Used Realm-backed local data and caching to support offline access.",
    outcome: "Supported data access while connectivity was unavailable.",
  },
];
