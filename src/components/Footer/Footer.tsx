import { HeartPulse } from 'lucide-react'

function Footer() {
  return (
    <footer className="w-full border-t border-[rgba(226,232,240,0.7)] py-8 px-6 mt-8">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-2.5 text-lg font-extrabold text-[#0F101F]">
          <span className="w-8 h-8 rounded-full bg-[linear-gradient(135deg,#10BEDC_0%,#2DE0FF_100%)] flex items-center justify-center">
            <HeartPulse size={18} color="#FFFFFF" />
          </span>
          <span>Mednevo</span>
        </div>
        <p className="text-sm text-[#62748E]">
          © {new Date().getFullYear()} Mednevo. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
