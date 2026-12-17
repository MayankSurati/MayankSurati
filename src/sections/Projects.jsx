import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/profile.js'

export default function Projects() {
  return (
    <Section id="projects" title="Featured projects" intro="Integration work first, followed by product builds.">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => <Reveal key={p.name} delay={(i % 3) * 0.08}><ProjectCard project={p} /></Reveal>)}
      </div>
    </Section>
  )
}
