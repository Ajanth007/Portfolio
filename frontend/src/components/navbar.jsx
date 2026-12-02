import { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  const navLinks = [
    { name: "About Me", href: "/about" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Services", href: "/services" },
    { name: "Blog", href: "/notfound" },
    { name: "Pricing", href: "/notfound" },
  ];

  const dropdownLinks = [
    {
      name: "MAIN PAGES",
      links: [
        { name: "Home", href: "/" },
        { name: "About Me", href: "/about" },
        { name: "Portfolio", href: "/portfolio" },
        { name: "Services", href: "/services" },
        { name: "Pricings", href: "/notfound" },
      ],
    },
    {
      name: "UTILITY PAGES",
      links: [
        { name: "404 NOT FOUND", href: "/notfound" },
        { name: "LICENCES", href: "/notfound" },
        { name: "CHALLENGE LOG", href: "/notfound" },
        { name: "Password", href: "/notfound" },
      ],
    },
  ];

  return (
    <header className="relative bg-[#f3f3f3] text-[#222222]">
      <nav
        className="relative mx-auto flex min-h-[77px] w-full max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-10 xl:px-14"
        aria-label="Main"
      >
        {/* Logo */}
        <a
          href="/"
          onClick={closeMenu}
          aria-label="Home"
          className="flex shrink-0 items-center gap-2 sm:gap-3"
        >
          <svg
            viewBox="0 0 44 44"
            fill="black"
            className="h-9 w-9 shrink-0 sm:h-11 sm:w-11"
            aria-hidden="true"
          >
            <circle cx="10" cy="19" r="8" />
            <path d="M24 3c10 0 17 6 17 16H24z" />
            <path d="M17 29c0-6 5-8 11-6h13c0 11-7 19-17 19-5 0-7-6-7-13z" />
            <circle cx="12" cy="33" r="4" />
          </svg>

          <span className="text-[23px] font-light italic tracking-[-0.02em] sm:text-[28px]">
            AJANTH
          </span>
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-[6px] md:hidden"
        >
          <span
            className={`h-[2px] w-6 bg-[#222] transition-all duration-300 ${
              menuOpen ? "translate-y-[8px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-[2px] w-6 bg-[#222] transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-[2px] w-6 bg-[#222] transition-all duration-300 ${
              menuOpen ? "-translate-y-[8px] -rotate-45" : ""
            }`}
          />
        </button>

        {/* Navigation Menu */}
        <div
          className={`
        absolute left-0 right-0 top-full z-50
        flex-col border-t border-[#ddd]
        bg-[#f3f3f3] px-5 pb-6 pt-5
        md:static md:ml-8 md:flex md:flex-1
        md:flex-row md:items-center md:justify-center
        
        md:border-0 md:bg-transparent md:p-0
        ${menuOpen ? "flex" : "hidden md:flex"}
      `}
        >
          <ul
            className="
        flex w-full flex-col items-start gap-5
        md:w-auto md:flex-row md:items-center
        md:gap-5 lg:gap-8 xl:gap-10
      "
          >
            {navLinks.slice(0, 2).map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="whitespace-nowrap text-[16px] lg:text-[17px] text-[#2b2b2b] transition-opacity hover:opacity-60"
                >
                  {link.name}
                </a>
              </li>
            ))}

            {/* Dropdown */}
            <li
              className="relative w-full md:w-auto"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-haspopup="true"
                aria-expanded={dropdownOpen}
                className="flex items-center gap-2.5 whitespace-nowrap text-[16px] lg:text-[17px] text-[#2b2b2b] transition-opacity hover:opacity-60"
              >
                Pages
                <svg
                  viewBox="0 0 14 14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`h-[14px] w-[14px] transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                >
                  <path d="M2 4.5l5 5 5-5" />
                </svg>
              </button>

              {dropdownOpen && (
                <div
                  className="
              absolute left-0 top-full z-50
              w-[min(92vw,550px)] pt-3
              md:w-max
            "
                >
                  <div
                    className="
                grid grid-cols-2 gap-2
                rounded-xl border border-[#ddd]
                bg-white p-3
                shadow-[0_10px_30px_#0000001a]
                max-h-[70vh] overflow-y-auto
                sm:grid-cols-2 sm:gap-5 sm:p-4
              "
                  >
                    {dropdownLinks.map((section) => (
                      <div key={section.name} className="min-w-0">
                        <p
                          className="
                      px-3 py-2
                      text-xl sm:text-[22px] lg:text-[25px]
                      font-light tracking-wider text-black
                    "
                        >
                          {section.name}
                        </p>

                        <ul>
                          {section.links.map((link) => (
                            <li key={link.name}>
                              <a
                                href={link.href}
                                onClick={() => {
                                  closeMenu();
                                  setDropdownOpen(false);
                                }}
                                className="
                              block rounded-lg px-3 py-[9px]
                              text-[14px] sm:text-[15px]
                              text-[#2b2b2b]
                              transition-colors
                              hover:bg-[#e8e8e8]
                            "
                              >
                                {link.name}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </li>

            {navLinks.slice(2).map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="whitespace-nowrap text-[16px] lg:text-[17px] font-normal text-[#2b2b2b] transition-opacity hover:opacity-60"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Book A Call */}
        <div className="hidden shrink-0 md:block md:ml-5 lg:ml-8">
          <a
            href="/contact"
            onClick={closeMenu}
            className="
          group inline-flex items-center gap-2
          whitespace-nowrap border-b-[1.5px]
          border-[#222] pb-[3px]
          text-[15px] lg:text-[17px] xl:text-[18px]
          leading-tight transition-opacity hover:opacity-70
        "
          >
            Book A Call
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="mb-0.5 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            >
              <path d="M3 13L13 3M5 3h8v8" />
            </svg>
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
