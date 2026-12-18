import { ArrowUpRight } from 'lucide-react'
import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import { skills } from '../data/profile.js'

export default function Skills() {
  return (
    <Section id="skills" number="02" label="EXPERTISE" title="Tools for serious systems.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ id, group, summary, items }, i) => (
          <Reveal
            key={group}
            delay={i * 0.04}
            className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-accent">{id}</span>
                <span
                  aria-hidden="true"
                  className="grid size-8 place-items-center rounded-full border border-line text-muted transition duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent"
                >
                  <ArrowUpRight size={14} />
                </span>
              </div>
              <h3 className="mt-4 text-xl font-bold">{group}</h3>
              <p className="mt-1 font-mono text-[10px] tracking-wider text-muted uppercase">
                {summary}
              </p>
            </div>

            <ul className="mt-5 flex flex-wrap gap-1.5">
              {items.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-line bg-bg px-2.5 py-1 text-xs text-ink/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
