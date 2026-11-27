import React from "react";
import { 
  Code, Layers, Server, LayoutDashboard, Flame, Smartphone, Palette, Sparkles, ArrowRight 
} from "lucide-react";

interface ServicesSectionProps {
  darkMode: boolean;
}

export default function ServicesSection({ darkMode }: ServicesSectionProps) {
  const services = [
    {
      icon: <Code className="w-5 h-5 text-purple-500" />,
      title: "Full Stack Web Development",
      desc: "End-to-end, highly responsive web platforms engineered with custom user workflows, secure routing, and fluid layouts.",
      tech: ["React", "TypeScript", "Node.js", "Express", "Tailwind CSS"],
    },
    {
      icon: <Layers className="w-5 h-5 text-pink-500" />,
      title: "MERN Stack Applications",
      desc: "Robust single-page applications utilizing MongoDB, Express, React, and Node.js for scalable, real-time data flow.",
      tech: ["MongoDB", "Express", "React", "Node.js", "Redux Toolkit"],
    },
    {
      icon: <Server className="w-5 h-5 text-amber-500" />,
      title: "REST API Development",
      desc: "Secure, performant and thoroughly-documented backend endpoints with payload validation, JWT auth, and CORS headers.",
      tech: ["Node.js", "Express", "JWT", "REST", "Postman"],
    },
    {
      icon: <LayoutDashboard className="w-5 h-5 text-emerald-500" />,
      title: "Admin Dashboard Development",
      desc: "Comprehensive analytics desks containing live chart visualizations, rich table queries, and secure database read/writes.",
      tech: ["Recharts", "React", "Tailwind CSS", "Lucide Icons", "D3.js"],
    },
    {
      icon: <Flame className="w-5 h-5 text-orange-500" />,
      title: "Firebase Integration",
      desc: "Zero-trust serverless integrations including secure Firestore querying, real-time sync, and Google/Email auth services.",
      tech: ["Firebase Auth", "Firestore", "Storage", "Security Rules"],
    },
    {
      icon: <Smartphone className="w-5 h-5 text-sky-500" />,
      title: "UI/UX Design",
      desc: "Visualizing user-centered prototypes, wireframes, and layouts focusing on fluid visual rhythm and touch-target sizing.",
      tech: ["Figma", "Design Systems", "Prototyping", "User Research"],
    },
    {
      icon: <Palette className="w-5 h-5 text-indigo-500" />,
      title: "Graphic Design",
      desc: "Composing custom digital assets, vector layouts, banners, and marketing material with immaculate typography harmony.",
      tech: ["Adobe Illustrator", "Photoshop", "Vector Graphics", "Layouts"],
    },
    {
      icon: <Sparkles className="w-5 h-5 text-rose-500" />,
      title: "Brand Identity Design",
      desc: "Developing bespoke brand palettes, modern minimalist logo marks, and guidelines to establish a premium corporate tone.",
      tech: ["Typography Pairing", "Logo Marks", "Brand Guidelines", "Visual Style"],
    }
  ];

  const handleCTAClick = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Glow Backdrops */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-purple-500/10 dark:bg-purple-900/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-pink-500/10 dark:bg-pink-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest block mb-3 text-[#FF9B71]">
            Expert Services
          </span>
          <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Bespoke Engineering &amp; Creative Craft
          </h2>
          <p className={`text-sm mt-4 max-w-xl mx-auto leading-relaxed ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
            Bringing technical precision and aesthetic rigor to digital systems, from full-stack architectures to refined visual branding.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-[2rem] border flex flex-col justify-between transition-all duration-300 hover:translate-y-[-4px] group ${
                darkMode
                  ? "bg-purple-950/20 border-purple-900/20 hover:bg-purple-950/40 hover:border-purple-800/40"
                  : "bg-white/40 backdrop-blur-md border-[#E0D7FF]/55 shadow-xs hover:shadow-lg hover:shadow-purple-100/30 hover:bg-white"
              }`}
            >
              <div>
                {/* Header Icon */}
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 ${
                  darkMode ? "bg-slate-900 border border-purple-950/40" : "bg-[#E0D7FF]/40 border border-[#E0D7FF]/60"
                }`}>
                  {svc.icon}
                </div>

                {/* Service Title */}
                <h3 className={`font-sans text-lg font-bold mb-3 tracking-tight ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                  {svc.title}
                </h3>

                {/* Description */}
                <p className={`text-xs leading-relaxed mb-6 ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
                  {svc.desc}
                </p>
              </div>

              <div>
                {/* Technologies used */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {svc.tech.map((t, tIdx) => (
                    <span
                      key={tIdx}
                      className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-medium ${
                        darkMode 
                          ? "bg-purple-950/50 text-purple-300/80 border border-purple-900/30" 
                          : "bg-purple-50 text-[#7C5D99] border border-[#E0D7FF]/60"
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                <button
                  type="button"
                  onClick={handleCTAClick}
                  className="w-full py-2.5 rounded-xl border text-[11px] font-bold tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 group-hover:scale-[1.01]"
                  style={{
                    backgroundColor: darkMode ? "rgba(255,155,113,0.05)" : "rgba(124,93,153,0.05)",
                    borderColor: darkMode ? "rgba(255,155,113,0.15)" : "rgba(124,93,153,0.15)",
                    color: darkMode ? "#FF9B71" : "#7C5D99"
                  }}
                >
                  <span>Let's Work Together</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
