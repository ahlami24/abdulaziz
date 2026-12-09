/**
 * Public portfolio copy. Keep this aligned with backend/app/knowledge.py.
 * Do not add experience, metrics, or projects that are not verified.
 */

export const profile = {
  name: "Abdulaziz Abdurahman",
  firstName: "Abdulaziz",
  title: "Backend Developer | Software Engineering Student",
  introduction:
    "I build reliable backend systems and APIs, with an interest in data science and machine learning.",
  email: "abdulaziz.afia7@gmail.com",
  github: "https://github.com/ahlami24",
  linkedin: "https://www.linkedin.com/in/abdulaziz-dev1/",
  telegram: "https://t.me/Fidaka1000",
};

export const about = {
  paragraphs: [
    "I am a Software Engineering bachelor's student at Adama Science and Technology University (ASTU), expected to graduate in 2028.",
    "I am interested in backend engineering, software development, data science, and applied machine learning. My current focus is building reliable backend systems, designing APIs, working with databases, and writing tested code.",
  ],
  facts: [
    { label: "Program", value: "Software Engineering, bachelor's" },
    { label: "University", value: "Adama Science and Technology University" },
    { label: "Expected graduation", value: "2028" },
    {
      label: "Current focus",
      value: "Backend systems, APIs, databases, and tested code",
    },
  ],
};

export const skillGroups = [
  {
    title: "Backend",
    items: ["Python", "FastAPI", "REST APIs"],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "SQLite", "SQLAlchemy", "Alembic"],
  },
  {
    title: "Testing and quality",
    items: ["Pytest", "Ruff"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub"],
  },
  {
    title: "Data science",
    items: ["Pandas", "NumPy", "Matplotlib", "scikit-learn"],
  },
];

export const projects = [
  {
    number: "01",
    title: "Restaurant Management API",
    description:
      "A multi-restaurant food ordering backend built with FastAPI and PostgreSQL.",
    features: [
      "JWT authentication",
      "Role-based access control",
      "Restaurant and food management",
      "Customer order management",
      "Order status restrictions",
      "Delivery person hiring and assignment",
      "Database migrations",
      "Automated testing",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Pytest",
    ],
    github: "https://github.com/ahlami24/restaurant-app",
    collaborative: false,
  },
  {
    number: "02",
    title: "Expense Tracker",
    description: "A full-stack expense tracking application.",
    features: [
      "Expense management",
      "Category filtering",
      "Search and sorting",
      "Pagination",
      "Spending summaries",
    ],
    technologies: ["Python", "FastAPI", "React", "SQLite"],
    github: "https://github.com/ahlami24/expense-tracker",
    collaborative: false,
  },
  {
    number: "03",
    title: "ASTU Stock Management System",
    description: "A collaborative university stock management project.",
    contribution:
      "I implemented the backend Goods Receiving Note (GRN) API. That work includes supplier and warehouse validation, inspection handling, stock-lot and transaction creation, bin-card updates, role-based access control, and integration tests.",
    features: [
      "Supplier and warehouse validation",
      "Inspection handling",
      "Stock-lot and transaction creation",
      "Bin-card updates",
      "Role-based access control",
      "Integration tests",
    ],
    technologies: ["Node.js", "Express", "TypeScript", "Prisma", "PostgreSQL"],
    github: "https://github.com/astu-ict-stock-mgt/stock-mgt-team-b",
    collaborative: true,
  },
];

export const achievements = [
  {
    kind: "Competition",
    title: "Zindi Financial Inclusion",
    result: "Ranked 102nd of 2,959 participants",
  },
  {
    kind: "Hackathon",
    title: "ASTU Community Financial Inclusion Hackathon",
    result: "Ranked 20th of 58 participants",
  },
  {
    kind: "Community",
    title: "CSEC ASTU Data Science Division",
    result: "Member",
  },
];

export const suggestedQuestions = [
  "Who is Abdulaziz?",
  "What backend technologies does he use?",
  "Tell me about his Restaurant Management API.",
  "What was his contribution to the ASTU Stock Management System?",
  "What are his achievements?",
  "Is he available for internships or freelance opportunities?",
  "How can I contact him?",
];

export const chatWelcome =
  "Hello. I can answer questions about Abdulaziz Abdurahman's education, skills, projects, achievements, and how to contact him. I only use information from his verified portfolio.";
