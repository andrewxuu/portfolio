import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import MessageModal from './components/MessageModal.jsx'
import AchievementToast from './components/AchievementToast.jsx'
import Home from './pages/Home.jsx'
import Work from './pages/Work.jsx'
import Writing from './pages/Writing.jsx'
import About from './pages/About.jsx'
import CaseStudy from './pages/CaseStudy.jsx'
import Article from './pages/Article.jsx'
import SupperClub from './pages/SupperClub.jsx'
import NotFound from './pages/NotFound.jsx'
import { useGame } from './game/GameContext.jsx'

export default function App() {
  const [messageOpen, setMessageOpen] = useState(false)
  const { pathname } = useLocation()
  const { earnBadge } = useGame()

  useEffect(() => { earnBadge('hello') }, [earnBadge])
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Nav onMessage={() => setMessageOpen(true)} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="/writing/:slug" element={<Article />} />
          <Route path="/about" element={<About onMessage={() => setMessageOpen(true)} />} />
          <Route path="/supper-club" element={<SupperClub />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MessageModal open={messageOpen} onClose={() => setMessageOpen(false)} />
      <AchievementToast />
    </>
  )
}
