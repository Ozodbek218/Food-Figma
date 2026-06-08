import React from 'react'
import { Link } from 'react-router-dom'
import Logo from "../../assets/logo.png"
import "./Header.css"

const Header = () => {
  const links = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Menu', to: '/' },
    { label: 'Pages', to: '/' },
    { label: 'Contact', to: '/' },
  ]

  return (
    <header>
      <nav className="nav">
        <Link className="nav-logo" to="/">
          <img src={Logo}  alt="Bistro Bliss Logo" className="nav-logo-image" />
          Bistro Bliss
        </Link>
        <ul className="nav-links">
          {links.map(l => (
            <li key={l.label}><Link to={l.to}>{l.label}</Link></li>
          ))}
        </ul>
        <Link to="/" className="nav-cta">Book a Table</Link>
      </nav>
    </header>
  )
}

export default Header