import React from 'react'
import { GraduationCap } from 'lucide-react'
import { education } from '../../data/doctor.js'
import './Education.css'

function Education() {
  return (
    <section className="edu-section">
      <div className="section-header">
        <span className="section-eyebrow">Education</span>
        <h2 className="section-heading">Academic journey</h2>
      </div>
      <div className="edu-card glass-card">
        <ul className="edu-list">
          {education.map((item) => (
            <li key={item.title} className="edu-item">
              <span className="edu-marker">
                <GraduationCap size={12} color="#FFFFFF" />
              </span>
              <span className="edu-year">{item.year}</span>
              <h3 className="edu-title">{item.title}</h3>
              <p className="edu-subtitle">{item.subtitle}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Education
