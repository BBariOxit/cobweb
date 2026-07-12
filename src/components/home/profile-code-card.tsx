import { codeToHtml } from "shiki";

import { siteConfig } from "@/config/site";

const quoted = (items: string[]) => items.map((s) => `"${s}"`).join(", ");

const profileCode = `const profile = {
  name: "${siteConfig.name}",
  role: "${siteConfig.role}",
  skills: {
    frontend: [${quoted(siteConfig.skills.frontend)}],
    backend: [${quoted(siteConfig.skills.backend)}],
    database: [${quoted(siteConfig.skills.database)}],
    devops: [${quoted(siteConfig.skills.devops)}],
    tools: [${quoted(siteConfig.skills.tools)}],
  },
  status: "${siteConfig.status}",
};`;

/**
 * macOS-style editor window showing the profile as highlighted TypeScript.
 * Server component: Shiki runs at render time, no JS shipped to the client.
 */
export async function ProfileCodeCard() {
  const html = await codeToHtml(profileCode, {
    lang: "ts",
    themes: { light: "one-light", dark: "one-dark-pro" },
    defaultColor: false,
  });

  return (
    <div className="overflow-hidden rounded-2xl border bg-card shadow-md">
      {/* Title bar with traffic lights */}
      <div className="relative flex items-center border-b px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <span className="absolute left-1/2 -translate-x-1/2 text-xs text-muted-foreground">
          {siteConfig.name}
        </span>
      </div>

      <div
        className="code-window overflow-x-auto p-4 font-mono text-[13px] leading-6 sm:p-5"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    </div>
  );
}
