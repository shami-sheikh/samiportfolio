import React from "react";

function About() {
  return (
    <div className="min-h-fit max-w-6xl mx-auto  py-2 bg-[#0a0a0a] overflow-x-hidden ">
      {/* about */}
      <div className="md:text-7xl text-6xl text-center md:text-left  leading-none uppercase py-4">
        <h1 className="font-black text-white glitch" data-t="who am">
          who am
        </h1>
        <h1
          className="font-black text-transparent glitch"
          style={{ WebkitTextStroke: "2px #AAFF00" }}
          data-t="i?"
        >
          i?
        </h1>
      </div>
      <div className="flex flex-col   md:flex-row gap-3 md:flex md:justify-between  mt-5 w-full ">
        <div className="flex flex-col items-center px-4 ">
          <p className="text-white/30 font-serif leading-8 glitch">
            I'm a <span className="text-white font-bold">Computer Science</span>{" "}
            student who started writing HTML in class 10 and genuinely never
            stopped. What began as copy-paste curiosity became a real obsession
            with building on the web.
          </p>
          <p className="text-white/30 font-serif leading-8 mt-5 glitch ">
            I care about craft — not just shipping, but shipping things that are
            <span className="text-white font-bold">
              {" "}
              fast, accessible, and maintainable.
            </span>{" "}
            I love the space where engineering meets design.
          </p>
          
       {/* rating section */}
<div className="mt-6 w-full bg-white/5 border border-white/10 rounded-xl p-5 grid grid-cols-2 gap-px">
  {[
    { stat: "5+", label: "Projects Built" },
    { stat: "2+", label: "Years Coding" },
    { stat: "10+", label: "Technologies" },
    { stat: "1", label: "Goal: Internship 🚀" },
  ].map(({ stat, label }) => (
    <div
      key={label}
      className="group relative flex flex-col p-4 gap-1 rounded-lg overflow-hidden hover:border-t-transparent hover:border-opacity-35 hover:border hover:border-[#AAFF00] "
    >
      {/* Sliding top border */}
      <div className="absolute top-0 left-0 h-[4px] w-0 bg-[#AAFF00] group-hover:w-full transition-all duration-700 ease-in-out" />

      <h1 className="text-4xl font-black text-[#AAFF00]">{stat}</h1>
      <p className="text-white/40 text-xs tracking-widest uppercase">{label}</p>
    </div>
  ))}
</div>
        </div>
        {/* study details */}
        <div className="flex flex-col px-4 w-[24rem] space-y-3">
          {[
            { label: "STUDYING", value: "BCA & IT" },
            { label: "BASED IN", value: "Bagodar, India" },
            { label: "OPEN TO", value: "Internships & Collab" },
            { label: "BUILDING", value: "Something awesome" },
            { label: "CODES WITH", value: "Lo-fi + black coffee" },
            { label: "NEXT GOAL", value: "First internship 🚀" },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="flex items-center gap-4 border-b border-white/10 pb-3 "
            >
              <p className="text-white/30 text-xs tracking-widest uppercase w-24 shrink-0 ">
                {label}
              </p>
              <p className="text-white text-sm font-medium tracking-wide uppercase ">
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
