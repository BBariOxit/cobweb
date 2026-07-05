import type { Metadata } from "next";
import { GraduationCap } from "lucide-react";

import { SectionPlaceholder } from "@/components/section-placeholder";

export const metadata: Metadata = { title: "Education & Certificates" };

export default function EducationPage() {
  return (
    <SectionPlaceholder
      title="Education & Certificates"
      description="Học vấn và các chứng chỉ chuyên môn."
      icon={GraduationCap}
    />
  );
}
