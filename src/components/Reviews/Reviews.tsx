import { Star } from 'lucide-react'
import { reviewsSummary, reviews } from '../../data/doctor.ts'
import { glassCard, sectionEyebrow, sectionHeading, sectionHeader } from '../../styles/shared.ts'

function Reviews() {
  return (
    <section className="pt-16">
      <div className={sectionHeader}>
        <span className={sectionEyebrow}>Reviews</span>
        <h2 className={sectionHeading}>What patients are saying</h2>
      </div>
      <div className="mt-6 grid grid-cols-1 min-[1101px]:grid-cols-[380px_1fr_1fr] min-[1101px]:grid-rows-[auto_auto] gap-6 items-start">
        <div className={`${glassCard} p-5 min-[431px]:p-8 min-[1101px]:[grid-row:1/span_2]`}>
          <div className="text-[60px] font-extrabold leading-[60px] bg-[linear-gradient(121deg,#10BEDC_0%,#7FDBF4_100%)] bg-clip-text text-transparent">
            {reviewsSummary.average}
          </div>
          <div className="flex gap-0.5 pt-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} fill="#F5B324" color="#F5B324" />
            ))}
          </div>
          <p className="pt-2 text-sm text-[#62748E]">
            Based on {reviewsSummary.total.toLocaleString()} verified patient reviews.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            {reviewsSummary.breakdown.map((row) => (
              <div key={row.stars} className="flex items-center gap-3">
                <span className="w-6 text-xs font-semibold text-[#45656C]">{row.stars}★</span>
                <div className="flex-1 h-2 rounded-full bg-[#F1F5F9] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[linear-gradient(92deg,#10BEDC_0%,#37CBEC_100%)]"
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
                <span className="w-10 text-right text-xs text-[#45656C]">{row.percent}%</span>
              </div>
            ))}
          </div>
        </div>

        {reviews.map((r) => (
          <div
            key={r.name}
            className={`${glassCard} flex flex-col justify-start p-5 min-[431px]:p-6 min-[1101px]:min-h-[220px]`}
          >
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[linear-gradient(135deg,#10BEDC_0%,#37CBEC_100%)] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                {r.initials}
              </span>
              <div>
                <h4 className="text-sm font-semibold text-[#0F172B]">{r.name}</h4>
                <div className="flex gap-px pt-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill="#F5B324" color="#F5B324" />
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-[22px] text-[#45656C] flex-1">&quot;{r.text}&quot;</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Reviews
