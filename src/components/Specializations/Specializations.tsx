import { Stethoscope } from 'lucide-react'
import { specializations } from '../../data/doctor.ts'
import { getIcon } from '../../utils/icons.ts'
import './Specializations.css'

function Specializations() {
  return (
    <section className="spec-section">
      <div className="section-header">
        <span className="section-eyebrow">Expertise</span>
        <h2 className="section-heading">Areas of specialization</h2>
      </div>
      <div className="spec-grid">
        {specializations.map((item) => {
          const Icon = getIcon(item.icon, Stethoscope)
          return (
            <div key={item.label} className="spec-card glass-card">
              <div className="spec-icon">
                <Icon size={20} color="#10BEDC" strokeWidth={2} />
              </div>
              <span className="spec-label">{item.label}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Specializations
