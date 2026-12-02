
import React from "react";

const Footer = () => {
  return (
    <footer className="w-full px-3 sm:px-5 md:px-2 lg:px-2">
      <div className="mt-10 sm:mt-12 md:mt-16 overflow-hidden rounded-2xl bg-black text-white">

        {/* FIRST NAV */}
        <div className=" px-5 py-7 sm:px-8 md:px-10 lg:px-12 lg:py-9">

          <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">

            {/* Logo */}
            <a
              href="/"
              className="self-center text-2xl font-semibold tracking-wide sm:text-3xl lg:self-auto"
            >
              AJANTH
            </a>

            {/* Navigation Links */}
            <nav className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm text-gray-300 sm:gap-x-8 sm:text-base lg:gap-x-8 lg:text-lg">
              <a href="/about" className="transition hover:text-white">
                About Me
              </a>

              <a href="/portfolio" className="transition hover:text-white">
                Portfolio
              </a>

              <a href="/services" className="transition hover:text-white">
                Services
              </a>

              <a href="/blog" className="transition hover:text-white">
                Blog
              </a>
            </nav>

            {/* CTA */}
            <a
              href="/contact"
              className="self-center border-b border-white pb-1 text-base transition hover:text-gray-300 lg:self-auto lg:text-lg"
            >
              Book a Call ↗
            </a>

          </div>
        </div>

        {/* CONTACT SECTION */}
        <div className="px-5 py-10 sm:px-8 sm:py-12 md:px-10 lg:px-12 lg:py-16">

          <div className="grid grid-cols-1 gap-9 text-center sm:grid-cols-2 sm:gap-10 lg:grid-cols-3 lg:items-end lg:text-left">

            {/* LEFT SOCIALS */}
            <div className="flex flex-col items-center gap-3 text-2xl font-medium sm:text-3xl lg:items-start lg:text-4xl">

              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"
                className="transition hover:text-gray-400">
                Instagram ↗
              </a>

              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"
                className="transition hover:text-gray-400">
                Linkedin ↗
              </a>

            </div>

            {/* CENTER CONTACT */}
            <div className="flex min-w-0 flex-col items-center gap-3 sm:col-span-2 lg:col-span-1">

              <a
                href="tel:+919789573067"
                className="whitespace-nowrap text-[clamp(22px,4vw,48px)] font-medium tracking-tight transition hover:text-gray-300"
              >
                +91 9789573067
              </a>

              <a
                href="mailto:aajanthh@gmail.com"
                className="break-all text-base text-gray-300 transition hover:text-white sm:text-xl md:text-2xl"
              >
                aajanthh@gmail.com
              </a>

            </div>

            {/* RIGHT SOCIALS */}
            <div className="flex flex-col items-center gap-3 text-xl font-medium sm:text-2xl lg:items-end lg:text-3xl">

              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer"
                className="transition hover:text-gray-400">
                Facebook ↗
              </a>

              <a href="https://twitter.com/" target="_blank" rel="noreferrer"
                className="transition hover:text-gray-400">
                Twitter ↗
              </a>

            </div>

          </div>
        </div>

        {/* MARQUEE */}
        <div className="w-full overflow-hidden pb-5 pt-6 sm:pb-7 md:pt-10">

          <div className="flex w-max animate-marquee translate-y-2">

            <span className="shrink-0 whitespace-nowrap px-3 text-[clamp(150px,18vw,300px)] font-bold leading-[0.85] tracking-[-0.07em]">
              AJANTH  AJANTH  AJANTH
            </span>

            <span
              aria-hidden="true"
              className="shrink-0 whitespace-nowrap px-3 text-[clamp(150px,18vw,300px)] font-bold leading-[0.85] tracking-[-0.07em]"
            >
              AJANTH  AJANTH  AJANTH
            </span>

          </div>
        </div>

        

      </div>
    </footer>
  );
};

export default Footer;
