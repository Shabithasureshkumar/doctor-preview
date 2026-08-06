import { useState } from 'react'
import { CalendarDays } from 'lucide-react'
import { availability } from '../../data/doctor.ts'
import './Availability.css'

interface SelectedSlot {
  day: string
  slot: string
}

function Availability() {
  const [selected, setSelected] = useState<SelectedSlot>({ day: 'Today', slot: '09:00 AM' })

  return (
    <section className="avail-section">
      <div className="section-header">
        <span className="section-eyebrow">Availability</span>
        <h2 className="section-heading">Pick a time that works for you</h2>
      </div>
      <div className="avail-card glass-card">
        {availability.map((group) => (
          <div key={group.day} className="avail-group">
            <div className="avail-day">
              <CalendarDays size={14} color="#10BEDC" />
              {group.day}
            </div>
            <div className="avail-slots">
              {group.slots.map((slot) => {
                const isActive = selected.day === group.day && selected.slot === slot
                return (
                  <button
                    key={slot}
                    type="button"
                    className={`slot-btn ${isActive ? 'active' : ''}`}
                    onClick={() => setSelected({ day: group.day, slot })}
                  >
                    {slot}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Availability
