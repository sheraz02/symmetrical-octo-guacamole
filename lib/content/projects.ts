/**
 * PLACEHOLDER PORTFOLIO. Replace these with real projects before launch.
 *
 * 1. Put a screenshot (ideally 1600 x 1100) in /public/work and update `image`.
 * 2. Edit the text and technologies.
 * 3. Add `url` to show a "View project" link.
 * 4. Set `placeholder` to false to remove the badge.
 */
export interface Project {
  name: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  imageAlt: string;
  url?: string;
  placeholder: boolean;
}

export const projects: Project[] = [
  {
    name: "Your website project",
    category: "Website Development",
    description:
      "Placeholder. Describe the business, what its website needed to achieve, and what you built.",
    technologies: ["Next.js", "React.js", "Tailwind CSS"],
    image: "/work/placeholder-website.webp",
    imageAlt: "Abstract mockup of a marketing website in a browser window",
    placeholder: true,
  },
  {
    name: "Your web application",
    category: "Web Application",
    description:
      "Placeholder. Describe who uses the application and the task it makes easier for them.",
    technologies: ["React.js", "Node.js", "Supabase"],
    image: "/work/placeholder-webapp.webp",
    imageAlt: "Abstract mockup of a web application with a sidebar and task board",
    placeholder: true,
  },
  {
    name: "Your AI automation",
    category: "AI Solutions",
    description:
      "Placeholder. Describe the manual process you automated and how the solution works.",
    technologies: ["Python", "FastAPI", "AI integrations"],
    image: "/work/placeholder-automation.webp",
    imageAlt: "Abstract diagram of connected steps in an automated workflow",
    placeholder: true,
  },
  {
    name: "Your backend platform",
    category: "Backend & API",
    description:
      "Placeholder. Describe the systems you connected and the architecture behind them.",
    technologies: ["Django", "AWS", "REST API"],
    image: "/work/placeholder-api.webp",
    imageAlt: "Abstract mockup of API requests and their responses",
    placeholder: true,
  },
];
