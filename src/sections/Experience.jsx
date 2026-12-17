import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import { experience } from '../data/profile.js'

export default function Experience() {
  return (
    <Section id="experience" title="Professional experience">
      <ol className="space-y-10 border-l border-line">
        {experience.map((job, i) => (
          <li key={i} className="relative pl-7">
            <span aria-hidden="true" className="absolute -left-[7px] top-1.5 size-3.5 rounded-full border-2 border-accent bg-bg" />
            <Reveal>
              <p className="text-sm text-warm">{job.dates}</p>
              <h3 className="mt-1 text-xl font-bold">{job.role}</h3>
              <p className="text-muted">{job.company}</p>
              <ul className="mt-3 max-w-2xl list-disc space-y-1 pl-5">{job.points.map((p, j) => <li key={j}>{p}</li>)}</ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  )
}
