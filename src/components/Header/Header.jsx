import React from 'react'
import { HeartPulse } from 'lucide-react'
import { navLinks } from '../../data/doctor.js'
import './Header.css'

function Header() {
  return (
    <header className="site-header">
      <div className="nav-wrap">
        <nav className="navigation">
          <a href="#home" className="brand-link">
            <span className="brand-icon">
              <HeartPulse size={24} color="#FFFFFF" strokeWidth={2.2} />
            </span>
            <span className="brand-name">Mednevo</span>
          </a>

          <div className="nav-links">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase().replace(/\s+/g, '-')}`} className="nav-link">
                {link}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <button className="btn-signin">Sign in</button>
            <button className="btn-book">Book a Visit</button>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header
