import React from "react";
import { Education } from "../types";
import { GraduationCap, Calendar, Award } from "lucide-react";

interface EducationSectionProps {
  education: Education[];
  darkMode: boolean;
}

export default function EducationSection({ education, darkMode }: EducationSectionProps) {
  // Sort by displayOrder
  const sortedEducation = [...education].sort((a, b) => a.displayOrder - b.displayOrder);

  const fallbackEducation: Education[] = [
    {
      id: "edu-fallback-1",
      institute: "Delhi Technological University",
      degree: "Bachelor of Technology",
      branch: "Computer Science & Engineering",
      startYear: "2021",
      endYear: "2025",
      grade: "9.1 CGPA",
      description: "Specialized in web architectures, database optimization, and secure systems. Conducted research on distributed databases and authored responsive visual applications.",
      displayOrder: 1
    },
    {
      id: "edu-fallback-2",
      institute: "St. Xavier's Senior Secondary School",
      degree: "All India Senior School Certificate Examination (AISSCE)",
      branch: "Science with Computer Science",
      startYear: "2019",
      endYear: "2021",
      grade: "96.4%",
      description: "Graduated with Honors in Computer Science and Mathematics. Awarded Academic Excellence Medal for securing the top rank in school.",
      displayOrder: 2
    }
  ];

  const listToRender = sortedEducation.length > 0 ? sortedEducation : fallbackEducation;

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      {/* Glow Backdrop */}
      <div className="absolute top-1/2 right-1/10 w-96 h-96 bg-pink-500/5 dark:bg-pink-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest block mb-3 text-[#FF9B71]">
            Academic Foundation
          </span>
          <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Education &amp; Qualifications
          </h2>
          <p className={`text-sm mt-4 max-w-lg mx-auto leading-relaxed ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
            A timeline of academic qualifications and academic milestones in computer science.
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="flex flex-col gap-6">
          {listToRender.map((edu) => (
            <div
              key={edu.id}
              className={`p-6 sm:p-8 rounded-[2rem] border transition-all duration-300 hover:translate-y-[-2px] ${
                darkMode
                  ? "bg-purple-950/15 border-purple-900/20 hover:bg-purple-950/25"
                  : "bg-white/40 backdrop-blur-md border-[#E0D7FF]/60 shadow-xs hover:shadow-md hover:bg-white"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 pb-4 border-b border-purple-100/5 dark:border-purple-950/20">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${
                    darkMode ? "bg-slate-900 border-purple-950" : "bg-purple-50 border-[#E0D7FF]"
                  }`}>
                    <GraduationCap className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <h3 className={`font-sans text-lg font-black tracking-tight ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                      {edu.degree}
                    </h3>
                    <p className={`text-xs font-bold ${darkMode ? "text-purple-400" : "text-[#7C5D99]"}`}>
                      {edu.institute}
                    </p>
                  </div>
                </div>

                {/* Duration Badge */}
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 bg-slate-100/50 dark:bg-purple-950/30 px-3.5 py-1 rounded-full border border-purple-100/5 dark:border-purple-950/10 self-start sm:self-auto font-mono">
                  <Calendar className="w-3.5 h-3.5 text-[#FF9B71]" />
                  <span>{edu.startYear} - {edu.endYear}</span>
                </div>
              </div>

              {/* Branch / Specialization & Optional Grade */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className={`text-xs font-bold px-3 py-1 rounded-lg ${
                  darkMode ? "bg-purple-950/30 text-purple-300 border border-purple-900/30" : "bg-purple-50 text-[#7C5D99]"
                }`}>
                  {edu.branch}
                </span>

                {edu.grade && (
                  <span className="text-xs font-bold font-mono px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" />
                    <span>{edu.grade}</span>
                  </span>
                )}
              </div>

              {/* Description */}
              <p className={`text-xs leading-relaxed whitespace-pre-wrap ${darkMode ? "text-purple-300/60" : "text-slate-500"}`}>
                {edu.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
