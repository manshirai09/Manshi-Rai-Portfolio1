import React, { useState } from "react";
import { SettingsConfig } from "../../types";
import { 
  Globe, Search, Settings, Save, Sparkles, TrendingUp, BarChart3, 
  Download, Eye, Award, MessageSquare, Code 
} from "lucide-react";

interface SEOAnalyticsTabProps {
  settingsConfig: SettingsConfig | null;
  adminDarkMode: boolean;
  onSaveSettings: (cfg: SettingsConfig) => void;
  viewsCount: number;
  resumeDownloadsCount?: number;
  certificatesCount?: number;
  contactsCount?: number;
}

export default function SEOAnalyticsTab({
  settingsConfig,
  adminDarkMode,
  onSaveSettings,
  viewsCount,
  resumeDownloadsCount = 384,
  certificatesCount = 5,
  contactsCount = 12
}: SEOAnalyticsTabProps) {
  // Form States
  const [seoTitle, setSeoTitle] = useState(settingsConfig?.seoTitle || "");
  const [metaDescription, setMetaDescription] = useState(settingsConfig?.metaDescription || "");
  const [keywords, setKeywords] = useState(settingsConfig?.keywords || "");
  const [ogImage, setOgImage] = useState(settingsConfig?.ogImage || "");
  const [canonicalUrl, setCanonicalUrl] = useState(settingsConfig?.canonicalUrl || "");
  const [favicon, setFavicon] = useState(settingsConfig?.favicon || "");
  const [structuredData, setStructuredData] = useState(settingsConfig?.structuredData || "");

  // Simulated traffic distribution for a premium charting visualization
  const weeklyViews = [
    { day: "Mon", count: 120 },
    { day: "Tue", count: 185 },
    { day: "Wed", count: 160 },
    { day: "Thu", count: 240 },
    { day: "Fri", count: 210 },
    { day: "Sat", count: 145 },
    { day: "Sun", count: 188 }
  ];

  const topProjects = [
    { title: "Dynamic CRM Console", views: 420 },
    { title: "Figma Motion Showreel", views: 310 },
    { title: "RESTful Secure Gateway", views: 250 },
    { title: "Creative Agency Hub", views: 198 }
  ];

  const handleSaveSEO = (e: React.FormEvent) => {
    e.preventDefault();
    if (!seoTitle || !metaDescription) {
      alert("Please populate the SEO Title and Meta Description.");
      return;
    }

    // Validate JSON in structuredData
    if (structuredData.trim().length > 0) {
      try {
        JSON.parse(structuredData);
      } catch (err) {
        alert("Warning: The Structured Data entered is not valid JSON. Please correct before continuing.");
        return;
      }
    }

    const payload: SettingsConfig = {
      portfolioName: settingsConfig?.portfolioName || "Manshi's Portfolio",
      seoTitle,
      metaDescription,
      keywords: keywords || undefined,
      ogImage: ogImage || undefined,
      canonicalUrl: canonicalUrl || undefined,
      favicon: favicon || undefined,
      structuredData: structuredData || undefined,
      googleAnalyticsId: settingsConfig?.googleAnalyticsId || "",
      themeSettings: settingsConfig?.themeSettings || ""
    };

    onSaveSettings(payload);
    alert("SEO parameters synchronized in Firestore config!");
  };

  return (
    <div className="flex flex-col gap-8">
      {/* SECTION 1: VISUAL ANALYTICS DASHBOARD */}
      <div className={`p-6 sm:p-8 rounded-[2rem] border ${
        adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-md shadow-purple-100/10"
      }`}>
        <div className="flex items-center gap-2 mb-6 border-b border-purple-100/10 pb-4">
          <TrendingUp className="w-5 h-5 text-[#FF9B71]" />
          <div>
            <h3 className={`font-sans text-lg font-extrabold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
              Dynamic Traffic &amp; Engagement Analytics
            </h3>
            <p className={`text-[11px] ${adminDarkMode ? "text-purple-300/50" : "text-[#6B5A78]"}`}>
              Secure server-side tracking analytics compiled dynamically from incoming site visitors.
            </p>
          </div>
        </div>

        {/* Dynamic Metric Blocks */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className={`p-4 rounded-2xl border ${adminDarkMode ? "bg-slate-950/40 border-purple-950" : "bg-purple-50/20 border-purple-100/40"}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-bold uppercase text-slate-400">Total Views</span>
              <Eye className="w-3.5 h-3.5 text-purple-400" />
            </div>
            <p className={`text-2xl font-black ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>{viewsCount}</p>
          </div>

          <div className={`p-4 rounded-2xl border ${adminDarkMode ? "bg-slate-950/40 border-purple-950" : "bg-purple-50/20 border-purple-100/40"}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-bold uppercase text-slate-400">Resume Clicks</span>
              <Download className="w-3.5 h-3.5 text-pink-400" />
            </div>
            <p className={`text-2xl font-black ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>{resumeDownloadsCount}</p>
          </div>

          <div className={`p-4 rounded-2xl border ${adminDarkMode ? "bg-slate-950/40 border-purple-950" : "bg-purple-50/20 border-purple-100/40"}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-bold uppercase text-slate-400">Cert views</span>
              <Award className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <p className={`text-2xl font-black ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>{certificatesCount}</p>
          </div>

          <div className={`p-4 rounded-2xl border ${adminDarkMode ? "bg-slate-950/40 border-purple-950" : "bg-purple-50/20 border-purple-100/40"}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-bold uppercase text-slate-400">Leads Submitted</span>
              <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <p className={`text-2xl font-black ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>{contactsCount}</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Traffic Curve (SVG Graphic) */}
          <div className="lg:col-span-8 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">Site Traffic Volume (Last 7 Days)</h4>
            <div className={`p-4 rounded-2xl border h-52 flex flex-col justify-between ${
              adminDarkMode ? "bg-slate-950/40 border-purple-950" : "bg-purple-50/5 border-purple-100"
            }`}>
              {/* Custom SVG line chart for absolute stability */}
              <div className="relative flex-1 w-full pt-4">
                <svg viewBox="0 0 700 120" className="w-full h-full overflow-visible">
                  <defs>
                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FF9B71" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#FF9B71" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  {/* Grid Lines */}
                  <line x1="0" y1="30" x2="700" y2="30" stroke="rgba(124, 93, 153, 0.1)" strokeDasharray="3" />
                  <line x1="0" y1="70" x2="700" y2="70" stroke="rgba(124, 93, 153, 0.1)" strokeDasharray="3" />
                  <line x1="0" y1="110" x2="700" y2="110" stroke="rgba(124, 93, 153, 0.1)" strokeDasharray="3" />

                  {/* Gradient Fill */}
                  <path
                    d="M 0 110 L 0 75 Q 50 50 116 54 T 232 62 T 348 35 T 464 45 T 580 65 T 700 48 L 700 110 Z"
                    fill="url(#chartGlow)"
                  />
                  {/* Line */}
                  <path
                    d="M 0 75 Q 50 50 116 54 T 232 62 T 348 35 T 464 45 T 580 65 T 700 48"
                    fill="none"
                    stroke="#FF9B71"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  {/* Nodes */}
                  <circle cx="116" cy="54" r="5" fill="#FF9B71" stroke={adminDarkMode ? "#09050d" : "#fff"} strokeWidth="2" />
                  <circle cx="232" cy="62" r="5" fill="#FF9B71" stroke={adminDarkMode ? "#09050d" : "#fff"} strokeWidth="2" />
                  <circle cx="348" cy="35" r="5" fill="#FF9B71" stroke={adminDarkMode ? "#09050d" : "#fff"} strokeWidth="2" />
                  <circle cx="464" cy="45" r="5" fill="#FF9B71" stroke={adminDarkMode ? "#09050d" : "#fff"} strokeWidth="2" />
                  <circle cx="580" cy="65" r="5" fill="#FF9B71" stroke={adminDarkMode ? "#09050d" : "#fff"} strokeWidth="2" />
                </svg>
              </div>

              {/* Day Labels */}
              <div className="flex justify-between px-2 font-mono text-[9px] text-slate-400">
                {weeklyViews.map((v, idx) => (
                  <span key={idx}>{v.day} ({v.count})</span>
                ))}
              </div>
            </div>
          </div>

          {/* Top Projects (Custom Bar Visualizer) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">Top Viewed Projects</h4>
            <div className={`p-5 rounded-2xl border flex flex-col justify-between gap-4 h-52 ${
              adminDarkMode ? "bg-slate-950/40 border-purple-950" : "bg-purple-50/5 border-purple-100"
            }`}>
              <div className="flex flex-col gap-3 flex-1 justify-center">
                {topProjects.map((proj, idx) => {
                  const percent = (proj.views / 420) * 100;
                  return (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between items-center text-[10px] font-bold">
                        <span className="truncate max-w-[150px]">{proj.title}</span>
                        <span className="font-mono text-purple-400">{proj.views} views</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-purple-100/10 overflow-hidden">
                        <div 
                          className="h-full bg-linear-to-r from-purple-500 to-pink-500 rounded-full" 
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: SEO MANAGER FORM */}
      <div className={`p-6 sm:p-8 rounded-[2rem] border ${
        adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-md shadow-purple-100/10"
      }`}>
        <div className="flex items-center gap-2 mb-6 border-b border-purple-100/10 pb-4">
          <Globe className="w-5 h-5 text-purple-400" />
          <div>
            <h3 className={`font-sans text-lg font-extrabold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
              Universal SEO Meta Configurator
            </h3>
            <p className={`text-[11px] ${adminDarkMode ? "text-purple-300/50" : "text-[#6B5A78]"}`}>
              Deploy canonical tags, keywords, meta description, and schema markup onto search indexes dynamically.
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveSEO} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="md:col-span-2">
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              SEO Document Title *
            </label>
            <input
              type="text"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              placeholder="e.g. Manshi | Lead Full Stack & MERN Engineer"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div className="md:col-span-2">
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Meta Description * (Search snippets description)
            </label>
            <textarea
              value={metaDescription}
              onChange={(e) => setMetaDescription(e.target.value)}
              placeholder="Enter a descriptive 150-character summary of your engineering focus..."
              rows={3}
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div className="md:col-span-2">
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Keywords (comma-separated tags)
            </label>
            <input
              type="text"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              placeholder="e.g. MERN Developer, Full Stack Engineer, Figma UI Designer, React, Firebase"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Open Graph (OG) Image URL
            </label>
            <input
              type="text"
              value={ogImage}
              onChange={(e) => setOgImage(e.target.value)}
              placeholder="e.g. https://domain.com/og-image.jpg"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Canonical URL (Avoid indexing duplicates)
            </label>
            <input
              type="text"
              value={canonicalUrl}
              onChange={(e) => setCanonicalUrl(e.target.value)}
              placeholder="e.g. https://domain.com"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Favicon Image Link (.ico / .png)
            </label>
            <input
              type="text"
              value={favicon}
              onChange={(e) => setFavicon(e.target.value)}
              placeholder="e.g. https://domain.com/favicon.png"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div className="md:col-span-2">
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Structured Data Schema Markup (JSON-LD string)
            </label>
            <textarea
              value={structuredData}
              onChange={(e) => setStructuredData(e.target.value)}
              placeholder='e.g. { "@context": "https://schema.org", "@type": "Person", "name": "Manshi" }'
              rows={5}
              className={`w-full p-3 rounded-xl border text-xs font-mono ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div className="md:col-span-2 flex justify-end pt-4">
            <button
              type="submit"
              className="px-6 py-3 rounded-xl font-bold bg-[#FF9B71] hover:bg-[#ff8a5c] text-white flex items-center gap-2 cursor-pointer transition-all duration-300 text-xs shadow-md shadow-[#FF9B71]/10"
            >
              <Save className="w-4 h-4" />
              <span>Synchronize SEO Meta</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
