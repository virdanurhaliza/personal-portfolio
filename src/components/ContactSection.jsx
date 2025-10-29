import React from "react";
import MailIcon from "../assets/icons/mail.svg";
import PhoneIcon from "../assets/icons/phone.svg";
import InstagramIcon from "../assets/icons/instagram.svg";
import GitHubIcon from "../assets/icons/github.svg";
import DribbbleIcon from "../assets/icons/dribbble.svg";
import LinkedInIcon from "../assets/icons/linkedin.svg";

function ContactSection() {
  const labelStyle =
    "text-gray-900 font-semibold text-base mb-2 block leading-none";
  const inputFieldStyle =
    "w-full p-4 bg-white border border-gray-200 rounded-lg placeholder-gray-400 focus:ring-purple-500 focus:border-purple-500 transition duration-150";

  return (
    <section id="contact" className="w-full min-h-[684px] py-24 bg-[#F0E7FF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
        <div
          className="flex flex-col lg:flex-row justify-between items-start gap-16 p-12 bg-white rounded-[20px] shadow-2xl 
          md:p-10 sm:p-8"
        >
          {/* info kontak*/}
          <div className="lg:w-[387px] w-full">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 leading-[30px] sm:text-2xl sm:leading-[28px]">
              Contact Me
            </h2>
            <p className="text-lg font-normal text-gray-600 mb-10 leading-6 sm:text-base sm:leading-6">
              Interested working together? Let's talk about your project and
              make something amazing!
            </p>

            <div className="space-y-4 mb-8">
              <a
                href="mailto:virdanurhaliza07@email.com"
                className="flex items-center gap-2 text-purple-600 font-semibold text-base hover:text-purple-700 transition"
              >
                <img src={MailIcon} alt="Mail Icon" width={16} height={12} />
                virdanurhaliza07@gmail.com
              </a>

              <a
                href="tel:+628569539xxxx"
                className="flex items-center gap-2 text-purple-600 font-semibold text-base hover:text-purple-700 transition"
              >
                <img src={PhoneIcon} alt="Phone Icon" width={16} height={16} />
                +62 856-9539-xxxx
              </a>
            </div>

            {/* Sosmed */}
            <div className="flex space-x-4 sm:space-x-3">
              <a
                href="https://instagram.com/virdanurhaliza"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:opacity-80 transition duration-150"
              >
                <img src={InstagramIcon} alt="Instagram Icon" width={21} height={21} />
              </a>
              <a
                href="https://github.com/virdanurhaliza"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:opacity-80 transition duration-150"
              >
                <img src={GitHubIcon} alt="GitHub Icon" width={24} height={23} />
              </a>
              <a
                href="https://dribbble.com/virdanurhaliza"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dribbble"
                className="hover:opacity-80 transition duration-150"
              >
                <img src={DribbbleIcon} alt="Dribbble Icon" width={24} height={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/virda-futri-nurhaliza"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:opacity-80 transition duration-150"
              >
                <img src={LinkedInIcon} alt="LinkedIn Icon" width={21} height={21} />
              </a>
            </div>
          </div>

          {/* FORM KONTAK */}
          <div className="flex-1 w-full lg:w-[413px] p-8 bg-white rounded-2xl shadow-xl sm:p-6">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className={labelStyle}>
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Your Name"
                  className={`${inputFieldStyle} h-[50px]`}
                />
              </div>

              <div>
                <label htmlFor="email" className={labelStyle}>
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@email.com"
                  className={`${inputFieldStyle} h-[50px]`}
                />
              </div>

              <div>
                <label htmlFor="message" className={labelStyle}>
                  Message
                </label>
                <textarea
                  id="message"
                  rows="5"
                  placeholder="Type your message..."
                  className={`${inputFieldStyle} h-[148px] resize-none pt-3`}
                />
              </div>

              <button
                type="submit"
                className="w-full h-[48px] flex items-center justify-center rounded-xl text-white font-semibold text-base
                bg-gradient-to-r from-[#7755FF] to-[#FF54B0] shadow-md hover:shadow-lg transition-all duration-300 mt-8"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
