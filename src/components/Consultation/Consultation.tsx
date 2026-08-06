import { useState } from 'react'
import { Video } from 'lucide-react'
import { consultationOptions } from '../../data/doctor.ts'
import { getIcon } from '../../utils/icons.ts'
import './Consultation.css'

function Consultation() {
  const [selected, setSelected] = useState(0)

  return (
    <section className="consult-section">
      <div className="section-header">
        <span className="section-eyebrow">Consultation</span>
        <h2 className="section-heading">Choose how you&apos;d like to consult</h2>
      </div>
      <div className="consult-grid">
        {consultationOptions.map((opt, idx) => {
          const Icon = getIcon(opt.icon, Video)
          const isSelected = selected === idx
          return (
            <div key={opt.title} className={`consult-card glass-card ${isSelected ? 'selected' : ''}`}>
              <div className="consult-icon">
                <Icon size={24} color="#FFFFFF" />
              </div>
              <h3 className="consult-title">{opt.title}</h3>
              <p className="consult-duration">{opt.duration}</p>
              <div className="consult-footer">
                <span className="consult-price">{opt.price}</span>
                <button
                  type="button"
                  className="consult-select-btn"
                  onClick={() => setSelected(idx)}
                >
                  {isSelected ? 'Selected' : 'Select'}
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Consultation
