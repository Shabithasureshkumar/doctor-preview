import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs } from '../../data/doctor.ts'
import './FAQ.css'

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section className="faq-section">
      <div className="section-header">
        <span className="section-eyebrow">FAQ</span>
        <h2 className="section-heading">Frequently asked questions</h2>
      </div>
      <div className="faq-card glass-card">
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx
          return (
            <div key={item.question} className="faq-item">
              <button
                type="button"
                className="faq-question"
                onClick={() => toggle(idx)}
              >
                <span>{item.question}</span>
                <ChevronDown
                  size={20}
                  color="#90A1B9"
                  className={`faq-chevron ${isOpen ? 'open' : ''}`}
                />
              </button>
              {isOpen && item.answer && (
                <p className="faq-answer">{item.answer}</p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default FAQ
