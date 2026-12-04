import { useEffect, useRef } from 'react'
import { NavLink, useLocation } from 'react-router'
import Logo from './Logo.jsx'
import GameReadout from './GameReadout.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import CopyEmail from './CopyEmail.jsx'
import { EmailIcon, GitHubIcon, LinkedInIcon, ResumeIcon } from './Icons.jsx'
import { site } from '../content/site.js'
import './MobileMenu.css'

const links = [
  { to: '/', label: 'home' },
  { to: '/work', label: 'work' },
  { to: '/writing', label: 'writing' },
  { to: '/about', label: 'about' },
]

export default function MobileMenu({ open, onClose, onMessage }) {
  const ref = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  useEffect(() => {
    onClose()
  }, [location.pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <dialog id="mobile-menu" ref={ref} className="menu dot-grid" aria-label="Menu" onClose={onClose}>
      <div className="menu__top">
        <Logo width={36} />
        <GameReadout />
        <button type="button" className="menu__close" onClick={onClose}>close</button>
      </div>
      <nav aria-label="Mobile">
        <ul className="menu__links">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end>{l.label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="menu__bottom">
        <a className="menu__resume" href={site.resume} download>
          <ResumeIcon size={18} /> resume
        </a>
        <div className="menu__contact">
          <a href={site.linkedin} aria-label="LinkedIn" rel="noopener" target="_blank"><LinkedInIcon size={22} /></a>
          <a href={site.github} aria-label="GitHub" rel="noopener" target="_blank"><GitHubIcon size={22} /></a>
          <button type="button" className="icon-btn" aria-label="Send a message" onClick={() => { onClose(); onMessage() }}><EmailIcon size={22} /></button>
          <ThemeToggle />
        </div>
        <CopyEmail />
      </div>
    </dialog>
  )
}
