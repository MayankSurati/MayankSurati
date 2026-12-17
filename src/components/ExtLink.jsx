import { ArrowUpRight } from 'lucide-react'

// Renders a real link, or an honest "not added" label while the URL is empty.
export default function ExtLink({ href, children }) {
  if (!href) return <span className="inline-flex min-h-8 items-center text-sm text-muted">{children}: not added</span>
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-8 items-center gap-1 text-sm font-semibold text-accent hover:underline">
      {children}<ArrowUpRight size={15} aria-hidden="true" />
    </a>
  )
}
