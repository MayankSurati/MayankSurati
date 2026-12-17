import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { nav, profile } from '../data/profile.js'
import useTheme from '../hooks/useTheme.js'

export default function Header() {
  const [theme, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  const icon = 'grid size-11 place-items-center rounded-xl border border-line'

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/75 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-display text-lg font-bold">{profile.name}<span className="text-accent">.</span></a>
        <nav aria-label="Main" className="hidden gap-6 lg:flex">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} className="text-sm text-muted hover:text-ink">{label}</a>)}
        </nav>
        <div className="flex gap-2">
          <button type="button" onClick={toggle} className={icon} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button type="button" onClick={() => setOpen(!open)} className={`${icon} lg:hidden`} aria-label="Menu" aria-expanded={open} aria-controls="mobile-nav">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-bg px-5 py-2 lg:hidden">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block py-3">{label}</a>)}
        </nav>
      )}
    </header>
  )
}
