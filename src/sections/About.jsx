import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import { about, stats } from '../data/profile.js'

export default function About() {
  return (
    <Section id="about" number="01" label="PROFILE" title="Reliable code. Real outcomes.">
      <div className="grid gap-10 lg:grid-cols-[1.25fr_0.95fr] lg:gap-12">
        <Reveal className="space-y-4">
          <p className="font-display text-2xl leading-snug font-semibold tracking-tight text-ink sm:text-3xl">
            {about[0]}
          </p>
          <div className="space-y-3 text-base leading-relaxed text-muted">
            {about.slice(1).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:border-l lg:border-line lg:pl-8">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            At a glance
          </p>
          <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {stats.map(({ value, label }) => (
              <div key={label} className="group bg-surface p-5 transition-colors hover:bg-surface-2/60 sm:p-6">
                <strong className="block font-display text-3xl font-bold text-ink transition-colors group-hover:text-accent sm:text-4xl">
                  {value}
                </strong>
                <span className="mt-2 block text-xs text-muted">{label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
