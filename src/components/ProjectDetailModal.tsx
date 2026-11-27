import React from "react";
import { Project } from "../types";
import { X, Globe, Github, Layers, Target, Terminal, CheckCircle2, AlertTriangle, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  darkMode: boolean;
}

export default function ProjectDetailModal({ project, onClose, darkMode }: ProjectDetailModalProps) {
  if (!project) return null;

  // Split string tags if they are mock values, or list them nicely
  const tagsToRender = project.tags || [];
  const features = project.featuresList || [];
  const techStack = project.techStack || tagsToRender;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop Blur Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md cursor-zoom-out"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className={`relative w-full max-w-4xl rounded-[2.5rem] shadow-2xl border overflow-hidden max-h-[90vh] flex flex-col z-10 ${
            darkMode ? "bg-[#0B0711] border-purple-950" : "bg-white border-purple-100"
          }`}
        >
          {/* Header Bar with Title and Close Button */}
          <div className="flex items-center justify-between p-6 sm:px-8 sm:py-6 border-b border-purple-100/10 shrink-0">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF9B71] block mb-1">
                {project.category} {project.projectType ? `• ${project.projectType}` : ""}
              </span>
              <h2 className={`font-sans text-xl sm:text-2xl font-black tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
                {project.title}
              </h2>
            </div>
            <button
              onClick={onClose}
              className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                darkMode 
                  ? "bg-purple-950/20 border-purple-900/40 text-purple-300 hover:bg-purple-950/50 hover:text-white" 
                  : "bg-purple-50 border-purple-100 text-[#7C5D99] hover:bg-purple-100"
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Scrollable Body Content */}
          <div className="overflow-y-auto p-6 sm:p-8 flex-1 space-y-8">
            {/* Project Hero Banner Image */}
            <div className="relative rounded-[2rem] overflow-hidden aspect-video border border-purple-150/10">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />
            </div>

            {/* Quick Summary Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Segment: Overview & Description */}
              <div className="lg:col-span-8 space-y-6">
                <div>
                  <h3 className={`font-sans text-sm font-extrabold uppercase tracking-wider mb-2.5 flex items-center gap-2 ${darkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
                    <BookOpen className="w-4 h-4 text-[#FF9B71]" />
                    <span>Project Overview</span>
                  </h3>
                  <p className={`text-xs leading-relaxed whitespace-pre-wrap ${darkMode ? "text-purple-200/70" : "text-slate-600"}`}>
                    {project.description}
                  </p>
                </div>

                {/* Problem Statement & Solution */}
                {project.problemStatement && (
                  <div className={`p-5 rounded-[1.5rem] border ${
                    darkMode ? "bg-red-500/5 border-red-500/10" : "bg-red-50/30 border-red-100"
                  }`}>
                    <h4 className="text-xs font-black uppercase tracking-wider text-red-400 flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4" />
                      <span>The Problem Statement</span>
                    </h4>
                    <p className={`text-xs leading-relaxed ${darkMode ? "text-purple-300/80" : "text-slate-600"}`}>
                      {project.problemStatement}
                    </p>
                  </div>
                )}

                {project.solutionDetails && (
                  <div className={`p-5 rounded-[1.5rem] border ${
                    darkMode ? "bg-emerald-500/5 border-emerald-500/10" : "bg-emerald-50/30 border-emerald-100"
                  }`}>
                    <h4 className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>The Crafted Solution</span>
                    </h4>
                    <p className={`text-xs leading-relaxed ${darkMode ? "text-purple-300/80" : "text-slate-600"}`}>
                      {project.solutionDetails}
                    </p>
                  </div>
                )}
              </div>

              {/* Right Segment: Sidebar Information */}
              <div className="lg:col-span-4 space-y-6">
                {/* Tech Stack Frame */}
                <div className={`p-6 rounded-[2rem] border ${
                  darkMode ? "bg-purple-950/15 border-purple-900/15" : "bg-purple-50/40 border-purple-100/60"
                }`}>
                  <h4 className={`text-xs font-black uppercase tracking-wider mb-4 flex items-center gap-2 ${darkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
                    <Layers className="w-4 h-4 text-purple-400" />
                    <span>Technologies</span>
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className={`text-[10px] font-mono font-medium px-2.5 py-1 rounded-lg ${
                          darkMode 
                            ? "bg-purple-950/40 text-purple-300 border border-purple-900/40" 
                            : "bg-white text-[#7C5D99] border border-purple-100/50"
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* External Connections / URLs */}
                <div className="flex flex-col gap-3">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-3 px-4 rounded-2xl bg-[#FF9B71] text-white hover:bg-[#ff8a5c] transition-all font-bold text-xs flex items-center justify-center gap-2"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Launch Live Demo</span>
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3 px-4 rounded-2xl border transition-all font-bold text-xs flex items-center justify-center gap-2 ${
                        darkMode 
                          ? "bg-slate-900 border-purple-950 hover:bg-slate-800 text-purple-200" 
                          : "bg-white border-purple-100 hover:bg-purple-50 text-[#7C5D99]"
                      }`}
                    >
                      <Github className="w-4 h-4" />
                      <span>Explore Repository</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Optional Features List */}
            {features && features.length > 0 && (
              <div className="border-t border-purple-100/5 dark:border-purple-950/10 pt-6">
                <h3 className={`font-sans text-sm font-extrabold uppercase tracking-wider mb-4 flex items-center gap-2 ${darkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
                  <Terminal className="w-4 h-4 text-[#FF9B71]" />
                  <span>Key Features &amp; Modules</span>
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {features.map((feat, idx) => (
                    <li
                      key={idx}
                      className={`p-3.5 rounded-xl border flex items-start gap-3 text-xs leading-relaxed ${
                        darkMode ? "bg-slate-950/40 border-purple-950" : "bg-purple-50/10 border-purple-100/50"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span className={darkMode ? "text-purple-300" : "text-slate-600"}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Optional Challenges Statement */}
            {project.challenges && (
              <div className="border-t border-purple-100/5 dark:border-purple-950/10 pt-6">
                <h3 className={`font-sans text-sm font-extrabold uppercase tracking-wider mb-3 flex items-center gap-2 ${darkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <span>Challenges &amp; Engineering Solutions</span>
                </h3>
                <p className={`text-xs leading-relaxed whitespace-pre-wrap ${darkMode ? "text-purple-300/70" : "text-slate-600"}`}>
                  {project.challenges}
                </p>
              </div>
            )}

            {/* Optional Case Study Support Block */}
            {(project.objective || project.myRole || project.process || project.result) && (
              <div className="border-t border-purple-100/5 dark:border-purple-950/10 pt-8 space-y-6">
                <h3 className={`font-sans text-base font-black tracking-tight flex items-center gap-2 ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                  <Target className="w-5 h-5 text-pink-400 animate-pulse-subtle" />
                  <span>Detailed Design Case Study</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {project.objective && (
                    <div className={`p-5 rounded-[1.5rem] border ${
                      darkMode ? "bg-purple-950/10 border-purple-900/10" : "bg-purple-50/20 border-purple-100"
                    }`}>
                      <h4 className="text-xs font-black uppercase tracking-wider text-[#FF9B71] mb-2">Project Objective</h4>
                      <p className={`text-xs leading-relaxed ${darkMode ? "text-purple-300/60" : "text-slate-600"}`}>{project.objective}</p>
                    </div>
                  )}

                  {project.myRole && (
                    <div className={`p-5 rounded-[1.5rem] border ${
                      darkMode ? "bg-purple-950/10 border-purple-900/10" : "bg-purple-50/20 border-purple-100"
                    }`}>
                      <h4 className="text-xs font-black uppercase tracking-wider text-purple-400 mb-2">My Deployment Role</h4>
                      <p className={`text-xs leading-relaxed ${darkMode ? "text-purple-300/60" : "text-slate-600"}`}>{project.myRole}</p>
                    </div>
                  )}

                  {project.process && (
                    <div className={`p-5 rounded-[1.5rem] border sm:col-span-2 ${
                      darkMode ? "bg-purple-950/10 border-purple-900/10" : "bg-purple-50/20 border-purple-100"
                    }`}>
                      <h4 className="text-xs font-black uppercase tracking-wider text-pink-400 mb-2">Development &amp; Design Process</h4>
                      <p className={`text-xs leading-relaxed whitespace-pre-wrap ${darkMode ? "text-purple-300/60" : "text-slate-600"}`}>{project.process}</p>
                    </div>
                  )}

                  {project.result && (
                    <div className={`p-5 rounded-[1.5rem] border sm:col-span-2 ${
                      darkMode ? "bg-emerald-500/5 border-emerald-500/10" : "bg-emerald-50/10 border-emerald-100"
                    }`}>
                      <h4 className="text-xs font-black uppercase tracking-wider text-emerald-400 mb-2">Business / Technical Result</h4>
                      <p className={`text-xs leading-relaxed whitespace-pre-wrap ${darkMode ? "text-purple-300/60" : "text-slate-600"}`}>{project.result}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
