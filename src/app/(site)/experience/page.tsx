import type { Metadata } from "next";
import { Briefcase } from "lucide-react";

import { SectionPlaceholder } from "@/components/section-placeholder";

export const metadata: Metadata = { title: "Experience & Achievements" };

export default function ExperiencePage() {
  return (
    <SectionPlaceholder
      title="Experience & Achievements"
      description="Kinh nghiệm làm việc và những thành tựu đã đạt được."
      icon={Briefcase}
    />
  );
}
