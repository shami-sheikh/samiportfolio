import { MoveRight } from "lucide-react";
import React, { useEffect, useRef } from "react";
import sami from "../assets/sami.jpg";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { TypeAnimation } from "react-type-animation";
function NameDetails() {
  const year = new Date().getFullYear();
  const day = new Date().getDate();
  const month = new Date().getMonth() + 1;

  useGSAP(() => {
    gsap.from(".glitch", {
      y: 100,
      opacity: 0,
      ease: "power4.out",
      duration: 1,
      stagger: 0.2,
    });
    gsap.from(".fade-up", {
      y: 40,
      opacity: 0,
      ease: "power3.out",
      duration: 1,
      stagger: 0.15,
      delay: 0.4,
    });
  }, []);

  useEffect(() => {
    window.scroll(0, 0);
  }, []);

  return (
    <div className="min-h-fit py-2 bg-[#0a0a0a] overflow-x-hidden">
      {/* Grid bg */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#AAFF00 1px,transparent 1px),linear-gradient(90deg,#AAFF00 1px,transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        {/* Top status bar */}
        <div className="flex items-center justify-between mb-10 fade-up">
          <div className="flex pt-10 items-center gap-2 text-[#AAFF00] text-xs font-mono tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-[#AAFF00] animate-pulse" />
            Available for opportunity
          </div>
          <div className="hidden pt-24 md:flex gap-6 text-[10px] font-mono text-[#596641] tracking-widest">
            <span>28.6139° N / 77.2090° E</span>
            <span>
              {day}/{month}/{year}
            </span>
          </div>
        </div>

        {/* Hero grid */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 items-end">
          {/* Name */}
          <div>
            <h1
              data-t="SAMI"
              className="glitch font-black leading-none tracking-tighter text-white"
              style={{
                fontSize: "clamp(4.5rem, 17vw, 15rem)",
                fontFamily: "'Arial Black', sans-serif",
              }}
            >
              SAMI
            </h1>
            <h1
              data-t="SHEIKH"
              className="glitch font-black leading-none tracking-tighter"
              style={{
                fontSize: "clamp(4.5rem, 17vw, 15rem)",
                fontFamily: "'Arial Black', sans-serif",
                color: "transparent",
                WebkitTextStroke: "2px #AAFF00",
              }}
            >
              SHEIKH
            </h1>
            <div>
              <TypeAnimation
                className="text-[#AAFF00]"
                sequence={[
                  "i am a react-devloper",
                  1000,
                  "i am a frontend-devloper ",
                  1000,
                  "i am a backend-devloper",
                  1000,
                  "i am a graphics gesigner",
                ]}
                repeat={Infinity}
                speed={50}
              >
                i am a
              </TypeAnimation>
            </div>
            {/* Mobile image — sits BELOW the name */}
            <div className="md:hidden mt-6 flex items-center gap-4">
              <div className="relative group flex-shrink-0">
                <div
                  className="absolute -inset-[2px] rounded-2xl"
                  style={{
                    background:
                      "linear-gradient(135deg, #AAFF00 0%, transparent 60%)",
                    opacity: 0.6,
                  }}
                />
                <div className="relative w-[130px] h-[165px] rounded-2xl overflow-hidden">
                  <img
                    src={sami}
                    alt="Sami Sheikh"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="absolute bottom-0 left-0 right-0 h-1/3"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(10,10,10,0.8), transparent)",
                    }}
                  />
                  <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between">
                    <span className="text-[9px] font-mono text-white/60 tracking-widest">
                      SAMI.DEV
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] animate-pulse" />
                  </div>
                </div>
              </div>

              {/* Mini bio next to image on mobile */}
              <div className="flex flex-col gap-2">
                <p className="text-xs text-white/40 leading-relaxed">
                  <span className="text-white font-semibold block">
                    CS Student
                  </span>
                  Building fast, beautiful things for the web.
                </p>
                <div className="flex gap-2 mt-1 text-[9px] font-mono text-[#596641] tracking-widest flex-col">
                  <span>28.6139° N</span>
                  <span>77.2090° E</span>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop image card */}
          <div className="fade-up self-end mb-4 hidden md:block">
            <div className="relative group">
              <div
                className="absolute -inset-[2px] rounded-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, #AAFF00 0%, transparent 60%)",
                  opacity: 0.5,
                }}
              />
              <div className="relative w-[190px] h-[240px] rounded-2xl overflow-hidden">
                <img
                  src={sami}
                  alt="Sami Sheikh"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute bottom-0 left-0 right-0 h-1/3"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(10,10,10,0.7), transparent)",
                  }}
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-white/60 tracking-widest">
                    SAMI.DEV
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#AAFF00] animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px my-8 bg-white/5" />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row justify-between gap-8 items-start md:items-center fade-up">
          {/* Bio */}
          <TypeAnimation
            className="text-lg "
            sequence={[
              "CS student building fast, beautiful, real things for the web. Obsessed with clean interfaces and shipping work that matters.",
              10,
            ]}
            style={{ width: "600px", color: "gray" }}
            speed={50}
          ></TypeAnimation>

          {/* CTAs */}
          <div className="flex items-center gap-4">
            <a href="#projects">
              <button className="flex items-center gap-2 px-5 py-2.5 text-xs font-mono tracking-widest uppercase bg-[#AAFF00] text-black hover:bg-white transition-colors duration-300 active:scale-95">
                View Work <MoveRight size={11} />
              </button>
            </a>
            <a href="#contact">
              <button className="px-5 py-2.5 text-xs font-mono tracking-widest uppercase text-white/40 border border-white/10 hover:border-[#AAFF00] hover:text-[#AAFF00] transition-all duration-300 active:scale-95">
                Let's Talk
              </button>
            </a>

            {/* Scroll indicator */}
            <div className="hidden md:flex items-center gap-2 ml-2">
              <div className="relative w-10 h-px bg-white/10 overflow-hidden">
                <div
                  className="absolute top-0 h-full w-1/2 bg-[#AAFF00]"
                  style={{ animation: "slide 1.5s ease-in-out infinite" }}
                />
              </div>
              <span className="text-[10px] font-mono text-white/20 tracking-widest uppercase">
                Scroll
              </span>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes slide {
          0%   { left: -50%; }
          100% { left: 110%; }
        }
      `}</style>
    </div>
  );
}

export default NameDetails;
