import { useState } from 'react'
import { Sparkles, ChevronDown } from 'lucide-react'
import { services } from '../../data/doctor.ts'
import { getIcon } from '../../utils/icons.ts'
import { glassCard, sectionEyebrow, sectionHeading, sectionHeader } from '../../styles/shared.ts'

function Services() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section className="pt-16">
      <div className={sectionHeader}>
        <span className={sectionEyebrow}>Services</span>
        <h2 className={sectionHeading}>Services offered</h2>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((item, idx) => {
          const Icon = getIcon(item.icon, Sparkles)
          const isOpen = openIndex === idx
          return (
            <button
              key={item.label}
              className={`${glassCard} w-full p-5 flex items-center justify-between text-left`}
              onClick={() => toggle(idx)}
              type="button"
            >
              <span className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-[18px] bg-[linear-gradient(135deg,#E0F6FF_0%,#DFF8FE_100%)] flex items-center justify-center flex-shrink-0">
                  <Icon size={16} color="#10BEDC" />
                </span>
                <span className="text-sm font-semibold text-[#1D293D]">{item.label}</span>
              </span>
              <ChevronDown
                size={16}
                color="#90A1B9"
                className={`flex-shrink-0 [transition:transform_0.2s_ease] ${isOpen ? 'rotate-180' : ''}`}
              />
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default Services
