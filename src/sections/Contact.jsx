import { Mail, MapPin, Phone } from 'lucide-react'
import Section from '../components/Section.jsx'
import ContactForm from '../components/ContactForm.jsx'
import ExtLink from '../components/ExtLink.jsx'
import { profile } from '../data/profile.js'

export default function Contact() {
  const rows = [
    [Mail, 'Email', profile.email, `mailto:${profile.email}`, '[Email address]'],
    [Phone, 'Mobile', profile.phone, `tel:${profile.phone.replace(/\s/g, '')}`, '[Mobile number]'],
    [MapPin, 'Location', profile.location],
  ]
  return (
    <Section id="contact" title="Contact" intro="Have a role or an integration problem to discuss? Send a message.">
      <div className="grid gap-8 md:grid-cols-[1fr_1.3fr]">
        <div>
          <dl className="space-y-5">
            {rows.map(([Icon, label, value, href, placeholder]) => (
              <div key={label} className="flex gap-4">
                <Icon className="mt-1 text-accent" size={20} aria-hidden="true" />
                <div>
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="break-all">{value ? (href ? <a href={href} className="hover:text-accent">{value}</a> : value) : placeholder}</dd>
                </div>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-wrap gap-6"><ExtLink href={profile.github}>GitHub</ExtLink><ExtLink href={profile.linkedin}>LinkedIn</ExtLink></div>
        </div>
        <ContactForm />
      </div>
    </Section>
  )
}
