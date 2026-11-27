import React, { useState } from "react";
import { Video } from "../types";
import { Play, Terminal, X, Code2 } from "lucide-react";

interface MotionShowcaseProps {
  videos: Video[];
  darkMode: boolean;
  onAddVideo?: (video: { title: string; url: string; duration: string; thumbnail: string }) => void;
  onDeleteVideo?: (id: string) => void;
}

export default function MotionShowcase({ videos, darkMode }: MotionShowcaseProps) {
  const [activeVideo, setActiveVideo] = useState<Video | null>(null);

  // Fallback descriptive cards in case the user's live database contains older video titles or is empty
  const devHighlights = [
    {
      title: "Featured Full Stack Projects",
      desc: "Complete walkthrough of end-to-end MERN stack solutions. See how state management and robust routing power seamless user workflows."
    },
    {
      title: "API Integrations & JWT Auth",
      desc: "Deep dive into secure API designs, custom token architectures, and responsive database synchronization patterns."
    },
    {
      title: "Admin Dashboards & CMS",
      desc: "Interactive demonstrations of administrative database controls, live collection monitors, and visual metric systems."
    }
  ];

  return (
    <section id="motion" className="py-24 relative overflow-hidden bg-[#E0D7FF]/8 dark:bg-indigo-950/20">
      <div className="absolute top-[30%] left-[-15%] w-96 h-96 rounded-full bg-linear-to-tr from-[#E0D7FF]/30 to-[#FFD6E8]/10 blur-3xl animate-float-slow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
          <div className="text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest block mb-3 text-[#FF9B71]">
              Technical Showcase
            </span>
            <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight mb-2 ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
              System Demos &amp; Applications
            </h2>
            <p className={`text-sm ${darkMode ? "text-purple-300/60" : "text-slate-500"}`}>
              Exploring MERN architectures, secure API integrations, and robust administrative dashboards.
            </p>
          </div>
        </div>

        {/* Dynamic Video Demos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {videos.map((video) => (
            <div
              key={video.id}
              className={`group flex flex-col rounded-[2rem] overflow-hidden border transition-all duration-300 relative ${
                darkMode ? "bg-slate-900/60 border-purple-950/80" : "bg-white/40 border-white/50 hover:bg-white shadow-md shadow-purple-100/30 border-4 border-white"
              } hover:-translate-y-1.5`}
            >
              {/* Thumbnail Area */}
              <div className="relative h-[220px] w-full overflow-hidden bg-slate-950">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-85 group-hover:opacity-95"
                  referrerPolicy="no-referrer"
                />

                {/* Dark overlay showing play button */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <button
                    id={`video-play-${video.id}`}
                    onClick={() => setActiveVideo(video)}
                    className="w-16 h-16 rounded-full bg-white/95 text-[#7C5D99] flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:bg-[#7C5D99] group-hover:text-white transition-all duration-300 cursor-pointer"
                  >
                    <Play className="w-5 h-5 fill-current ml-1" />
                  </button>
                </div>

                {/* Duration Label */}
                <span className="absolute bottom-3 right-3 text-[10px] font-bold tracking-wider px-2 py-1 rounded bg-black/75 text-white">
                  {video.duration}
                </span>
              </div>

              {/* Title Description */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div className="flex items-start gap-2.5 mb-2">
                  <Terminal className={`w-4 h-4 mt-1 shrink-0 ${darkMode ? "text-purple-400" : "text-[#7C5D99]"}`} />
                  <h3 className={`font-sans text-base font-bold tracking-tight line-clamp-2 ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                    {video.title}
                  </h3>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <span className={`text-[10px] uppercase font-bold tracking-widest ${
                    darkMode ? "text-purple-300/50" : "text-[#7C5D99]/50"
                  }`}>
                    {video.isCustom ? "Developer Demo" : "Core System Tour"}
                  </span>
                  <button
                    onClick={() => setActiveVideo(video)}
                    className={`text-xs font-bold hover:underline cursor-pointer ${
                      darkMode ? "text-[#FF9B71]" : "text-[#7C5D99]"
                    }`}
                  >
                    Watch Demo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {devHighlights.map((hl, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border transition-all duration-300 ${
                darkMode
                  ? "bg-purple-950/20 border-purple-900/20 hover:bg-purple-950/30"
                  : "bg-white/50 border-white/80 hover:shadow-lg shadow-purple-100/20"
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <Code2 className="w-4 h-4 text-[#FF9B71]" />
                <h4 className={`text-sm font-bold tracking-tight uppercase ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                  {hl.title}
                </h4>
              </div>
              <p className={`text-xs leading-relaxed ${darkMode ? "text-purple-300/60" : "text-slate-600"}`}>
                {hl.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Video Cinema Playback Player Modal */}
        {activeVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            <div className="w-full max-w-4xl rounded-2xl overflow-hidden relative border border-white/10 bg-slate-950">
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 text-white hover:bg-slate-800 border border-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative pt-[56.25%] w-full bg-slate-950">
                <video
                  src={activeVideo.url}
                  className="absolute inset-0 w-full h-full object-contain"
                  controls
                  autoPlay
                  loop
                />
              </div>

              <div className="p-6 bg-slate-900 text-white">
                <span className="text-xs uppercase tracking-wider font-extrabold text-pink-400">Technical Presentation Walkthrough</span>
                <h3 className="font-serif text-xl font-bold mt-1 text-purple-100">{activeVideo.title}</h3>
                <p className="text-slate-400 text-xs mt-1">Duration: {activeVideo.duration} • Cloud Hosted Demonstration File</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
