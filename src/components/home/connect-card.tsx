import { Mail, Globe } from "lucide-react";
import Link from "next/link";

export function ConnectCard() {
  return (
    <div className="group relative flex h-full items-center justify-between gap-6 overflow-hidden rounded-2xl border bg-card p-5 shadow-md sm:p-6">
      <div className="flex h-full flex-col justify-between">
        <div className="space-y-2.5">
          <p className="font-mono text-xs font-medium tracking-widest text-primary">
            {"// Let's Connect"}
          </p>
          <h2 className="max-w-[16ch] text-xl leading-snug font-bold sm:text-2xl">
            Available for new opportunities.
          </h2>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <SocialLink href="https://github.com/BBariOxit" icon={<GithubMark className="size-5" />} />
          <SocialLink href="mailto:phanbao2648@gmail.com" icon={<Mail className="size-5" />} />
          <SocialLink href="https://www.linkedin.com/in/phan-baoo/" icon={<LinkedinMark className="size-5" />} />
          <SocialLink href="https://www.facebook.com/vong.tran.313371/" icon={<FacebookMark className="size-5" />} />
          <SocialLink href="https://www.instagram.com/bbarioxit/" icon={<InstagramMark className="size-5" />} />
        </div>
      </div>

      <SendIcon />
    </div>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex size-10 items-center justify-center rounded-full border bg-background/50 text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
    >
      {icon}
    </Link>
  );
}

function GithubMark(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

function SendIcon() {
  const bounce = "transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]";
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`relative mr-12 sm:mr-16 size-20 shrink-0 overflow-visible text-primary/60 group-hover:text-primary sm:size-24 ${bounce} group-hover:-translate-y-2 group-hover:translate-x-2 group-hover:scale-105`}
    >
      <path className={`${bounce} group-hover:-translate-y-1 group-hover:translate-x-1`} d="m22 2-7 20-4-9-9-4Z" />
      <path className={`${bounce} group-hover:-translate-y-1 group-hover:translate-x-1`} d="M22 2 11 13" />
    </svg>
  );
}

function LinkedinMark(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function FacebookMark(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramMark(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}
