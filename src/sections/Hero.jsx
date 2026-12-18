import { m } from 'framer-motion'
import { ArrowDownRight, ArrowRight, Download, MapPin, Sparkles } from 'lucide-react'
import { profile } from '../data/profile.js'
import Button from '../components/Button.jsx'
import ExtLink from '../components/ExtLink.jsx'
import OrderTrace from '../components/OrderTrace.jsx'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
}

const item = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Hero() {
  return (
    <section
      id="top"
      data-section="top"
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-line"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0 opacity-45" />
      <div
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute -top-24 right-0 size-96 rounded-full bg-accent/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-float-slower pointer-events-none absolute -bottom-24 -left-16 size-80 rounded-full bg-mint/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-20 lg:grid-cols-[1.2fr_0.95fr] lg:gap-12 lg:py-24">
        <m.div variants={container} initial="hidden" animate="show">
          <m.div variants={item}>
            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl border border-line bg-surface/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-muted shadow-xs backdrop-blur sm:rounded-full">
              <span className="inline-flex items-center gap-2 text-ink">
                <span className="relative flex size-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-65" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-mint" />
                </span>
                {profile.availability}
              </span>
              <span aria-hidden="true" className="hidden text-line sm:inline">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={12} className="text-accent" aria-hidden="true" />
                {profile.location}
              </span>
            </div>
          </m.div>

          <m.h1
            variants={item}
            className="mt-7 font-display text-5xl leading-[1.02] font-bold tracking-tight text-ink sm:text-7xl lg:text-[5rem]"
          >
            Mayank Surati
          </m.h1>

          <m.div variants={item} className="mt-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-mint/30 bg-mint/10 px-3 py-1 font-mono text-xs font-medium tracking-wider text-mint uppercase sm:text-sm">
              <Sparkles size={13} aria-hidden="true" />
              {profile.title}
            </span>
          </m.div>

          <m.p variants={item} className="mt-5 max-w-xl text-base leading-relaxed text-ink/90 sm:text-lg">
            {profile.tagline}
          </m.p>
          <m.p variants={item} className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {profile.exploring}
          </m.p>

          <m.div variants={item} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#projects" variant="primary" icon={ArrowDownRight}>
              Selected Work
            </Button>
            <Button href={profile.resume} download icon={Download}>
              Download Resume
            </Button>
            <Button href="#contact" icon={ArrowRight}>
              Let’s Talk
            </Button>
          </m.div>

          {(profile.github || profile.linkedin) && (
            <m.div variants={item} className="mt-6 flex flex-wrap items-center gap-5">
              <ExtLink href={profile.linkedin}>LinkedIn</ExtLink>
              <ExtLink href={profile.github}>GitHub</ExtLink>
            </m.div>
          )}
        </m.div>

        <m.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-md space-y-4 lg:max-w-none"
        >
          {profile.photo ? (
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width="400"
              height="480"
              fetchPriority="high"
              className="aspect-[5/6] w-full rounded-3xl border border-line object-cover"
            />
          ) : (
            <m.div
              whileHover={{ y: -3 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="relative flex h-72 items-center justify-center overflow-hidden rounded-2xl border border-line bg-surface/90 p-6 shadow-lg backdrop-blur-md sm:h-80"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--accent) 20%, transparent), transparent 64%)',
                }}
              />

              {/* Outer dashed orbit */}
              <div
                aria-hidden="true"
                className="animate-orbit-reverse absolute size-72 rounded-full border border-dashed border-line/80"
              >
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full border border-line bg-bg px-2.5 py-0.5 font-mono text-[9px] text-muted shadow-xs">
                  MySQL
                </span>
              </div>

              {/* Inner orbital ring */}
              <div
                aria-hidden="true"
                className="animate-orbit absolute size-52 rounded-full border border-line"
              >
                <span className="absolute top-1/2 -left-5 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-bg font-mono text-sm text-accent shadow-sm">
                  {'{'}
                </span>
                <span className="absolute top-1/2 -right-5 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-bg font-mono text-[10px] font-medium text-mint shadow-sm">
                  API
                </span>
              </div>

              <m.div
                animate={{ scale: [1, 1.025, 1] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 grid size-36 place-items-center rounded-full bg-ink font-display text-5xl font-bold text-bg sm:size-40 sm:text-6xl"
                style={{
                  boxShadow:
                    '14px 14px 0 color-mix(in srgb, var(--accent) 28%, transparent)',
                }}
              >
                {profile.initials}
              </m.div>

              <div className="absolute inset-x-5 bottom-4 z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
                <span>Laravel / PHP</span>
                <span className="text-mint">5+ YRS EXP</span>
              </div>
            </m.div>
          )}

          <OrderTrace />
        </m.div>
      </div>
    </section>
  )
}
