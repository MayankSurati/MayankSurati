import { useState } from 'react'
import { Send } from 'lucide-react'
import Button from './Button.jsx'
import { sendMessage, validate } from '../data/contact.js'

const empty = { name: '', email: '', message: '', website: '' }

export default function ContactForm() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ busy: false, text: '' })

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
  }

  async function submit(e) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) return e.target.elements[first].focus()
    if (values.website) return // honeypot: only bots fill this hidden field
    setStatus({ busy: true, text: 'Sending…' })
    try {
      const result = await sendMessage(values)
      if (result.sent) setValues(empty)
      setStatus({ busy: false, text: result.text })
    } catch {
      setStatus({ busy: false, text: 'The message was not sent. Please try again or use email.' })
    }
  }

  const field = (name, label, props = {}) => {
    const Tag = props.rows ? 'textarea' : 'input'
    return (
      <div>
        <label htmlFor={name} className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted">
          {label}
        </label>
        <Tag
          id={name}
          name={name}
          value={values[name]}
          onChange={change}
          className="field"
          required
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `${name}-error` : undefined}
          {...props}
        />
        {errors[name] && (
          <p id={`${name}-error`} className="mt-1 text-xs text-warm">
            {errors[name]}
          </p>
        )}
      </div>
    )
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className="space-y-4 rounded-2xl border border-line bg-surface p-5 shadow-sm sm:p-7"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {field('name', 'Name', { autoComplete: 'name', maxLength: 100, placeholder: 'Your name' })}
        {field('email', 'Email', {
          type: 'email',
          autoComplete: 'email',
          maxLength: 150,
          placeholder: 'you@company.com',
        })}
      </div>
      {field('message', 'Message', {
        rows: 5,
        maxLength: 3000,
        placeholder: 'Tell me about your role, integration challenge, or project…',
      })}
      <input
        type="text"
        name="website"
        value={values.website}
        onChange={change}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="primary" icon={Send} disabled={status.busy} className="w-full sm:w-auto">
          Send message
        </Button>
        {status.text && (
          <p role="status" className="text-xs text-muted">
            {status.text}
          </p>
        )}
      </div>
    </form>
  )
}
