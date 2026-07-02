import { Sidebar } from '@/components/sidebar'
import { AboutSection } from '@/components/about-section'
import { ExperienceSection } from '@/components/experience-section'
import { ProjectsSection } from '@/components/projects-section'

export default function Page() {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      {/* subtle grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-[0.04] [background-image:linear-gradient(to_right,var(--foreground)_1px,transparent_1px),linear-gradient(to_bottom,var(--foreground)_1px,transparent_1px)] [background-size:44px_44px]"
      />
      <main className="mx-auto max-w-6xl px-6 py-16 md:px-12 lg:flex lg:justify-between lg:gap-8 lg:py-0">
        <Sidebar />
        <div className="space-y-24 pt-16 lg:w-1/2 lg:py-24">
          <AboutSection />
          <ExperienceSection />
          <ProjectsSection />
          <footer className="pb-8 text-sm leading-relaxed text-muted-foreground">
            <p>
              Built by Joshua with Next.js and Tailwind CSS. All hardware
              designed, machined, and programmed in-house.
            </p>
          </footer>
        </div>
      </main>
    </div>
  )
}
