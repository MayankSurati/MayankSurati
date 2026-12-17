import { m } from 'framer-motion'

const steps = [
  ['POST /webhook', 'order received'],
  ['authorize', 'request verified'],
  ['calculate', 'rounding applied'],
  ['sync', 'status updated'],
]

// Illustrative picture of an order integration; not a real log.
export default function OrderTrace() {
  return (
    <figure className="rounded-2xl border border-line bg-surface/70 p-4 font-mono text-xs backdrop-blur">
      <figcaption className="mb-3 text-muted">Illustration: an order through an integration</figcaption>
      <ol className="space-y-2">
        {steps.map(([a, b], i) => (
          <m.li key={a} className="flex justify-between gap-3" initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 + i * 0.3 }}>
            <span className="text-accent">{a}</span><span className="text-muted">{b}</span>
          </m.li>
        ))}
      </ol>
    </figure>
  )
}
