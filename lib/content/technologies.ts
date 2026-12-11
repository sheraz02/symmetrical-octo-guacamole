import type { BrandIconName } from "@/lib/brand-paths";

export interface Technology {
  name: string;
  icon: BrandIconName;
  use: string;
}

export interface TechnologyGroup {
  category: string;
  summary: string;
  items: Technology[];
}

export const technologyGroups: TechnologyGroup[] = [
  {
    category: "Frontend",
    summary: "What your customers see and use.",
    items: [
      { name: "Next.js", icon: "nextjs", use: "Fast, search-friendly sites" },
      { name: "React.js", icon: "react", use: "Interactive interfaces" },
      { name: "Tailwind CSS", icon: "tailwind", use: "Consistent, responsive design" },
    ],
  },
  {
    category: "Backend",
    summary: "The logic, APIs and AI services behind it.",
    items: [
      { name: "Node.js", icon: "nodejs", use: "JavaScript services" },
      { name: "Express.js", icon: "express", use: "Lean REST APIs" },
      { name: "Python", icon: "python", use: "AI and automation" },
      { name: "Django", icon: "django", use: "Full-featured platforms" },
      { name: "FastAPI", icon: "fastapi", use: "High-speed Python APIs" },
    ],
  },
  {
    category: "Database & Backend Services",
    summary: "Where your data lives, safely.",
    items: [{ name: "Supabase", icon: "supabase", use: "Postgres, auth and storage" }],
  },
  {
    category: "Cloud & Infrastructure",
    summary: "How it stays online and scales.",
    items: [{ name: "AWS", icon: "aws", use: "Hosting and deployment" }],
  },
];
