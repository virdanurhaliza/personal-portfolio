import React, { useState } from "react"
import LogoIcon from "../assets/icons/z.svg"
import SendIcon from "../assets/icons/pesawat.svg"

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="w-full bg-white border border-[#E5E7EB] shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
      <div className="w-full h-[88px] flex items-center justify-between px-16">
        
        {/* logo */}
        <div className="flex items-center gap-2">
          <img
            src={LogoIcon}
            alt="logo"
            className="w-[21px] h-[28px] hover:scale-110 transition-transform duration-300"
          />
          <h1 className="text-[20px] font-bold tracking-[0.5px] text-[#0F172A]">
            MyProfile
          </h1>
        </div>

        {/* Nav Link (Desktop) */}
        <div className="hidden md:flex items-center gap-[32px] text-[16px] font-semibold text-[#0F172A]">
          <a href="#about" className="hover:text-[#6C63FF] transition-colors">About</a>
          <a href="#skills" className="hover:text-[#6C63FF] transition-colors">Skills</a>
          <a href="#portfolio" className="hover:text-[#6C63FF] transition-colors">Portfolio</a>
          <a href="#contact" className="hover:text-[#6C63FF] transition-colors">Contact</a>
        </div>

        {/* Hire Me (Desktop) */}
        <div className="hidden md:block">
          <button className="flex items-center justify-center gap-2 w-[116px] h-[40px] rounded-lg text-white font-semibold text-[16px]
          bg-gradient-to-r from-[#7755FF] to-[#FF54B0] shadow-[0_1px_2px_rgba(0,0,0,0.05)]
          hover:shadow-[0_0_12px_rgba(119,85,255,0.6)] hover:scale-105 transition-all duration-300">
            <img src={SendIcon} alt="send icon" className="w-[16px] h-[16px]" />
            Hire Me
          </button>
        </div>

        {/* Hamburger (Mobile) */}
        <button
          className="md:hidden flex flex-col justify-between w-6 h-5 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`h-[3px] w-full bg-[#0F172A] rounded transition-all duration-300 ${
              menuOpen ? "rotate-45 translate-y-[8px]" : ""
            }`}
          />
          <span
            className={`h-[3px] w-full bg-[#0F172A] rounded transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-[3px] w-full bg-[#0F172A] rounded transition-all duration-300 ${
              menuOpen ? "-rotate-45 -translate-y-[8px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu*/}
      <div
        className={`md:hidden bg-white border-t border-gray-200 transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col items-center py-6 gap-4 text-[16px] font-semibold text-[#0F172A]">
          <a href="#about" className="hover:text-[#6C63FF]" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#skills" className="hover:text-[#6C63FF]" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#portfolio" className="hover:text-[#6C63FF]" onClick={() => setMenuOpen(false)}>Portfolio</a>
          <a href="#contact" className="hover:text-[#6C63FF]" onClick={() => setMenuOpen(false)}>Contact</a>

          <button
            className="flex items-center justify-center gap-2 w-[140px] h-[44px] rounded-lg text-white font-semibold text-[16px]
            bg-gradient-to-r from-[#7755FF] to-[#FF54B0] shadow-md
            hover:shadow-[0_0_12px_rgba(119,85,255,0.6)] hover:scale-105 transition-all duration-300 mt-2"
          >
            <img src={SendIcon} alt="send icon" className="w-[16px] h-[16px]" />
            Hire Me
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
