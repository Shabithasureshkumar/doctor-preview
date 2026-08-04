import React from 'react'
import * as Icons from 'lucide-react'
import { MapPin, Building2 } from 'lucide-react'
import { clinic } from '../../data/doctor.js'
import './Clinic.css'

function Clinic() {
  return (
    <section className="clinic-section">
      <div className="section-header">
        <span className="section-eyebrow">Clinic</span>
        <h2 className="section-heading">Clinic information</h2>
      </div>
      <div className="clinic-card glass-card">
        <div className="clinic-header">
          <div className="clinic-icon">
            <Building2 size={22} color="#10BEDC" />
          </div>
          <div>
            <h3 className="clinic-name">{clinic.name}</h3>
            <p className="clinic-address">
              <MapPin size={14} />
              {clinic.address}
            </p>
          </div>
        </div>

        <div className="clinic-amenities">
          {clinic.amenities.map((a) => {
            const Icon = Icons[a.icon] || Icons.CheckCircle2
            return (
              <div key={a.label} className="amenity-pill">
                <Icon size={16} color="#10BEDC" />
                {a.label}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Clinic
