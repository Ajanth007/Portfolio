import React from "react";

/* import img from "../assets/service/servicepage.webp" */

import img1 from "../assets/service/servicepage1.webp";
import img2 from "../assets/service/servicepage2.webp";
import img3 from "../assets/service/servicepage3.webp";
import img4 from "../assets/service/servicepage4.webp";
import img5 from "../assets/service/servicepage5.webp";
import img6 from "../assets/service/servicepage6.webp";

const services = () => {
  const data = [
    {
      description:
        "Crafting intuitive, user-focused digital experiences that boost engagement.",
      img: img1,
      title: "UI/UX Design",
    },
    {
      description:
        "Building memorable brand identities that communicate your vision with clarity.",
      img: img2,
      title: "Branding",
    },
    {
      description:
        "Creating Visually Compelling designs that elevate your message and capture.",
      img: img3,
      title: "Graphic Design",
    },
    {
      description:
        "Developing high - performing, responsive websites tailored to your business goals.",
      img: img4,
      title: "Web Development",
    },
    {
      description:
        "Driving growth through strategic marketing solutions that connect you.",
      img: img5,
      title: "Marketing",
    },
    {
      description:
        "Bringing ideas to life with dynamic motion graphics that enhance storytelling.",
      img: img6,
      title: "Motion",
    },
  ];
  return (
    <>
      <div className="bg-[#7B7B7B">
        <div className="flex flex-col items-center justify-center w-full mt-8 gap-3 text-center">
          <p className="px-8 py-2 bg-white rounded-full text-sm">Services</p>

          <h3 className="text-3xl font-semibold">What I Do Best</h3>

          <p className="max-w-[500px] text-base text-neutral-500 leading-relaxed">
            I specialize in turning complex problems into elegant solutions. My
            approach blends creativity with strategy.
          </p>
        </div>

        {/* /card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-[#f2f2f2] p-22 ">
          {data.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col items-center justify-between text-center
                     h-[348px] px-6 py-6 rounded-2xl bg-white text-neutral-900
                     cursor-pointer transition-colors duration-300
                     hover:bg-[#2a2a2a] hover:text-white"
            >
              {/* Description - top */}
              <p1
                className="max-w-[300px] text-base leading-snug text-neutral-500
                       transition-colors duration-300 group-hover:text-white"
              >
                {item.description}
              </p1>

              {/* Icon - middle */}
              <img
                src={item.img}
                alt={item.title}
                className="w-[84px] h-[84px] object-contain
                       transition-[filter] duration-300 group-hover:invert"
              />

              {/* Title - bottom */}
              <h5 className="text-3xl font-normal">{item.title}</h5>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default services;
