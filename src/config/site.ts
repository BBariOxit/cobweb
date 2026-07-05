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
  /** TODO: replace with your real name / handle. */
  name: "Your Name",
  role: "Software Engineer",
  description: "Personal portfolio — projects, experience and more.",
  /** Optional GitHub handle used later by react-github-calendar. */
  github: "your-github",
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
