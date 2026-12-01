
import { useState, useRef } from "react";

import img1 from "../assets/portfolio/portfolioimg1.webp";
import img2 from "../assets/portfolio/portfolioimg2.webp";
import img3 from "../assets/portfolio/portfolioimg3.webp";
import img4 from "../assets/portfolio/portfolioimg4.webp";
import img5 from "../assets/portfolio/portfolioimg5.webp";
import img6 from "../assets/portfolio/portfolioimg6.webp";
import img7 from "../assets/portfolio/portfolioimg7.webp";
import img8 from "../assets/portfolio/portfolioimg8.webp";

// Project Card Component

function ProjectCard({ item, className = "" }) {
  const dot = useRef(null);

  // Move circle according to cursor position
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    if (dot.current) {
      dot.current.style.left = `${e.clientX - rect.left}px`;
      dot.current.style.top = `${e.clientY - rect.top}px`;
    }
  };

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-neutral-200 ${className}`}
      onMouseMove={handleMove}
    >
      <img
        src={item.img}
        alt={item.menu || "Project"}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Hover Overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-black/60
                   opacity-100 md:opacity-0 md:group-hover:opacity-100
                   transition-opacity duration-300"
      >
        {/* Cursor Following Circle */}
        <span
          ref={dot}
          aria-hidden="true"
          className="hidden md:flex absolute left-1/2 top-1/2
                     -translate-x-1/2 -translate-y-1/2
                     h-[100px] w-[100px]
                     items-center justify-center
                     rounded-full bg-neutral-800/90
                     text-4xl text-white
                     transition-[left,top] duration-150 ease-out"
        >
          ↗
        </span>

        {/* Bottom Content */}
        <div className="absolute inset-x-0 bottom-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 px-4 sm:px-6 pb-4 sm:pb-6 text-white">
          <span className="text-base sm:text-lg uppercase tracking-wider break-words">
            {item.menu}
          </span>

          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto text-sm sm:text-base lg:text-xl font-medium break-all hover:underline active:opacity-70 transition-all duration-300"
          >
            {item.link}
          </a>
        </div>
      </div>
    </div>
  );
}


// Main Portfolio Component
const Portfolio = () => {

  const projectdata = [
    { id: 1, img: img1, menu: "Web Developement", link: "https://example.com" },
    { id: 2, img: img2, menu: "UI/UX", link: "https://example.com" },
    { id: 3, img: img3, menu: "", link: "https://example.com" },
    { id: 4, img: img4, menu: "E-commerce", link: "https://example.com" },
    { id: 5, img: img5, menu: "Mobile App", link: "https://example.com" },
    { id: 6, img: img6, menu: "Others", link: "https://example.com" },
    { id: 7, img: img7, menu: "Others", link: "https://example.com" },
    { id: 8, img: img8, menu: "Others", link: "https://example.com" },
  ];

  const menu = [
    "All",
    "Web Developement",
    "UI/UX",
    "Brand Identity",
    "E-commerce",
    "Mobile App",
    "Others",
  ];

  // Bento Grid Pattern
  const spans = [
    "md:col-span-2 md:row-span-2",
    "",
    "",
    "md:col-span-2",
    "md:row-span-2",
    "md:col-span-2",
    "md:row-span-2",
    "md:col-span-2",
  ];

  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projectdata
      : projectdata.filter((p) => p.menu === active);

  return (
    <>
      {/* Heading */}
      <div>
        <div className="flex flex-col justify-center items-center max-w-3xl mx-auto mt-8 px-4 text-center">
          <p className="text-lg sm:text-xl font-medium mb-3">
            Portfolio
          </p>

          <h3 className="text-2xl sm:text-3xl md:text-4xl font-semibold leading-relaxed">
            Exploring My Design Portfolio
            <br />
            Creative Solutions
          </h3>
        </div>
      </div>

      <div className="p-3 sm:p-4 md:p-6 lg:p-6">

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {menu.map((m) => (
            <button
              key={m}
              onClick={() => setActive(m)}
              className={`px-4 sm:px-5 py-2 rounded-full text-sm sm:text-base md:text-xl transition-all duration-300 ease-in-out active:scale-95
                ${
                  active === m
                    ? "bg-black text-white"
                    : "bg-white text-black hover:bg-neutral-200 active:bg-neutral-200"
                }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[200px] sm:auto-rows-[220px] grid-flow-dense gap-3 sm:gap-4 cursor-pointer">

          {filtered.map((item, i) => (
            <ProjectCard
              key={item.id}
              item={item}
              className={spans[i % spans.length]}
            />
          ))}

        </div>
      </div>
    </>
  );
};

export default Portfolio;
