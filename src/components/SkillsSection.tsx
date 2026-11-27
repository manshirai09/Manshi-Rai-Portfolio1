import React from "react";
import { Sparkles, Code2, Paintbrush, ShieldCheck } from "lucide-react";
import { Skill } from "../types";

interface SkillsSectionProps {
  skills: Skill[];
  darkMode: boolean;
}

export default function SkillsSection({ skills = [], darkMode }: SkillsSectionProps) {
  // Fallbacks if Firestore not yet streamed / seeded
  const fallbackDevSkills = [
    "HTML5", "CSS3", "JavaScript", "React.js", "Node.js", "Express.js", 
    "MongoDB", "REST APIs", "JWT Authentication", "Firebase", "Git", "GitHub", "Postman"
  ];
  const fallbackDesignSkills = [
    "Figma", "Adobe Photoshop", "Adobe Illustrator", "Canva", "UI/UX Design", "Branding"
  ];
  const fallbackProgress = [
    { label: "Frontend Development", value: 92, color: "from-purple-400 to-pink-400" },
    { label: "Backend Development", value: 88, color: "from-pink-400 to-rose-400" },
    { label: "REST APIs", value: 90, color: "from-rose-400 to-peach-300" },
    { label: "MongoDB", value: 85, color: "from-violet-400 to-purple-400" },
    { label: "Firebase", value: 88, color: "from-indigo-400 to-pink-400" },
    { label: "Authentication", value: 87, color: "from-purple-400 to-pink-400" },
    { label: "Responsive UI", value: 95, color: "from-pink-400 to-rose-400" },
    { label: "UI/UX Design", value: 85, color: "from-rose-400 to-peach-300" },
    { label: "Git & Deployment", value: 90, color: "from-violet-400 to-purple-400" }
  ];
  const fallbackDevTools = [
    { name: "VS Code", color: "#007ACC" },
    { name: "Git", color: "#F05032" },
    { name: "GitHub", color: "#181717" },
    { name: "Postman", color: "#FF6C37" },
    { name: "MongoDB Compass", color: "#47A248" },
    { name: "Firebase Console", color: "#FFCA28" }
  ];
  const fallbackDesignTools = [
    { name: "Figma", color: "#F24E1E" },
    { name: "Photoshop", color: "#31A8FF" },
    { name: "Illustrator", color: "#FF9A00" },
    { name: "Canva", color: "#00C4CC" }
  ];

  // Process dynamic databases list
  const hasDbSkills = skills.length > 0;

  const developmentList = hasDbSkills
    ? skills.filter(s => s.category === "development").map(s => s.name)
    : fallbackDevSkills;

  const designList = hasDbSkills
    ? skills.filter(s => s.category === "design").map(s => s.name)
    : fallbackDesignSkills;

  const progressBars = hasDbSkills
    ? skills.filter(s => s.category === "progress").map(s => ({
        label: s.name,
        value: s.percentage || 80,
        color: s.color || "from-purple-400 to-pink-400"
      }))
    : fallbackProgress;

  const devTools = hasDbSkills
    ? skills.filter(s => s.category === "tools" && s.tags?.includes("dev")).map(s => ({
        name: s.name,
        color: s.color || "#7C5D99"
      }))
    : fallbackDevTools;

  const designTools = hasDbSkills
    ? skills.filter(s => s.category === "tools" && s.tags?.includes("design")).map(s => ({
        name: s.name,
        color: s.color || "#FF9B71"
      }))
    : fallbackDesignTools;

  return (
    <section
      id="skills"
      className="py-24 relative overflow-hidden"
    >
      {/* Background shape */}
      <div className="absolute top-[20%] right-[-10%] w-80 h-80 rounded-full bg-[#FFE8D6]/10 dark:bg-pink-900/5 blur-3xl animate-float pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-5%] w-72 h-72 rounded-full bg-[#E0D7FF]/15 dark:bg-purple-900/5 blur-3xl animate-float-reverse pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest block mb-3 text-[#FF9B71]">
            My Technical Arsenal
          </span>
          <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Skills &amp; Ecosystem
          </h2>
        </div>

        {/* 2-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Glassmorphic Cards of Competencies */}
          <div className="lg:col-span-12 xl:col-span-6 flex flex-col gap-6">
            <h3 className={`font-sans text-xl sm:text-2xl font-bold mb-2 ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
              Core Competencies
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Full Stack Dev card */}
              <div className={`p-6 rounded-[1.5rem] border ${
                darkMode
                  ? "bg-slate-900/50 border-purple-950/80 glass-panel-dark shadow-md"
                  : "bg-white/40 border-white/50 glass-panel-light shadow-xs"
              } hover:scale-[1.02] transition-transform duration-300`}>
                <span className={`block font-sans font-bold text-xs tracking-wider uppercase mb-4 ${
                  darkMode ? "text-pink-300" : "text-[#7C5D99]"
                }`}>
                  Full Stack Development
                </span>
                <ul className="flex flex-col gap-2">
                  {developmentList.map((item, id) => (
                    <li key={id} className="flex items-start gap-2">
                      <span className="text-[#FF9B71] mt-1.5 leading-none text-[10px]">✦</span>
                      <span className={`text-xs font-medium ${darkMode ? "text-purple-200/80" : "text-[#6B5A78]"}`}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Graphic Design card */}
              <div className={`p-6 rounded-[1.5rem] border ${
                darkMode
                  ? "bg-slate-900/50 border-purple-950/80 glass-panel-dark shadow-md"
                  : "bg-white/40 border-white/50 glass-panel-light shadow-xs"
              } hover:scale-[1.02] transition-transform duration-300`}>
                <span className={`block font-sans font-bold text-xs tracking-wider uppercase mb-4 ${
                  darkMode ? "text-pink-300" : "text-[#7C5D99]"
                }`}>
                  UI / Graphic Design
                </span>
                <ul className="flex flex-col gap-2">
                  {designList.map((item, id) => (
                    <li key={id} className="flex items-start gap-2">
                      <span className="text-[#FF9B71] mt-1.5 leading-none text-[10px]">✦</span>
                      <span className={`text-xs font-medium ${darkMode ? "text-purple-200/80" : "text-[#6B5A78]"}`}>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Micro badges for tools */}
            <div className={`mt-4 p-6 rounded-[1.5rem] border flex flex-col gap-6 ${
              darkMode ? "bg-purple-950/25 border-purple-900/30" : "bg-white/40 border-white/50"
            }`}>
              {devTools.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Code2 className="w-4 h-4 text-[#7C5D99] dark:text-[#FF9B71]" />
                    <span className={`font-sans text-xs font-bold uppercase tracking-wider ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>Development Tools</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {devTools.map((tool, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold ${
                          darkMode
                            ? "bg-slate-900/80 border-purple-950 text-purple-200"
                            : "bg-white border-slate-100 text-slate-700 shadow-xs"
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: tool.color }} />
                        <span>{tool.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {designTools.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Paintbrush className="w-4 h-4 text-[#7C5D99] dark:text-[#FF9B71]" />
                    <span className={`font-sans text-xs font-bold uppercase tracking-wider ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>Design Tools</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {designTools.map((tool, idx) => (
                      <div
                        key={idx}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold ${
                          darkMode
                            ? "bg-slate-900/80 border-purple-950 text-purple-200"
                            : "bg-white border-slate-100 text-slate-700 shadow-xs"
                        }`}
                      >
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: tool.color }} />
                        <span>{tool.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Animated Progress Bars */}
          <div className="lg:col-span-12 xl:col-span-6 flex flex-col gap-8">
            <div>
              <h3 className={`font-sans text-xl sm:text-2xl font-bold mb-2 ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                Proficiency &amp; Core Execution
              </h3>
              <p className={`text-xs ${darkMode ? "text-purple-300/55" : "text-slate-500"}`}>
                Practical coding mastery and visual design experience levels.
              </p>
            </div>

            <div className="flex flex-col gap-5.5">
              {progressBars.map((bar, index) => (
                <div key={index} className="flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs font-bold font-sans tracking-wide">
                    <span className={darkMode ? "text-purple-200" : "text-[#6B5A78]"}>
                      {bar.label}
                    </span>
                    <span className={darkMode ? "text-pink-300" : "text-[#7C5D99]"}>
                      {bar.value}%
                    </span>
                  </div>
                  {/* Outer container */}
                  <div className={`w-full h-3 rounded-full overflow-hidden p-[1px] ${
                    darkMode ? "bg-slate-950 border border-purple-950" : "bg-white border border-white"
                  }`}>
                    {/* Inner progress */}
                    <div
                      className={`h-full rounded-full bg-linear-to-r ${bar.color} transition-all duration-1000 ease-out`}
                      style={{ width: `${bar.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Design reference quote badge */}
            <div className={`mt-2 p-5 rounded-[1.5rem] border text-center ${
              darkMode ? "bg-linear-to-r from-purple-900/15 to-pink-900/10 border-purple-950" : "bg-white/40 border-white/50"
            }`}>
              <div className="flex justify-center mb-2">
                <ShieldCheck className="w-6 h-6 text-[#FF9B71]" />
              </div>
              <p className={`text-xs font-serif leading-relaxed font-semibold ${darkMode ? "text-purple-200/90" : "text-[#4A3B52]"}`}>
                Committed to delivering robust code structures, industry best practices, secure routing architectures, and pixel-perfect responsive layouts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
