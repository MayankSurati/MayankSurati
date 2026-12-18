import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import { education, learning } from '../data/profile.js'

export default function Foundation() {
  return (
    <Section
      id="education"
      number="06"
      label="FOUNDATION"
      title="Education, languages & ongoing growth."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="grid overflow-hidden rounded-2xl border border-line bg-surface sm:grid-cols-2">
          {education.map((item, i) => (
            <article
              key={item.tag}
              className={`flex flex-col justify-between gap-6 p-6 ${
                i > 0 ? 'border-t border-line sm:border-t-0 sm:border-l' : ''
              }`}
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                {item.tag}
              </span>
              <div>
                <h3 className="text-xl leading-snug font-bold">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.subtitle}</p>
              </div>
            </article>
          ))}
        </Reveal>

        <Reveal
          delay={0.08}
          className="flex flex-col justify-between rounded-2xl border border-dashed border-line bg-surface/60 p-6"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-warm">
              CURRENTLY EXPLORING
            </span>
            <h3 className="mt-2 text-xl font-bold">Full-Stack &amp; AI Engineering</h3>
            <p className="mt-1.5 text-sm text-muted">
              Areas I am actively studying to complement my PHP &amp; Laravel backend work.
            </p>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2">
            {learning.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3.5 py-1.5 text-xs font-medium"
              >
                <span className="size-1.5 rounded-full bg-warm" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  )
}
