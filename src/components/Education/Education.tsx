import { GraduationCap } from 'lucide-react'
import { education } from '../../data/doctor.ts'
import { glassCard, sectionEyebrow, sectionHeading, sectionHeader } from '../../styles/shared.ts'

function Education() {
  return (
    <section className="pt-16">
      <div className={sectionHeader}>
        <span className={sectionEyebrow}>Education</span>
        <h2 className={sectionHeading}>Academic journey</h2>
      </div>
      <div className={`${glassCard} mt-6 p-5 min-[431px]:p-8`}>
        <ul className="list-none border-l-2 border-dashed border-[#E4C6FF] pl-6 gap-7 min-[431px]:pl-8 min-[431px]:gap-8 flex flex-col">
          {education.map((item) => (
            <li key={item.title} className="relative">
              <span className="absolute left-[-33px] min-[431px]:left-[-41px] top-0 w-6 h-6 rounded-full bg-[linear-gradient(135deg,#10BEDC_0%,#37CBEC_100%)] shadow-[0_0_0_4px_#ffffff] flex items-center justify-center">
                <GraduationCap size={12} color="#FFFFFF" />
              </span>
              <span className="text-xs font-bold tracking-[1.2px] uppercase text-teal">{item.year}</span>
              <h3 className="pt-1 text-lg font-semibold text-[#0F172B]">{item.title}</h3>
              <p className="text-sm text-[#62748E]">{item.subtitle}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Education
