import React from "react"
import dashboardImage from "../assets/images/webapp.png"
import mobileAppImage from "../assets/images/mobileapp.png"
import motionImage from "../assets/images/motion.png"
import dribbbleIcon from "../assets/icons/dribbble-white.svg"

const portfolioProjects = [
  {
    title: "Dashboard Web App",
    category: "UI/UX, Frontend",
    badge: { text: "UI Design", bgColor: "bg-pink-100", textColor: "text-purple-600" },
    imageUrl: dashboardImage,
  },
  {
    title: "Mobile App Design",
    category: "UI/UX, Prototyping",
    badge: { text: "Mobile App", bgColor: "bg-orange-100", textColor: "text-red-500" },
    imageUrl: mobileAppImage,
  },
  {
    title: "AI Dashboard Concept",
    category: "Design, Data Visualization",
    badge: { text: "AI", bgColor: "bg-green-100", textColor: "text-yellow-600" },
    imageUrl: motionImage,
  },
]

function PortfolioSection() {
  return (
    <section id="portfolio" className="w-full min-h-[700px] py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        
        {/* Judul Section */}
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-16 tracking-wide">
          Portfolio
        </h2>

        {/* Grid Proyek */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center
                     place-items-center"
        >
          {portfolioProjects.map((project, index) => (
            <div
              key={index}
              className="w-full max-w-[341.33px] h-[328px] bg-white rounded-2xl shadow-xl overflow-hidden cursor-pointer
                         hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
            >
              {/* Gambar */}
              <div className="relative w-full h-[224px] overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div
                  className={`absolute top-4 right-4 flex items-center justify-center 
                              w-[88.5px] h-6 rounded-full text-xs font-semibold 
                              ${project.badge.bgColor} ${project.badge.textColor} shadow-sm`}
                >
                  {project.badge.text}
                </div>
              </div>

              {/* Teks */}
              <div className="p-4 flex flex-col justify-center h-[104px] text-center sm:text-left">
                <h3 className="text-lg font-bold text-gray-900 mb-1">
                  {project.title}
                </h3>
                <p className="text-sm font-normal text-gray-500">
                  {project.category}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tombol Dribbble */}
        <div className="flex justify-center mt-16">
          <button
            className="flex items-center justify-center gap-2 w-[218px] h-[48px] rounded-full text-white font-semibold text-[16px]
                       bg-gradient-to-r from-[#7755FF] to-[#FF54B0] shadow-[0_1px_2px_rgba(0,0,0,0.05)]
                       hover:shadow-[0_0_12px_rgba(255,84,176,0.6)] transition-all duration-300"
          >
            <img src={dribbbleIcon} alt="Dribbble" className="w-4 h-4" />
            More on Dribbble
          </button>
        </div>
      </div>
    </section>
  )
}

export default PortfolioSection
