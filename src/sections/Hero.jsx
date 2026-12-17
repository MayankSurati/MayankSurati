import { m } from 'framer-motion'
import { Download, FolderGit2, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/profile.js'
import Button from '../components/Button.jsx'
import ExtLink from '../components/ExtLink.jsx'
import OrderTrace from '../components/OrderTrace.jsx'

export default function Hero() {
  return (
    <div id="top" className="glow">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:py-24 lg:grid-cols-[1.35fr_1fr]">
        <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="flex items-center gap-2 text-sm text-muted"><MapPin size={16} aria-hidden="true" />{profile.location}</p>
          <h1 className="mt-4 text-5xl font-bold sm:text-7xl">{profile.name}</h1>
          <p className="mt-3 font-display text-xl text-accent sm:text-2xl">{profile.title}</p>
          <p className="mt-6 max-w-xl text-lg">{profile.tagline}</p>
          <p className="mt-2 max-w-xl text-muted">{profile.exploring}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={profile.resume} download variant="primary" icon={Download}>Download Resume</Button>
            <Button href="#projects" icon={FolderGit2}>View Projects</Button>
            <Button href="#contact" icon={Mail}>Contact Me</Button>
          </div>
          <div className="mt-5 flex flex-wrap gap-6"><ExtLink href={profile.github}>GitHub</ExtLink><ExtLink href={profile.linkedin}>LinkedIn</ExtLink></div>
        </m.div>
        <div className="mx-auto w-full max-w-sm">
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="400" height="480" fetchPriority="high" className="aspect-[5/6] w-full rounded-3xl border border-line object-cover" />
          <div className="relative -mt-12 px-4"><OrderTrace /></div>
        </div>
      </div>
    </div>
  )
}
