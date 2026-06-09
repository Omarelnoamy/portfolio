import { HeroSection } from "@/components/HeroSection";
import { IdentityStrip } from "@/components/IdentityStrip";
import { FeaturedProject } from "@/components/FeaturedProject";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { CTASection } from "@/components/CTASection";

export default function Home() {
  return (
    <main className="relative flex-1">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(1200px_600px_at_50%_0%,rgba(34,211,238,0.12),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_0%_30%,rgba(99,102,241,0.10),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_520px_at_100%_70%,rgba(14,165,233,0.08),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.05),transparent_25%,transparent_70%,rgba(255,255,255,0.03))] opacity-30" />
      </div>

      <div className="relative">
        <header className="mx-auto w-full max-w-6xl px-6 pt-6">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold tracking-tight text-white/90">
              Portfolio
            </div>
            <nav className="flex items-center gap-3">
              <a
                href="#projects"
                className="rounded-full px-3 py-2 text-sm text-white/70 transition-colors hover:text-white"
              >
                Projects
              </a>
              <a
                href="https://starpoint-eg.com"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/12 bg-white/5 px-4 py-2 text-sm font-medium text-white/85 backdrop-blur transition-all duration-300 hover:border-cyan-300/30 hover:bg-white/7 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/40"
              >
                StarPoint
              </a>
            </nav>
          </div>
        </header>

        <HeroSection />
        <IdentityStrip />
        <FeaturedProject />
        <ProjectsGrid />
        <CTASection />

        <footer className="mx-auto w-full max-w-6xl px-6 pb-10 pt-6">
          <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
            <p className="text-sm text-white/50">
              © {new Date().getFullYear()} — Crafted with care.
            </p>
            <div className="flex items-center gap-4 text-sm">
              <a
                href="https://starpoint-eg.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 transition-colors hover:text-white/85"
              >
                StarPoint
              </a>
              <a
                href="#projects"
                className="text-white/60 transition-colors hover:text-white/85"
              >
                Projects
              </a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
