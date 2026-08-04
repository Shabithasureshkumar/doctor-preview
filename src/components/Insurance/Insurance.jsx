import React from 'react'
import { ShieldCheck } from 'lucide-react'
import { insurances } from '../../data/doctor.js'
import './Insurance.css'

function Insurance() {
  return (
    <section className="insurance-section">
      <div className="insurance-card glass-card">
        <div className="insurance-header">
          <ShieldCheck size={18} color="#10BEDC" />
          <h3>Insurance accepted</h3>
        </div>
        <div className="insurance-grid">
          {insurances.map((name) => (
            <div key={name} className="insurance-pill">
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Insurance
