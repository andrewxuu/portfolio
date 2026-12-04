import { Link } from 'react-router'
import PixelName from './PixelName.jsx'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="visually-hidden">Andrew Xu, UX designer</h1>
      <PixelName />
      <div className="hero__actions">
        <Link to="/work" className="pill pill--solid">WORK</Link>
        <Link to="/about" className="pill pill--soft">ABOUT</Link>
      </div>
    </section>
  )
}
