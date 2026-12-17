import { nav, profile } from '../data/profile.js'
import ExtLink from './ExtLink.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-display text-lg font-bold">{profile.name}<span className="text-accent">.</span></p>
          <p className="text-sm text-muted">{profile.title}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} className="py-1 text-muted hover:text-ink">{label}</a>)}
        </nav>
        <div className="flex flex-wrap gap-5"><ExtLink href={profile.github}>GitHub</ExtLink><ExtLink href={profile.linkedin}>LinkedIn</ExtLink></div>
        <p className="text-sm text-muted">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  )
}
