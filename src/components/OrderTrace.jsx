import { useState } from 'react'
import { m } from 'framer-motion'
import { RotateCcw } from 'lucide-react'

const steps = [
  { method: 'POST /webhook', status: '200 OK', detail: 'order received' },
  { method: 'authorize()', status: 'verified', detail: 'signature checked' },
  { method: 'calculate()', status: 'exact', detail: 'rounding applied' },
  { method: 'syncStatus()', status: 'synced', detail: 'POS updated' },
]

// Interactive illustration of an order flowing through a backend integration.
export default function OrderTrace() {
  const [runId, setRunId] = useState(0)

  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-surface/90 p-4 font-mono text-xs shadow-lg backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-line pb-2.5">
        <figcaption className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-muted">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-70" />
            <span className="relative inline-flex size-2 rounded-full bg-mint" />
          </span>
          Webhook Integration Trace
        </figcaption>
        <button
          type="button"
          onClick={() => setRunId((n) => n + 1)}
          className="group inline-flex items-center gap-1 rounded-md border border-line px-2 py-0.5 text-[10px] text-muted transition hover:border-accent hover:text-ink"
          aria-label="Replay webhook trace animation"
        >
          <RotateCcw
            size={11}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:-rotate-90"
          />
          Replay
        </button>
      </div>

      {/* Animated pipeline progress bar */}
      <div key={`bar-${runId}`} className="mb-3 h-1 w-full overflow-hidden rounded-full bg-surface-2">
        <m.div
          className="h-full origin-left rounded-full bg-gradient-to-r from-accent to-mint"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <ol key={runId} className="space-y-2">
        {steps.map(({ method, status, detail }, i) => (
          <m.li
            key={method}
            className="flex items-center justify-between gap-3 rounded-lg px-1.5 py-0.5 transition-colors hover:bg-surface-2/70"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: 0.12 + i * 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="truncate text-accent">{method}</span>
            <span className="flex shrink-0 items-center gap-2">
              <span className="hidden text-muted sm:inline">{detail}</span>
              <span className="rounded bg-surface-2 px-1.5 py-0.5 text-[10px] text-mint">
                {status}
              </span>
            </span>
          </m.li>
        ))}
      </ol>
    </figure>
  )
}
