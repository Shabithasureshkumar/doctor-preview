import { Stethoscope } from 'lucide-react'
import { specializations } from '../../data/doctor.ts'
import { getIcon } from '../../utils/icons.ts'
import { glassCard, sectionEyebrow, sectionHeading, sectionHeader } from '../../styles/shared.ts'

function Specializations() {
  return (
    <section className="pt-16">
      <div className={sectionHeader}>
        <span className={sectionEyebrow}>Expertise</span>
        <h2 className={sectionHeading}>Areas of specialization</h2>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {specializations.map((item) => {
          const Icon = getIcon(item.icon, Stethoscope)
          return (
            <div key={item.label} className={`${glassCard} p-5 flex items-center gap-3`}>
              <div className="w-11 h-11 rounded-[18px] bg-[linear-gradient(135deg,#E0F9FF_0%,#DFFCFE_100%)] flex items-center justify-center flex-shrink-0">
                <Icon size={20} color="#10BEDC" strokeWidth={2} />
              </div>
              <span className="text-sm font-semibold text-[#1D293D]">{item.label}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Specializations
