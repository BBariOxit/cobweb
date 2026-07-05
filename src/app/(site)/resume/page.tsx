import type { Metadata } from "next";
import { FileText } from "lucide-react";

import { SectionPlaceholder } from "@/components/section-placeholder";

export const metadata: Metadata = { title: "Resume" };

export default function ResumePage() {
  return (
    <SectionPlaceholder
      title="Resume"
      description="CV bản PDF — xem trực tiếp và tải về."
      icon={FileText}
    />
  );
}
