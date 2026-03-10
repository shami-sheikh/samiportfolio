import React, { useState } from "react";
import { ArrowUpRight, Send, Github, Linkedin, Twitter } from "lucide-react";

function Contact() {
  const [focused, setFocused] = useState(null);
  const [sent, setSent] = useState(false);
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);
    formData.append("access_key", "20cca644-fe79-4a84-86b0-1c7929de0cb2");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    if (data.success) {
      setSent(true);
      event.target.reset();
    } else {
      setResult("Something went wrong. Try again.");
    }
  };

  const inputClass = (field) =>
    `w-full bg-transparent border-b py-3 text-sm text-white placeholder-white/20 outline-none transition-all duration-500 ${
      focused === field ? "border-[#AAFF00]" : "border-white/10"
    }`;

  const links = [
    { label: "GitHub", href: "https://github.com/yourusername", icon: <Github size={14} /> },
    { label: "LinkedIn", href: "https://linkedin.com/in/yourusername", icon: <Linkedin size={14} /> },
    { label: "Twitter", href: "https://twitter.com/yourusername", icon: <Twitter size={14} /> },
    { label: "Email", href: "mailto:you@email.com", icon: <ArrowUpRight size={14} /> },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-16 overflow-x-hidden">

      {/* Header */}
      <div className="md:text-7xl text-6xl leading-none font-bold uppercase mb-16">
        <h1 className="text-white glitch font-black" data-t="LET'S">LET'S</h1>
        <h1
          className="font-black text-transparent glitch"
          style={{ WebkitTextStroke: "2px #AAFF00" }}
          data-t="TALK."
        >
          TALK. 
        </h1>
        <p className="mt-3 glitch" data-t="hire me">hire me</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

        {/* Left: Form */}
        <div>
          {sent ? (
            <div className="flex flex-col gap-3 py-12">
              <p className="text-[#AAFF00] text-xs tracking-widest uppercase font-mono">
                ✓ Message received
              </p>
              <h2 className="text-3xl font-black text-white">I'll get back to you soon.</h2>
              <button
                onClick={() => { setSent(false); setResult(""); }}
                className="mt-4 text-xs text-white/30 hover:text-[#AAFF00] transition-colors duration-300 tracking-widest uppercase text-left"
              >
                Send another →
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-8">

              {/* Name */}
              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
                onFocus={() => setFocused("name")}
                onBlur={() => setFocused(null)}
                className={inputClass("name")}
              />

              {/* Email */}
              <input
                type="email"
                name="email"
                placeholder="Your email"
                required
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused(null)}
                className={inputClass("email")}
              />

              {/* Message */}
              <textarea
                name="message"
                placeholder="What's on your mind?"
                required
                rows={4}
                onFocus={() => setFocused("message")}
                onBlur={() => setFocused(null)}
                className={`${inputClass("message")} resize-none`}
              />

              {/* Submit */}
              <button
                type="submit"
                className="group relative w-fit flex items-center gap-3 border border-white/10 px-8 py-3 text-sm text-white uppercase tracking-widest overflow-hidden hover:border-[#AAFF00]/40 transition-all duration-500"
              >
                <div className="absolute inset-0 bg-[#AAFF00]/5 w-0 group-hover:w-full transition-all duration-500 ease-in-out" />
                <span className="relative z-10">
                  {result === "Sending...." ? "Sending..." : "Send it"}
                </span>
                <Send
                  size={13}
                  className="relative z-10 text-[#AAFF00] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                />
              </button>

              {/* Error message */}
              {result && result !== "Sending...." && (
                <p className="text-xs text-red-400 tracking-widest uppercase">{result}</p>
              )}

            </form>
          )}
        </div>

        {/* Right: Info */}
        <div className="flex flex-col justify-between gap-12">

          {/* Tagline */}
          <p className="text-white/30 text-sm leading-7 max-w-xs" style={{ fontFamily: "Share Tech Mono" }}>
            Open to internships, freelance work, and interesting collabs. If you've got something worth building — I'm listening.
          </p>

          {/* Social links */}
          <div className="flex flex-col gap-1">
            <p className="text-xs tracking-widest text-white/20 uppercase mb-4">Find me on</p>
            {links.map(({ label, href, icon }) => (
              
              <a  key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border-b border-white/5 py-3 text-sm text-white/40 hover:text-[#AAFF00] transition-colors duration-300"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[#AAFF00]/30 group-hover:text-[#AAFF00] transition-colors duration-300">
                    {icon}
                  </span>
                  {label}
                </div>
                <ArrowUpRight
                  size={13}
                  className="opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            ))}
          </div>

          {/* Availability badge */}
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#AAFF00] animate-pulse" />
            <p className="text-xs tracking-widest text-white/30 uppercase" style={{ fontFamily: "Share Tech Mono" }}>
              Available for work · 2025
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact;