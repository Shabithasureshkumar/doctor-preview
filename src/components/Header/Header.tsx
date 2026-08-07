import { HeartPulse } from 'lucide-react'
import { navLinks } from '../../data/doctor.ts'

function Header() {
  return (
    <header className="w-full bg-white/60 border-b border-white/40 backdrop-blur sticky top-0 z-50">
      <div className="w-full">
        <nav className="max-w-[1440px] mx-auto flex items-center justify-between gap-3 px-4 py-3 min-[431px]:px-5 min-[431px]:py-[14px] min-[641px]:py-4 min-[641px]:pl-[45px] min-[641px]:pr-[41px] min-[641px]:gap-6">
          <a href="#home" className="flex items-center gap-[11px] flex-shrink-0">
            <span className="w-10 h-10 rounded-[28px] min-[431px]:w-[52px] min-[431px]:h-[52px] min-[431px]:rounded-[35px] bg-gradient-to-br from-[#10BEDC] to-[#2DE0FF] shadow-[0_14px_58px_-14px_rgba(142,97,252,0.18)] flex items-center justify-center">
              <HeartPulse size={24} color="#FFFFFF" strokeWidth={2.2} />
            </span>
            <span className="text-xl min-[431px]:text-2xl min-[641px]:text-[32px] font-extrabold tracking-[-0.65px] text-[#0F101F]">
              Mednevo
            </span>
          </a>

          <div className="hidden min-[1181px]:flex items-center gap-[38px] flex-wrap">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-[#5E617A] text-[16.7px] font-normal whitespace-nowrap [transition:color_0.15s_ease] hover:text-teal"
              >
                {link}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-[10px] flex-shrink-0">
            <button className="hidden min-[641px]:inline-block px-5 py-2.5 rounded-full text-[#0F101F] text-base font-medium hover:bg-[rgba(15,16,31,0.05)]">
              Sign in
            </button>
            <button className="px-4 py-[9px] text-sm min-[431px]:px-5 min-[431px]:py-2.5 min-[431px]:text-base rounded-full bg-[linear-gradient(106deg,#10BEDC_0%,#2DE0FF_100%)] shadow-[0_13px_51px_-13px_rgba(142,97,252,0.18)] text-[#FCFBFF] font-bold">
              Book a Visit
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header
