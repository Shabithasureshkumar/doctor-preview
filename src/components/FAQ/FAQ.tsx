import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs } from '../../data/doctor.ts'
import { glassCard, sectionEyebrow, sectionHeading, sectionHeader } from '../../styles/shared.ts'

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section className="pt-16">
      <div className={sectionHeader}>
        <span className={sectionEyebrow}>FAQ</span>
        <h2 className={sectionHeading}>Frequently asked questions</h2>
      </div>
      <div className={`${glassCard} mt-6 overflow-hidden`}>
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx
          return (
            <div key={item.question} className="border-b border-[rgba(226,232,240,0.7)] last:border-b-0">
              <button
                type="button"
                className="w-full py-4 px-[18px] min-[431px]:py-5 min-[431px]:px-6 flex items-center justify-between gap-4 text-left text-[15px] min-[431px]:text-base font-semibold text-[#0F172B]"
                onClick={() => toggle(idx)}
              >
                <span>{item.question}</span>
                <ChevronDown
                  size={20}
                  color="#90A1B9"
                  className={`flex-shrink-0 [transition:transform_0.2s_ease] ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && item.answer && (
                <p className="px-[18px] pb-4 min-[431px]:px-6 min-[431px]:pb-5 text-sm leading-[22.75px] text-[#45656C]">
                  {item.answer}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default FAQ
