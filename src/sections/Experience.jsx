import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import { experience } from '../data/profile.js'

export default function Experience() {
  return (
    <Section id="experience" number="03" label="JOURNEY" title="Where I’ve made an impact.">
      <ol className="divide-y divide-line border-y border-line">
        {experience.map((job, i) => (
          <li key={`${job.company}-${i}`} className="py-8 sm:py-10">
            <Reveal className="grid gap-4 md:grid-cols-[220px_1fr] md:gap-8">
              <div className="space-y-1 font-mono text-xs">
                <p className="font-medium text-accent">{job.dates}</p>
                <p className="text-sm font-semibold text-ink">{job.company}</p>
                {job.location && <p className="text-muted">{job.location}</p>}
              </div>

              <div>
                <h3 className="text-2xl font-bold tracking-tight">{job.role}</h3>
                {job.summary && (
                  <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted">
                    {job.summary}
                  </p>
                )}
                <ul className="mt-4 max-w-2xl space-y-2 text-sm leading-relaxed text-ink/90">
                  {job.points.map((point, j) => (
                    <li key={j} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
