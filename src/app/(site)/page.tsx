import { ConnectCard } from "@/components/home/connect-card";
import { CurrentFocusCard } from "@/components/home/current-focus-card";
import { GithubContributionsCard } from "@/components/home/github-contributions-card";
import { ProfileCodeCard } from "@/components/home/profile-code-card";
import { Reveal } from "@/components/home/reveal";

export default function HomePage() {
  return (
    <section className="space-y-6">
      <Reveal className="min-w-0">
        <ProfileCodeCard />
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal delay={0.1} className="min-w-0 h-full">
          <CurrentFocusCard />
        </Reveal>
        <Reveal delay={0.15} className="min-w-0 h-full">
          <ConnectCard />
        </Reveal>
      </div>

      <Reveal delay={0.2}>
        <GithubContributionsCard />
      </Reveal>
    </section>
  );
}
