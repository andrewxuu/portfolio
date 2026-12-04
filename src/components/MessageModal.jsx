import { useEffect, useRef, useState } from 'react'
import Button from './Button.jsx'
import { site } from '../content/site.js'
import { useGame } from '../game/GameContext.jsx'
import './MessageModal.css'

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

export default function MessageModal({ open, onClose }) {
  const ref = useRef(null)
  const [status, setStatus] = useState('idle')
  const { earnBadge } = useGame()

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) { setStatus('idle'); d.showModal() }
    if (!open && d.open) d.close()
  }, [open])

  async function onSubmit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (!ACCESS_KEY) {
      const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')} (${data.get('email')})`)
      window.location.href = `mailto:${site.email}?subject=Hello%20from%20your%20portfolio&body=${body}`
      return
    }
    setStatus('sending')
    data.append('access_key', ACCESS_KEY)
    data.append('subject', 'New message from your portfolio')
    try {
      const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: data })
      const json = await res.json()
      if (!json.success) throw new Error(json.message)
      setStatus('sent')
      earnBadge('message')
    } catch {
      setStatus('error')
    }
  }

  return (
    <dialog ref={ref} className="message" aria-labelledby="message-title" onClose={onClose}>
      <div className="message__head">
        <h2 id="message-title" className="message__title">Send a message</h2>
        <button type="button" className="message__close" onClick={onClose}>Close</button>
      </div>
      {status === 'sent' ? (
        <p className="message__done">Thanks! I&apos;ll get back to you soon.</p>
      ) : (
        <form className="message__form" onSubmit={onSubmit}>
          <label>Name<input name="name" type="text" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label>Message<textarea name="message" rows="4" required></textarea></label>
          <input type="checkbox" name="botcheck" className="visually-hidden" tabIndex="-1" aria-hidden="true" />
          <div>
            <Button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Send'}</Button>
          </div>
          {status === 'error' && <p className="message__error" role="alert">Something went wrong. Email me at {site.email}.</p>}
        </form>
      )}
    </dialog>
  )
}
