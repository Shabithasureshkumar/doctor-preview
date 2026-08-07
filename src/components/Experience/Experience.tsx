import { Building2 } from 'lucide-react'
import { experience } from '../../data/doctor.ts'
import { glassCard, sectionEyebrow, sectionHeading, sectionHeader } from '../../styles/shared.ts'

function Experience() {
  return (
    <section className="pt-16">
      <div className={sectionHeader}>
        <span className={sectionEyebrow}>Experience</span>
        <h2 className={sectionHeading}>Professional career</h2>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {experience.map((item) => (
          <div key={item.title} className={`${glassCard} p-6`}>
            <div className="w-11 h-11 rounded-[18px] bg-[linear-gradient(135deg,#E0F6FF_0%,#DFF8FE_100%)] flex items-center justify-center mb-4">
              <Building2 size={20} color="#10BEDC" />
            </div>
            <h3 className="text-lg font-semibold text-[#0F172B]">{item.title}</h3>
            <p className="text-sm text-[#45656C]">{item.place}</p>
            <span className="inline-block mt-2 text-xs font-medium text-[#90A1B9]">{item.period}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Experience
