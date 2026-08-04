import React from 'react'
import { Building2 } from 'lucide-react'
import { experience } from '../../data/doctor.js'
import './Experience.css'

function Experience() {
  return (
    <section className="exp-section">
      <div className="section-header">
        <span className="section-eyebrow">Experience</span>
        <h2 className="section-heading">Professional career</h2>
      </div>
      <div className="exp-grid">
        {experience.map((item) => (
          <div key={item.title} className="exp-card glass-card">
            <div className="exp-icon">
              <Building2 size={20} color="#10BEDC" />
            </div>
            <h3 className="exp-title">{item.title}</h3>
            <p className="exp-place">{item.place}</p>
            <span className="exp-period">{item.period}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
