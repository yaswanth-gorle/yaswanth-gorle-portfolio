/** All portfolio content lives here. Edit this file to update the site. */

export const PROFILE = {
  name: "Yaswanth Gorle",
  shortName: "Yaswanth",
  role: "Software Developer",
  headline: "Engineering reliable Python and web software from database to browser.",
  tagline:
    "Entry-level software developer focused on Python/Flask backends, responsive full-stack web applications, and clean relational data modeling.",
  summary:
    "Entry-level Software Developer with hands-on internship experience building, testing, debugging, and maintaining Python/Flask applications and responsive web applications. Comfortable across Java, Python, SQL databases, backend and full-stack development, with a working grasp of the SDLC, object-oriented programming, data structures and algorithms, API development, and testing.",
  objective:
    "Seeking an entry-level software engineering role where I can contribute to dependable backend services, full-stack product features, and structured team engineering workflows.",
  location: "Vadodara, India",
  email: "yashwanth.gorle117@gmail.com",
  resume: "/files/Gorle_Yaswanth_Resume.pdf",
  resumeFilename: "Gorle_Yaswanth_Resume.pdf",
  availability: "Open to entry-level software roles",
  githubUsername: "yaswanth-gorle",
  leetcodeUsername: "GORLE_YASWANTH",
} as const;

export const SOCIALS = [
  {
    label: "GitHub",
    handle: "@yaswanth-gorle",
    href: "https://github.com/yaswanth-gorle",
    description: "Source code, backend applications, and full-stack web projects.",
  },
  {
    label: "LinkedIn",
    handle: "yaswanth-gorle",
    href: "https://www.linkedin.com/in/yaswanth-gorle-182049272/",
    description: "Professional profile, internship experience, and credentials.",
  },
  {
    label: "LeetCode",
    handle: "GORLE_YASWANTH",
    href: "https://leetcode.com/u/GORLE_YASWANTH/",
    description: "Data structures, algorithms, and problem-solving practice.",
  },
] as const;

export const STATS = [
  { value: "03", label: "Internships completed" },
  { value: "03", label: "Core languages — Java, Python, JS" },
  { value: "02", label: "Databases — MySQL, MongoDB" },
  { value: "2027", label: "B.Tech CSE (AI) graduation" },
] as const;

export const ABOUT_FACTS = [
  { label: "Location", value: PROFILE.location },
  { label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
  { label: "Degree", value: "B.Tech CSE (AI), Parul University" },
  { label: "Focus", value: "Backend, Full-Stack & Database Systems" },
  { label: "Status", value: PROFILE.availability },
] as const;

export const ENGINEERING_STRENGTHS = [
  {
    index: "01",
    title: "Backend & Data Workflows",
    description:
      "Designing relational database workflows with Python, Flask, SQLAlchemy, and MySQL for dependable storage and retrieval.",
  },
  {
    index: "02",
    title: "Responsive Frontend Craft",
    description:
      "Building and debugging cross-device interfaces with HTML, CSS, JavaScript, and Bootstrap with attention to usability.",
  },
  {
    index: "03",
    title: "Structured Engineering Fundamentals",
    description:
      "Grounded in object-oriented programming, data structures and algorithms, SDLC practices, API development, and testing.",
  },
] as const;

export type Job = {
  title: string;
  company: string;
  mode: string;
  period: string;
  summary: string;
  points: string[];
  tags: string[];
};

export const EXPERIENCE: Job[] = [
  {
    title: "Python Developer Intern",
    company: "CodeAlpha",
    mode: "Remote",
    period: "Feb 2026 – May 2026",
    summary: "Backend feature engineering and relational persistence for an event management platform.",
    points: [
      "Developed and enhanced backend features for a Wedding and Event Management System using Python, Flask, SQLAlchemy, and MySQL.",
      "Implemented database-backed workflows for reliable data storage, retrieval, and application operations within the SDLC framework.",
    ],
    tags: ["Python", "Flask", "SQLAlchemy", "MySQL"],
  },
  {
    title: "Web Developer Intern",
    company: "Saiket Systems",
    mode: "Remote",
    period: "Jan 2026 – Feb 2026",
    summary: "Responsive page implementation, cross-device optimization, and frontend debugging.",
    points: [
      "Designed and optimized responsive web pages using HTML, CSS, and JavaScript for cross-device compatibility.",
      "Debugged frontend issues, resolved implementation errors, and improved overall website usability and performance.",
    ],
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Digital Marketing Intern",
    company: "InAmigos Foundation",
    mode: "Remote",
    period: "Jul 2025",
    summary: "Campaign coordination and consistent digital communication.",
    points: [
      "Assisted in coordinating digital campaigns and audience engagement initiatives while maintaining communication consistency.",
    ],
    tags: ["Communication", "Campaigns"],
  },
];

export type ProjectCategory = "Event Management" | "Fitness Platform";

export type ProjectModule = {
  name: string;
  detail: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  kind: string;
  category: ProjectCategory;
  period: string;
  image?: string;
  coverVariant?: "vytroniq";
  imageAlt: string;
  shortDescription: string;
  description: string;
  contribution: string;
  features: string[];
  modules?: ProjectModule[];
  tags: string[];
  link?: { href: string; label: string };
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "vytroniq",
    index: "01",
    title: "VYTRONIQ",
    kind: "Intelligent Fitness & Training Platform",
    category: "Fitness Platform",
    period: "Featured Project",
    coverVariant: "vytroniq",
    imageAlt: "Dark crimson architectural visual showcase for VYTRONIQ intelligent fitness and training platform",
    shortDescription:
      "Intelligent fitness and training platform featuring exercise guidance, muscle-group categories, structured training levels, and responsive full-stack design.",
    description:
      "VYTRONIQ is a modern fitness and training platform built to organize structured workouts across beginner-to-advanced levels. It brings together muscle-group categorization, clear exercise guidance, interactive 3D exercise demonstration concepts, and equipment identification workflows through image uploads.",
    contribution:
      "Designed and developed the platform with focus on intuitive user flows, responsive layout engineering, structured workout categorization, and maintainable architecture ready for real-time expansion.",
    features: [
      "Structured exercise guidance organized by muscle-group categories",
      "Beginner-to-advanced training levels for progressive workouts",
      "Interactive 3D exercise demonstration architecture for clear form guidance",
      "Equipment identification workflow designed around image uploads",
      "Responsive dark interface optimized across desktop and mobile devices",
    ],
    tags: ["Full-Stack", "AI & Computer Vision", "Responsive UI", "Web Platform"],
    link: { href: "https://github.com/yaswanth-gorle", label: "View on GitHub" },
    featured: true,
  },
  {
    slug: "wedding-event-management-system",
    index: "02",
    title: "Wedding & Event Management System",
    kind: "Full-Stack Web Application",
    category: "Event Management",
    period: "CodeAlpha Internship · 2026",
    image: "/images/project-wedding-events.jpg",
    imageAlt: "Minimalist architectural floorplan visual representing the Wedding and Event Management System",
    shortDescription:
      "End-to-end event operations platform covering venue booking, vendor management, event scheduling, authentication, and admin dashboard.",
    description:
      "A full-stack application featuring venue booking, vendor management, event scheduling, and a secure administrative login. The Flask backend is wired to MySQL through SQLAlchemy for persistent data and efficient queries.",
    contribution:
      "Developed and enhanced backend features using Python, Flask, SQLAlchemy, and MySQL, implementing database-backed workflows for reliable storage, retrieval, and application operations within the SDLC framework.",
    features: [
      "Venue booking workflows backed by relational MySQL persistence",
      "Vendor management for organizing service records and assignments",
      "Event scheduling operations with structured query handling",
      "Authentication and protected administrative dashboard",
      "Flask + SQLAlchemy ORM architecture for clean data access",
    ],
    tags: ["Python", "Flask", "SQLAlchemy", "MySQL", "Bootstrap", "JavaScript"],
    link: { href: "https://github.com/yaswanth-gorle", label: "View on GitHub" },
    featured: true,
  },
];

