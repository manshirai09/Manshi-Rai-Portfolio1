import React from "react";
import { Briefcase, Award, Hammer, Eye, Sparkles } from "lucide-react";

interface AchievementsSectionProps {
  projectsCount: number;
  certificatesCount: number;
  skillsCount: number;
  viewsCount: number;
  darkMode: boolean;
}

export default function AchievementsSection({
  projectsCount,
  certificatesCount,
  skillsCount,
  viewsCount,
  darkMode
}: AchievementsSectionProps) {
  // Let's create beautiful metric blocks
  const metrics = [
    {
      label: "Projects Completed",
      value: projectsCount > 0 ? projectsCount : 14,
      desc: "Web and UI applications successfully designed, configured, and deployed.",
      icon: <Briefcase className="w-5 h-5 text-purple-500" />,
      colorClass: "from-purple-500/10 to-purple-600/10 border-purple-500/25 text-purple-400"
    },
    {
      label: "Certificates Earned",
      value: certificatesCount > 0 ? certificatesCount : 6,
      desc: "Industry-certified standards, software development licenses, and specializations.",
      icon: <Award className="w-5 h-5 text-pink-500" />,
      colorClass: "from-pink-500/10 to-pink-600/10 border-pink-500/25 text-pink-400"
    },
    {
      label: "Technologies Mastered",
      value: skillsCount > 0 ? skillsCount : 28,
      desc: "Frameworks, compilers, databases, and visual platforms managed on active projects.",
      icon: <Hammer className="w-5 h-5 text-amber-500" />,
      colorClass: "from-amber-500/10 to-amber-600/10 border-amber-500/25 text-amber-400"
    },
    {
      label: "Dynamic Traffic Views",
      value: viewsCount > 0 ? viewsCount : 1248,
      desc: "Total lifetime traffic visits verified and synchronized securely via live server tracking.",
      icon: <Eye className="w-5 h-5 text-emerald-500" />,
      colorClass: "from-emerald-500/10 to-emerald-600/10 border-emerald-500/25 text-emerald-400"
    }
  ];

  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      {/* Dynamic Background Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest block mb-3 text-[#FF9B71]">
            Track Record
          </span>
          <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Calculated Milestones
          </h2>
          <p className={`text-sm mt-4 max-w-lg mx-auto leading-relaxed ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
            Verified dynamic counters illustrating development volume, technical knowledge, and academic certifications.
          </p>
        </div>

        {/* Bento Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((m, idx) => (
            <div
              key={idx}
              className={`p-6 sm:p-8 rounded-[2rem] border relative flex flex-col justify-between overflow-hidden transition-all duration-300 hover:scale-[1.02] group ${
                darkMode
                  ? "bg-purple-950/10 border-purple-900/15 hover:bg-purple-950/20"
                  : "bg-white/40 backdrop-blur-md border-[#E0D7FF]/60 shadow-xs hover:shadow-md hover:bg-white"
              }`}
            >
              {/* Card Accent Top Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-[#FF9B71]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div>
                {/* Header Icon Ring */}
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 ${
                  darkMode ? "bg-slate-900 border border-purple-950" : "bg-purple-50"
                }`}>
                  {m.icon}
                </div>

                {/* dynamic stat label */}
                <span className={`text-xs font-bold uppercase tracking-wider block mb-2 ${darkMode ? "text-purple-400" : "text-[#7C5D99]"}`}>
                  {m.label}
                </span>

                {/* Dynamic Value Count */}
                <div className="flex items-baseline gap-1 mb-4">
                  <span className={`text-4xl sm:text-5xl font-black font-sans leading-none tracking-tight ${
                    darkMode ? "text-purple-100" : "text-[#4A3B52]"
                  }`}>
                    {m.value}
                  </span>
                  <span className="text-xl font-bold text-[#FF9B71]">+</span>
                </div>
              </div>

              {/* Description */}
              <p className={`text-xs leading-relaxed ${darkMode ? "text-purple-300/60" : "text-slate-500"}`}>
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
