import { nav, profile } from '../data/profile.js'
import ExtLink from './ExtLink.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-base font-bold text-ink">
            {profile.name}
          </p>
          <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-muted">
            PHP · Laravel · APIs · Integrations
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium">
          {nav.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="py-1 text-muted transition hover:text-ink">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
          <ExtLink href={profile.github}>GitHub</ExtLink>
          <ExtLink href={profile.linkedin}>LinkedIn</ExtLink>
          <span className="font-mono">© {new Date().getFullYear()} {profile.name}</span>
        </div>
      </div>
    </footer>
  )
}
