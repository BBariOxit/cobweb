import {
  Home,
  FolderGit2,
  Briefcase,
  GraduationCap,
  FileText,
  Mail,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  /** Short label shown in the sidebar. */
  title: string;
  /** Full section name (used for page headers / tooltips). */
  label: string;
  href: string;
  icon: LucideIcon;
};

export const siteConfig = {
  name: "Phan Thái Bảo",
  role: "Full-stack Developer",
  description: "Personal portfolio — projects, experience and more.",
  /** GitHub handle (contribution calendar, project links). */
  github: "BBariOxit",
  status: "Available for collaboration",
  skills: {
    frontend: ["React", "Next.js", "Tailwind CSS"],
    backend: ["Node.js", "Express.js"],
    database: ["PostgreSQL", "MongoDB", "Supabase", "Firebase"],
    devops: [
      "VPS Linux",
      "Cloudflare",
      "CI/CD (GitHub Actions)",
      "Docker",
      "Nginx Reverse Proxy",
      "Prometheus",
      "Grafana",
    ],
    tools: [
      "GitHub",
      "Postman",
      "Clerk",
      "Cloudinary",
      "Resend",
      "Brevo",
      "WebSocket",
    ],
  },
};

export const navItems: NavItem[] = [
  { title: "Home", label: "Home", href: "/", icon: Home },
  { title: "Projects", label: "Projects", href: "/projects", icon: FolderGit2 },
  {
    title: "Experience",
    label: "Experience & Achievements",
    href: "/experience",
    icon: Briefcase,
  },
  {
    title: "Education",
    label: "Education & Certificates",
    href: "/education",
    icon: GraduationCap,
  },
  { title: "Resume", label: "Resume", href: "/resume", icon: FileText },
  { title: "Contact", label: "Contact", href: "/contact", icon: Mail },
];
