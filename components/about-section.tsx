import { skills } from '@/lib/portfolio-data'

export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About me"
      className="scroll-mt-16 lg:scroll-mt-24"
    >
      <h2 className="mb-6 font-mono text-xs font-semibold uppercase tracking-widest text-primary lg:hidden">
        About
      </h2>
      <div className="space-y-4 leading-relaxed text-muted-foreground">
        <p>
          I&apos;m a robotics engineer who loves the moment code turns into
          motion. My work sits at the intersection of{' '}
          <span className="font-medium text-foreground">
            mechanical design, electronics, and software
          </span>
          , building machines that sense their environment and act on it with
          precision.
        </p>
        <p>
          From{' '}
          <span className="font-medium text-foreground">
            6-axis manipulators
          </span>{' '}
          to{' '}
          <span className="font-medium text-foreground">
            autonomous rovers
          </span>
          , I enjoy taking a project all the way from a napkin sketch and CAD
          model through custom PCBs, firmware, and real-time control until it
          reliably works in the field.
        </p>
        <p>
          When I&apos;m not tuning PID loops, you can find me 3D printing new
          parts, contributing to open-source robotics tooling, or mentoring
          student build teams for competitions.
        </p>
      </div>

      <ul className="mt-8 flex flex-wrap gap-2" aria-label="Skills">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full border border-border bg-secondary/50 px-3 py-1 font-mono text-xs text-primary"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}
