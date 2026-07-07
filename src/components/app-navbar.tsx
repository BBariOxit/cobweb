"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

import { navItems } from "@/config/site";
import { cn } from "@/lib/utils";
import { ModeToggle } from "@/components/mode-toggle";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

// Fast, near-critically damped: settles quickly with no visible wobble.
const spring = { type: "spring", stiffness: 480, damping: 42 } as const;
// Label reveal: width follows the spring, opacity resolves faster so the
// text isn't half-transparent while the capsule is still growing.
const labelTransition = {
  width: spring,
  opacity: { duration: 0.12, ease: "easeOut" },
} as const;

export function AppNavbar() {
  const pathname = usePathname();
  const [hovered, setHovered] = React.useState<string | null>(null);

  return (
    <header className="pointer-events-none sticky top-0 z-50 flex w-full items-center justify-center gap-2 px-4 pt-4 pb-2">
      {/* Nav capsule */}
      <nav
        aria-label="Main"
        className="pointer-events-auto flex items-center gap-1 rounded-full border border-border/60 bg-card/85 p-1.5 shadow-lg shadow-black/25 backdrop-blur-md"
        onMouseLeave={() => setHovered(null)}
      >
        {navItems.map((item) => {
          const active = isActivePath(pathname, item.href);
          const expanded = active || hovered === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              aria-label={item.label}
              onMouseEnter={() => setHovered(item.href)}
              onFocus={() => setHovered(item.href)}
              onBlur={() => setHovered(null)}
              className={cn(
                "relative flex h-10 items-center rounded-full px-2 text-sm font-medium outline-none sm:px-3",
                "focus-visible:ring-2 focus-visible:ring-ring/60",
                active
                  ? "text-accent-foreground"
                  : "text-muted-foreground transition-colors hover:text-foreground"
              )}
            >
              {/* Sliding highlight behind the active item */}
              {active && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="absolute inset-0 rounded-full border border-border/70 bg-accent"
                  transition={spring}
                />
              )}
              <item.icon
                className={cn(
                  "relative size-[18px] shrink-0",
                  active && "text-primary"
                )}
              />
              {/* Label expands in when active or hovered */}
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.span
                    key="label"
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: "auto", opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={labelTransition}
                    className="relative overflow-hidden whitespace-nowrap"
                  >
                    {/* Hidden on mobile: capsule stays icon-only below `sm` */}
                    <span className="hidden pl-2 sm:inline">{item.title}</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          );
        })}
      </nav>

      {/* Theme toggle in its own bubble */}
      <div className="pointer-events-auto rounded-full border border-border/60 bg-card/85 p-1.5 shadow-lg shadow-black/25 backdrop-blur-md">
        <ModeToggle className="size-10 rounded-full" />
      </div>
    </header>
  );
}
