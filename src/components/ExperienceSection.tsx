import React from "react";
import { Experience } from "../types";
import { Briefcase, Calendar, MapPin, Sparkles } from "lucide-react";

interface ExperienceSectionProps {
  experiences: Experience[];
  darkMode: boolean;
}

export default function ExperienceSection({ experiences, darkMode }: ExperienceSectionProps) {
  // Sort experiences by displayOrder
  const sortedExperiences = [...experiences].sort((a, b) => a.displayOrder - b.displayOrder);

  // High-fidelity fallback experiences in case Firestore has none yet
  const fallbackExperiences: Experience[] = [
    {
      id: "fallback-1",
      companyName: "Pinnacle Software Labs",
      role: "Lead Full Stack Engineer",
      employmentType: "Full-Time",
      duration: "March 2025 - Present",
      location: "Bengaluru, India (Remote)",
      description: "Leading the development of highly scalable MERN stack web applications. Designed zero-trust Firebase Firestore databases, implemented serverless security structures, optimized client-side bundle load speeds by 40%, and coordinated modular REST API architectures.",
      skillsUsed: ["React", "TypeScript", "Node.js", "Express", "Firebase", "Tailwind CSS"],
      companyLogo: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&w=120&h=120&q=80",
      displayOrder: 1
    },
    {
      id: "fallback-2",
      companyName: "Creative Pixel Agency",
      role: "Senior Frontend & Brand Architect",
      employmentType: "Freelance",
      duration: "January 2024 - February 2025",
      location: "Mumbai, India",
      description: "Delivered customized high-performance single page applications for graphic design and administrative agencies. Designed complete responsive client portals in Figma, compiled strict CSS grid frameworks, and authored responsive animations with Framer Motion.",
      skillsUsed: ["React", "Figma", "UI/UX Prototyping", "Adobe Illustrator", "Motion Design"],
      companyLogo: "https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=120&h=120&q=80",
      displayOrder: 2
    },
    {
      id: "fallback-3",
      companyName: "Vortex Tech Solutions",
      role: "MERN Stack Developer Intern",
      employmentType: "Internship",
      duration: "June 2023 - December 2023",
      location: "Delhi, India (On-Site)",
      description: "Assisted in writing secure RESTful routes with Node/Express. Managed MongoDB cluster configurations, executed indexing schemes, integrated secure authentication processes (OAuth & JWT), and drafted test suites for client-facing components.",
      skillsUsed: ["MongoDB", "Express", "Node.js", "REST APIs", "JWT Security"],
      companyLogo: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=120&h=120&q=80",
      displayOrder: 3
    }
  ];

  const listToRender = sortedExperiences.length > 0 ? sortedExperiences : fallbackExperiences;

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      {/* Background radial overlays */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest block mb-3 text-[#FF9B71]">
            Career Path
          </span>
          <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Professional Experience Timeline
          </h2>
          <p className={`text-sm mt-4 max-w-lg mx-auto leading-relaxed ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
            A verified chronological map of my software engineering and visual design deployments.
          </p>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-purple-200/40 dark:border-purple-950/60 ml-4 sm:ml-32 pl-8 sm:pl-12 py-4 flex flex-col gap-12">
          {listToRender.map((exp, idx) => (
            <div key={exp.id} className="relative group">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[41px] sm:-left-[57px] top-6 w-5 h-5 rounded-full bg-[#FF9B71] border-4 border-slate-900 flex items-center justify-center transition-transform duration-300 group-hover:scale-125 z-10 shadow-lg shadow-[#FF9B71]/30">
                <div className="w-1 h-1 rounded-full bg-white" />
              </div>

              {/* Years/Duration Block for Left Side on Desktop */}
              <div className="hidden sm:block absolute -left-44 top-6 w-32 text-right">
                <span className="text-xs font-bold font-mono text-[#FF9B71] tracking-wide block">
                  {exp.duration}
                </span>
                <span className={`text-[10px] uppercase font-bold tracking-wider mt-1 block ${darkMode ? "text-purple-400" : "text-[#7C5D99]"}`}>
                  {exp.employmentType}
                </span>
              </div>

              {/* Timeline Card */}
              <div className={`p-6 sm:p-8 rounded-[2rem] border transition-all duration-300 hover:scale-[1.01] ${
                darkMode
                  ? "bg-purple-950/15 border-purple-900/20 hover:bg-purple-950/30"
                  : "bg-white/40 backdrop-blur-md border-[#E0D7FF]/60 shadow-xs hover:shadow-md hover:bg-white"
              }`}>
                {/* Mobile Duration Display */}
                <div className="sm:hidden flex flex-wrap gap-2 items-center mb-4 text-xs font-semibold">
                  <span className="text-[#FF9B71] font-mono">{exp.duration}</span>
                  <span className="text-slate-400">•</span>
                  <span className={`${darkMode ? "text-purple-300" : "text-[#7C5D99]"}`}>{exp.employmentType}</span>
                </div>

                <div className="flex flex-col sm:flex-row items-start justify-between gap-4 mb-4">
                  {/* Left Headings */}
                  <div className="flex items-center gap-4">
                    {exp.companyLogo ? (
                      <img
                        src={exp.companyLogo}
                        alt={`${exp.companyName} logo`}
                        className="w-12 h-12 rounded-xl object-cover border border-purple-100/10 shrink-0 shadow-xs"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${
                        darkMode ? "bg-slate-900 border-purple-950" : "bg-purple-50 border-[#E0D7FF]"
                      }`}>
                        <Briefcase className="w-5 h-5 text-purple-400" />
                      </div>
                    )}
                    <div>
                      <h3 className={`font-sans text-lg font-black tracking-tight ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                        {exp.role}
                      </h3>
                      <span className={`text-sm font-bold block ${darkMode ? "text-purple-400" : "text-[#7C5D99]"}`}>
                        {exp.companyName}
                      </span>
                    </div>
                  </div>

                  {/* Location Info */}
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 bg-slate-100/50 dark:bg-purple-950/30 px-3 py-1 rounded-full border border-purple-100/5 dark:border-purple-950/20 self-start sm:self-center">
                    <MapPin className="w-3.5 h-3.5 text-[#FF9B71]" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* Job Description */}
                <p className={`text-xs leading-relaxed mb-6 whitespace-pre-wrap ${darkMode ? "text-purple-300/70" : "text-slate-600"}`}>
                  {exp.description}
                </p>

                {/* Skills used tags */}
                {exp.skillsUsed && exp.skillsUsed.length > 0 && (
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider block mb-2.5 text-slate-400">
                      Skills &amp; Technologies Deployed:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.skillsUsed.map((sk, skIdx) => (
                        <span
                          key={skIdx}
                          className={`text-[9px] font-mono font-bold px-2.5 py-1 rounded-lg ${
                            darkMode 
                              ? "bg-purple-950/40 text-purple-300 border border-purple-900/40" 
                              : "bg-purple-50 text-[#7C5D99] border border-[#E0D7FF]/60"
                          }`}
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
