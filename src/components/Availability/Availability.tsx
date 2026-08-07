import { useState } from 'react'
import { CalendarDays } from 'lucide-react'
import { availability } from '../../data/doctor.ts'
import { glassCard, sectionEyebrow, sectionHeading, sectionHeader } from '../../styles/shared.ts'

interface SelectedSlot {
  day: string
  slot: string
}

function Availability() {
  const [selected, setSelected] = useState<SelectedSlot>({ day: 'Today', slot: '09:00 AM' })

  return (
    <section className="pt-16">
      <div className={sectionHeader}>
        <span className={sectionEyebrow}>Availability</span>
        <h2 className={sectionHeading}>Pick a time that works for you</h2>
      </div>
      <div className={`${glassCard} mt-6 p-5 min-[431px]:p-8 flex flex-col gap-6`}>
        {availability.map((group) => (
          <div key={group.day} className="flex flex-col gap-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172B]">
              <CalendarDays size={14} color="#10BEDC" />
              {group.day}
            </div>
            <div className="flex flex-wrap gap-2">
              {group.slots.map((slot) => {
                const isActive = selected.day === group.day && selected.slot === slot
                return (
                  <button
                    key={slot}
                    type="button"
                    className={`px-[14px] py-2 text-[13px] min-[431px]:px-4 min-[431px]:text-sm rounded-[18px] font-semibold [transition:all_0.15s_ease] ${
                      isActive
                        ? 'bg-[linear-gradient(110deg,#10BEDC_0%,#37CBEC_100%)] shadow-[0_4px_6px_-4px_rgba(97,95,255,0.25),0_10px_15px_-3px_rgba(97,95,255,0.25)] text-white'
                        : 'bg-white shadow-[0_0_0_1px_#e2e8f0] text-[#314158] hover:shadow-[0_0_0_1px_#10BEDC]'
                    }`}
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
