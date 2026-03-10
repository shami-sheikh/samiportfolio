import React from "react";
import { MoveUpRight } from "lucide-react";
import samiresume from "../assets/Md_Shami_Ali.pdf";

function Navbar() {
  const links = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  return (

    <div className="fixed top-0 inset-x-0 z-50 flex backdrop-blur-sm bg-transparent w-full py-6 items-center px-6 md:px-10">
      <div className="flex justify-between uppercase w-full gap-3 items-center">
        
        {/* Logo */}
        <div className="flex gap-1">
          <h1 className="text-[#AAFF00] text-2xl font-bold">
            Sami <span className="text-white">Sheikh</span>
          </h1>
        </div>

        {/* Navigation */}
        <ul className="md:flex items-center text-sm space-x-6 font-semibold hidden">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-gray-400 hover:text-[#AAFF00] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Resume Button */}
        <a
          href={samiresume}
          target="_blank"
          rel="noopener noreferrer"
        
          className="cursor-pointer border border-gray-500 px-4 py-2 flex items-center text-sm gap-2 hover:border-[#AAFF00] hover:text-[#AAFF00] transition"
        >
          Resume <MoveUpRight size={14} />
        </a>

      </div>
    </div>
    
  );
}

export default Navbar;