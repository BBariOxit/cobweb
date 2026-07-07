import { AppNavbar } from "@/components/app-navbar";
import { PaletteSwitcher } from "@/components/palette-switcher";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-svh flex-col">
      <AppNavbar />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
        {children}
      </main>
      {/* Dev-only palette trial — remove once a primary colour is chosen */}
      <PaletteSwitcher />
    </div>
  );
}
