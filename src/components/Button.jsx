const styles = {
  primary: 'bg-accent text-on-accent hover:opacity-90',
  ghost: 'border border-line bg-surface/60 hover:border-accent',
}

export default function Button({ href, variant = 'ghost', icon: Icon, children, ...props }) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag href={href} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition disabled:opacity-60 ${styles[variant]}`} {...props}>
      {Icon && <Icon size={18} aria-hidden="true" />}
      {children}
    </Tag>
  )
}
