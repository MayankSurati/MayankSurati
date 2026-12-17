import ExtLink from './ExtLink.jsx'

export default function ProjectCard({ project }) {
  const { name, description, tech, features, contribution, image, github, demo } = project
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-1 hover:border-accent motion-reduce:hover:translate-y-0">
      {image ? (
        <img src={image} alt={`${name} screenshot`} width="640" height="360" loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
      ) : (
        <div className="grid aspect-video place-items-center bg-gradient-to-br from-accent/25 via-surface to-warm/15">
          <span className="text-sm text-muted">Screenshot placeholder</span>
        </div>
      )}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h3 className="text-xl font-bold">{name}</h3>
          <p className="mt-2 text-sm text-muted">{description}</p>
        </div>
        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
          {tech.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1 text-xs">{t}</li>)}
        </ul>
        <div>
          <h4 className="text-sm font-semibold">Key features</h4>
          <ul className="mt-1 list-disc pl-5 text-sm text-muted">{features.map((f, i) => <li key={i}>{f}</li>)}</ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">My contribution</h4>
          <p className="mt-1 text-sm text-muted">{contribution}</p>
        </div>
        <div className="mt-auto flex flex-wrap gap-5 border-t border-line pt-3">
          <ExtLink href={github}>GitHub</ExtLink><ExtLink href={demo}>Live demo</ExtLink>
        </div>
      </div>
    </article>
  )
}
