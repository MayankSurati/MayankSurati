import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import Section from '../components/Section.jsx'
import Reveal from '../components/Reveal.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { profile } from '../data/profile.js'

export default function Contact() {
  return (
    <Section
      id="contact"
      number="07"
      label="CONTACT"
      title="Have a system to build?"
      intro="I’m open to backend engineering opportunities and thoughtful collaborations. Let’s talk about what you’re working on."
    >
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.15fr] lg:items-start">
        <Reveal className="relative overflow-hidden rounded-2xl border border-line bg-ink p-6 text-bg sm:p-8">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 right-4 font-display text-[11rem] leading-none text-accent/15 select-none"
          >
            ↗
          </span>

          <div className="relative z-10 space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest opacity-70">
                Start a conversation
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-2 inline-flex items-center gap-2 border-b border-mint pb-1 font-display text-xl font-semibold break-all transition hover:text-mint sm:text-2xl"
              >
                <span>{profile.email}</span>
                <ArrowUpRight size={20} className="shrink-0" aria-hidden="true" />
              </a>
            </div>

            <dl className="space-y-4 pt-2 text-sm">
              {profile.phone && (
                <div className="flex items-center gap-3">
                  <Phone size={17} className="shrink-0 text-mint" aria-hidden="true" />
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider opacity-65">
                      Phone
                    </dt>
                    <dd>
                      <a href={`tel:${profile.phoneHref}`} className="hover:underline">
                        {profile.phone}
                      </a>
                    </dd>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3">
                <Mail size={17} className="shrink-0 text-mint" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider opacity-65">
                    Email
                  </dt>
                  <dd>
                    <a href={`mailto:${profile.email}`} className="hover:underline">
                      {profile.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={17} className="shrink-0 text-mint" aria-hidden="true" />
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-wider opacity-65">
                    Location
                  </dt>
                  <dd>{profile.location}</dd>
                </div>
              </div>
            </dl>

            <div className="flex flex-wrap gap-3 border-t border-bg/15 pt-5">
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-bg/25 px-3.5 text-xs font-semibold transition hover:bg-bg hover:text-ink"
                >
                  LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-bg/25 px-3.5 text-xs font-semibold transition hover:bg-bg hover:text-ink"
                >
                  GitHub <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
              <a
                href={`tel:${profile.phoneHref}`}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-bg/25 px-3.5 text-xs font-semibold transition hover:bg-bg hover:text-ink"
              >
                Call Mayank <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}
