import React, { useState } from "react";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
const frams = ["React", "Node.js", "MongoDB", "Tailwind", "JWT", "REST API"];
import shoppingvideo from "../assets/shopping.mp4";
function Project() {
  const Pinterest = ["react.js", "tailwind css", "next.js"];
  const Frontend = ["next.js", "TypeScript", "react.js"];
  const opensourse = ["JavaScript", "react"];
  return (
    <div className="max-w-6xl overflow-x-hidden mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex mt-5 justify-between items-end relative mb-16">
        <div className="md:text-7xl text-6xl leading-none font-bold">
          <h1 data-t="THINGS I'VE" className="text-white glitch">
            THINGS I'VE
          </h1>
          <h1
            className="font-black text-transparent glitch"
            style={{ WebkitTextStroke: "2px #AAFF00" }}
            data-t="BUILT"
          >
            BUILT
          </h1>
        </div>

        <a
          href="https://github.com/shami-sheikh"
          className="hidden absolute bottom-0 right-0 opacity-85 md:flex items-center gap-1 text-sm text-white/30 hover:text-[#AAFF00] transition-colors duration-300 glitch mb-2"
        >
          All on GitHub <ArrowUpRight size={15} />
        </a>
      </div>
      {/* Mobile GitHub link */}
      <a
        href="https://github.com/shami-sheikh"
        className="md:hidden  flex items-center gap-1 text-sm text-white/30 hover:text-[#AAFF00] transition-colors duration-300"
      >
        All on GitHub <ArrowUpRight size={15} />
      </a>
      {/* projects */}
      <div className="flex flex-col w-full bg-[#040403]  px-4">
        {/* top project section */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-center shadow-2xl border border-white/10 rounded-xl overflow-hidden">
          {/* Left: Content */}
          <div className="flex  flex-col px-10 py-10 bg-white/5 glitch">
            <p className="text-[11px] tracking-widest text-[#AAFF00] uppercase mb-3">
              ★ Featured Project
            </p>
            <p className="text-gray-500 text-xs font-medium uppercase tracking-wider mb-1">
              Full Stack · E-Commerce
            </p>
            <h1 className="text-4xl font-black text-white py-2">
              Project Alpha
            </h1>
            <p className="text-gray-500 text-sm leading-7 mt-2 max-w-sm">
              A full-stack grocery e-commerce platform built for real users.
              Deep-dived into React state management, custom hooks, and REST API
              design.
            </p>

            {/* Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {frams.map((i, index) => (
                <div
                  key={index}
                  className="group relative px-3 py-1 text-xs text-gray-400 border border-white/10 rounded-full overflow-hidden cursor-default"
                >
                  {/* Slide border effect */}
                  <div className="absolute top-0 left-0 h-[1px] w-0 bg-[#AAFF00] group-hover:w-full transition-all duration-500 ease-in-out" />
                  {i}
                </div>
              ))}
            </div>

            {/* Links */}
            <div className="mt-8 flex gap-4">
              <a
                href="https://shitshop.netlify.app"
                className="flex items-center gap-1 text-xs text-[#AAFF00] hover:underline tracking-widest uppercase"
              >
                Live Demo <ArrowUpRight size={13} />
              </a>
              <a
                href="https://github.com/shami-sheikh/Shitshop"
                className="flex items-center gap-1 text-xs text-white/30 hover:text-white tracking-widest uppercase transition-colors duration-300"
              >
                GitHub <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Right: Image placeholder */}
          <div className="hidden md:flex items-center glitch justify-center bg-black/40 h-full min-h-[320px] border-l border-white/10">
            <video
              src={shoppingvideo}
              loop
              muted
              autoPlay
              playsInline
              className="w-full h-full ml-2 object-cover rounded-xl"
            />
          </div>
        </div>
        {/* last 3 projects */}
        <div className="md:mt-8 mt-5 w-full py-3 grid grid-cols-1 md:grid-cols-3 glitch">
          <div className="relative flex flex-col py-2 p-4 md:py-12 border border-white/10 hover:bg-white/10 transition-all duration-500 overflow-hidden group">
            {/* Sliding bottom border */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#AAFF00] group-hover:w-full transition-all duration-700 ease-in-out" />

            <p
              className="uppercase tracking-widest"
              style={{
                fontFamily: "Share Tech Mono",
                fontSize: "10px",
                color: "rgba(170, 255, 0, 0.5)",
              }}
            >
              Pinterest Clone · <span>2024</span>
            </p>
            <h1 className="text-3xl font-bold text-white uppercase py-4">
              Project Beta
            </h1>
            <p
              className="text-gray-500 tracking-wide"
              style={{ fontFamily: "Share Tech Mono", fontSize: "10px" }}
            >
              A fully functional Pinterest-like website where you can browse,
              save, and download images and videos.
            </p>

            <div className="flex items-center gap-3 p-3 text-sm text-gray-500">
              {Pinterest.map((i, index) => (
                <div
                  key={index}
                  className="border border-gray-500 py-1 px-3 hover:border-[#AAFF00] transition-all duration-300"
                >
                  {i}
                </div>
              ))}
            </div>
            <div className="mt-4 py-3 flex gap-3">
              <a
                href="https://pintrestredux.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-bold hover:text-[#AAFF00] transition-all duration-500"
              >
                live <MoveUpRight size={12} />
              </a>
              <a
                href="https://github.com/shami-sheikh/weatherapi"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-bold hover:text-[#AAFF00] transition-all duration-500"
              >
                <span className=" text-gray-500">code</span>{" "}
                <MoveUpRight size={12} />
              </a>
            </div>
          </div>
          {/* Frontend App */}
          <div className="relative flex md:py-12 flex-col py-2 p-4 border border-white/10 hover:bg-white/10 transition-all duration-500 overflow-hidden group">
            {/* Sliding bottom border */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#AAFF00] group-hover:w-full transition-all duration-700 ease-in-out" />

            <p
              className="uppercase tracking-widest"
              style={{
                fontFamily: "Share Tech Mono",
                fontSize: "10px",
                color: "rgba(170, 255, 0, 0.5)",
              }}
            >
              Frontend App · <span>2025</span>
            </p>
            <h1 className="text-3xl font-bold text-white uppercase py-4">
              Project Gamma
            </h1>
            <p
              className="text-gray-500 tracking-wide"
              style={{ fontFamily: "Share Tech Mono", fontSize: "10px" }}
            >
              javascrip-first rebuild of a classic problem — clean, type-safe,
              ships fast.
            </p>

            <div className="flex items-center gap-3 p-3 text-sm text-gray-500">
              {Frontend.map((i, index) => (
                <div
                  key={index}
                  className="border border-gray-500 py-1 px-3 hover:border-[#AAFF00] transition-all duration-300"
                >
                  {i}
                </div>
              ))}
            </div>
            <div className="mt-4 py-3 flex gap-3">
              <a
                href="https://zeptro-007.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-bold hover:text-[#AAFF00] transition-all duration-500"
              >
                live <MoveUpRight size={12} />
              </a>
              <a
                href="https://github.com/shami-sheikh/zptro"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-bold hover:text-[#AAFF00] transition-all duration-500"
              >
                <span className=" text-gray-500">code</span>{" "}
                <MoveUpRight size={12} />
              </a>
            </div>
          </div>
          {/* open souce */}
          <div className="relative md:py-12  flex flex-col py-2 p-4 border border-white/10 hover:bg-white/10 transition-all duration-500 overflow-hidden group">
            {/* Sliding bottom border */}
            <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#AAFF00] group-hover:w-full transition-all duration-700 ease-in-out" />

            <p
              className="uppercase tracking-widest"
              style={{
                fontFamily: "Share Tech Mono",
                fontSize: "10px",
                color: "rgba(170, 255, 0, 0.5)",
              }}
            >
              Open Source · <span>2025</span>
            </p>
            <h1 className="text-3xl font-bold text-white uppercase py-4">
              Project Beta
            </h1>
            <p
              className="text-gray-500 tracking-wide"
              style={{ fontFamily: "Share Tech Mono", fontSize: "10px" }}
            >
              A fully functional Pinterest-like website where you can browse,
              save, and download images and videos.
            </p>

            <div className="flex items-center gap-3 p-3 text-sm text-gray-500">
              {opensourse.map((i, index) => (
                <div
                  key={index}
                  className="border border-gray-500 py-1 px-3 hover:border-[#AAFF00] transition-all duration-300"
                >
                  {i}
                </div>
              ))}
            </div>
            <div className="mt-4 py-3 flex gap-3">
              <a
                href="https://zeptro-007.netlify.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-bold hover:text-[#AAFF00] transition-all duration-500"
              >
                live <MoveUpRight size={12} />
              </a>
              <a
                href="https://github.com/shami-sheikh/zptro"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-bold hover:text-[#AAFF00] transition-all duration-500"
              >
                <span className=" text-gray-500">code</span>{" "}
                <MoveUpRight size={12} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Project;
