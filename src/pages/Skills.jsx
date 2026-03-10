import { useGSAP } from "@gsap/react";
import gsap from "gsap";

function Skills() {
  useGSAP(() => {
    // ✅ alag alag
    gsap.from(".slide", {
      xPercent: -100,
      duration: 3,
      ease: "power3.out",
      delay: 0.4,
    });
    gsap.from(".backslide", {
      xPercent: -100,
      duration: 4,
      ease: "power3.out",
      delay: 0.4,
    });
  });

  const skill = [
    { name: "React.js",    pct: 88 },
    { name: "Tailwind CSS",pct: 92 },
    { name: "Node.js",     pct: 76 },
    { name: "Python",      pct: 82 },
    { name: "TypeScript",  pct: 79 }, // ✅ fixed
    { name: "HTML / CSS",  pct: 99 },
  ];

  const backskill = [
    { name: "Node.js",    pct: 89 }, // ✅ fixed
    { name: "Express.js", pct: 76 }, // ✅ fixed
    { name: "Python",     pct: 83 },
    { name: "REST APIs",  pct: 79 },
    { name: "MongoDB",    pct: 67 }, // ✅ fixed
    { name: "C++",        pct: 93 },
  ];

  const Tools = [
    { name: "Git & GitHub", pct: 98 },
    { name: "Figma",        pct: 79 },
    { name: "VS Code",      pct: 99 },
    { name: "Postman",      pct: 82 },
    { name: "Vercel / CI",  pct: 89 },
  ];

  const learn = [
    { name: "Docker",  pct: 54 },
    { name: "AWS",     pct: 36 },
    { name: "GraphQL", pct: 58 },
    { name: "Redis",   pct: 35 },
    { name: "ML / AI", pct: 52 },
  ];

  const techno = [
    "React","Next.js","TypeScript","JavaScript",
    "Node.js","Express.js","Python","MongoDB",
    "PostgreSQL","Tailwind CSS","HTML5","CSS3",
    "Git","GitHub","Figma","VS Code",
    "REST API","Vercel","Postman","Docker",
  ];

  // reusable row
  const SkillRow = ({ e, cls }) => (
    <div className="flex items-center gap-3 w-full hover:text-[#AAFF00] border-b border-gray-700/30 py-2">
      <p className="text-gray-400 font-bold text-sm w-28 shrink-0">{e.name}</p>
      <div className="flex-1 h-px bg-white/10 relative overflow-hidden">
        <div
          className={`bg-[#AAFF00] h-full ${cls}`}
          style={{ width: `${e.pct}%` }}
        />
      </div>
      <p className="text-[#AAFF00] text-sm w-8 text-right shrink-0">{e.pct}%</p>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto md:py-4 px-4 overflow-x-hidden">

      {/* Heading */}
      <div className="grid grid-cols-1 md:grid-cols-2 items-end gap-8">
        <div className="text-7xl leading-none">
          <h1 className="font-black text-white glitch" data-t="WHAT I">WHAT I</h1>
          <h1 className="font-black text-transparent glitch"
            style={{ WebkitTextStroke: "2px #AAFF00" }}
            data-t="WORK WITH">WORK WITH</h1>
        </div>
        <div className="pb-1 text-xs text-[#4b4c48] max-w-xs font-mono">
          <p>Honest percentages. No padding. Just what I actually use and how well.</p>
        </div>
      </div>

      {/* 4 skill boxes */}
      <div className="mt-12 bg-[#0f0f0f]">
        <div className="grid grid-cols-1 md:grid-cols-2 w-full">

          {/* Frontend */}
          <div className="border border-gray-700/30 px-4 pb-4">
            <h1 className="py-5 border-b border-gray-700/30 text-[#AAFF00] font-mono tracking-widest text-xs uppercase">
              Frontend
            </h1>
            <div className="flex flex-col gap-1 pt-2">
              {skill.map((e, i) => <SkillRow key={i} e={e} cls="slide" />)}
            </div>
          </div>

          {/* Backend */}
          <div className="border border-gray-700/30 px-4 pb-4">
            <h1 className="py-5 border-b border-gray-700/30 text-[#AAFF00] font-mono tracking-widest text-xs uppercase">
              Backend
            </h1>
            <div className="flex flex-col gap-1 pt-2">
              {backskill.map((e, i) => <SkillRow key={i} e={e} cls="backslide" />)}
            </div>
          </div>

          {/* Tools */}
          <div className="border border-gray-700/30 px-4 pb-4">
            <h1 className="py-5 border-b border-gray-700/30 text-[#AAFF00] font-mono tracking-widest text-xs uppercase">
              Tools
            </h1>
            <div className="flex flex-col gap-1 pt-2">
              {Tools.map((e, i) => <SkillRow key={i} e={e} cls="backslide" />)}
            </div>
          </div>

          {/* Learning */}
          <div className="border border-gray-700/30 px-4 pb-4">
            <h1 className="py-5 border-b border-gray-700/30 text-[#AAFF00] font-mono tracking-widest text-xs uppercase">
              Learning
            </h1>
            <div className="flex flex-col gap-1 pt-2">
              {learn.map((e, i) => <SkillRow key={i} e={e} cls="backslide" />)}
            </div>
          </div>

        </div>
      </div>

      {/* ✅ Tech pills — fixed! */}
      <div className="mt-8 flex flex-wrap gap-2">
        {techno.map((tech) => (
          <span
            key={tech}
            className="font-mono text-xs px-4 py-2 border border-white/10 text-white/40 hover:border-[#AAFF00] hover:text-[#AAFF00] transition-all duration-200"
          >
            {tech}
          </span>
        ))}
      </div>

    </div>
  );
}

export default Skills;