export type SkillCategory = {
  id: string;
  group: string;
  summary: string;
  items: { name: string; iconKey: string }[];
};

export const SKILLS: SkillCategory[] = [
  {
    id: "languages",
    group: "Programming Languages",
    summary: "Core languages used across backend engineering, web interfaces, and OOP practice.",
    items: [
      { name: "Java", iconKey: "java" },
      { name: "Python", iconKey: "python" },
      { name: "JavaScript", iconKey: "javascript" },
    ],
  },
  {
    id: "backend",
    group: "Backend Development",
    summary: "Server-side application logic, ORM modeling, and API construction.",
    items: [
      { name: "Flask", iconKey: "flask" },
      { name: "SQLAlchemy", iconKey: "sqlalchemy" },
      { name: "API Development", iconKey: "api" },
    ],
  },
  {
    id: "frontend",
    group: "Frontend Development",
    summary: "Accessible, responsive user interfaces across desktop, tablet, and mobile viewports.",
    items: [
      { name: "HTML", iconKey: "html" },
      { name: "CSS", iconKey: "css" },
      { name: "Bootstrap", iconKey: "bootstrap" },
      { name: "Responsive Web Design", iconKey: "responsive" },
    ],
  },
  {
    id: "databases",
    group: "Databases",
    summary: "Relational and document database fundamentals for persistent application data.",
    items: [
      { name: "MySQL", iconKey: "mysql" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "Database Management", iconKey: "database" },
    ],
  },
  {
    id: "core",
    group: "Core Engineering & AI Focus",
    summary: "Academic specialization in Artificial Intelligence alongside foundational software practices.",
    items: [
      { name: "Object-Oriented Programming", iconKey: "oop" },
      { name: "Data Structures & Algorithms", iconKey: "dsa" },
      { name: "SDLC", iconKey: "sdlc" },
      { name: "Debugging", iconKey: "debugging" },
      { name: "Application Testing", iconKey: "testing" },
    ],
  },
  {
    id: "tools",
    group: "Tools & Cloud Computing",
    summary: "Daily version control, development environments, and introductory cloud familiarity.",
    items: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "VS Code", iconKey: "vscode" },
      { name: "AWS (familiarity)", iconKey: "aws" },
    ],
  },
];

export const EDUCATION = {
  degree: "Bachelor of Technology, Computer Science and Engineering (Artificial Intelligence)",
  shortDegree: "B.Tech in CSE (Artificial Intelligence)",
  school: "Parul University",
  place: "Vadodara, India",
  period: "2023 – 2027",
  note: "Focused on software engineering fundamentals, artificial intelligence coursework, relational databases, and web application development.",
};

export const CERTIFICATIONS = [
  {
    title: "Python 101 for Data Science",
    issuer: "Cognitive Class",
    area: "Python & Data",
  },
  {
    title: "Web Development Training",
    issuer: "Internshala Trainings",
    area: "Web Development",
  },
  {
    title: "Data Visualisation: Empowering Business with Effective Insights",
    issuer: "Tata Consultancy Services (Forage)",
    area: "Analytics & Visualisation",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
