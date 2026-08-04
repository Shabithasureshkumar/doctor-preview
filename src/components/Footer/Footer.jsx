import React from 'react'
import { HeartPulse } from 'lucide-react'
import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="footer-icon">
            <HeartPulse size={18} color="#FFFFFF" />
          </span>
          <span>Mednevo</span>
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} Mednevo. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
