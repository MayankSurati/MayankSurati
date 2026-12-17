import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import { about } from '../data/profile.js'

export default function About() {
  return (
    <Section id="about" title="About me">
      <Reveal className="grid gap-8 md:grid-cols-[auto_1fr] md:gap-16">
        <p className="font-display text-7xl font-bold text-accent">5+<span className="block text-base font-medium text-muted">years of experience</span></p>
        <div className="max-w-2xl space-y-4 text-lg leading-relaxed">{about.map((p) => <p key={p}>{p}</p>)}</div>
      </Reveal>
    </Section>
  )
}
