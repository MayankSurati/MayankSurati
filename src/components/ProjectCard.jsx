import { useRef } from 'react'
import { m } from 'framer-motion'
import ExtLink from './ExtLink.jsx'
import ProjectArt from './ProjectArt.jsx'

export default function ProjectCard({ project }) {
  const { id, category, subtitle, art, name, description, tech, features, contribution, github, demo } = project
  const cardRef = useRef(null)

  const handlePointerMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--pointer-x', `${e.clientX - rect.left}px`)
    el.style.setProperty('--pointer-y', `${e.clientY - rect.top}px`)
  }

  return (
    <m.article
      ref={cardRef}
      onPointerMove={handlePointerMove}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 280, damping: 24 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface p-5 transition-colors duration-300 hover:border-accent/60 hover:shadow-xl sm:p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 motion-reduce:hidden"
        style={{
          background:
            'radial-gradient(360px circle at var(--pointer-x, 50%) var(--pointer-y, 50%), color-mix(in srgb, var(--accent) 12%, transparent), transparent 72%)',
        }}
      />

      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-4 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-muted">
          <span className="text-accent">
            {id} / {category}
          </span>
          <span>{subtitle}</span>
        </div>

        <ProjectArt variant={art} />

        <div className="mt-5">
          <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
        </div>

        {features?.length > 0 && (
          <div className="mt-4">
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-muted">Key highlights</h4>
            <ul className="mt-1.5 space-y-1 text-sm text-ink/90">
              {features.map((f, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-mint" aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {contribution && (
          <p className="mt-4 border-t border-line/70 pt-3 text-xs leading-relaxed text-muted">
            <strong className="font-semibold text-ink">Impact:</strong> {contribution}
          </p>
        )}

        <div className="mt-auto pt-4">
          <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
            {tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-line bg-bg px-2.5 py-1 font-mono text-[11px] text-ink/90 transition group-hover:border-accent/40"
              >
                {t}
              </li>
            ))}
          </ul>

          {(github || demo) && (
            <div className="mt-4 flex flex-wrap gap-4 border-t border-line pt-3">
              <ExtLink href={github}>GitHub</ExtLink>
              <ExtLink href={demo}>Live demo</ExtLink>
            </div>
          )}
        </div>
      </div>
    </m.article>
  )
}
