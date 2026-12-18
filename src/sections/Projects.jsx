import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/profile.js'

export default function Projects() {
  return (
    <Section
      id="projects"
      number="04"
      label="WORK"
      title="Selected systems."
      intro="A closer look at integrations and backend workflows built to keep products, orders, and teams in sync."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
        {projects.map((project, i) => {
          const spanClass = project.featured
            ? i === 0
              ? 'lg:col-span-7'
              : 'lg:col-span-5'
            : 'lg:col-span-4'
          return (
            <Reveal key={project.name} delay={(i % 3) * 0.06} className={spanClass}>
              <ProjectCard project={project} />
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
