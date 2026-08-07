import { ShieldCheck } from 'lucide-react'
import { insurances } from '../../data/doctor.ts'
import { glassCard } from '../../styles/shared.ts'

function Insurance() {
  return (
    <section className="flex-[1_1_0] min-w-0 w-full pt-0 min-[1024px]:pt-[88px] min-[1024px]:min-w-[300px]">
      <div className={`${glassCard} p-6`}>
        <div className="flex items-center gap-2">
          <ShieldCheck size={18} color="#10BEDC" />
          <h3 className="text-lg font-semibold text-[#0F172B]">Insurance accepted</h3>
        </div>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {insurances.map((name) => (
            <div
              key={name}
              className="min-h-16 rounded-[18px] bg-white/80 shadow-[0_0_0_1px_rgba(226,232,240,0.7)] flex items-center justify-center text-center text-sm font-semibold text-[#314158] p-2"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Insurance
