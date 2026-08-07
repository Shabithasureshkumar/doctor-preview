import { useState, useMemo, type ChangeEvent } from 'react'
import { Search } from 'lucide-react'
import { conditions } from '../../data/doctor.ts'
import { glassCard, sectionEyebrow, sectionHeading, sectionHeader } from '../../styles/shared.ts'

function Conditions() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(
    () => conditions.filter((c) => c.toLowerCase().includes(query.toLowerCase())),
    [query]
  )

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value)
  }

  return (
    <section className="pt-16">
      <div className={sectionHeader}>
        <span className={sectionEyebrow}>Conditions</span>
        <h2 className={sectionHeading}>Conditions treated</h2>
      </div>
      <div className={`${glassCard} mt-6 p-[18px] min-[431px]:p-6`}>
        <div className="relative w-full">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#90A1B9]" />
          <input
            type="text"
            placeholder="Search conditions…"
            value={query}
            onChange={handleChange}
            className="w-full py-3 pr-4 pl-11 rounded-[18px] bg-white/80 border border-[#E2E8F0] text-sm text-[#0F172B] placeholder:text-[rgba(15,23,43,0.5)]"
          />
        </div>
        <div className="mt-5 flex flex-wrap gap-3">
          {filtered.map((c) => (
            <span
              key={c}
              className="px-4 py-2 rounded-full bg-white shadow-[0_0_0_1px_#e2e8f0] text-sm font-medium text-[#314158]"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Conditions
