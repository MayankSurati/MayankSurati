import { useEffect, useState } from 'react'
import { m, useScroll, useSpring } from 'framer-motion'
import { Download, Menu, Moon, Sun, X } from 'lucide-react'
import { nav, profile } from '../data/profile.js'
import useTheme from '../hooks/useTheme.js'

export default function Header() {
  const [theme, toggle] = useTheme()
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState('top')

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('section[id], section[data-section="top"]')
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0 },
    )
    sections.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6">
        <a
          href="#top"
          className="group flex items-center gap-3 font-display text-base font-bold tracking-tight text-ink sm:text-lg"
        >
          <span className="grid size-9 place-items-center rounded-full border border-ink/80 font-mono text-[11px] font-medium transition duration-300 group-hover:-rotate-6 group-hover:bg-ink group-hover:text-bg">
            {profile.initials}
          </span>
          <span className="text-sm font-bold text-ink sm:text-lg">{profile.name}</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {nav.map(([id, label]) => {
            const active = activeId === id
            return (
              <a
                key={id}
                href={`#${id}`}
                className={`relative py-1 text-xs font-semibold tracking-wide uppercase transition-colors ${
                  active ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                {label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-accent transition-transform duration-200 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.resume}
            download
            className="hidden items-center gap-1.5 rounded-full border border-line bg-surface/70 px-3.5 py-2 text-xs font-semibold text-ink transition hover:border-accent hover:text-accent sm:inline-flex"
          >
            <Download size={14} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={toggle}
            className="grid size-10 place-items-center rounded-full border border-line bg-surface/60 text-ink transition hover:border-accent hover:text-accent"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            aria-pressed={theme === 'dark'}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="grid size-10 place-items-center rounded-full border border-line bg-surface/60 text-ink transition hover:border-accent lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Scroll progress bar */}
      <m.div
        aria-hidden="true"
        className="h-[2px] origin-left bg-gradient-to-r from-accent via-mint to-accent"
        style={{ scaleX }}
      />

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-line bg-bg/95 px-4 py-3 backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {nav.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  activeId === id
                    ? 'bg-surface text-accent'
                    : 'text-ink hover:bg-surface/60'
                }`}
              >
                <span>{label}</span>
                <span className="font-mono text-[11px] text-muted">↗</span>
              </a>
            ))}
            <a
              href={profile.resume}
              download
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-on-accent"
            >
              <Download size={15} aria-hidden="true" />
              Download Resume
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
