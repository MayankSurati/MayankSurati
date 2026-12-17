import { m } from 'framer-motion'

export default function Reveal({ children, delay = 0, className }) {
  return (
    <m.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.45, delay }}>
      {children}
    </m.div>
  )
}
