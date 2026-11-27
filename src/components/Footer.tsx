import React from "react";
import { Sparkles, Heart, Linkedin, Instagram, Youtube, Github, Mail } from "lucide-react";
import { AboutConfig } from "../types";

interface FooterProps {
  aboutConfig: AboutConfig | null;
  darkMode: boolean;
}

export default function Footer({ aboutConfig, darkMode }: FooterProps) {
  return (
    <footer
      id="footer"
      className={`py-12 border-t transition-all duration-300 ${
        darkMode ? "bg-slate-950 border-white/5" : "bg-white border-purple-100/40"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left tagline & copyright */}
        <div className="text-center md:text-left">
          <span className={`font-sans text-base font-extrabold tracking-tight block ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
            {aboutConfig?.name || "Manshi Rai"}
          </span>
          <span className={`text-[10px] tracking-wider uppercase font-extrabold block mt-1 ${darkMode ? "text-purple-300/40" : "text-[#7C5D99]"}`}>
            I design ideas that connect.
          </span>
          <span className={`block mt-3 text-[11px] font-sans ${darkMode ? "text-purple-300/30" : "text-[#6B5A78]/60"}`}>
            © {new Date().getFullYear()} {aboutConfig?.name || "Manshi Rai"}. All rights reserved.
          </span>
        </div>

        {/* Center note */}
        <div className="flex flex-col items-center gap-1.5 text-xs text-center">
          <div className="flex items-center gap-1">
            <span className={darkMode ? "text-purple-300/50" : "text-[#6B5A78]"}>Designed with</span>
            <Heart className="w-3.5 h-3.5 text-pink-500 fill-current animate-pulse-subtle" />
            <span className={darkMode ? "text-purple-300/50" : "text-[#6B5A78]"}>&amp; full backend DB persistency.</span>
          </div>
        </div>

        {/* Right: Social Media Quick Links */}
        <div className="flex flex-col items-center md:items-end gap-3.5">
          <span className={`text-[9px] font-bold tracking-widest uppercase ${darkMode ? "text-purple-300/40" : "text-[#7C5D99]"}`}>
            FIND ME ELSEWHERE
          </span>
          <div className="flex gap-2.5">
            {[
              { icon: <Linkedin className="w-3.5 h-3.5" />, href: aboutConfig?.socials?.linkedin || "https://www.linkedin.com/in/manshi-rai09/", label: "LinkedIn" },
              { 
                icon: (
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M8.228 15.01c.49 0 .855-.094 1.097-.281.24-.188.362-.489.362-.904 0-.38-.114-.66-.341-.838-.228-.178-.58-.267-1.058-.267H5.663v2.29H8.23zm-.233-4.112c.384 0 .685-.081.905-.244.22-.164.331-.416.331-.756 0-.335-.111-.571-.332-.705-.221-.135-.55-.202-.988-.202H5.663v1.907H7.995zM4 3h5.185c1.192 0 2.115.263 2.766.79.651.526.977 1.258.977 2.193 0 .692-.191 1.272-.573 1.74-.383.468-.908.795-1.576.982.842.192 1.487.587 1.936 1.185.45.597.674 1.353.674 2.268 0 1.077-.354 1.937-1.062 2.581C11.699 15.657 10.662 16 9.28 16H4V3zm15.402 6.78c.451 0 .848.077 1.19.231.343.154.622.378.837.673.215.295.367.653.456 1.073.09.421.127.893.111 1.417h-4.908c.026.541.173.961.442 1.261.269.3.655.45 1.157.45.385 0 .7-.063.948-.189.247-.126.471-.341.67-.645l1.047.669c-.332.533-.768.941-1.306 1.222C19.37 16.142 18.665 16.275 17.8 16.275c-.808 0-1.503-.153-2.083-.459-.58-.306-1.046-.732-1.398-1.278-.352-.546-.612-1.188-.781-1.927-.168-.738-.252-1.528-.252-2.371 0-.87.09-1.666.271-2.389.181-.722.457-1.328.828-1.817.371-.489.835-.858 1.39-1.107.556-.25 1.205-.374 1.947-.374.717 0 1.341.118 1.872.353.531.235.973.567 1.326.996.353.429.615.938.786 1.528.17.59.242 1.229.215 1.916H15.69c.007-.492.13-.88.371-1.164.24-.284.593-.426 1.057-.426zm-.124-2.146c-.366 0-.663.11-.893.331-.23.22-.38.544-.45.972h2.646c-.015-.436-.128-.767-.341-.993-.213-.226-.532-.34-.962-.34z M14 5h7v1h-7V5z" />
                  </svg>
                ), 
                href: aboutConfig?.socials?.behance || "https://www.behance.net/raisahab6", 
                label: "Behance" 
              },
              { icon: <Instagram className="w-3.5 h-3.5" />, href: aboutConfig?.socials?.instagram || "https://www.instagram.com/rai_developer09?igsh=MTQ3dnIwcjFmeno1MA==", label: "Instagram" },
              { icon: <Github className="w-3.5 h-3.5" />, href: aboutConfig?.socials?.github || "https://github.com/manshirai09", label: "GitHub" },
              { icon: <Mail className="w-3.5 h-3.5" />, href: `mailto:${aboutConfig?.email || "er.manshirai@gmail.com"}`, label: "Email" },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                title={social.label}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                  darkMode
                    ? "bg-slate-900 border border-purple-950/40 text-purple-300/80 hover:bg-[#7C5D99] hover:text-white hover:scale-110"
                    : "bg-[#E0D7FF]/30 border border-[#E0D7FF]/60 text-[#7C5D99] hover:bg-[#7C5D99] hover:text-white hover:scale-110 hover:shadow-xs"
                }`}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
