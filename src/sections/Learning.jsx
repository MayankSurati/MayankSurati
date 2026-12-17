import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import { learning } from '../data/profile.js'

export default function Learning() {
  return (
    <Section id="learning" title="Currently learning" intro="Areas I am studying now. They are in progress, not established professional expertise.">
      <Reveal>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {learning.map((l) => (
            <li key={l} className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-line p-5">
              <span className="font-display font-medium">{l}</span><span className="shrink-0 text-xs text-warm">In progress</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  )
}
