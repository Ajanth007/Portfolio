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
<div className="bg-[#F3F3F3] px-5 py-12 sm:px-8 sm:py-14 md:px-12 md:py-16 lg:px-32 lg:py-20">

  <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-30">

    {/* Left Section */}
    <div className="flex flex-col items-start gap-2 lg:-translate-y-[50px]">

      <p className="text-base text-black sm:text-lg lg:text-xl">
        Hello There 👋 I’m
      </p>

      <h2 className="text-4xl font-bold leading-none sm:text-5xl lg:text-6xl">
        AJANTH
      </h2>

    </div>

    {/* Right Section */}
    <div className="flex w-full flex-col lg:max-w-2xl">

      <p className="text-base leading-relaxed sm:text-lg lg:text-xl">
        Hello, I'm Finox, a passionate UI/UX and Product Designer with
        over 4+ of experience in crafting intuitive and impactful digital
        experiences. I've led various projects with a focus on
        user-centered design. Let's collaborate to bring your ideas to
        life!
      </p>

      <a
       className="mt-6 flex w-44 self-center cursor-pointer flex-row items-center justify-center gap-2 rounded-full bg-black p-3 py-5 text-lg text-white transition-all duration-300 hover:scale-105 hover:bg-gray-800 active:scale-95 sm:mt-8 sm:w-52 sm:py-6 sm:text-xl lg:self-start"
        href="/contact"
      >
        Let's Connect <ArrowUpRight />
      </a>

    </div>
  </div>
</div>

      {/* /Imge */}
      <div className="h-[180px] w-full overflow-hidden rounded-2xl bg-[#F3F3F3] sm:h-[400px] sm:-translate-y-8 md:h-[550px] lg:h-180 lg:w-full">
  <img
    src={Image}
    alt="About me"
    className="h-full w-full rounded-2xl object-cover object-center p-2"
    style={{ objectPosition: "center 60%" }}
  />
</div>
      {/*  Experiences*/}

   <div className="bg-[#F3F3F3] px-5 py-12 sm:px-8 sm:py-14 md:px-12 md:py-16 lg:px-32 lg:py-20">

  <div className="mx-auto flex max-w-xl flex-col items-center justify-center gap-3 text-center">

    <h6 className="text-sm font-medium text-gray-500">
      Experiences
    </h6>

    <h3 className="text-2xl font-bold sm:text-3xl md:text-4xl">
      We Drive Your Growth
    </h3>

    <p className="text-sm leading-relaxed text-gray-600 sm:text-base md:text-lg">
      I specialize in turning complex problems into elegant solutions. My
      <br className="hidden sm:block" />
      approach blends creativity with strategy.
    </p>

  </div>
