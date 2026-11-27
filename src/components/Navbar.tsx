import React, { useState, useEffect } from "react";
import { Sun, Moon, Database, Menu, X, Layers, FileDown } from "lucide-react";
import { ResumeConfig } from "../types";

interface NavbarProps {
  resumeConfig: ResumeConfig | null;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  showAdmin: boolean;
  setShowAdmin: (val: boolean) => void;
  onHireMeClick: () => void;
  onBookingClick: () => void;
}

export default function Navbar({ resumeConfig, darkMode, setDarkMode, showAdmin, setShowAdmin, onHireMeClick, onBookingClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menuItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Motion Showcase", href: "#motion" },
    { label: "Stats", href: "#stats" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? darkMode
            ? "py-3 bg-indigo-950/80 border-b border-white/5 backdrop-blur-md"
            : "py-3 bg-[#FAF7FF]/80 border-b border-[#E0D7FF]/60 backdrop-blur-md"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo brand */}
        <a href="#home" className="flex items-center gap-1 group text-2xl font-black tracking-tighter">
          <span className={darkMode ? "text-purple-200" : "text-[#7C5D99]"}>Rai</span>
          <span className="text-[#FF9B71] font-black">.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`font-sans tracking-wide text-sm font-medium transition-all duration-200 ${
                darkMode 
                  ? "text-purple-200/80 hover:text-[#FF9B71]" 
                  : "text-[#6B5A78] hover:text-[#7C5D99] hover:scale-105"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Schedule Meeting / Book call */}
          <button
            onClick={onBookingClick}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all border duration-300 cursor-pointer ${
              darkMode
                ? "bg-slate-900 border-purple-800/40 text-purple-300 hover:bg-purple-900/30"
                : "bg-purple-50/60 border-purple-100 text-[#7C5D99] hover:bg-purple-100/40"
            }`}
          >
            <span>Schedule Meeting</span>
          </button>

          {/* Hire Me CTA Button */}
          <button
            onClick={onHireMeClick}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold tracking-wide transition-all duration-300 cursor-pointer bg-linear-to-r from-purple-500 via-pink-500 to-amber-500 hover:opacity-90 text-white shadow-lg shadow-purple-500/10 hover:scale-105"
          >
            <Sun className="w-3.5 h-3.5 text-amber-200 animate-spin" style={{ animationDuration: '6s' }} />
            <span>Hire Me</span>
          </button>

          {resumeConfig?.resumeUrl && (
            <a
              href={resumeConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all border duration-300 cursor-pointer ${
                darkMode
                  ? "bg-purple-950/20 border-purple-800/30 text-purple-300 hover:bg-purple-900/40 hover:text-white"
                  : "bg-[#E0D7FF]/35 border-[#E0D7FF] text-[#7C5D99] hover:bg-white"
              }`}
            >
              <FileDown className="w-3.5 h-3.5 text-pink-400" />
              <span>Resume</span>
            </a>
          )}

          {/* Admin Database View Switcher */}
          <button
            id="nav-btn-admin"
            onClick={() => setShowAdmin(!showAdmin)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all border duration-300 cursor-pointer ${
              showAdmin
                ? "bg-[#7C5D99] text-white border-transparent shadow-md shadow-purple-200/40"
                : darkMode
                ? "bg-purple-950/40 border-purple-800/40 text-purple-200 hover:bg-purple-900/60"
                : "bg-white/50 border-[#E0D7FF] text-[#7C5D99] hover:bg-white/80"
            }`}
          >
            <Database className="w-3.5 h-3.5 text-[#FF9B71]" />
            {showAdmin ? "Live Portfolio" : "CMS Database"}
          </button>

          {/* Theme Switcher Button */}
          <button
            id="nav-btn-theme"
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full transition-all duration-300 cursor-pointer ${
              darkMode
                ? "bg-slate-900 border border-purple-950 text-amber-300 hover:bg-slate-800"
                : "bg-[#E0D7FF] border border-[#FFD6E8] text-[#7C5D99] hover:bg-white"
            }`}
            aria-label="Toggle Theme"
          >
            {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-1.5 rounded-full ${
              darkMode ? "bg-slate-900 text-amber-300" : "bg-pink-50 text-purple-700"
            }`}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg ${darkMode ? "text-purple-200" : "text-slate-700"}`}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div
          className={`lg:hidden w-full absolute left-0 top-full px-6 py-6 flex flex-col gap-4 shadow-xl border-t ${
            darkMode
              ? "bg-slate-950/95 border-purple-950/80 text-white"
              : "bg-white/95 border-purple-100/60 text-slate-800"
          }`}
        >
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold tracking-wide py-1"
            >
              {item.label}
            </a>
          ))}
          <div className="h-px bg-purple-100/20 my-2" />
          <button
            onClick={() => {
              onHireMeClick();
              setMobileMenuOpen(false);
            }}
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-sm font-extrabold bg-linear-to-r from-purple-500 via-pink-500 to-amber-500 text-white border-transparent"
          >
            <span>Hire Me Inquiry</span>
          </button>
          <button
            onClick={() => {
              onBookingClick();
              setMobileMenuOpen(false);
            }}
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border text-sm font-semibold bg-slate-900 border-purple-800/40 text-purple-300"
          >
            <span>Schedule Meeting</span>
          </button>
          {resumeConfig?.resumeUrl && (
            <a
              href={resumeConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border text-sm font-semibold tracking-wide bg-linear-to-r from-purple-900 to-slate-900 text-purple-200 border-purple-800/40"
            >
              <FileDown className="w-4 h-4 text-pink-500" />
              <span>Download Resume</span>
            </a>
          )}
          <button
            onClick={() => {
              setShowAdmin(!showAdmin);
              setMobileMenuOpen(false);
            }}
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg border text-sm font-semibold tracking-wide bg-linear-to-r from-purple-500 to-pink-500 text-white border-transparent"
          >
            <Database className="w-4 h-4" />
            {showAdmin ? "Return to Live Portfolio" : "Backend Database Panel"}
          </button>
        </div>
      )}
    </nav>
  );
}
