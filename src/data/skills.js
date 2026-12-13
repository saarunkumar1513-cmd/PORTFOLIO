/**
 * Centralized skills configuration.
 * Add, remove, or reorder skill categories and items here without editing JSX.
 * Note: Intentionally omits arbitrary proficiency percentages.
 */
export const skillCategories = [
  {
    id: "programming",
    title: "Programming",
    icon: "Code2",
    accent: "blue",
    skills: ["Python", "SQL"],
  },
  {
    id: "backend-web",
    title: "Backend & Web Development",
    icon: "Server",
    accent: "cyan",
    skills: [
      "Django",
      "Web Application Development",
      "JSON",
      "HTTP",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    icon: "Database",
    accent: "purple",
    skills: ["MySQL", "SQLite", "Relational Database Concepts"],
  },
  {
    id: "tools-platforms",
    title: "Tools & Platforms",
    icon: "Wrench",
    accent: "emerald",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Linux",
      "MS Office",
      "Cisco Packet Tracer",
    ],
  },
  {
    id: "additional-interests",
    title: "Additional Technical Interests",
    icon: "Cpu",
    accent: "amber",
    skills: [
      "OCR",
      "Machine Learning",
      "TinyML",
      "Internet of Things",
      "Embedded Systems",
    ],
  },
];

