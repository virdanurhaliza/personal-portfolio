import React from "react"
import uxIcon from "../assets/icons/kuas.svg"
import frontendIcon from "../assets/icons/tag.svg"
import sosmedIcon from "../assets/icons/pentools.svg"
import mlIcon from "../assets/icons/z.svg"

const skillData = [
  {
    title: "UI/UX Design",
    icon: uxIcon,
    tools: "Figma, canva",
    bgColor: "bg-[#F0E7FF]",
  },
  {
    title: "Frontend Dev",
    icon: frontendIcon,
    tools: "React, Tailwind",
    bgColor: "bg-[#E0EAFE]",
  },
  {
    title: "Social Media Design",
    icon: sosmedIcon,
    tools: "Canva, Figma",
    bgColor: "bg-[#FFE978]",
  },
  {
    title: "Machine Learning",
    icon: mlIcon,
    tools: "Python, TensorFlow",
    bgColor: "bg-[#E0EAFE]",
  },
]

function SkillsSection() {
  return (
    <section id="skills" className="w-full min-h-[476px] py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        
        {/* Judul Section */}
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-16 tracking-wide">
          My Skills
        </h2>

        {/* Grid Kartu Skill */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 
                     justify-items-center"
        >
          {skillData.map((skill, index) => (
            <div
              key={index}
              className={`flex flex-col items-center justify-center p-8 h-48 
                         rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 
                         transform hover:-translate-y-1 ${skill.bgColor} 
                         border border-gray-100/50 w-full sm:w-[280px] md:w-[260px]`}
            >
              <img src={skill.icon} alt={skill.title} className="w-10 h-10 mb-4" />
              <h3 className="text-lg font-bold text-gray-900 text-center mb-1">
                {skill.title}
              </h3>
              <p className="text-sm font-normal text-gray-600 text-center leading-tight">
                {skill.tools}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
