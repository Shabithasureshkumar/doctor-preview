import { useState } from 'react'
import { Video } from 'lucide-react'
import { consultationOptions } from '../../data/doctor.ts'
import { getIcon } from '../../utils/icons.ts'
import { sectionEyebrow, sectionHeading, sectionHeader } from '../../styles/shared.ts'

function Consultation() {
  const [selected, setSelected] = useState(0)

  return (
    <section className="pt-16">
      <div className={sectionHeader}>
        <span className={sectionEyebrow}>Consultation</span>
        <h2 className={sectionHeading}>Choose how you&apos;d like to consult</h2>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {consultationOptions.map((opt, idx) => {
          const Icon = getIcon(opt.icon, Video)
          const isSelected = selected === idx
          return (
            <div
              key={opt.title}
              className={`bg-white/70 border border-white/60 rounded-[22px] max-w-full p-[18px] min-[431px]:p-6 flex flex-col [transition:box-shadow_0.15s_ease] ${
                isSelected
                  ? 'shadow-[0_0_0_2px_#10BEDC,0px_10px_40px_-20px_rgba(77,87,183,0.25)]'
                  : 'shadow-[0px_10px_40px_-20px_rgba(77,87,183,0.25)]'
              }`}
            >
              <div className="w-12 h-12 rounded-[18px] bg-[linear-gradient(135deg,#10BEDC_0%,#37CBEC_100%)] flex items-center justify-center mb-5">
                <Icon size={24} color="#FFFFFF" />
              </div>
              <h3 className="text-lg font-semibold text-[#0F172B]">{opt.title}</h3>
              <p className="pt-1 text-xs text-[#62748E]">{opt.duration}</p>
              <div className="mt-4 flex items-center justify-between gap-2 flex-wrap min-[431px]:flex-nowrap">
                <span className="text-2xl font-extrabold bg-[linear-gradient(116deg,#10BEDC_0%,#7FDBF4_100%)] bg-clip-text text-transparent">
                  {opt.price}
                </span>
                <button
                  type="button"
                  className={`px-5 py-2.5 rounded-[18px] text-sm font-semibold ${
                    isSelected ? 'bg-teal text-white shadow-none' : 'bg-white shadow-[0_0_0_1px_#e2e8f0] text-[#1D293D]'
                  }`}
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
