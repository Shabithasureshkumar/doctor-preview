import {
  Star,
  Globe2,
  Sparkles,
  IndianRupee,
  Video,
  Building2,
  Calendar,
  Bookmark,
  Share2,
  BadgeCheck,
} from 'lucide-react'

import { doctor } from '../../data/doctor.ts'
import doctorImg from '../../assets/images/doctor.png'
import { glassCard } from '../../styles/shared.ts'

function DoctorProfile() {
  return (
    <section className="pt-8">
      <div
        className={`${glassCard} relative overflow-hidden py-6 px-4 min-[381px]:py-7 min-[381px]:px-5 min-[641px]:py-10 min-[641px]:px-8`}
      >
        <div className="absolute top-0 left-0 w-[322px] h-[327px] bg-[linear-gradient(135deg,#10BEDC_0%,#6DF5FF_100%)] opacity-20 blur-[80px] rounded-[22px] pointer-events-none" />

        <div className="relative flex flex-col-reverse items-center gap-[42px] flex-wrap min-[901px]:flex-row">
          <div className="flex-[1_1_480px] min-w-[280px] flex flex-col gap-2">
            <div className="flex flex-col gap-[1px]">
              <h1 className="text-2xl leading-[30px] min-[381px]:text-[28px] min-[381px]:leading-[34px] min-[641px]:text-[36px] min-[641px]:leading-10 font-extrabold tracking-[-0.9px] text-[#0F172B]">
                {doctor.name}
              </h1>
              <p className="pt-1 text-base font-medium leading-6 bg-[linear-gradient(95deg,#3893D4_0%,#81A8FB_100%)] bg-clip-text text-transparent">
                {doctor.title}
              </p>
              <p className="pt-2 text-sm text-[#45656C] leading-5">{doctor.credentials}</p>
            </div>

            <div className="flex flex-wrap items-center gap-[7px] py-1">
              <span className="inline-flex items-center gap-[6px] px-3 py-1 rounded-full text-xs font-semibold leading-4 whitespace-nowrap bg-[#FFFBEB] text-[#BB4D00] shadow-[0_0_0_1px_#fee685]">
                <Star size={14} fill="#BB4D00" color="#BB4D00" />
                {doctor.rating} · {doctor.reviewCount.toLocaleString()} Reviews
              </span>

              <span className="inline-flex items-center gap-[6px] px-3 py-1 rounded-full text-xs font-semibold leading-4 whitespace-nowrap bg-[#F0FFFF] text-teal shadow-[0_0_0_1px_#b8e6fe]">
                <Globe2 size={14} color="#10BEDC" />
                {doctor.languages}
              </span>

              <span className="inline-flex items-center gap-[6px] px-3 py-1 rounded-full text-xs font-semibold leading-4 whitespace-nowrap bg-[#EEFDFF] text-teal shadow-[0_0_0_1px_#c6d2ff]">
                <Sparkles size={14} color="#10BEDC" />
                {doctor.experience}
              </span>
            </div>

            <div className="flex gap-[15px] pt-3 pb-1 flex-wrap">
              <div className="w-full min-[381px]:w-[139px] min-[381px]:flex-none p-4 rounded-[18px] bg-[#EEFDFF] shadow-[0_0_0_1px_rgba(226,232,240,0.7)] flex flex-col gap-1">
                <span className="text-xs text-[#62748E]">Consultation Fee</span>

                <span className="flex items-center gap-1 text-lg font-bold text-[#0F172B]">
                  <IndianRupee size={16} />
                  {doctor.fee}
                </span>
              </div>

              <div className="w-full min-[381px]:w-[139px] min-[381px]:flex-none p-4 rounded-[18px] bg-[#EEFDFF] shadow-[0_0_0_1px_rgba(226,232,240,0.7)] flex flex-col gap-1">
                <span className="text-xs text-[#62748E]">Video Consult</span>

                <span className="flex items-center gap-1 text-sm font-semibold text-teal">
                  <Video size={16} />
                  Available
                </span>
              </div>

              <div className="w-full min-[381px]:w-[139px] min-[381px]:flex-none p-4 rounded-[18px] bg-[#EEFDFF] shadow-[0_0_0_1px_rgba(226,232,240,0.7)] flex flex-col gap-1">
                <span className="text-xs text-[#62748E]">In-Person</span>

                <span className="flex items-center gap-1 text-sm font-semibold text-teal">
                  <Building2 size={16} />
                  Available
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-3 flex-wrap">
              <button className="flex items-center gap-2 px-6 py-[14px] rounded-[15px] bg-[linear-gradient(104deg,#10BEDC_0%,#6DF5FF_100%)] shadow-[0_10px_15px_-3px_rgba(95,188,255,0.25)] text-white text-base font-bold w-full justify-center min-[641px]:w-auto">
                <Calendar size={16} />
                Book Appointment
              </button>

              <button className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white shadow-[0_0_0_1px_#e2e8f0] text-[#314158] text-sm font-semibold hover:bg-[#f8fafc]">
                <Bookmark size={16} />
                Save
              </button>

              <button className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white shadow-[0_0_0_1px_#e2e8f0] text-[#314158] text-sm font-semibold hover:bg-[#f8fafc]">
                <Share2 size={16} />
                Share
              </button>
            </div>
          </div>

          <div className="relative flex-shrink-0 h-[351px] w-full max-w-[322px] mx-auto min-[901px]:w-[322px] min-[901px]:mx-0">
            <img src={doctorImg} alt={doctor.name} className="w-full h-full object-cover rounded-[25px] shadow-[0_9px_12px_-7px_rgba(0,0,0,0.1),0_23px_29px_-6px_rgba(0,0,0,0.1)]" />

            <div className="absolute top-[22px] left-[10px] flex items-center gap-[6px] px-3 py-1.5 rounded-full text-xs font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.1)] bg-white/90 text-teal">
              <BadgeCheck size={16} color="#10BEDC" />
              Verified Doctor
            </div>

            <div className="absolute bottom-[22px] right-5 flex items-center gap-[6px] px-3 py-1.5 rounded-full text-xs font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.1)] bg-[rgba(0,168,107,0.95)] text-white">
              Available Today
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DoctorProfile
