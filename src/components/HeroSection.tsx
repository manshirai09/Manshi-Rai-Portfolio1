import React, { useState, useEffect } from "react";
import { Sparkles, ArrowUpRight, Github, Instagram, Linkedin, MessageSquare, Youtube, Mail, FileDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ProfilePhoto from "./ProfilePhoto";

import { AboutConfig, ResumeConfig } from "../types";

interface HeroSectionProps {
  aboutConfig: AboutConfig | null;
  resumeConfig: ResumeConfig | null;
  darkMode: boolean;
  onViewWork: () => void;
  onLetTalk: () => void;
  onHireMeClick: () => void;
  onBookingClick: () => void;
}

export default function HeroSection({ aboutConfig, resumeConfig, darkMode, onViewWork, onLetTalk, onHireMeClick, onBookingClick }: HeroSectionProps) {
  const [videoError, setVideoError] = useState(false);
  const [currentKeywordIndex, setCurrentKeywordIndex] = useState(0);

  const keywords = [
    "UI/UX Design",
    "Graphic Design",
    "Frontend Development",
    "Backend Development"
  ];

  // Rotate specializations keywords loop
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentKeywordIndex((prev) => (prev + 1) % keywords.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // Pre-configured light/dark particle coordinates for gentle decoration
  const particleConfig = [
    { size: 6, x: 12, y: 15, duration: 14, delay: 0 },
    { size: 9, x: 78, y: 22, duration: 18, delay: 1.5 },
    { size: 5, x: 45, y: 80, duration: 12, delay: 3 },
    { size: 8, x: 88, y: 75, duration: 16, delay: 0.5 },
    { size: 11, x: 5, y: 62, duration: 20, delay: 2 },
    { size: 7, x: 34, y: 10, duration: 15, delay: 4 },
    { size: 6, x: 92, y: 40, duration: 13, delay: 1 },
    { size: 10, x: 22, y: 85, duration: 17, delay: 2.5 }
  ];

  // Container variants to cascade reveal animation to children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden"
    >
      {/* Interactive, dynamic floating ambient particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {particleConfig.map((p, i) => (
          <motion.div
            key={i}
            className={`absolute rounded-full blur-xs ${
              darkMode 
                ? "bg-gradient-to-r from-purple-500/25 to-pink-500/20" 
                : "bg-gradient-to-r from-[#7C5D99]/20 to-[#FF9B71]/15"
            }`}
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            animate={{
              y: ["0px", "-45px", "0px"],
              x: ["0px", "20px", "0px"],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Decorative gradients supporting deep visual depth */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-gradient-to-br from-[#E0D7FF] to-[#FFD6E8] rounded-full blur-[105px] opacity-65 dark:opacity-22 pointer-events-none" />
      <div className="absolute bottom-[-50px] right-[-50px] w-[450px] h-[450px] bg-gradient-to-tl from-[#FFE8D6] to-[#F3E5F5] rounded-full blur-[95px] opacity-55 dark:opacity-18 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10 w-full">
        
        {/* Left Column: Premium Text Area with Reveal Animations */}
        <motion.div 
          className="lg:col-span-12 xl:col-span-7 flex flex-col items-start text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Greeting badge */}
          <motion.div
            variants={itemVariants}
            className={`inline-flex items-center gap-2.5 px-4.5 py-2 rounded-full text-xs font-semibold tracking-wide mb-6 shadow-xs border relative overflow-hidden group select-none ${
              darkMode
                ? "bg-[#7C5D99]/20 border-purple-800/25 text-[#FF9B71]"
                : "bg-white/70 border-purple-100/80 text-[#7C5D99]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF9B71] animate-pulse" />
            <span>Hello, I'm {aboutConfig?.name || "Manshi"} 👋</span>
          </motion.div>

          {/* Primary High-Contrast Heading */}
          <motion.h1 
            variants={itemVariants}
            className="font-sans text-4xl sm:text-5.5xl md:text-6xl font-extrabold tracking-tight text-[#4A3B52] dark:text-purple-100 leading-[1.08] mb-4"
          >
            {aboutConfig?.heroTitle || "Full Stack Developer & Graphic Designer"}
          </motion.h1>

          {/* Specializations Carousel Switcher */}
          <motion.div 
            variants={itemVariants}
            className="h-10 relative overflow-hidden flex items-center mb-6"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={currentKeywordIndex}
                initial={{ y: 22, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -22, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="absolute font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-[#FF9B71] dark:text-orange-400 bg-linear-to-r from-[#FF9B71]/10 to-[#E879F9]/5 px-3 py-1 rounded-md border border-[#FF9B71]/10"
              >
                ✦ DESIGN &amp; CODE // {keywords[currentKeywordIndex]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {/* Clear, Professional Sub text */}
          <motion.p 
            variants={itemVariants}
            className={`font-sans text-base sm:text-lg max-w-xl leading-relaxed mb-10 ${
              darkMode ? "text-purple-100/60" : "text-[#6B5A78]"
            }`}
          >
            {aboutConfig?.heroDescription || "Full Stack Developer & Graphic Designer specializing in scalable MERN applications, responsive user interfaces, RESTful APIs, and modern digital experiences."}
          </motion.p>

          {/* Interactive CTA button board */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto flex-wrap"
          >
            <button
              id="hero-btn-hire"
              onClick={onHireMeClick}
              className="px-8 py-3.5 bg-linear-to-r from-purple-500 via-pink-500 to-amber-500 text-white rounded-full font-extrabold shadow-lg shadow-purple-500/25 hover:scale-105 hover:opacity-90 transition-all duration-300 text-center flex items-center justify-center gap-2 group cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-200 animate-pulse" />
              <span>Hire Me</span>
            </button>

            <button
              id="hero-btn-book"
              onClick={onBookingClick}
              className={`px-8 py-3.5 rounded-full text-sm font-semibold border cursor-pointer text-center flex items-center justify-center gap-2 transition-all duration-300 backdrop-blur-md ${
                darkMode
                  ? "bg-purple-950/40 border-purple-800/40 text-purple-200 hover:bg-purple-950/60"
                  : "bg-purple-50/70 border-purple-100 text-[#7C5D99] hover:bg-purple-100/40 shadow-xs"
              }`}
            >
              <span>Schedule Call</span>
            </button>

            <button
              id="hero-btn-work"
              onClick={onViewWork}
              className={`px-8 py-3.5 rounded-full text-sm font-semibold border cursor-pointer text-center flex items-center justify-center gap-2 transition-all duration-300 backdrop-blur-md ${
                darkMode
                  ? "bg-slate-900 border-purple-950 text-purple-300 hover:bg-slate-800"
                  : "bg-white/50 border-[#E0D7FF] text-[#7C5D99] hover:bg-white/80 shadow-xs"
              }`}
            >
              <span>View My Work</span>
              <ArrowUpRight className="w-4 h-4 text-pink-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </button>

            {resumeConfig?.resumeUrl && (
              <a
                href={resumeConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`px-8 py-3.5 rounded-full text-sm font-semibold border cursor-pointer text-center flex items-center justify-center gap-2 transition-all duration-300 backdrop-blur-md hover:scale-105 ${
                  darkMode
                    ? "bg-linear-to-r from-purple-950/40 to-pink-950/15 border-purple-800/30 text-purple-200 hover:bg-purple-950/60"
                    : "bg-[#E0D7FF]/30 border-[#E0D7FF]/60 text-[#7C5D99] hover:bg-white hover:border-[#7C5D99] shadow-xs"
                }`}
              >
                <FileDown className="w-4 h-4 text-pink-500" />
                <span>Resume</span>
              </a>
            )}
          </motion.div>

          {/* Social rails networking panel */}
          <motion.div 
            variants={itemVariants}
            className="mt-12 flex items-center gap-5"
          >
            <span className={`text-xs font-semibold uppercase tracking-widest ${darkMode ? "text-purple-300/40" : "text-purple-600/40"}`}>
              Connect:
            </span>
            <div className="flex gap-4">
              {[
                { icon: <Linkedin className="w-4 h-4" />, href: aboutConfig?.socials?.linkedin || "https://www.linkedin.com/in/manshi-rai09/", label: "LinkedIn" },
                { 
                  icon: (
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M8.228 15.01c.49 0 .855-.094 1.097-.281.24-.188.362-.489.362-.904 0-.38-.114-.66-.341-.838-.228-.178-.58-.267-1.058-.267H5.663v2.29H8.23zm-.233-4.112c.384 0 .685-.081.905-.244.22-.164.331-.416.331-.756 0-.335-.111-.571-.332-.705-.221-.135-.55-.202-.988-.202H5.663v1.907H7.995zM4 3h5.185c1.192 0 2.115.263 2.766.79.651.526.977 1.258.977 2.193 0 .692-.191 1.272-.573 1.74-.383.468-.908.795-1.576.982.842.192 1.487.587 1.936 1.185.45.597.674 1.353.674 2.268 0 1.077-.354 1.937-1.062 2.581C11.699 15.657 10.662 16 9.28 16H4V3zm15.402 6.78c.451 0 .848.077 1.19.231.343.154.622.378.837.673.215.295.367.653.456 1.073.09.421.127.893.111 1.417h-4.908c.026.541.173.961.442 1.261.269.3.655.45 1.157.45.385 0 .7-.063.948-.189.247-.126.471-.341.67-.645l1.047.669c-.332.533-.768.941-1.306 1.222C19.37 16.142 18.665 16.275 17.8 16.275c-.808 0-1.503-.153-2.083-.459-.58-.306-1.046-.732-1.398-1.278-.352-.546-.612-1.188-.781-1.927-.168-.738-.252-1.528-.252-2.371 0-.87.09-1.666.271-2.389.181-.722.457-1.328.828-1.817.371-.489.835-.858 1.39-1.107.556-.25 1.205-.374 1.947-.374.717 0 1.341.118 1.872.353.531.235.973.567 1.326.996.353.429.615.938.786 1.528.17.59.242 1.229.215 1.916H15.69c.007-.492.13-.88.371-1.164.24-.284.593-.426 1.057-.426zm-.124-2.146c-.366 0-.663.11-.893.331-.23.22-.38.544-.45.972h2.646c-.015-.436-.128-.767-.341-.993-.213-.226-.532-.34-.962-.34z M14 5h7v1h-7V5z" />
                    </svg>
                  ), 
                  href: aboutConfig?.socials?.behance || "https://www.behance.net/raisahab6", 
                  label: "Behance" 
                },
                { icon: <Instagram className="w-4 h-4" />, href: aboutConfig?.socials?.instagram || "https://www.instagram.com/rai_developer09?igsh=MTQ3dnIwcjFmeno1MA==", label: "Instagram" },
                { icon: <Github className="w-4 h-4" />, href: aboutConfig?.socials?.github || "https://github.com/manshirai09", label: "GitHub" },
                { icon: <Mail className="w-4 h-4" />, href: `mailto:${aboutConfig?.email || "er.manshirai@gmail.com"}`, label: "Email" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.label}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                    darkMode
                      ? "bg-slate-900 text-purple-300/80 border border-purple-950 hover:bg-[#7C5D99] hover:text-white hover:scale-110"
                      : "bg-[#E0D7FF]/30 text-[#7C5D99] border border-[#E0D7FF]/60 hover:bg-[#7C5D99] hover:text-white hover:scale-110 hover:shadow-md hover:shadow-purple-100"
                  }`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Holographic Avatar Console Frame */}
        <motion.div 
          className="lg:col-span-5 flex justify-center items-center relative h-[480px]"
          initial={{ opacity: 0, scale: 0.93 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          {/* Aesthetic rotating concentric orbit lines */}
          <div className="absolute w-[440px] h-[440px] border border-dashed border-[#7C5D99]/20 dark:border-purple-800/10 rounded-full animate-spin [animation-duration:90s] pointer-events-none select-none" />
          <div className="absolute w-[360px] h-[360px] border border-[#FFD6E8]/15 dark:border-pink-905/5 rounded-full animate-spin [animation-duration:60s] animation-reverse pointer-events-none select-none" />

          {/* Glowing colorful pastel pedestal light behind the console */}
          <div className="absolute w-[300px] h-[300px] rounded-full bg-gradient-to-tr from-[#E0D7FF]/40 via-[#FFD6E8]/30 to-[#FFE8D6]/45 dark:from-purple-900/35 dark:via-purple-800/15 dark:to-orange-950/15 blur-2xl animate-pulse-subtle pointer-events-none select-none" />

          {/* Premium Glassmorphic Console Terminal */}
          <div className={`relative w-[310px] h-[410px] sm:w-[345px] sm:h-[455px] rounded-[2.5rem] p-1.5 overflow-hidden shadow-2xl transition-all duration-500 hover:shadow-purple-300/30 dark:hover:shadow-purple-900/20 group animate-float border-3 flex items-center justify-center ${
            darkMode 
              ? "bg-slate-900/40 border-purple-950/80 backdrop-blur-md" 
              : "bg-white/40 border-white/60 shadow-purple-100/40 backdrop-blur-md"
          }`}>
            <div className="w-full h-full rounded-[2.2rem] overflow-hidden relative bg-slate-950/10 select-none">
              
              {/* Holographic scanner laser line sweep */}
              <div className="absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#E879F9] to-transparent top-0 animate-scanner z-20 opacity-40 pointer-events-none" />

              {/* Console system labels */}
              <div className="absolute top-4 left-5 z-30 flex gap-1.5 items-center pointer-events-none">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E879F9] shadow-xs" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF9B71]" />
                <span className="text-[9px] font-mono font-bold tracking-widest text-[#FF9B71]/90 ml-1.5 bg-slate-950/50 backdrop-blur-xs px-2 py-0.5 rounded-full border border-purple-900/20">
                  CORE_GUIDE_SYS // ON
                </span>
              </div>

              {/* Status beacon indicators */}
              <div className="absolute top-4 right-5 z-30 flex items-center pointer-events-none">
                <span className="flex h-2 w-2 relative mr-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[8px] font-mono font-extrabold tracking-widest text-slate-300 bg-slate-950/60 px-2 py-0.5 rounded-md border border-purple-900/20 uppercase">
                  hologram.live
                </span>
              </div>

              {/* Video Element playing upload_file_0.mp4 with fallback to detailed ProfilePhoto */}
              {!videoError ? (
                <video
                  src="/uploads/input_file_0.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-102 ${
                    darkMode ? "opacity-90 saturate-105 contrast-105" : "opacity-95"
                  }`}
                  onError={() => setVideoError(true)}
                />
              ) : (
                <div className="w-full h-full relative overflow-hidden flex items-center justify-center bg-slate-950">
                  <ProfilePhoto className="w-full h-full" />
                </div>
              )}

              {/* Dynamic glass dashboard overlay at the bottom or visual HUD bar */}
              <div className="absolute bottom-5 inset-x-5 z-30 p-4 rounded-2xl border border-purple-100/10 dark:border-purple-900/20 bg-slate-950/70 backdrop-blur-xs select-none">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span className="text-[8px] font-mono font-extrabold text-[#FF9B71] uppercase tracking-widest block mb-0.5">
                      ACTIVE PROJECT GUIDE
                    </span>
                    <span className="text-xs font-bold text-white block tracking-wide">
                      Interactive Live Loop
                    </span>
                  </div>
                  <div className="flex items-center gap-1 bg-purple-500/15 border border-purple-500/25 px-2.5 py-1 rounded-lg">
                    <span className="text-[8px] font-mono font-extrabold text-purple-200 tracking-wider">
                      AUTO // LOOP
                    </span>
                  </div>
                </div>
              </div>
              
            </div>
          </div>

          {/* Micro-Interaction futuristic tags floating orbiting near the avatar terminal */}
          <div className="absolute top-[8%] left-[-4%] z-30 bg-white/70 dark:bg-slate-950/80 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-purple-100 dark:border-purple-900 shadow-lg max-w-[130px] select-none animate-float pointer-events-none [animation-delay:1.5s]">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[9px] font-mono font-extrabold tracking-widest uppercase text-[#7C5D99] dark:text-purple-300">SYSTEMS</span>
            </div>
            <span className="text-[11px] font-bold text-[#4A3B52] dark:text-purple-100 leading-none">
              Node &amp; Express
            </span>
          </div>

          <div className="absolute bottom-[12%] right-[-10%] z-30 bg-white/70 dark:bg-slate-950/80 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-purple-100 dark:border-purple-900 shadow-lg max-w-[135px] select-none animate-float-reverse pointer-events-none [animation-delay:0.5s]">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2.5 h-2.5 rounded-full bg-[#E879F9] animate-ping" />
              <span className="text-[9px] font-mono font-extrabold tracking-widest uppercase dark:text-purple-300 text-[#7C5D99]">VISUALS</span>
            </div>
            <span className="text-[11px] font-bold text-[#4A3B52] dark:text-purple-100 leading-none">
              UI/UX Motion
            </span>
          </div>

          {/* Decorative Sparkles */}
          <div className="absolute top-[18%] right-[-2%] text-[#FF9B71] text-xl animate-bounce [animation-duration:2.5s] pointer-events-none select-none">✦</div>
          <div className="absolute bottom-[28%] left-[-5%] text-[#FFD6E8] text-lg animate-bounce [animation-duration:3.2s] pointer-events-none select-none">✦</div>
        </motion.div>

      </div>
    </section>
  );
}
