import { Link } from 'react-router'
import logo from '../assets/logo.svg'

export default function Logo({ width = 44 }) {
  return (
    <Link to="/" className="logo" aria-label="Andrew Xu, home">
      <img src={logo} width={width} height={Math.round(width * 0.8)} alt="" />
    </Link>
  )
}
