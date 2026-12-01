import React, { useState } from "react";
import { Link } from "react-router-dom";
import Image from "../assets/landingpage/img2.jpeg";
import Imag1 from "../assets/landingpage/img4.jpeg";

import Img1 from "../assets/myworks/img1.webp";
import Img2 from "../assets/myworks/img2.webp";
import Img3 from "../assets/myworks/img3.webp";

import Image1 from "../assets/myworks/img1.webp";
import Image2 from "../assets/myworks/img2.webp";
import Image3 from "../assets/myworks/img3.webp";
import Image4 from "../assets/myworks/img4.webp";

import bookconsultationimage from "../assets/consultation/bookYourConsoltation.webp";

import { Sparkles, Globe, ArrowUpRight } from "lucide-react";

const Landingpage = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const techStackData = [
    {
      id: 1,
      category: "Frontend",
      technologies: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "Vite",
        "GSAP",
        "Axios",
      ],
    },
    {
      id: 2,
      category: "Backend",
      technologies: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "JWT Authentication",
        "Multer",
      ],
    },
    {
      id: 3,
      category: "Database",
      technologies: ["MySQL", "Prisma ORM"],
    },
    {
      id: 4,
      category: "Programming Languages",
      technologies: ["JavaScript", "Python", "Java"],
    },
    {
      id: 5,
      category: "Testing & QA",
      technologies: [
        "Manual Testing",
        "Selenium WebDriver",
        "TestNG",
        "Cucumber",
        "Functional Testing",
        "Regression Testing",
        "Exploratory Testing",
      ],
    },
    {
      id: 6,
      category: "AI & Computer Vision",
      technologies: [
        "YOLOv8",
        "OpenCV",
        "Computer Vision",
        "Object Detection",
        "Google Colab",
      ],
    },
    {
      id: 7,
      category: "Tools & Platforms",
      technologies: ["Git", "GitHub", "Postman", "VS Code", "XAMPP"],
    },
  ];

  // Wide cards on desktop so the 7 cards fill a 3-column grid with no gaps
  const spans = {
    1: "lg:col-span-2", // Frontend
    7: "lg:col-span-2", // Tools & Platforms
  };
  const data = [
    {
      img: Image1,
      wordings: "TheLens – Blog & Article Publishing Website",
      link: "https://example.com",
    },
    {
      img: Image2,
      wordings: "ELVOR THREADS – E-commerce Fashion Store",
      link: "https://example.com",
    },
    {
      img: Image1,
      wordings: "Computer Vision-Based Livestock Monitoring System",
      link: "https://example.com",
    },
    {
      img: Image4,
      wordings: "Employee Management System",
      link: "https://example.com",
    },
    {
      img: Image1,
      wordings: "AI-Powered Portfolio Assistant",
      link: "https://example.com",
    },
    {
      img: Image2,
      wordings: "BlazeDemo – Website Testing Project",
      link: "https://example.com",
    },
  ];

  const expdata = [
    {
      name: "PL Soft Tech Solutions",
      location: "India",
      timePeriod: "August 20,2026 - November 2026",
      role: "Software Engineer Intern",
      description:
        "Developed responsive web interfaces using React.js and Tailwind CSS. Integrated REST APIs, worked with database operations, and performed debugging, testing, and bug fixes to improve application functionality.",
      skills: ["REST APIs", "Database Integration", "Debugging"],
      link: "",
      img1: Img1,
      img2: Img2,
      img3: Img3,
      link: "https://example.com",
    },
    {
      name: "QA CodeX",
      location: "India",
      timePeriod: "October 16, 2025 - October 30, 2025",
      role: "Manual Tester Intern",
      description:
        "Performed manual software testing, including functional, regression, exploratory, and negative testing. Designed and executed test cases, identified and reported defects, and gained practical experience with SDLC, STLC, and Agile testing practices.",
      skills: ["Functional Testing", "Regression Testing"],
      link: "",
      img1: Img1,
      img2: Img2,
      img3: Img3,
      link: "https://example.com",
    },
    {
      name: "MotionCut",
      location: "India",
      timePeriod: "January 25, 2025 - February 25, 2025",
      role: "Web Developer Intern",
      description:
        "Developed responsive web interfaces using React.js and Tailwind CSS. Built reusable UI components, integrated REST APIs, resolved frontend issues, and used Git for version control while improving overall application usability.",
      skills: ["React.js", "Tailwind CSS", "REST APIs", "Git"],
      link: "",
      img1: Img1,
      img2: Img2,
      img3: Img3,
      link: "https://example.com",
    },
  ];

  return (
    <>
      {/* Main Container */}
      <div className="relative min-h-screen w-full overflow-hidden px-6 sm:px-10 lg:px-12">
        {/* Left Vertical Sidebar - Visible on large screens */}
        <div className="absolute left-4 top-0 hidden h-screen flex-col items-center py-10 lg:left-8 lg:flex xl:left-12">
          <span className="text-xs tracking-[3px] font-medium [writing-mode:vertical-rl] rotate-180 sm:text-sm sm:tracking-[4px]">
            SOFTWARE ENGINEER
          </span>

          <div className="mt-6 mb-[-40px] w-px flex-1 bg-gray-400"></div>

          <span className="translate-y-12 text-xs tracking-widest [writing-mode:vertical-rl] rotate-180 sm:translate-y-16 sm:text-sm">
            2026
          </span>
        </div>

        {/* Main Content */}
        <div className="flex min-h-screen flex-col items-center justify-center gap-0  lg:flex-row lg:items-center lg:justify-between lg:gap-0 lg:pt-0">
          {/* Left Content */}
          <div className="flex w-full flex-col lg:w-[55%] lg:shrink-0">
            {/* Statistics */}
            <div className="flex flex-col lg:flex-col">
              {/* Hello Section */}
              <div className="order-1 mt-8 text-center lg:order-2 lg:ml-24 lg:mt-10 lg:text-left xl:ml-32">
                <h1 className="text-[72px] font-medium leading-none sm:text-[100px] md:text-[130px] lg:text-[160px] xl:text-[200px] 2xl:text-[225px]">
                  Hello
                </h1>

                <p className="mt-3 text-lg sm:mt-4 sm:text-xl md:text-2xl lg:ml-6 xl:ml-10">
                  -- It's Ajanth, a developer
                </p>
              </div>

              {/* Statistics Section */}
              <div className="order-2 ml-0 mt-6 flex justify-center gap-10 sm:gap-14 lg:order-1 lg:ml-16 lg:mt-0 lg:justify-start xl:ml-20 xl:gap-16">
                <div className="flex flex-col items-center lg:items-start">
                  <span className="text-4xl font-medium sm:text-5xl md:text-6xl">
                    200+
                  </span>
                  <h4 className="mt-1 text-base sm:text-lg md:text-xl lg:text-2xl">
                    Project completed
                  </h4>
                </div>

                <div className="flex flex-col items-center lg:items-start">
                  <span className="text-4xl font-medium sm:text-5xl md:text-6xl">
                    55+
                  </span>
                  <h4 className="mt-1 text-base sm:text-lg md:text-xl lg:text-2xl">
                    Startup raised
                  </h4>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side Image */}
          <div className="flex w-full justify-center mt-0  sm: lg:w-[45%]  lg:justify-end">
            <img
              src={Image}
              alt="Ajanth"
              className="h-auto w-[280px] max-w-none rounded-xl object-contain sm:w-[360px]  md:w-[450px]   lg:mt-[-80px] lg:w-[520px] xl:mt-[-150px] xl:w-[650px] 2xl:mt-[-220px] 2xl:w-[780px]"
            />
          </div>
        </div>
      </div>

      <div className="mt-4 mx-auto text-center md:-translate-y-3 lg:ml-75 lg:text-left">
        <h6>Scroll down</h6>
      </div>

      {/* About Me */}
      <div className="mt-12 flex flex-col gap-12 lg:mt-24 lg:flex-row lg:gap-10 xl:gap-12 p-6 ml-8">
        {/* Left - About Me Text */}
        <div className="lg:w-5/12 xl:w-4/12">
          <h2 className="text-4xl font-light sm:text-5xl lg:text-6xl">
            About Me
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-gray-700 sm:mt-6 sm:text-lg md:text-xl">
            I specialize in building modern, user-focused web applications that
            turn ideas into practical digital experiences. Blending creativity
            with problem-solving, I create clean, responsive, and functional
            solutions. Ready to bring your next idea to life?
          </p>
        </div>

        {/* Middle - Stats Box */}
        <div className=" sm:flex flex-col gap-5 rounded-2xl bg-gray-50 p-6 sm:p-8 lg:w-3/12">
          <Globe className="h-12 w-12 sm:h-16 sm:w-16" />

          <p className="text-4xl font-bold sm:text-5xl lg:text-6xl">320%</p>

          <p className="text-base leading-snug text-gray-700 sm:text-lg md:text-xl">
            Average increase in client engagement in the first 6 months
          </p>

          <img
            src={Imag1}
            alt="about me first image"
            className=" mt-2 w-full rounded-2xl object-cover hidden sm:block"
          />
        </div>

        {/* Right - Description Box */}
        <div className="hidden sm:flex flex-col gap-8 lg:w-4/12">
          <img
            src={Imag1}
            alt="about me second image"
            className="mx-auto w-48 rounded-2xl object-cover sm:w-56 md:w-64"
          />

          <div className="flex flex-col gap-6">
            {/* Point 1 */}
            <div className="flex gap-4">
              <Sparkles className="mt-1 h-8 w-8 shrink-0 sm:h-10 sm:w-10" />
              <p className="text-base leading-relaxed text-gray-700 sm:text-lg">
                As a Computer Science graduate, I specialize in building modern,
                responsive web applications that solve real-world problems
                through clean code, thoughtful functionality, and user-focused
                development.
              </p>
            </div>

            {/* Point 2 */}
            <div className="flex gap-4">
              <Sparkles className="mt-1 h-8 w-8 shrink-0 sm:h-10 sm:w-10" />
              <p className="text-base leading-relaxed text-gray-700 sm:text-lg">
                I enjoy turning ideas into meaningful digital experiences,
                combining creativity with technical problem-solving to develop
                seamless applications using React, Node.js, Express, and MySQL.
                I'm always exploring new technologies and improving my skills to
                build better solutions.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* myworks */}

      <div className="flex flex-row gap-6 mt-6 w-full sm:w-full md:w-full lg:w-150 animatemywork-marquee px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Dark overlay on hover */}

        {data.map((item, index) => (
          <div
            key={index}
            className="group relative rounded-xl bg-gray-100 p-3 sm:p-4 lg:p-5 overflow-hidden shrink-0 w-[240px] sm:w-[280px] md:w-[320px] lg:w-225"
          >
            <img
              src={item.img}
              alt={item.wordings}
              className="w-full rounded-lg"
            />

            <h5 className="mt-4 text-lg sm:text-xl lg:text-2xl font-bold">
              {item.wordings}
            </h5>

            {/* Hover Arrow */}
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${item.wordings}`}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
        w-20 h-20 sm:w-28 sm:h-28 lg:w-44 lg:h-44 rounded-full bg-black text-white
        flex items-center justify-center z-10
        opacity-0 scale-75 group-hover:opacity-100
        group-hover:scale-100 transition-all duration-300"
            >
              <span className="text-5xl sm:text-6xl lg:text-8xl">↗</span>
            </a>
          </div>
        ))}
      </div>

      {/* Experiences */}
      <div className="p-6 md:px-12">
        {/* Hero Section */}
        <div className="mt-12 flex flex-col justify-between gap-10 sm:mt-16 lg:mt-20 lg:flex-row lg:gap-12">
          {/* Left Side */}
          <div className="max-w-xl">
            <p className="text-xl font-medium sm:text-2xl md:text-3xl">
              Experiences
            </p>

            <h3 className="mt-6 text-3xl font-bold leading-tight sm:mt-8 sm:text-4xl md:text-5xl lg:mt-12">
              Explore My Design Journey
            </h3>
          </div>

          {/* Right Side */}
          <div className="max-w-2xl">
            <p className="text-base leading-relaxed text-gray-700 sm:text-lg md:text-xl">
              Over the past 4+ years, I've had the opportunity to work on a wide
              range of design projects, collaborating with diverse teams and
              clients to bring creative visions to life.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 text-lg font-medium transition-all hover:gap-3 sm:mt-10 sm:text-xl md:mt-12 md:text-2xl"
            >
              Book A Call <ArrowUpRight />
            </a>
          </div>
        </div>

        {/* Experience Section */}
        <div className="mt-16 sm:mt-24 lg:mt-32">
          {expdata.map((item, index) => (
            <div
              key={index}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              className="group relative border-b border-gray-300 py-8 sm:py-10 transition-all duration-500"
            >
              {/* Always Visible Content */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6 md:items-start">
                {/* Company + Time */}
                <div>
                  <h5 className="text-xl font-medium sm:text-2xl">
                    {item.name}, {item.location}
                  </h5>
                  <p className="mt-2 text-sm text-gray-500 sm:mt-3 sm:text-base">
                    {item.timePeriod}
                  </p>
                </div>

                {/* Role */}
                <div>
                  <h5 className="text-lg font-medium sm:text-xl">
                    {item.role}
                  </h5>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 md:justify-end">
                  {item.skills.map((skill, i) => (
                    <span
                      key={i}
                      className={`rounded-full border px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm transition-all duration-300 ${
                        activeIndex === index
                          ? "border-black bg-black text-white"
                          : "border-gray-300 bg-transparent text-black"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover Content */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  activeIndex === index
                    ? "mt-8 max-h-[800px] opacity-100"
                    : "mt-0 max-h-0 opacity-0"
                }`}
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.5fr_1.8fr_0.7fr] lg:gap-8">
                  {/* Images */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-3">
                    <img
                      src={item.img1}
                      alt="Project 1"
                      className="h-28 w-full rounded-xl object-cover sm:h-36 md:h-40 lg:h-48"
                    />
                    <img
                      src={item.img2}
                      alt="Project 2"
                      className="h-28 w-full rounded-xl object-cover sm:h-36 md:h-40 lg:h-48"
                    />
                    <img
                      src={item.img3}
                      alt="Project 3"
                      className="h-28 w-full rounded-xl object-cover sm:h-36 md:h-40 lg:h-48"
                    />
                  </div>

                  {/* Description */}
                  <div className="flex items-center">
                    <p className="text-base leading-relaxed text-gray-700 sm:text-lg lg:text-xl">
                      {item.description}
                    </p>
                  </div>

                  {/* Project Link Button */}
                  <div className="flex items-center justify-start lg:justify-end">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${item.name}`}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-950 text-white
                opacity-0 scale-75 transition-all duration-300
                group-hover:opacity-100 group-hover:scale-100
                hover:bg-black sm:h-20 sm:w-20 lg:h-24 lg:w-24"
                    >
                      <span className="text-3xl sm:text-4xl lg:text-5xl">
                        ↗
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* bookmy consoltation */}
<section className="relative w-full overflow-hidden px-3 sm:px-6 lg:px-8">
  <div className="relative mx-auto w-full">

    {/* Background Image */}
    <img
      src={bookconsultationimage}
      alt="Free UI/UX consultation"
      className="block h-[250px] w-full rounded-2xl object-cover sm:h-[200px] md:h-[540px] lg:h-auto lg:min-h-[500px] xl:min-h-[550px] 2xl:min-h-[600px]"
    />

    {/* Dark gradient */}
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-black/80 via-black/55 to-black/10" />

    {/* Content Overlay */}
    <div className="absolute inset-0 flex items-center">
      <div className="w-full max-w-8xl px-5 sm:px-8 md:px-12 lg:pl-[0%] xl:pl-[12%]">

        <div className="flex flex-col items-center text-center text-white lg:items-start lg:text-left">

          <span className="text-xs font-medium sm:text-sm md:text-base lg:text-xl self-center">
            (Book Your Free Consultation Now!)
          </span>

          <h3 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl md:text-4xl lg:text-[2.75rem] xl:text-5xl">
            Exclusive Winter Deals Days Get A Free Consultation!
          </h3>

          <p className="mt-3 hidden    text-sm leading-relaxed text-white/90 sm:block sm:text-base md:text-lg lg:mt-4 self-center">
            Take advantage of the limited-time offer to discuss your
            design needs with an experienced UI/UX and product designer.
          </p>

    <div className="mt-5 flex w-full justify-center sm:mt-6">
  <Link to="/contact">
    <button className="cursor-pointer rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black shadow-md transition-all duration-300 hover:scale-105 hover:bg-gray-200 hover:shadow-xl active:scale-95 sm:px-8 sm:py-3.5 sm:text-base">
      Let's Talk
    </button>
  </Link>
</div>

        </div>
      </div>
    </div>
  </div>
</section>
      {/* tech stacks  */}
      <section className="bg-[#f2f2f2] px-6 py-16">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h2 className="text-4xl font-normal text-neutral-900 md:text-5xl">
            Tech Stack
          </h2>
          <p className="mt-4 text-base text-neutral-500">
            The languages, frameworks and tools I use to design, build and test
            products from the interface to the database.
          </p>
        </div>

        {/* Cards */}
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {techStackData.map((item) => (
            <div
              key={item.id}
              className={`group flex flex-col justify-between gap-12 rounded-2xl
                        bg-white p-8 text-neutral-900 min-h-[280px]
                        transition-colors duration-300
                        hover:bg-[#2a2a2a] hover:text-white
                        ${spans[item.id] ?? ""}`}
            >
              {/* Chips - top */}
              <ul className="flex flex-wrap gap-2">
                {item.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-[#f2f2f2] px-4 py-1.5 text-sm
                             text-neutral-600 transition-colors duration-300
                             group-hover:bg-white/10 group-hover:text-white"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              {/* Title + count - bottom */}
              <div className="flex items-end justify-between gap-4">
                <h3 className="text-3xl font-normal leading-tight">
                  {item.category}
                </h3>
                <span
                  className="text-base text-neutral-400 transition-colors duration-300
                           group-hover:text-white/60"
                >
                  {item.technologies.length} tools
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Landingpage;
