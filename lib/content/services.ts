import {
  AppWindow,
  BrainCircuit,
  Database,
  Globe,
  ServerCog,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type ServiceId = "website" | "web-app" | "ai" | "backend" | "cloud" | "ai-integration";

export interface Service {
  id: ServiceId;
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    id: "website",
    title: "Website Development",
    description:
      "We build modern, responsive, high-performance websites that help businesses establish a strong online presence and convert visitors into customers.",
    tags: ["Next.js", "React.js", "Tailwind CSS"],
    icon: Globe,
  },
  {
    id: "web-app",
    title: "Web Application Development",
    description:
      "We develop scalable, secure, and feature-rich web applications tailored to business requirements.",
    tags: ["Next.js", "React.js", "Node.js", "Express.js", "Django"],
    icon: AppWindow,
  },
  {
    id: "ai",
    title: "AI Solutions & Automation",
    description:
      "We build intelligent AI-powered solutions that automate business processes, improve productivity, and create better customer experiences.",
    tags: ["Python", "FastAPI", "Django", "AI integrations"],
    icon: BrainCircuit,
  },
  {
    id: "backend",
    title: "Backend & API Development",
    description:
      "We develop robust backend systems, REST APIs, and scalable application architectures.",
    tags: ["Node.js", "Express.js", "Python", "Django", "FastAPI"],
    icon: ServerCog,
  },
  {
    id: "cloud",
    title: "Database & Cloud Solutions",
    description:
      "We implement reliable backend infrastructure, database systems, and cloud deployment solutions.",
    tags: ["Supabase", "AWS"],
    icon: Database,
  },
  {
    id: "ai-integration",
    title: "AI Integration & Business Transformation",
    description:
      "We integrate AI capabilities into existing business platforms to streamline workflows, improve efficiency, and unlock new opportunities.",
    tags: ["AI integrations", "Workflow automation", "Existing platforms"],
    icon: Workflow,
  },
];
