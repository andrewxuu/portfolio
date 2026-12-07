import { useState } from 'react'
import { NavLink } from 'react-router'
import Logo from './Logo.jsx'
import GameReadout from './GameReadout.jsx'
import MobileMenu from './MobileMenu.jsx'
import { EmailIcon, GitHubIcon, LinkedInIcon, ResumeIcon } from './Icons.jsx'
import { navLinks, site } from '../content/site.js'
import { useGame } from '../game/GameContext.jsx'
import './Nav.css'

export default function Nav({ onMessage }) {
  const [open, setOpen] = useState(false)
  const { earnBadge } = useGame()

  return (
    <header className="nav dot-grid">
      <div className="nav__left">
        <Logo />
        <GameReadout />
      </div>
      <nav className="nav__links" aria-label="Main">
        {navLinks.map((l) => (
          <NavLink key={l.to} to={l.to} end>{l.label}</NavLink>
        ))}
      </nav>
      <span className="nav__divider" aria-hidden="true"></span>
      <ul className="nav__icons">
        <li><a href={site.linkedin} aria-label="LinkedIn" rel="noopener" target="_blank"><LinkedInIcon /></a></li>
        <li><a href={site.github} aria-label="GitHub" rel="noopener" target="_blank"><GitHubIcon /></a></li>
        <li><button type="button" className="icon-btn" aria-label="Send a message" onClick={onMessage}><EmailIcon /></button></li>
        <li><a href={site.resume} download aria-label="Download resume" onClick={() => earnBadge('resume')}><ResumeIcon /></a></li>
      </ul>
      <button type="button" className="nav__menu-btn" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
        menu
      </button>
      <MobileMenu open={open} onClose={() => setOpen(false)} onMessage={onMessage} />
    </header>
  )
}
