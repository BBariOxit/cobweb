import type { Metadata } from "next";

import { ProjectCard, type Project } from "@/components/projects/project-card";

export const metadata: Metadata = { title: "Projects" };

// Demo data — will be fetched from MongoDB via Admin CRUD later
const projects: Project[] = [
  {
    slug: "whip",
    title: "Whip — Order Management",
    description:
      "Full-stack restaurant management system with real-time order tracking, table management, and admin dashboard.",
    image: "/projects/whip-demo.png",
    techStack: ["Next.js", "TypeScript", "MongoDB", "Tailwind"],
    githubUrl: "https://github.com/BBariOxit/whip-api",
    liveUrl: "https://whip.cobweb.id.vn",
    date: "Jun 2025",
  },
];

export default function ProjectsPage() {
  return (
    <section className="space-y-8">
      {/* --- Project Cards --- */}
      <div className="space-y-4">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
