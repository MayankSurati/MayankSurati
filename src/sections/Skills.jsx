import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import { skills } from '../data/profile.js'

export default function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="grid gap-4 md:grid-cols-6">
        {skills.map(({ group, items }, i) => (
          <Reveal key={group} delay={i * 0.05} className={`rounded-2xl border border-line bg-surface p-6 ${i < 2 ? 'md:col-span-3' : 'md:col-span-2'}`}>
            <h3 className="text-lg font-bold">{group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {items.map((s) => <li key={s} className="rounded-lg border border-line bg-bg px-3 py-1.5 text-sm">{s}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
