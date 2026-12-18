const styles = {
  primary:
    'bg-ink text-bg border border-ink hover:bg-accent hover:text-on-accent hover:border-accent hover:-translate-y-0.5',
  ghost:
    'border border-line bg-surface/70 text-ink hover:border-accent hover:text-accent hover:-translate-y-0.5',
}

export default function Button({
  href,
  variant = 'ghost',
  icon: Icon,
  className = '',
  children,
  ...props
}) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition duration-200 disabled:opacity-60 ${styles[variant]} ${className}`}
      {...props}
    >
      {Icon && <Icon size={17} aria-hidden="true" />}
      {children}
    </Tag>
  )
}
