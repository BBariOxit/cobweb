import Link from "next/link";
import { ArrowRight, FolderGit2 } from "lucide-react";

import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <section className="flex min-h-[60vh] flex-col justify-center space-y-6">
      <div className="space-y-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" />
          Available for work
        </span>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          {siteConfig.name}
        </h1>
        <p className="text-lg text-primary sm:text-xl">{siteConfig.role}</p>
        <p className="max-w-xl text-sm text-muted-foreground sm:text-base">
          {siteConfig.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button nativeButton={false} render={<Link href="/projects" />}>
          Xem dự án
          <ArrowRight className="size-4" />
        </Button>
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/contact" />}
        >
          Liên hệ
        </Button>
      </div>

      <div className="flex min-h-[160px] items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-card/40 p-8 text-center text-sm text-muted-foreground">
        <FolderGit2 className="size-4" />
        Nội dung trang chủ đang được cập nhật qua Admin.
      </div>
    </section>
  );
}
