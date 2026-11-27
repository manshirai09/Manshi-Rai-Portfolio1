import React from "react";
import { Brain, Code2, Smartphone, Zap } from "lucide-react";
import { AboutConfig } from "../types";

interface AboutSectionProps {
  aboutConfig: AboutConfig | null;
  darkMode: boolean;
}

export default function AboutSection({ aboutConfig, darkMode }: AboutSectionProps) {
  const skillCards = [
    {
      icon: <Brain className="w-5 h-5 text-purple-500" />,
      title: "Problem Solving",
      desc: "Analyzing complex logic challenges and designing robust, secure database schemas and state management flows."
    },
    {
      icon: <Code2 className="w-5 h-5 text-pink-500" />,
      title: "Clean Code",
      desc: "Writing modular, self-documenting, and type-safe TypeScript code with industry-standard MERN architectures."
    },
    {
      icon: <Smartphone className="w-5 h-5 text-amber-500" />,
      title: "Responsive Development",
      desc: "Designing fluid-grid interfaces that scale gracefully across mobile devices, tablets, and ultra-wide desktop monitors."
    },
    {
      icon: <Zap className="w-5 h-5 text-emerald-500" />,
      title: "Performance Optimization",
      desc: "Optimizing bundle sizes, implementing lazy-loading, and tuning API response times for sub-second page loads."
    }
  ];

  return (
    <section
      id="about"
      className="py-24 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center md:text-left mb-16">
          <span className="text-xs font-bold uppercase tracking-widest block mb-3 text-[#FF9B71]">
            My Philosophy
          </span>
          <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Crafting Modern Software Experiences with Clean Code &amp; Creative Design
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Block - Elegant Workspace Mockup */}
          <div className="lg:col-span-5 relative group">
            {/* Soft backdrop blur card */}
            <div className="absolute -inset-2 rounded-[2rem] bg-linear-to-tr from-[#E0D7FF] via-[#FFD6E8] to-[#FFE8D6] opacity-60 dark:from-purple-900/40 dark:via-pink-900/20 dark:to-orange-900/20 blur-xl transition duration-500 group-hover:opacity-85 pointer-events-none" />
            
            <div className={`relative rounded-[2rem] overflow-hidden shadow-xl border-4 ${
              darkMode ? "border-purple-950/40 bg-slate-900" : "border-white bg-white shadow-purple-100"
            }`}>
              <img
                src="https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&w=700&h=800&q=80"
                alt="Creative Workspace"
                className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 right-4 p-5 rounded-[1.5rem] bg-white/40 backdrop-blur-md border border-white/50 text-slate-800 dark:text-purple-100 dark:bg-slate-950/50 dark:border-white/10">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#7C5D99] dark:text-[#FF9B71]">Engineering Mind</span>
                <p className={`text-xs italic font-serif mt-1 ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>"Design is not just what it looks like and feels like. Design is how it works."</p>
              </div>
            </div>
          </div>

          {/* Right Block - Graphic text content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h3 className={`font-sans text-2xl sm:text-3xl font-bold mb-6 tracking-tight leading-tight ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
              {aboutConfig?.heroTitle || "Full Stack Developer specializing in robust web architectures, MERN development, and exquisite user experiences."}
            </h3>
            
            <p className={`text-base sm:text-lg leading-relaxed mb-6 ${darkMode ? "text-purple-100/70" : "text-[#6B5A78]"}`}>
              {aboutConfig?.aboutDescription || "I build scalable backends with Node.js, Express, and MongoDB, and compose beautiful, high-performance frontends with React and Tailwind CSS. Backed by solid knowledge in security (JWT, secure routing) and cloud database systems (Firestore, Firebase), I engineer digital platforms that are both lightning-fast and highly secure."}
            </p>

            <div className="mb-8">
              <span className="font-mono text-sm uppercase tracking-widest px-4 py-1.5 bg-[#FF9B71]/10 border border-[#FF9B71]/20 text-[#FF9B71] dark:text-orange-400 rounded-lg font-extrabold inline-block">
                Design. Code. Create.
              </span>
            </div>

            {/* Grid of four professional skill metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {skillCards.map((card, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-[1.5rem] border transition-all duration-300 ${
                    darkMode
                      ? "bg-purple-950/30 border-purple-900/30 hover:bg-purple-950/50"
                      : "bg-white/40 backdrop-blur-md border-white/50 shadow-xs hover:shadow-md hover:bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      darkMode ? "bg-slate-900 border border-purple-950/40" : "bg-[#E0D7FF]/40 border border-[#E0D7FF]/60"
                    }`}>
                      {card.icon}
                    </div>
                    <span className={`font-sans font-bold text-sm tracking-tight ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                      {card.title}
                    </span>
                  </div>
                  <p className={`text-xs ml-12 leading-relaxed ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="mt-24 border-t border-purple-100/10 dark:border-purple-950/20 pt-16">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest block mb-2 text-[#FF9B71]">
              My Career Journey
            </span>
            <h3 className={`font-sans text-3xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
              Experience Timeline
            </h3>
          </div>

          <div className="relative max-w-4xl mx-auto pl-6 border-l-2 border-[#7C5D99]/20 dark:border-purple-950/50 space-y-12">
            {/* Item 1 */}
            <div className="relative group">
              {/* Timeline marker */}
              <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-[#7C5D99] border-2 border-white dark:border-slate-950 shadow-md group-hover:scale-125 group-hover:bg-[#FF9B71] transition-all duration-300" />
              
              <div className={`p-6 rounded-[1.5rem] border transition-all duration-300 ${
                darkMode
                  ? "bg-purple-950/25 border-purple-900/20 hover:bg-purple-950/35"
                  : "bg-white/50 border-white/80 shadow-xs hover:shadow-md"
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h4 className={`font-sans font-bold text-lg ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
                      Freelance Full Stack Developer
                    </h4>
                    <span className="text-xs font-medium text-[#FF9B71]">Remote / Self-Employed</span>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-mono font-bold shrink-0 self-start sm:self-center ${
                    darkMode ? "bg-slate-900 text-purple-300" : "bg-[#E0D7FF]/60 text-[#7C5D99]"
                  }`}>
                    2024 - PRESENT
                  </span>
                </div>
                <p className={`text-sm leading-relaxed ${darkMode ? "text-purple-200/70" : "text-[#6B5A78]"}`}>
                  Designing, building, and deploying scalable full-stack web applications for international clients. Designing MongoDB/Firestore database models, engineering secure Express backends with JWT authentication and CORS configurations, and coding modular React user interfaces with seamless client-side state integration.
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="relative group">
              {/* Timeline marker */}
              <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-[#7C5D99] border-2 border-white dark:border-slate-950 shadow-md group-hover:scale-125 group-hover:bg-[#FF9B71] transition-all duration-300" />
              
              <div className={`p-6 rounded-[1.5rem] border transition-all duration-300 ${
                darkMode
                  ? "bg-purple-950/25 border-purple-900/20 hover:bg-purple-950/35"
                  : "bg-white/50 border-white/80 shadow-xs hover:shadow-md"
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h4 className={`font-sans font-bold text-lg ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
                      Full Stack Development Internship
                    </h4>
                    <span className="text-xs font-medium text-[#FF9B71]">Software Solutions Inc.</span>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-mono font-bold shrink-0 self-start sm:self-center ${
                    darkMode ? "bg-slate-900 text-purple-300" : "bg-[#E0D7FF]/60 text-[#7C5D99]"
                  }`}>
                    2023 - 2024
                  </span>
                </div>
                <p className={`text-sm leading-relaxed ${darkMode ? "text-purple-200/70" : "text-[#6B5A78]"}`}>
                  Developed responsive web application layouts using React, Redux, and Tailwind CSS. Implemented clean client-side routes, integrated third-party RESTful APIs, optimized asset delivery times, and participated in Git-based agile sprint environments.
                </p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="relative group">
              {/* Timeline marker */}
              <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-[#7C5D99] border-2 border-white dark:border-slate-950 shadow-md group-hover:scale-125 group-hover:bg-[#FF9B71] transition-all duration-300" />
              
              <div className={`p-6 rounded-[1.5rem] border transition-all duration-300 ${
                darkMode
                  ? "bg-purple-950/25 border-purple-900/20 hover:bg-purple-950/35"
                  : "bg-white/50 border-white/80 shadow-xs hover:shadow-md"
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <h4 className={`font-sans font-bold text-lg ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
                      Freelance Graphic Designer
                    </h4>
                    <span className="text-xs font-medium text-[#FF9B71]">Self-Employed</span>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-mono font-bold shrink-0 self-start sm:self-center ${
                    darkMode ? "bg-slate-900 text-purple-300" : "bg-[#E0D7FF]/60 text-[#7C5D99]"
                  }`}>
                    2021 - 2023
                  </span>
                </div>
                <p className={`text-sm leading-relaxed ${darkMode ? "text-purple-200/70" : "text-[#6B5A78]"}`}>
                  Crafted high-fidelity brand identities, typographic systems, vector assets, and promotional assets for startups and creator agencies. Collaborated with front-end developers to transition Photoshop and Figma prototypes into working design environments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
