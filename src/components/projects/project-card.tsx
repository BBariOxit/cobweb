"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, Globe, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

function GithubIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  date: string;
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500",
        "hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5",
        "sm:flex-row"
      )}
    >
      {/* --- Thumbnail --- */}
      <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-muted/30 sm:aspect-auto sm:min-h-[240px] sm:w-[300px] md:w-[360px]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        {/* Subtle gradient overlay on image edge */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-card/60 opacity-0 sm:opacity-100" />
      </div>

      {/* --- Content --- */}
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
        {/* Top: title + desc */}
        <div className="space-y-2">
          <h3 className="text-lg font-bold leading-snug text-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary sm:text-xl">
            {project.title}
          </h3>
          <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>
        </div>

        {/* Middle: tech stack pills */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-muted/50 px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground transition-all duration-300 group-hover:border-primary/30 group-hover:bg-primary/5 group-hover:text-foreground group-hover:shadow-[0_0_6px_rgba(var(--primary),0.15)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Bottom: date + action icons */}
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground/70">
            <Calendar className="size-3.5" />
            {project.date}
          </span>

          <div className="flex items-center gap-1">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Repository"
                onClick={(e) => e.stopPropagation()}
                className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <GithubIcon className="size-4" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live Demo"
                onClick={(e) => e.stopPropagation()}
                className="flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
              >
                <Globe className="size-4" />
              </a>
            )}
            {/* Arrow indicator on hover */}
            <div className="ml-1 flex size-8 items-center justify-center rounded-lg text-primary opacity-0 transition-all duration-300 group-hover:opacity-100">
              <ArrowUpRight className="size-4" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
