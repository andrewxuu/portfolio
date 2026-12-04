import { useState } from 'react'
import { site } from '../content/site.js'

export default function CopyEmail() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <button type="button" className="copy-email mono" onClick={copy} aria-live="polite">
      {copied ? 'copied!' : `${site.email}  ⧉`}
    </button>
  )
}