</div>

      {/* card(3 cards) */}
    <div className="p-3 sm:p-4 md:p-6 -translate-y-15">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 p-3 sm:p-6 lg:p-18">

    {/* card-1 */}
    <div className="flex flex-col bg-white rounded-2xl p-2 min-w-0">
      <div className="flex flex-row items-center gap-3 sm:gap-5 flex-wrap">
        {/* Client Images */}
        <div className="flex items-center -space-x-4 shrink-0">
          <img
            src={Image}
            alt="Client 1"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl object-cover border-2 border-gray-100"
          />

          <img
            src={Image}
            alt="Client 2"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl object-cover border-2 border-gray-100"
          />

          <img
            src={Image}
            alt="Client 3"
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl object-cover border-2 border-gray-100"
          />
        </div>

        {/* Client Details */}
        <div className="flex flex-col justify-center gap-1 bg-white rounded-2xl p-2">
          <p className="text-sm sm:text-base font-semibold text-black">
            75+ Clients
          </p>

          <p className="text-xs sm:text-sm text-gray-500">
            Around the world
          </p>
        </div>
      </div>

      <h2 className="py-12 sm:py-16 lg:py-25">250+</h2>

      <h4>Completed projects for growing brands</h4>
    </div>

    {/* card-2 */}
    <div className="flex flex-col gap-4 bg-white rounded-2xl p-3 sm:p-4 min-w-0">
      <div className="flex flex-row justify-between">
        <h3>******</h3>
        <h3>"</h3>
      </div>

      <div>
        <h6>
          I like their services and their profess-ionalism and attention
          to details and commitment delivering hign - quality results
          truly exceeded all our team expectations and meet that on time.
        </h6>
      </div>

      <div className="flex flex-row items-center gap-3 sm:gap-5 mt-4 sm:mt-6">
        {/* Left - Image */}
        <img
          src={Image}
          alt="Tawanna Afumba"
          className="w-20 h-20 sm:w-28 sm:h-28 lg:w-35 lg:h-35 rounded-2xl object-cover shrink-0"
        />

        {/* Right - Text */}
        <div className="flex flex-col justify-center gap-2 mt-4 sm:mt-8 min-w-0">
          <h6>Tawanna Afumba</h6>

          <p className="break-all">
            intransigent_toejam_15
          </p>
        </div>
      </div>
    </div>

    {/* card-3 */}
    <div className="bg-white rounded-2xl p-3 sm:p-4 min-w-0">
      <div className="flex flex-col gap-8 sm:gap-12 mt-4">
        <h2>92%</h2>

        <h4 className="mt-8 sm:mt-14 lg:mt-20">
          Client retention rate over the past 3 years
        </h4>
      </div>

      <div className="flex flex-row items-center gap-3 sm:gap-6 mt-12 sm:mt-20 lg:mt-28">
        {/* Rating */}
        <div className="flex items-baseline gap-1 shrink-0">
          <h4 className="text-3xl sm:text-4xl font-bold">4.9</h4>
          <span className="text-gray-500 text-base sm:text-lg">/5</span>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-gray-500 leading-6 max-w-xs">
          We’ve delivered 56+ projects that help companies generate real
          results.
        </p>
      </div>
    </div>

  </div>

  {/* journey */}
  <div className="mt-10 sm:mt-12 lg:mt-16 flex flex-col md:flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-16 p-2 sm:p-4 md:p-8">

    {/* Left - Image */}
    <div className="w-full lg:w-1/2">
      <img
        src={JourneyImg}
        alt="My Development Journey"
        className="w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[500px] object-cover rounded-2xl"
      />
    </div>

    {/* Right - Content */}
    <div className="w-full lg:w-1/2 flex flex-col items-start gap-4 sm:gap-5">

      {/* Arrow */}
      {/* <div className="w-16 sm:w-20 lg:w-24 self-center mb-2 translate-x-3 lg:translate-x-6">
        <img
          src={arrow}
          alt="Arrow decoration"
          className="w-full object-contain"
        />
      </div> */}

      {/* Label */}
      <h6 className="inline-flex items-center px-3 py-1.5 text-sm font-medium text-gray-700 tracking-wide bg-white rounded-full border border-gray-200">
        My Journey
      </h6>

      {/* Heading */}
      <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
        My Development Journey From Passion to Profession
      </h3>

      {/* Description */}
      <p className="text-sm sm:text-base md:text-lg text-gray-500 leading-7 md:leading-8">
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
    <div className="bg-white p-3 sm:p-4 lg:p-6">

  {/* Heading Section */}
  <div className="max-w-2xl mx-auto lg:ml-89 lg:mr-0 mt-10 sm:mt-16 lg:mt-26">
    <div className="flex flex-col items-center text-center gap-4 sm:gap-5 max-w-2xl mx-auto translate-y-[-30px] sm:translate-y-[-50px] lg:translate-y-[-80px]">

      <p className="text-base sm:text-lg font-medium text-black tracking-wide">
        Experiences
      </p>

      <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
        Why You Will Work With Me
      </h3>

      <p className="text-sm sm:text-base md:text-lg text-black leading-7 md:leading-8 max-w-xl">
        Every design decision I make is backed by strategy, research, and
        a commitment to delivering real value. I turn complex challenges
        into clean, delightful user experiences.
      </p>

    </div>
  </div>

  {/* Features Cards */}
  <div className="flex flex-col md:flex-row gap-4 sm:gap-5 lg:gap-6 mt-6 sm:mt-8 lg:mt-12 translate-y-[-30px] sm:translate-y-[-50px] lg:translate-y-[-80px]">

 {features.map((item) => (
  <div
    key={item.title}
    className="group flex-1 md:hover:flex-[2.5] min-w-0 overflow-hidden
               flex flex-col justify-between p-4 sm:p-5 lg:p-6 rounded-2xl bg-[#f8f8f8]
               min-h-[220px] sm:min-h-[240px] md:h-[300px] lg:h-[375px]
               cursor-pointer
               transition-[flex] duration-500 ease-in-out"
  >
    {/* Icon - top left */}
    <img
      src={item.img}
      alt={item.title}
      className="w-12 h-12 sm:w-14 self-center sm:h-14 lg:w-[70px] lg:h-[70px] object-contain"
    />

    {/* Title + description */}
    <div>
      <h5 className="text-2xl sm:text-3xl font-normal leading-tight text-neutral-900 text-center sm:text-left">
  {item.title}
</h5>

      {/* Description */}
      <div
        className="grid grid-rows-[1fr] md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr]
                   transition-[grid-template-rows] duration-500 ease-in-out"
      >
        <div className="overflow-hidden">
          <p
            className="pt-3 text-sm sm:text-base lg:text-lg leading-relaxed text-neutral-500
                       opacity-100 md:opacity-0 md:group-hover:opacity-100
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
     <div className="p-3 sm:p-6 lg:p-12">
  <div className="mt-6 sm:mt-8 lg:mt-12 flex flex-col lg:flex-row gap-6 lg:gap-0">

    {/* Left - Heading Content */}
    <div className="w-full lg:w-lg flex flex-col gap-2 ml-0 lg:ml-4">

      <p className="text-base sm:text-lg rounded-full bg-white w-fit p-2">
        Experiences
      </p>

      <h3 className="text-2xl sm:text-3xl lg:text-4xl mt-2 lg:mt-4">
        My Achievements & Awards
      </h3>

      <p className="text-base sm:text-lg lg:text-xl mt-2 lg:mt-4 leading-7">
        Building full-stack applications, exploring AI and computer
        vision, and gaining hands-on experience in software development
        and testing.
      </p>

    </div>

    {/* Right - Achievements List */}
    <div className="w-full flex flex-col gap-3 sm:gap-4 p-2 sm:p-4 lg:p-6 ml-0 lg:ml-20">

      {achievementsData.map((item, index) => {

        const total = achievementsData.length;
        const alpha = total > 1
          ? 0.4 + 0.6 * (index / (total - 1))
          : 1;

        return (
          <div
            key={item.id}
            style={{
              backgroundColor: `rgba(255, 255, 255, ${alpha})`
            }}
        className="grid grid-cols-1 sm:grid-cols-[1fr_2fr_1fr] items-center
           px-4 sm:px-5 lg:px-[30px]
           py-5 sm:py-6 lg:py-[34px]
           rounded-xl
           text-base sm:text-lg lg:text-[22px]
           gap-2 sm:gap-4 lg:gap-28
           transition-all duration-300 ease-in-out
           hover:!bg-black hover:text-white
           active:!bg-black active:text-white
           hover:shadow-md active:shadow-md
           hover:scale-[1.02] active:scale-[0.98]"
          >

            {/* Left: Index + Year */}
            <div className="flex items-baseline gap-2 justify-center sm:justify-start">
              <span className="text-neutral-400">
                [{index + 1}]
              </span>

              <span>{item.year}</span>
            </div>

            {/* Center: Title */}
            <h6 className="text-center font-normal">
              {item.title}
            </h6>

            {/* Right: Category */}
            <span className="text-center sm:text-left sm:pl-4 lg:pl-8">
              {item.category}
            </span>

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
