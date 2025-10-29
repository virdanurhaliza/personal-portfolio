import React from "react"
import profilePic from "../assets/images/profile.png"
import checkIcon from "../assets/icons/centang.svg"
import sendIcon from "../assets/icons/pesawat.svg"

const AboutSection = () => {
  const skills = ["UI/UX Design", "Web Development", "Social Media Design", "Machine Learning"]

  return (
    <section id="about" className="w-full bg-gray-50 py-24">
      <div
        className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 
                   px-6 sm:px-10 md:px-12 lg:px-16"
      >
        {/* Foto Profil */}
        <div className="relative flex-shrink-0 flex justify-center lg:justify-start">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#7755FF] to-[#FF54B0] opacity-20 blur-xl"></div>
          <img
            src={profilePic}
            alt="About Me Profile"
            className="relative z-10 w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 
                       rounded-xl border-4 border-white object-cover shadow-xl"
            onError={(e) => {
              e.target.onerror = null
              e.target.src = 'https://placehold.co/288x288/1C80FF/ffffff?text=Image+Error'
            }}
          />
        </div>

        {/* Teks dan Skill */}
        <div className="flex flex-col gap-6 w-full lg:w-1/2 rounded-xl bg-white p-8 shadow-lg">
          <h2 className="text-[30px] font-bold leading-[30px] text-gray-900 tracking-wider">
            About Me
          </h2>

          <p className="text-[18px] leading-[28px] text-gray-700">
            Hi! I'm Virda, a creative designer and frontend developer based in Cilegon.
            With a strong interest in UI/UX and hands-on experience in web development, I enjoy turning ideas into clean, user-friendly designs.
            I also love exploring AI-driven projects through Python to expand my skills in technology and creativity.
          </p>

          {/* Skill Badges */}
          <div className="mt-2 flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="flex items-center gap-2 rounded-lg border border-[#F0E7FF]/50 bg-[#F0E7FF] 
                           px-4 py-2 text-sm font-semibold text-[#7755FF] shadow-sm transition-all duration-200"
              >
                <img src={checkIcon} alt="check" className="w-3 h-3 flex-shrink-0" />
                <span>{skill}</span>
              </div>
            ))}
          </div>

          {/* Tombol Let's Connect */}
          <button
            className="mt-8 flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r 
                       from-[#7755FF] to-[#FF54B0] text-[16px] font-semibold text-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]
                       transition-all duration-300 hover:shadow-[0_0_12px_rgba(119,85,255,0.6)]"
          >
            <img src={sendIcon} alt="Send Icon" className="w-4 h-4" />
            Let's Connect
          </button>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
