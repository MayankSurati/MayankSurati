import Reveal from './Reveal.jsx'

export default function Section({ id, number, label, title, intro, children }) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-b border-line py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-3 md:grid-cols-[140px_1fr] md:items-start md:gap-8">
            {number && (
              <span className="pt-1.5 font-mono text-xs font-medium tracking-widest text-accent uppercase">
                {number} {label ? `/ ${label}` : ''}
              </span>
            )}
            <div>
              <h2
                id={`${id}-title`}
                className="max-w-3xl text-3xl leading-[1.02] font-bold sm:text-5xl lg:text-[3.5rem]"
              >
                {title}
              </h2>
              {intro && (
                <p className="mt-4 max-w-2xl text-base text-muted sm:text-lg">{intro}</p>
              )}
            </div>
          </div>
        </Reveal>
        <div className="mt-10 md:mt-12">{children}</div>
      </div>
    </section>
  )
}
