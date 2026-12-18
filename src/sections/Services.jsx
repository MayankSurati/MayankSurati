import { Braces, Database, Globe, Layers, LifeBuoy, Plug, Server } from 'lucide-react'
import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import { services } from '../data/profile.js'

const icons = [Server, Braces, Layers, Plug, Database, Globe, LifeBuoy]

export default function Services() {
  return (
    <Section id="services" number="05" label="CAPABILITIES" title="What I build & support.">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(({ title, description }, i) => {
          const Icon = icons[i % icons.length]
          return (
            <li key={title}>
              <Reveal
                delay={(i % 3) * 0.05}
                className="group flex h-full flex-col gap-3 rounded-2xl border border-line bg-surface p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg"
              >
                <div className="grid size-10 place-items-center rounded-xl border border-line bg-bg text-accent transition duration-300 group-hover:scale-105 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted">{description}</p>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
