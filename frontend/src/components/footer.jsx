import React from "react";

const Footer = () => {
  return (
    <>
   <div className="px-3 sm:px-4 md:px-6 lg:px-8">
  <div className="rounded-2xl bg-black mt-12 md:mt-16 text-white overflow-hidden">
    
    {/* ========== FIRST NAV ========== */}
    <div className="w-full px-4 sm:px-6 md:px-8 py-6 md:py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-4">
        
        {/* Logo */}
        <div className="text-2xl md:text-3xl font-semibold">
          AJANTH
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap gap-x-6 gap-y-3 md:gap-x-8 text-base md:text-lg text-gray-300">
          <span className="hover:text-white cursor-pointer transition" >About Me</span>
          <span className="hover:text-white cursor-pointer transition">Portfolio</span>
          <span className="hover:text-white cursor-pointer transition">Services</span>
          <span className="hover:text-white cursor-pointer transition">Blog</span>
        </div>

        {/* CTA */}
        <div className="text-base md:text-lg">
          <span className="hover:text-gray-300 cursor-pointer transition">Book a Call</span>
        </div>
      </div>
    </div>

    {/* ========== SECOND NAV ========== */}
    <div className="px-4 sm:px-6 md:px-8 py-8 md:py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 md:gap-6">
        
        {/* Left Socials */}
        <div className="flex flex-col text-2xl sm:text-3xl md:text-4xl gap-3 md:gap-4">
          <span className="hover:text-gray-300 cursor-pointer transition">Instagram</span>
          <span className="hover:text-gray-300 cursor-pointer transition">Linkedin</span>
        </div>

        {/* Center Contact */}
        <div className="flex flex-col text-3xl sm:text-4xl md:text-5xl lg:text-6xl gap-2 md:gap-3 text-left md:text-center">
          <span className="hover:text-gray-200 cursor-pointer transition">
            +91 9789573067
          </span>
          <span className="text-xl sm:text-2xl md:text-3xl text-gray-300 hover:text-white cursor-pointer transition">
            aajanthh@gmail.com
          </span>
        </div>

        {/* Right Socials */}
        <div className="flex flex-col text-xl sm:text-2xl md:text-3xl gap-3 md:gap-4 md:items-end">
          <span className="hover:text-gray-300 cursor-pointer transition">Facebook</span>
          <span className="hover:text-gray-300 cursor-pointer transition">Twitter</span>
        </div>
      </div>
    </div>

    {/* ========== FLOWING AJANTH TEXT ========== */}
    <div className="w-full overflow-hidden mt-8 md:mt-16 pb-4 md:pb-6">
      <div className="flex w-max animate-marquee">
        {/* First set */}
        <span className="text-[90px] sm:text-[140px] md:text-[200px] lg:text-[260px] xl:text-[300px] 
                         font-bold leading-none px-4 tracking-tighter">
          AJANTH AJANTH AJANTH AJANTH AJANTH AJANTH
        </span>
        {/* Second set for seamless loop */}
        <span className="text-[90px] sm:text-[140px] md:text-[200px]  lg:text-[260px] xl:text-[300px] 
                         font-bold leading-none px-4 tracking-tighter">
          AJANTH AJANTH AJANTH AJANTH AJANTH AJANTH
        </span>
      </div>
    </div>

  </div>
</div>
    </>
  );
};

export default Footer;
