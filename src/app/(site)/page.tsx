import { CurrentFocusCard } from "@/components/home/current-focus-card";
import { GithubContributionsCard } from "@/components/home/github-contributions-card";
import { ProfileCodeCard } from "@/components/home/profile-code-card";
import { Reveal } from "@/components/home/reveal";
import { BlogSection } from "@/components/home/blog-section";
import { QuickLinksSection } from "@/components/home/quick-links-section";
import { DeepWorkCard } from "@/components/home/deep-work-card";

export default function HomePage() {
  return (
    <div className="space-y-16 pb-12">
      {/* --- Main Profile Section --- */}
      <section className="space-y-6">
        <Reveal className="min-w-0">
          <ProfileCodeCard />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.1} className="min-w-0 h-full">
            <CurrentFocusCard />
          </Reveal>
          <Reveal delay={0.15} className="min-w-0 h-full">
            <DeepWorkCard />
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <GithubContributionsCard />
        </Reveal>
      </section>

      {/* --- Subtle Divider --- */}
      <Reveal delay={0.25}>
        <div className="flex items-center justify-center">
          <div className="w-full border-t border-dashed border-border/60" />
        </div>
      </Reveal>

      {/* --- Blog Section --- */}
      <section>
        <Reveal delay={0.3}>
          <BlogSection />
        </Reveal>
      </section>

      {/* --- Ecosystem & Quick Links Section --- */}
      <section>
        <Reveal delay={0.35}>
          <QuickLinksSection />
        </Reveal>
      </section>
    </div>
  );
}
