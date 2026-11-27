import React from "react";
import { Testimonial } from "../types";
import { Star, Quote } from "lucide-react";

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  darkMode: boolean;
}

export default function TestimonialsSection({ testimonials, darkMode }: TestimonialsSectionProps) {
  // If testimonials are empty, we automatically hide the section as requested by the user
  if (!testimonials || testimonials.length === 0) {
    return null;
  }

  // Sort by display order
  const sorted = [...testimonials].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <section id="testimonials" className="py-24 relative overflow-hidden">
      {/* Glow Circles */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest block mb-3 text-[#FF9B71]">
            Recommendations
          </span>
          <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            What Clients &amp; Partners Say
          </h2>
          <p className={`text-sm mt-4 max-w-lg mx-auto leading-relaxed ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
            Bespoke feedback and recommendations from industry professionals and freelance project clients.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sorted.map((item) => (
            <div
              key={item.id}
              className={`p-8 rounded-[2rem] border relative flex flex-col justify-between transition-all duration-300 hover:scale-[1.01] ${
                darkMode
                  ? "bg-purple-950/15 border-purple-900/20 hover:bg-purple-950/25"
                  : "bg-white/40 backdrop-blur-md border-[#E0D7FF]/60 shadow-xs hover:shadow-md hover:bg-white"
              }`}
            >
              {/* Quote Mark */}
              <div className="absolute top-6 right-8 opacity-10 pointer-events-none">
                <Quote className={`w-12 h-12 ${darkMode ? "text-purple-300" : "text-[#7C5D99]"}`} />
              </div>

              <div>
                {/* Rating Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: 5 }).map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className={`w-4 h-4 ${
                        sIdx < item.rating 
                          ? "fill-[#FF9B71] text-[#FF9B71]" 
                          : "text-slate-300 dark:text-purple-950"
                      }`}
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className={`text-sm leading-relaxed mb-8 italic ${darkMode ? "text-purple-200/80" : "text-[#6B5A78]"}`}>
                  "{item.review}"
                </p>
              </div>

              {/* Client Info Block */}
              <div className="flex items-center gap-4 pt-6 border-t border-purple-100/5 dark:border-purple-950/10">
                {item.clientPhoto ? (
                  <img
                    src={item.clientPhoto}
                    alt={item.clientName}
                    className="w-11 h-11 rounded-full object-cover border-2 border-purple-400/20"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                    darkMode ? "bg-slate-900 text-purple-300" : "bg-[#E0D7FF]/40 text-[#7C5D99]"
                  }`}>
                    {item.clientName.substring(0, 2).toUpperCase()}
                  </div>
                )}
                <div>
                  <h4 className={`font-sans text-sm font-black tracking-tight ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                    {item.clientName}
                  </h4>
                  <p className="text-[11px] font-bold text-slate-400">
                    {item.position} <span className="text-[#FF9B71]">@</span> {item.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
