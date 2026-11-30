import { React, useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import Image from "../assets/landingpage/img2.jpeg";
import JourneyImg from "../assets/myworks/img1.webp";

import aboumeimg1 from "../assets/aboutme/aboutmeimg1.webp";
import aboumeimg2 from "../assets/aboutme/aboutmeimg2.webp";
import aboumeimg3 from "../assets/aboutme/aboutmeimg3.webp";
import aboumeimg4 from "../assets/aboutme/aboutmeimg4.webp";
import arrow from "../assets/aboutme/arrow2.png";

const about = () => {
  const achievementsData = [
    {
      id: 1,
      year: "2026",
      title: "B.Tech Graduate",
      subtitle: "Computer Science & Engineering",
      category: "Education",
    },
    {
      id: 2,
      year: "2025",
      title: "Software Testing ",
      subtitle: "QA CodeX",
      category: "Internship",
    },
    {
      id: 3,
      year: "2025",
      title: "Web Development ",
      subtitle: "MotionCut",
      category: "Internship",
    },
    {
      id: 4,
      year: "2025",
      title: "Software Engineer ",
      subtitle: "PL Soft Tech Solutions",
      category: "Internship",
    },
  ];

  const features = [
    {
      title: "Onetime Delivery",
      img: aboumeimg1,
      text: "I specialize in turning complex problems into elegant solutions. My approach blends creativity.",
    },
    {
      title: "Precision-Driven",
      img: aboumeimg2,
      text: "Every detail matters — I craft solutions with accuracy, clarity, and thoughtful execution.",
    },
    {
      title: "UX-Focus Design",
      img: aboumeimg3,
      text: "I design experiences that prioritize users, blending usability with modern visual appeal.",
    },
    {
      title: "Strategic Thinking",
      img: aboumeimg4,
      text: "I approach every problem with a clear plan, aligning creativity with meaningful results.",
    },
  ];

  return (
    <>
      <div className="px-32 py-20 bg-[#F3F3F3]">
        <div className="flex flex-row justify-between items-end gap-30">
          {/* Left Section */}
          <div className="flex flex-col items-start gap-2 -translate-y-[50px]">
            <p className="text-xl text-black">Hello There 👋 I’m</p>

            <h2 className="text-6xl font-bold leading-none">AJANTH</h2>
          </div>

          {/* Right Section */}
          <div className="flex flex-col max-w-2xl">
            {/* <p className="text-xl">
              Hello, I'm Ajanth, a passionate Full Stack Developer focused on
              building modern, responsive web applications. I create practical
              digital solutions using React, Node.js, and MySQL, turning ideas
              into seamless user experiences. Let's build something impactful
              together!
            </p> */}
            <p className="text-xl">
              Hello, I'm Finox, a passionate UI/UX and Product Designer with
              over 4+ of experience in crafting intuitive and impactful digital
              experiences. I've led various projects with a focus on
              user-centered design. Let's collaborate to bring your ideas to
              life!
            </p>

            <a className="bg-black text-xl text-white w-52 p-2 py-6 rounded-full mt-8 flex flex-row items-center justify-center gap-2 cursor-pointer" href="/contact" >
              Let's Connect <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>

      {/* /Imge */}
      <div className="w-full h-180 overflow-hidden rounded-2xl bg-[#F3F3F3]">
        <img
          src={Image}
          alt="About me"
          className="w-full h-full object-cover object-center rounded-2xl p-2"
          style={{ objectPosition: "center 60%" }}
        />
      </div>
      {/*  Experiences*/}

      <div className="px-32 py-20 bg-[#F3F3F3]">
        <div className="flex flex-col items-center justify-center gap-3 max-w-xl mx-auto text-center ">
          <h6 className="text-sm font-medium text-gray-500">Experiences</h6>

          <h3 className=" font-bold">We Drive Your Growth</h3>

          <p className="text-gray-600 text-base leading-relaxed">
            I specialize in turning complex problems into elegant solutions. My{" "}
            <br />
            approach blends creativity with strategy.
          </p>
        </div>
      </div>

      {/* card(3 cards) */}
      <div className="p-6 -translate-y-15">
        <div className="grid grid-cols-3 gap-6 p-18">
          {/* card-1 */}
          <div className="flex flex-col bg-white rounded-2xl p-2">
            <div className="flex flex-row items-center gap-5">
              {/* Client Images */}
              <div className="flex items-center -space-x-4 shrink-0">
                <img
                  src={Image}
                  alt="Client 1"
                  className="w-12 h-12 rounded-2xl object-cover border-2 border-gray-100"
                />

                <img
                  src={Image}
                  alt="Client 2"
                  className="w-12 h-12 rounded-2xl object-cover border-2 border-gray-100"
                />

                <img
                  src={Image}
                  alt="Client 3"
                  className="w-12 h-12 rounded-2xl object-cover border-2 border-gray-100"
                />
              </div>

              {/* Client Details */}
              <div className="flex flex-col justify-center gap-1  bg-white rounded-2xl p-2">
                <p className="text-base font-semibold text-black">
                  75+ Clients
                </p>

                <p className="text-sm text-gray-500">Around the world</p>
              </div>
            </div>

            <h2 className="py-25">250+</h2>

            <h4>Completed projects for growing brands</h4>
          </div>

          {/* card-2 */}
          <div className="flex flex-col gap-4  bg-white rounded-2xl p-4">
            <div className="flex flex-row justify-between ">
              <h3>******</h3>
              <h3>"</h3>
            </div>

            <div className="">
              <h6>
                I like their services and their profess-ionalism and attention
                to details and commitment delivering hign - quality results
                truly exceeded all our team expectations and meet that on time.
              </h6>
            </div>
            <div className="flex flex-row items-center gap-5 mt-6">
              {/* Left - Image */}
              <img
                src={Image}
                alt="Tawanna Afumba"
                className="w-35 h-35 rounded-2xl object-cover"
              />

              {/* Right - Text */}
              <div className="flex flex-col justify-center gap-2 mt-8">
                <h6>Tawanna Afumba</h6>

                <p1>intransigent_toejam_15</p1>
              </div>
            </div>
          </div>

          {/* card-3 */}
          <div className="  bg-white rounded-2xl p-4">
            <div className="flex flex-col gap-12 mt-4">
              <h2>92%</h2>

              <h4 className="mt-20">
                Client retention rate over the past 3 years
              </h4>
            </div>

            <div className="flex flex-row items-center gap-6 mt-28">
              {/* Rating */}
              <div className="flex items-baseline gap-1 shrink-0">
                <h4 className="text-4xl font-bold">4.9</h4>
                <span className="text-gray-500 text-lg">/5</span>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-6 max-w-xs">
                We’ve delivered 56+ projects that help companies generate real
                results.
              </p>
            </div>
          </div>
        </div>
        {/* journey */}
        <div className="mt-16 flex flex-col md:flex-row items-center gap-10 lg:gap-16 p-4 md:p-8">
          {/* Left - Image */}
          <div className="w-full md:w-1/2">
            <img
              src={JourneyImg}
              alt="My Development Journey"
              className="w-full h-[350px] md:h-[500px] object-cover rounded-2xl"
            />
          </div>

          {/* Right - Content */}
          <div className="w-full md:w-1/2 flex flex-col items-start gap-5">
            {/* Arrow */}
            <div className="w-24 self-center mb-2 translate-x-6">
              <img
                src={arrow}
                alt="Arrow decoration"
                className="w-full object-contain"
              />
            </div>

            {/* Label */}
            <h6 className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 tracking-wide bg-white rounded-full border border-gray-200">
              My Journey
            </h6>

            {/* Heading */}
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              My Development Journey From Passion to Profession
            </h3>

            {/* Description */}
            <p className="text-base md:text-lg text-gray-500 leading-8">
              Over the years, my passion for technology and problem-solving has
              evolved into a journey dedicated to building innovative and
              impactful software solutions. From exploring programming to
              developing full-stack applications, each step has shaped the
              developer I am today. Let's take a walk through the projects,
              challenges, and achievements that have defined my path. This
              journey continues to propel me forward.
            </p>
          </div>
        </div>
      </div>

      {/* Experiences */}
      <div className="bg-white p-6 ">
        <div className="max-w-2xl ml-89 mt-26  ">
          <div className="flex flex-col items-center text-center gap-5 max-w-2xl mx-auto translate-y-[-80px] ">
            <p className="text-lg font-medium text-black tracking-wide">
              Experiences
            </p>

            <h3 className="text-4xl md:text-5xl font-bold leading-tight">
              Why You Will Work With Me
            </h3>

            <p className="text-base md:text-lg text-black leading-8 max-w-xl">
              Every design decision I make is backed by strategy, research, and
              a commitment to delivering real value. I turn complex challenges
              into clean, delightful user experiences.
            </p>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-6 md:h-[375px] mt-12 translate-y-[-80px] ">
          {features.map((item) => (
            <div
              key={item.title}
              className="group flex-1 md:hover:flex-[2.5] min-w-0 overflow-hidden
                     flex flex-col justify-between p-6 rounded-2xl bg-[#f8f8f8]
                     min-h-[240px] cursor-pointer
                     transition-[flex] duration-500 ease-in-out"
            >
              {/* Icon - top left */}
              <img
                src={item.img}
                alt="Image not found"
                className="w-[70px] h-[70px] object-contain"
              />

              {/* Title + description - bottom */}
              <div>
                <h5 className="text-3xl font-normal leading-tight text-neutral-900 ">
                  {item.title}
                </h5>

                {/* Reveals on hover */}
                <div
                  className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr]
                         transition-[grid-template-rows] duration-500 ease-in-out"
                >
                  <div className="overflow-hidden">
                    <p
                      className="pt-3 text-lg leading-relaxed text-neutral-500
                             opacity-0 group-hover:opacity-100
                             transition-opacity duration-500"
                    >
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* my achievements and awards */}
      <div className="p-12">
        <div className="mt-12 flex flex-1">
          <div className="w-lg flex flex-col gap-2 ml-4">
            <p className="text-lg rounded-full bg-white w-30 p-2 ">
              Experiences
            </p>
            <h3 className="mt-4">My Achievements & Awards</h3>
            <p1 className="text-xl mt-4">
              Building full-stack applications, exploring AI and computer
              vision, and gaining hands-on experience in software development
              and testing.
            </p1>
          </div>

          <div className="flex flex-col gap-4 p-6 ml-20">
            {achievementsData.map((item, index) => {
              // 0 -> faint gray row, last -> pure white row
              const total = achievementsData.length;
              const alpha = total > 1 ? 0.4 + 0.6 * (index / (total - 1)) : 1;

              return (
                <div
                  key={item.id}
                  style={{ backgroundColor: `rgba(255, 255, 255, ${alpha})` }}
                  className="grid grid-cols-[1fr_2fr_1fr] items-center
             px-[30px] py-[34px] rounded-xl
             text-[22px] text-neutral-900 gap-28
             transition-all duration-300
             hover:!bg-black hover:text-white
             hover:shadow-md"
                >
                  {/* Left: [index] year */}
                  <div className="flex items-baseline gap-1">
                    <span className="text-neutral-400 group-hover:text-gray-400">
                      [{index + 1}]
                    </span>
                    <span>{item.year}</span>
                  </div>

                  {/* Center: title */}
                  <h6 className="text-center font-normal">{item.title}</h6>

                  {/* Right: category / platform */}
                  <span className="pl-8">{item.category}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default about;
