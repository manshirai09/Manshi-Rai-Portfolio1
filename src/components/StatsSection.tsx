import React from "react";
import { Stat } from "../types";
import { Award, Heart, Briefcase, Smile, Sparkles } from "lucide-react";

interface StatsSectionProps {
  stats: Stat[];
  darkMode: boolean;
}

export default function StatsSection({ stats, darkMode }: StatsSectionProps) {
  // Map icons dynamically to stat types
  const getStatIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Briefcase className="w-6 h-6 text-purple-400" />;
      case 1:
        return <Smile className="w-6 h-6 text-pink-400" />;
      case 2:
        return <Award className="w-6 h-6 text-amber-400" />;
      case 3:
        return <Heart className="w-6 h-6 text-rose-450" />;
      default:
        return <Sparkles className="w-6 h-6 text-purple-400" />;
    }
  };

  return (
    <section id="stats" className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* Dynamic Bento Box style layout of stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div
              key={stat.id || idx}
              className={`p-8 rounded-[2rem] border transition-all duration-300 transform hover:-translate-y-1.5 relative group overflow-hidden flex flex-col items-center text-center ${
                darkMode
                  ? "bg-slate-900/40 border-purple-950/80 hover:bg-slate-950/60"
                  : "bg-white/40 border-white/50 hover:bg-white shadow-md shadow-purple-100/30 border-4 border-white"
              }`}
            >
              {/* Floating gradient orb visible inside on hover */}
              <div className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full bg-[#FFD6E8]/20 dark:bg-purple-900/10 blur-xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

              {/* Icon Container */}
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${
                darkMode ? "bg-slate-950/80 border border-purple-900/40" : "bg-[#E0D7FF]/40 border border-[#E0D7FF]/60"
              }`}>
                {getStatIcon(idx)}
              </div>

              {/* Large numeric value */}
              <span className="font-sans text-4xl sm:text-5xl font-black block leading-none text-transparent bg-clip-text bg-linear-to-r from-[#7C5D99] via-pink-400 to-[#FF9B71] mb-2">
                {stat.value}
              </span>

              {/* Title Description */}
              <span className={`font-sans text-[10px] font-bold uppercase tracking-widest ${
                darkMode ? "text-purple-300/60" : "text-[#6B5A78]"
              }`}>
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
