import { experience } from '@/lib/portfolio-data'

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-label="Experience"
      className="scroll-mt-16 lg:scroll-mt-24"
    >
      <h2 className="mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-primary lg:hidden">
        Experience
      </h2>
      <ol className="group/list space-y-4">
        {experience.map((item) => (
          <li key={item.role}>
            <div className="group relative grid rounded-lg p-4 transition-colors hover:bg-card/60 sm:grid-cols-8 sm:gap-6">
              <p className="mb-2 font-mono text-xs font-medium uppercase tracking-wide text-muted-foreground sm:col-span-2">
                {item.period}
              </p>
              <div className="sm:col-span-6">
                <h3 className="font-semibold text-foreground">
                  {item.role}
                  <span className="text-primary"> · {item.org}</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-accent/60 px-3 py-1 font-mono text-xs text-primary"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
