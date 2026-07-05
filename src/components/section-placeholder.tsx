import type { LucideIcon } from "lucide-react";

type SectionPlaceholderProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export function SectionPlaceholder({
  title,
  description,
  icon: Icon,
}: SectionPlaceholderProps) {
  return (
    <section className="space-y-8">
      <header className="space-y-2">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl border border-border bg-primary/10 text-primary">
            <Icon className="size-5" />
          </span>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h1>
        </div>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          {description}
        </p>
      </header>

      <div className="flex min-h-[240px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-card/40 p-10 text-center">
        <Icon className="size-8 text-muted-foreground/60" />
        <p className="text-sm font-medium text-muted-foreground">
          Nội dung đang được cập nhật
        </p>
        <p className="text-xs text-muted-foreground/70">
          Phần này sẽ được quản lý qua trang Admin (CRUD).
        </p>
      </div>
    </section>
  );
}
