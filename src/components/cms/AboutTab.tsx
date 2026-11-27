import React, { useState } from "react";
import { AboutConfig } from "../../types";
import { Save, User, Mail, Phone, Calendar, Sparkles, Globe, Linkedin, Github, Instagram, Youtube } from "lucide-react";

interface AboutTabProps {
  aboutConfig: AboutConfig | null;
  adminDarkMode: boolean;
  onSaveAbout: (cfg: AboutConfig) => void;
}

export default function AboutTab({
  aboutConfig,
  adminDarkMode,
  onSaveAbout
}: AboutTabProps) {
  const [heroTitle, setHeroTitle] = useState(aboutConfig?.heroTitle || "Full Stack Developer");
  const [heroSubtitle, setHeroSubtitle] = useState(aboutConfig?.heroSubtitle || "& Graphic Designer");
  const [aboutDescription, setAboutDescription] = useState(
    aboutConfig?.aboutDescription || 
    "Full Stack Developer & Graphic Designer specializing in scalable MERN applications, responsive user interfaces, RESTful APIs, and modern digital experiences."
  );
  const [experienceYears, setExperienceYears] = useState(aboutConfig?.experienceYears || "5+");
  const [availability, setAvailability] = useState(aboutConfig?.availability || "Available for select freelance roles");
  const [contactEmail, setContactEmail] = useState(aboutConfig?.contactEmail || aboutConfig?.email || "er.manshirai@gmail.com");
  const [contactPhone, setContactPhone] = useState(aboutConfig?.contactPhone || aboutConfig?.phone || "");
  
  // Socials
  const [linkedin, setLinkedin] = useState(aboutConfig?.linkedin || "https://www.linkedin.com/in/manshi-rai09/");
  const [behance, setBehance] = useState(aboutConfig?.behance || "https://www.behance.net/raisahab6");
  const [instagram, setInstagram] = useState(aboutConfig?.instagram || "https://www.instagram.com/rai_developer09");
  const [youtube, setYoutube] = useState(aboutConfig?.youtube || "https://youtube.com/@rai_developer09");
  const [github, setGithub] = useState(aboutConfig?.github || "https://github.com/manshirai09");
  const [leetcode, setLeetcode] = useState(aboutConfig?.leetcode || "https://leetcode.com/u/rai_s90/");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: AboutConfig = {
      heroTitle,
      heroSubtitle,
      aboutDescription,
      experienceYears,
      availability,
      contactEmail,
      contactPhone,
      email: contactEmail,
      phone: contactPhone,
      linkedin: linkedin || undefined,
      behance: behance || undefined,
      instagram: instagram || undefined,
      youtube: youtube || undefined,
      github: github || undefined,
      leetcode: leetcode || undefined
    };

    onSaveAbout(payload);
    alert("About & Bio configurations saved live in Firestore!");
  };

  return (
    <div className={`p-6 sm:p-8 rounded-[2rem] border ${
      adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-md shadow-purple-100/10"
    }`}>
      <div className="mb-6 pb-4 border-b border-purple-100/10">
        <h3 className={`font-sans text-xl font-extrabold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
          👤 About &amp; Bio Information Manager
        </h3>
        <p className={`text-[11px] ${adminDarkMode ? "text-purple-300/50" : "text-[#6B5A78]"}`}>
          Modify landing page titles, introduction statements, availability notifications, contact coordinates, and social networking handles.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Hero Title */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              Hero Display Title
            </label>
            <input
              type="text"
              required
              placeholder="Full Stack Developer"
              value={heroTitle}
              onChange={(e) => setHeroTitle(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          {/* Hero Subtitle */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              Hero Gradient Subtitle Accent
            </label>
            <input
              type="text"
              required
              placeholder="& Graphic Designer"
              value={heroSubtitle}
              onChange={(e) => setHeroSubtitle(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          {/* Experience Years */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              Experience Years
            </label>
            <input
              type="text"
              required
              placeholder="e.g. 5+ Years"
              value={experienceYears}
              onChange={(e) => setExperienceYears(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          {/* Availability */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              Availability Statement
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Available for full-time employment"
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          {/* Introduction Paragraph */}
          <div className="md:col-span-2">
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              Hero Introduction Description (Markdown compatible)
            </label>
            <textarea
              required
              rows={3}
              placeholder="Describe your design and programming focus briefly..."
              value={aboutDescription}
              onChange={(e) => setAboutDescription(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          {/* Contact Email */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              Primary Contact Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-purple-400" />
              <input
                type="email"
                required
                placeholder="er.manshirai@gmail.com"
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                }`}
              />
            </div>
          </div>

          {/* Contact Phone */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              Contact Phone (Optional)
            </label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-3 w-4 h-4 text-purple-400" />
              <input
                type="tel"
                placeholder="+91-XXXX-XXXXXX"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                }`}
              />
            </div>
          </div>

          {/* Separator / Title */}
          <div className="md:col-span-2 mt-4 pb-2 border-b border-purple-100/10">
            <span className="text-[10px] uppercase font-black tracking-widest text-[#FF9B71]">
              Social Networks Panels
            </span>
          </div>

          {/* LinkedIn */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              LinkedIn Profile Link
            </label>
            <input
              type="url"
              placeholder="https://www.linkedin.com/in/..."
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          {/* GitHub */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              GitHub Profile Link
            </label>
            <input
              type="url"
              placeholder="https://github.com/..."
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          {/* Behance */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              Behance Portfolio Link
            </label>
            <input
              type="url"
              placeholder="https://www.behance.net/..."
              value={behance}
              onChange={(e) => setBehance(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          {/* LeetCode */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              LeetCode Profile Link
            </label>
            <input
              type="url"
              placeholder="https://leetcode.com/u/..."
              value={leetcode}
              onChange={(e) => setLeetcode(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          {/* Instagram */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              Instagram Profile Link
            </label>
            <input
              type="url"
              placeholder="https://www.instagram.com/..."
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          {/* YouTube */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              YouTube Channel Link
            </label>
            <input
              type="url"
              placeholder="https://youtube.com/@..."
              value={youtube}
              onChange={(e) => setYoutube(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-[#7C5D99] hover:bg-[#6b4d88] text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-md hover:scale-[1.01] active:scale-95 transition-all cursor-pointer"
        >
          <Save className="w-4 h-4 text-[#FF9B71] inline mr-1" />
          <span>Save Bio &amp; About Profiles</span>
        </button>
      </form>
    </div>
  );
}
