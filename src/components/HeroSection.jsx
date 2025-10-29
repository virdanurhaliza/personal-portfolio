import React from "react"
import profilePic from "../assets/images/profile.png"
import instagramIcon from "../assets/icons/instagram.svg"
import githubIcon from "../assets/icons/github.svg"
import dribbbleIcon from "../assets/icons/dribbble.svg"
import linkedinIcon from "../assets/icons/linkedin.svg"

const HeroSection = () => {
  return (
    <section
      className="w-full min-h-screen flex items-center justify-center py-20 md:py-32"
      style={{ background: "linear-gradient(to right bottom, #E0EAFE, #F9E5FF)" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-12 md:gap-20">
          
          {/* Text Content */}
          <div className="text-left text-[#232946] w-full md:w-[656px] order-2 md:order-1 flex flex-col justify-center">
            
            <p className="text-[14px] font-bold text-[#7755FF] mb-6 tracking-[1.4px] leading-[14px]">
              Hello, I'm
            </p>

            <h1 className="text-[48px] font-extrabold text-[#232946] leading-[48px] mb-6 max-w-[500px]">
              Virda Nurhaliza <br />
              Creative Designer, Frontend Developer & ML Enthusiast
            </h1>

            <p className="text-[18px] font-normal text-[#232946] leading-[27px] mb-12 max-w-[600px]">
              Passionate in design, web development, and experimenting with AI-driven ideas.
            </p>

            {/* CTA Buttons */}
            <div className="flex gap-4 mb-12 flex-wrap">
              <button
                className="text-white font-semibold rounded-[12px] shadow-md transition-all duration-300 hover:brightness-110 px-6 py-3 text-[16px] leading-[100%]"
                style={{
                  background: "linear-gradient(90deg, #7755FF 0%, #FF54B0 100%)",
                }}
              >
                See My Work
              </button>

              <button className="text-[#7755FF] font-semibold rounded-[12px] border border-[#7755FF] transition-all duration-300 hover:bg-[#7755FF] hover:text-white px-6 py-3 text-[16px] leading-[100%]">
                Contact Me
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex gap-6 items-center">
              <a href="instagram.com/virdanurhaliza" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="transition transform hover:scale-110">
                <img src={instagramIcon} alt="Instagram" className="w-[21px] h-[21px]" />
              </a>
              <a href="https://github.com/virdanurhaliza" target="_blank" rel="noopener noreferrer" aria-label="Github" className="transition transform hover:scale-110">
                <img src={githubIcon} alt="Github" className="w-[24px] h-[23px]" />
              </a>
              <a href="https://dribbble.com/virdanurhaliza" target="_blank" rel="noopener noreferrer" aria-label="Dribbble" className="transition transform hover:scale-110">
                <img src={dribbbleIcon} alt="Dribbble" className="w-[24px] h-[24px]" />
              </a>
              <a href="https://www.linkedin.com/in/virda-futri-nurhaliza" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition transform hover:scale-110">
                <img src={linkedinIcon} alt="LinkedIn" className="w-[21px] h-[21px]" />
              </a>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative flex justify-center items-center order-1 md:order-2 flex-shrink-0 md:pt-16">
            <div
              className="absolute rounded-full blur-3xl pointer-events-none"
              style={{
                width: "192px",
                height: "192px",
                background: "linear-gradient(90deg, #7755FF 0%, #FF54B0 100%)",
                opacity: 0.2,
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: 0,
              }}
            ></div>

            <img
              src={profilePic}
              alt="Virda Futri Profile"
              className="rounded-full border-4 border-white shadow-2xl relative z-10"
              style={{
                width: "256px",
                height: "256px",
                objectFit: "cover",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
