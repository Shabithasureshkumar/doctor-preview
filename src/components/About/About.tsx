import { doctor } from '../../data/doctor.ts'
import { glassCard, sectionEyebrow, sectionHeading, sectionHeader } from '../../styles/shared.ts'

function About() {
  return (
    <section className="pt-16">
      <div className={sectionHeader}>
        <span className={sectionEyebrow}>About</span>
        <h2 className={sectionHeading}>A patient-first approach to modern medicine</h2>
      </div>
      <div className={`${glassCard} mt-6 p-5 min-[431px]:p-8`}>
        <p className="text-[15px] leading-[24.4px] text-[#45656C]">{doctor.about}</p>
      </div>
    </section>
  )
}

export default About
