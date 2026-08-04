import React from 'react'
import { doctor } from '../../data/doctor.js'
import './About.css'

function About() {
  return (
    <section className="about-section">
      <div className="section-header">
        <span className="section-eyebrow">About</span>
        <h2 className="section-heading">A patient-first approach to modern medicine</h2>
      </div>
      <div className="about-card glass-card">
        <p className="about-text">{doctor.about}</p>
      </div>
    </section>
  )
}

export default About
