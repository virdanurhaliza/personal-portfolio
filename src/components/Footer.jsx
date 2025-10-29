import React from "react";
import heartIcon from "../assets/icons/love.svg";

function Footer() {
  return (
    <footer className="w-full h-[84px] bg-[#F9FAFB] flex items-center justify-center text-center px-4">
      <p className="text-[14px] font-normal font-[Poppins] text-[#0F172A] flex items-center gap-1 flex-wrap justify-center leading-none">
        © 2025 Virda Nurhaliza. Crafted with
        <img
          src={heartIcon}
          alt="heart icon"
          className="w-[14px] h-[12px]"
        />
        in Cilegon.
      </p>
    </footer>
  );
}

export default Footer;
