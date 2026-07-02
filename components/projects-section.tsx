import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/lib/portfolio-data'

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-label="Selected projects"
      className="scroll-mt-16 lg:scroll-mt-24"
    >
      <h2 className="mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-primary lg:hidden">
        Projects
      </h2>
      <ul className="space-y-6">
        {projects.map((project) => (
          <li key={project.title}>
            <a
              href={project.link}
              className="group grid gap-4 rounded-lg border border-transparent p-4 transition-colors hover:border-border hover:bg-card/60 sm:grid-cols-8 sm:gap-6"
            >
              <div className="relative aspect-video overflow-hidden rounded-md border border-border sm:col-span-3">
                <Image
                  src={project.image || '/placeholder.svg'}
                  alt={`${project.title} project`}
                  fill
                  sizes="(max-width: 640px) 100vw, 300px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="sm:col-span-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="flex items-center gap-1 font-semibold text-foreground transition-colors group-hover:text-primary">
                    {project.title}
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {project.year}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-accent/60 px-3 py-1 font-mono text-xs text-primary"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
