"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { GitHubCalendar } from "react-github-calendar";

import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";

/** Fallback (default teal ramp) until the CSS variables are resolved. */
const fallbackScale = ["#1f2a37", "#134e4a", "#0f766e", "#14b8a6", "#5eead4"];

/**
 * Resolves the `--contrib-*` ramp to concrete rgb() strings — the
 * calendar sets SVG fills directly, so CSS `var()` references won't do.
 * Re-resolves whenever the theme class or trial palette changes.
 */
function useContributionScale() {
  const [scale, setScale] = React.useState<string[]>(fallbackScale);

  React.useEffect(() => {
    const resolve = () => {
      const probe = document.createElement("span");
      document.body.appendChild(probe);
      const colors = [0, 1, 2, 3, 4].map((level) => {
        probe.style.color = "";
        probe.style.color = getComputedStyle(document.documentElement)
          .getPropertyValue(`--contrib-${level}`)
          .trim();
        return getComputedStyle(probe).color;
      });
      probe.remove();
      setScale(colors);
    };

    resolve();
    const observer = new MutationObserver(resolve);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-palette"],
    });
    return () => observer.disconnect();
  }, []);

  return scale;
}

export function GithubContributionsCard() {
  const { resolvedTheme } = useTheme();
  const scale = useContributionScale();

  // react-activity-calendar renders nothing on the server but a full
  // calendar on the client, tripping hydration. Mount it client-only.
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <GithubMark className="size-5" />
          <h2 className="text-base font-bold sm:text-lg">
            Github Contributions
          </h2>
        </div>
        <Badge
          variant="outline"
          className="h-auto border-primary/40 bg-primary/10 px-3 py-1 text-primary"
        >
          Always building
        </Badge>
      </div>

      <div className="flex min-h-36 items-center justify-center">
        {mounted && <GitHubCalendar
          username={siteConfig.github}
          colorScheme={resolvedTheme === "light" ? "light" : "dark"}
          theme={{ light: scale, dark: scale }}
          blockSize={11}
          blockMargin={3}
          fontSize={12}
          labels={{ totalCount: "{{count}} contributions in the last year" }}
          errorMessage="Could not load GitHub contributions."
        />}
      </div>
    </div>
  );
}

/** GitHub mark — lucide-react v1 dropped brand icons, so it lives inline. */
function GithubMark(props: React.ComponentProps<"svg">) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}
