import { ArrowUpRight } from 'lucide-react'

// Only renders when a real URL is configured.
export default function ExtLink({ href, className = '', children }) {
  if (!href) return null
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-8 items-center gap-1 text-sm font-semibold text-accent transition hover:underline ${className}`}
    >
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  )
}
