import React, { useState } from 'react'
import * as Icons from 'lucide-react'
import { ChevronDown } from 'lucide-react'
import { services } from '../../data/doctor.js'
import './Services.css'

function Services() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section className="services-section">
      <div className="section-header">
        <span className="section-eyebrow">Services</span>
        <h2 className="section-heading">Services offered</h2>
      </div>
      <div className="services-grid">
        {services.map((item, idx) => {
          const Icon = Icons[item.icon] || Icons.Sparkles
          const isOpen = openIndex === idx
          return (
            <button
              key={item.label}
              className="service-card glass-card"
              onClick={() => toggle(idx)}
              type="button"
            >
              <span className="service-left">
                <span className="service-icon">
                  <Icon size={16} color="#10BEDC" />
                </span>
                <span className="service-label">{item.label}</span>
              </span>
              <ChevronDown
                size={16}
                color="#90A1B9"
                className={`service-chevron ${isOpen ? 'open' : ''}`}
              />
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default Services
