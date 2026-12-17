import { profile } from './profile.js'

const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT

export function validate({ name, email, message }) {
  const errors = {}
  if (name.trim().length < 2) errors.name = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errors.email = 'Enter a valid email address.'
  if (message.trim().length < 10) errors.message = 'Write at least 10 characters.'
  return errors
}

export async function sendMessage({ name, email, message }) {
  if (endpoint) {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name, email, message }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return { sent: true, text: 'Message sent. Thank you.' }
  }
  if (profile.email) {
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`${message}\n\n${name}\n${email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    return { sent: false, text: 'Opening your email app. Press send there to deliver the message.' }
  }
  return { sent: false, text: 'This form is not connected yet, so nothing was sent.' }
}
