import type { Metadata } from "next";
import { Mail } from "lucide-react";

import { SectionPlaceholder } from "@/components/section-placeholder";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <SectionPlaceholder
      title="Contact"
      description="Kết nối và gửi lời nhắn cho mình."
      icon={Mail}
    />
  );
}
