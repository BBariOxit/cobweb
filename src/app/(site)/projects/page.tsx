import type { Metadata } from "next";
import { FolderGit2 } from "lucide-react";

import { SectionPlaceholder } from "@/components/section-placeholder";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <SectionPlaceholder
      title="Projects"
      description="Các dự án tiêu biểu — sản phẩm, mã nguồn và demo."
      icon={FolderGit2}
    />
  );
}
