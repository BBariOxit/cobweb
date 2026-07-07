import { CurrentFocusCard } from "@/components/home/current-focus-card";
import { GithubContributionsCard } from "@/components/home/github-contributions-card";
import { ProfileCodeCard } from "@/components/home/profile-code-card";
import { Reveal } from "@/components/home/reveal";

export default function HomePage() {
  return (
    <section className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <Reveal>
          <ProfileCodeCard />
        </Reveal>
        <Reveal delay={0.1}>
          <CurrentFocusCard />
        </Reveal>
      </div>
      <Reveal delay={0.2}>
        <GithubContributionsCard />
      </Reveal>
    </section>
  );
}
