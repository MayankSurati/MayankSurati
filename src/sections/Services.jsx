import { Braces, Database, Globe, Layers, LifeBuoy, Plug, Server } from 'lucide-react'
import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import { services } from '../data/profile.js'

const icons = [Server, Braces, Layers, Plug, Database, Globe, LifeBuoy]

export default function Services() {
  return (
    <Section id="services" title="What I do">
      <ul className="grid gap-x-10 md:grid-cols-2">
        {services.map(([name, text], i) => {
          const Icon = icons[i % icons.length]
          return (
            <li key={name} className="border-t border-line py-5">
              <Reveal className="flex gap-4">
                <Icon className="mt-1 shrink-0 text-accent" size={22} aria-hidden="true" />
                <div><h3 className="text-lg font-bold">{name}</h3><p className="text-muted">{text}</p></div>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
