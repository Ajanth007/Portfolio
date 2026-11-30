import React, { useState } from "react";
import Image from "../assets/landingpage/img6.png";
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
      <div className="relative min-h-screen w-full flex flex-row items-center justify-between px-12 overflow-hidden">
        {/* Left Vertical Sidebar */}
        <div className="absolute left-15 top-0 h-screen flex flex-col items-center py-10">
          {/* Top Text */}
          <span className="text-sm tracking-[4px] font-medium [writing-mode:vertical-rl] rotate-180">
            SOFTWARE ENGINEER
          </span>

          {/* Vertical Line */}
          <div className="flex-1  w-px bg-gray-400 mt-6 mb-[-50px]"></div>

          {/* Bottom Text */}
          <span className="text-sm tracking-widest [writing-mode:vertical-rl] rotate-180 translate-y-20">
            2026
          </span>
        </div>

        {/* Left Side */}
        <div className="flex flex-col w-[55%] shrink-0 mt-[-120px]">
          {/* Statistics */}
          <div className="ml-20 ">
            <div className="flex flex-row gap-16">
              <div className="flex flex-col">
                <span className="text-6xl">200+</span>
                <h4 className="text-2xl">Project completed</h4>
              </div>

              <div className="flex flex-col">
                <span className="text-6xl">55+</span>
                <h4 className="text-2xl">Startup raised</h4>
              </div>
            </div>
          </div>

          {/* Introduction */}
          <div className="ml-32 mt-10">
            <h1 className="text-[180px] xl:text-[225px] leading-none">Hello</h1>

            <p className="text-2xl ml-10 mt-4 whitespace-nowrap">
              -- It's Ajanth, a developer
            </p>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="w-[45%] flex justify-end items-center ">
          <img
            src={Image}
            alt="Ajanth"
            className="w-[800px] max-w-none h-auto object-contain rounded-xl mt-[-250px]"
          />
        </div>
      </div>

      <div className="mt-[-25px] ml-75">
        <h6>Scroll down</h6>
      </div>

      {/* About Me */}

      <div className="flex flex-row">
        {/* About me  */}
        <div className=" ml-28 mt-30">
          <label className="text-6xl ">About Me</label>
          <p className="text-xl max-w-[500px] mt-4">
            I specialize in building modern, user-focused web applications that
            turn ideas into practical digital experiences. Blending creativity
            with problem-solving, I create clean, responsive, and functional
            solutions. Ready to bring your next idea to life?
          </p>
        </div>

        {/* first  box */}

        <div className="flex flex-col w-2xs mt-20 gap-6 ml-6">
          <Globe className="w-20" />
          <p className="text-6xl">320%</p>
          <label className="text-2xl p-2">
            Average increase in client engagement in the first 6 months
          </label>

          <img
            src={Imag1}
            alt="aboutme first image"
            className=" p-2 rounded-2xl"
          />
        </div>

        {/* Second box */}

        <div className="flex flex-col w-150 ml-10  mt-20">
          <img
            src={Imag1}
            alt="aboutme first image"
            className="w-55 rounded-2xl mx-auto"
          />

          <div className="flex flex-col gap-8 mt-6">
            <div className="flex flex-row ">
              <Sparkles className="w-16" />
              <p className="text-xl ">
                {/* <Icon/> */}
                As a Computer Science graduate, I specialize in building modern,
                responsive web applications that solve real-world problems
                through clean code, thoughtful functionality, and user-focused
                development.
              </p>
            </div>

            {/* <Icon/> */}
            <div className="flex flex-row">
              <Sparkles className="w-16" />
              <p className="text-xl ">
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

      <div className="flex flex-row gap-6 mt-6 w-1350 animatemywork-marquee px-12">
        {/* Dark overlay on hover */}

        {data.map((item, index) => (
          <div
            key={index}
            className="group relative rounded-xl bg-gray-100 p-5 overflow-hidden"
          >
            <img
              src={item.img}
              alt={item.wordings}
              className="w-full rounded-lg"
            />

            <h5 className="mt-4 text-2xl font-bold">{item.wordings}</h5>

            {/* Hover Arrow */}
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${item.wordings}`}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
  w-44 h-44 rounded-full bg-black text-white 
  flex items-center justify-center z-10
  opacity-0 scale-75 group-hover:opacity-100
  group-hover:scale-100 transition-all duration-30"
            >
              <span className="text-8xl ">↗</span>
            </a>
          </div>
        ))}
      </div>

      {/* Experiences */}
      <div className="p-6 md:px-12">
        {/* Hero Section */}
        <div className="mt-20 flex flex-col lg:flex-row justify-between gap-12">
          <div>
            <p className="text-3xl">Experiences</p>
            <h3 className="text-5xl mt-12 max-w-md">
              Explore My Design Journey
            </h3>
          </div>

          <div className="max-w-2xl">
            <p className="text-xl">
              Over the past 4+ years, I've had the opportunity to work on a wide
              range of design projects, collaborating with diverse teams and
              clients to bring creative visions to life.
            </p>

            <a
              href="/contact"
              className="mt-16 inline-flex items-center gap-2 text-2xl"
            >
              Book A Call <ArrowUpRight />
            </a>
          </div>
        </div>

        {/* Experience Section */}
        <div className="mt-32">
          {expdata.map((item, index) => (
            <div
              key={index}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              className="group relative border-gray-300 py-10 transition-all duration-500"
            >
              {/* Always Visible Content */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                {/* Company */}
                <div>
                  <h5 className="text-2xl font-medium ml-10">
                    {item.name},{item.location}
                  </h5>

                  <p className="text-gray-500 mt-4 ml-10">{item.timePeriod}</p>
                </div>

                {/* Role */}
                <div>
                  <h5 className="text-xl font-medium ml-20">{item.role}</h5>
                </div>

                {/* Link */}
                <div className="md:text-right">
                  {item.skills.map((skill, i) => (
                    <span
                      key={i}
                      className={`border rounded-full px-4 py-2 text-sm ml-2 transition-all duration-300 ${
                        activeIndex === index
                          ? "bg-black text-white border-black"
                          : "bg-transparent text-black border-gray-300"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover Content */}

              <div
                className={`grid grid-cols-1 md:grid-cols-[2fr_2fr_1fr] gap-8 ml-10 overflow-hidden transition-all duration-500 ease-in-out ${
                  activeIndex === index
                    ? "max-h-[600px] opacity-100 mt-10"
                    : "max-h-0 opacity-0 mt-0"
                }`}
              >
                {/* Left Side - Images */}
                <div className="grid grid-cols-3 gap-3">
                  <img
                    src={item.img1}
                    alt="Project 1"
                    className="w-full h-48 object-cover rounded-xl"
                  />

                  <img
                    src={item.img2}
                    alt="Project 2"
                    className="w-full h-48 object-cover rounded-xl"
                  />

                  <img
                    src={item.img3}
                    alt="Project 3"
                    className="w-full h-48 object-cover rounded-xl"
                  />
                </div>

                {/* Center - Description */}
                <div className="flex items-center justify-center">
                  <p className="text-xl leading-relaxed max-w-xl">
                    {item.description}
                  </p>
                </div>

                {/* Right Side - Project Link */}
{/* Right Side - Project Link */}
<div className="flex items-center justify-end relative">
  <a
    href={item.link}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`Visit ${item.name}`}
    className="w-34 h-34 mr-8 rounded-full bg-gray-950 text-white
    flex items-center justify-center
    opacity-0 scale-75
    group-hover:opacity-100 group-hover:scale-100
    transition-all duration-300 hover:bg-black"
  >
    <span className="text-6xl">↗</span>
  </a>
</div>
              </div>
            </div>
          ))}

          <div className="border-t border-gray-300" />
        </div>
      </div>

      {/* bookmy consoltation */}
      <section className="relative w-full px-4 overflow-hidden ">
        {/* Background Image */}
        <img
          src={bookconsultationimage}
          alt="Free UI/UX consultation"
          className="block h-auto w-full rounded-2xl"
        />

        {/* Content Overlay */}
        <div className="absolute left-[16%] top-1/2  -translate-y-1/2 text-white flex flex-col items-center">
          <span className="md:text-3xl font-medium sm:text-base">
            (Book Your Free Consultation Now!)
          </span>

          <h3 className="my-3 text-sm font-bold leading-tight sm:text-3xl md:text-4xl ">
            Exclusive Winter Deals Days Get A Free Consultation!
          </h3  >

          <p className="text-lg leading-relaxed sm:text-sm md:text-lg">
            Take advantage of the limited-time offer to discuss your design
            needs with an experienced UI/UX and product designer.
          </p>

          <button className="mt-5 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:bg-gray-200 sm:text-base cursor-pointer">
            Let's Talk
          </button>
        </div>
      </section>
    </>
  );
};

export default Landingpage;
