"use client";

import * as React from "react";
import Link from "next/link";
import { Monitor, BookOpen, Lock, Mail, Phone, Copy, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

// --- Icons ---
function GithubMark(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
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

function LeetcodeMark(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.956-.207a1.384 1.384 0 0 0-.207-1.953l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382H10.617z"/>
    </svg>
  );
}

// --- Dock Component ---
function DockIcon({ href, icon, hoverColor, label }: { href: string; icon: React.ReactNode; hoverColor: string; label: string }) {
  return (
    <Link 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className={cn(
        "group relative flex size-12 sm:size-14 items-center justify-center rounded-2xl bg-muted/50 text-muted-foreground transition-all duration-300",
        "hover:-translate-y-2 hover:scale-110 hover:shadow-xl",
        hoverColor
      )}
    >
      <div className="pointer-events-none absolute -top-10 scale-50 rounded-md bg-foreground px-2.5 py-1 text-xs font-medium text-background opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
        {label}
      </div>
      <div className="size-6 sm:size-7">{icon}</div>
    </Link>
  );
}

function CopyableDockIcon({ value, icon, hoverColor, label, toastMsg }: { value: string; icon: React.ReactNode; hoverColor: string; label: string; toastMsg: string }) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <div
      className="relative flex items-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Main icon button */}
      <button
        type="button"
        onClick={() => {
          navigator.clipboard.writeText(value);
          toast.success(toastMsg, { description: value });
        }}
        className={cn(
          "group relative z-10 flex size-12 sm:size-14 items-center justify-center rounded-2xl bg-muted/50 text-muted-foreground transition-all duration-300 cursor-pointer",
          "hover:-translate-y-2 hover:scale-110 hover:shadow-xl",
          hoverColor
        )}
      >
        <div className="pointer-events-none absolute -top-10 scale-50 rounded-md bg-foreground px-2.5 py-1 text-xs font-medium text-background opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
          {label}
        </div>
        <div className="size-6 sm:size-7">{icon}</div>
      </button>

      {/* Expanding panel with value + copy */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: "auto", opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 35 }}
            className="overflow-hidden"
          >
            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(value);
                toast.success(toastMsg, { description: value });
              }}
              className="ml-2 flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-xl border border-border bg-card/80 px-3 py-2 text-xs font-medium text-muted-foreground backdrop-blur-sm transition-colors hover:border-primary/40 hover:text-foreground"
            >
              <span className="font-mono">{value}</span>
              <Copy className="size-3.5 shrink-0 text-primary" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function QuickLinksSection() {
  return (
    <div className="space-y-6 pt-4 sm:pt-8">
      <div className="flex items-center justify-between">
        <h2 className="font-mono text-xs font-medium tracking-widest text-primary">
          {"// Ecosystem & Connect"}
        </h2>
      </div>
      
      {/* --- BENTO GRID (Projects & Coding) --- */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        
        {/* 1. macOS Portfolio (Mac Window Style) */}
        <Link 
          href="https://ptb.cobweb.id.vn/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group col-span-1 md:col-span-2 relative flex min-h-[160px] flex-col overflow-hidden rounded-2xl border bg-gradient-to-br from-zinc-800/80 to-card transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg"
        >
          {/* Mac OS Header */}
          <div className="flex items-center gap-1.5 border-b border-white/5 bg-white/5 px-4 py-3">
            <div className="size-3 rounded-full bg-[#FF5F56]" />
            <div className="size-3 rounded-full bg-[#FFBD2E]" />
            <div className="size-3 rounded-full bg-[#27C93F]" />
          </div>
          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
            <Monitor className="size-6 text-muted-foreground transition-colors group-hover:text-primary" />
            <div className="mt-4">
              <h3 className="text-xl font-bold transition-colors group-hover:text-primary">macOS Portfolio</h3>
              <p className="text-sm text-muted-foreground">Interactive OS Portfolio experience</p>
            </div>
            <ArrowUpRight className="absolute bottom-6 right-6 size-5 text-primary opacity-0 transition-all group-hover:opacity-100" />
          </div>
        </Link>

        {/* 2. Techstash Blog (Article Style) */}
        <Link 
          href="https://techstash.cobweb.id.vn/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group col-span-1 md:col-span-2 relative flex min-h-[160px] flex-col justify-between overflow-hidden rounded-2xl border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-lg sm:p-6"
        >
          <BookOpen className="absolute -right-4 -top-4 size-32 text-primary opacity-5 transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:opacity-10" />
          
          <div className="relative z-10 flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpRight className="size-5" />
          </div>
          <div className="relative z-10 mt-6">
            <h3 className="text-xl font-bold transition-colors group-hover:text-primary">Techstash Blog</h3>
            <p className="text-sm text-muted-foreground">My technical articles and guides</p>
          </div>
        </Link>
        
        {/* 3. Github (Dev Profile) */}
        <Link 
          href="https://github.com/BBariOxit" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group col-span-1 relative flex min-h-[140px] flex-col items-center justify-center overflow-hidden rounded-2xl border bg-card p-5 transition-all hover:-translate-y-1 hover:border-white/50 hover:bg-zinc-800/40 hover:shadow-lg"
        >
          <GithubMark className="size-10 text-muted-foreground transition-colors group-hover:text-white" />
          <span className="mt-3 font-semibold text-muted-foreground transition-colors group-hover:text-white">Github</span>
        </Link>

        {/* 4. LeetCode (Dev Profile) */}
        <Link 
          href="https://leetcode.com/u/bbarioxit/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group col-span-1 relative flex min-h-[140px] flex-col items-center justify-center overflow-hidden rounded-2xl border bg-card p-5 transition-all hover:-translate-y-1 hover:border-[#FFA116]/50 hover:bg-[#FFA116]/10 hover:shadow-lg"
        >
          <LeetcodeMark className="size-10 text-muted-foreground transition-colors group-hover:text-[#FFA116]" />
          <span className="mt-3 font-semibold text-muted-foreground transition-colors group-hover:text-[#FFA116]">LeetCode</span>
        </Link>

        {/* 5. My Knowledge (Coming Soon) */}
        <div className="col-span-1 md:col-span-2 relative flex min-h-[140px] items-center overflow-hidden rounded-2xl border border-dashed border-border bg-card/30 p-5 opacity-70 sm:p-6">
          <div className="flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-xl bg-muted">
              <Lock className="size-6 text-muted-foreground" />
            </div>
            <div>
              <h3 className="text-lg font-bold">My Knowledge Base</h3>
              <p className="text-sm text-muted-foreground">Digital Garden & Second Brain</p>
            </div>
          </div>
          <div className="absolute right-4 top-4 rounded-full border bg-background/50 px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground backdrop-blur-sm">
            Coming Soon
          </div>
        </div>
      </div>

      {/* --- SOCIAL DOCK (Phá Cách) --- */}
      <div className="pt-6 pb-2">
        <div className="mx-auto flex w-fit flex-wrap items-center justify-center gap-3 rounded-3xl border bg-card/50 p-2 shadow-lg backdrop-blur-md sm:gap-4 sm:p-3">
          <DockIcon 
            href="https://www.linkedin.com/in/phan-baoo/" 
            icon={<LinkedinMark/>} 
            hoverColor="hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]" 
            label="LinkedIn" 
          />
          <DockIcon 
            href="https://www.facebook.com/vong.tran.313371/" 
            icon={<FacebookMark/>} 
            hoverColor="hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]" 
            label="Facebook" 
          />
          <DockIcon 
            href="https://www.instagram.com/bbarioxit/" 
            icon={<InstagramMark/>} 
            hoverColor="hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:text-white hover:border-transparent" 
            label="Instagram" 
          />
          <CopyableDockIcon 
            value="phanbao2648@gmail.com" 
            icon={<Mail/>} 
            hoverColor="hover:bg-[#EA4335] hover:text-white hover:border-[#EA4335]" 
            label="Gmail"
            toastMsg="Email đã được copy!"
          />
          <CopyableDockIcon 
            value="0389 xxx xxx" 
            icon={<Phone/>} 
            hoverColor="hover:bg-[#25D366] hover:text-white hover:border-[#25D366]" 
            label="Phone"
            toastMsg="SĐT đã được copy!"
          />
        </div>
      </div>
    </div>
  );
}
