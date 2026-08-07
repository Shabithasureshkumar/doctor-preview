import { CheckCircle2, MapPin, Building2 } from 'lucide-react'
import { clinic } from '../../data/doctor.ts'
import { getIcon } from '../../utils/icons.ts'
import { glassCard, sectionEyebrow, sectionHeading, sectionHeader } from '../../styles/shared.ts'

function Clinic() {
  return (
    <section className="flex-[1_1_0] min-w-0 w-full min-[1024px]:min-w-[300px]">
      <div className={sectionHeader}>
        <span className={sectionEyebrow}>Clinic</span>
        <h2 className={sectionHeading}>Clinic information</h2>
      </div>
      <div className={`${glassCard} mt-6 p-[18px] min-[431px]:p-6`}>
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-[18px] flex items-center justify-center flex-shrink-0 brightness-[1.4] saturate-0 bg-[#EEFDFF]">
            <Building2 size={22} color="#10BEDC" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#0F172B]">{clinic.name}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-[#62748E]">
              <MapPin size={14} />
              {clinic.address}
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {clinic.amenities.map((a) => {
            const Icon = getIcon(a.icon, CheckCircle2)
            return (
              <div
                key={a.label}
                className="flex items-center gap-2 p-3 rounded-[18px] bg-white/70 shadow-[0_0_0_1px_rgba(226,232,240,0.7)] text-sm text-[#314158]"
              >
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
