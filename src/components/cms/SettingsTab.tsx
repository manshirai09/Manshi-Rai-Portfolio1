import React, { useState } from "react";
import { SettingsConfig } from "../../types";
import { Save, ShieldCheck, Globe, Key, Moon, Info, Layout } from "lucide-react";

interface SettingsTabProps {
  settingsConfig: SettingsConfig | null;
  adminDarkMode: boolean;
  onSaveSettings: (cfg: SettingsConfig) => void;
}

export default function SettingsTab({
  settingsConfig,
  adminDarkMode,
  onSaveSettings
}: SettingsTabProps) {
  const [portfolioName, setPortfolioName] = useState(settingsConfig?.portfolioName || "Manshi Rai");
  const [seoTitle, setSeoTitle] = useState(settingsConfig?.seoTitle || "Manshi Rai | Full Stack Developer & Graphic Designer");
  const [metaDescription, setMetaDescription] = useState(
    settingsConfig?.metaDescription || 
    "High-fidelity personal developer portfolio highlighting production-ready MERN apps and graphic layout solutions."
  );
  const [favicon, setFavicon] = useState(settingsConfig?.favicon || "/favicon.ico");
  const [googleAnalyticsId, setGoogleAnalyticsId] = useState(settingsConfig?.googleAnalyticsId || "");
  const [themeSettings, setThemeSettings] = useState(settingsConfig?.themeSettings || "premium-dark");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: SettingsConfig = {
      portfolioName,
      seoTitle,
      metaDescription,
      favicon: favicon || undefined,
      googleAnalyticsId: googleAnalyticsId || undefined,
      themeSettings: themeSettings || undefined
    };

    onSaveSettings(payload);
    alert("Portfolio configuration preferences saved live!");
  };

  return (
    <div className={`p-6 sm:p-8 rounded-[2rem] border ${
      adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-md shadow-purple-100/10"
    }`}>
      <div className="mb-6 pb-4 border-b border-purple-100/10">
        <h3 className={`font-sans text-xl font-extrabold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
          ⚙️ Portfolio Settings Preferences
        </h3>
        <p className={`text-[11px] ${adminDarkMode ? "text-purple-300/50" : "text-[#6B5A78]"}`}>
          Fine-tune search engine indexes, favicon assets, analytics IDs, and overall system parameters.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Portfolio Name */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              Portfolio Site Owner Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Manshi Rai"
              value={portfolioName}
              onChange={(e) => setPortfolioName(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          {/* Favicon URL */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              Favicon Shortcut Icon (.ico / .png URL)
            </label>
            <input
              type="text"
              placeholder="/favicon.ico"
              value={favicon}
              onChange={(e) => setFavicon(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          {/* SEO Title */}
          <div className="md:col-span-2">
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-[#FF9B71] mb-1.5">
              Search Engine Optimization (SEO) Page Header Title
            </label>
            <input
              type="text"
              required
              placeholder="Manshi Rai | Full Stack Developer"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          {/* Meta Description */}
          <div className="md:col-span-2">
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              SEO Site Description snippet (Meta Tag)
            </label>
            <textarea
              required
              rows={3}
              placeholder="Write a brief, high-impact description of your skills for Google index robots..."
              value={metaDescription}
              onChange={(e) => setMetaDescription(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          {/* Google Analytics ID */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              Google Analytics Tracking Tag ID (G-XXXXXXXXXX)
            </label>
            <input
              type="text"
              placeholder="G-Z281B929"
              value={googleAnalyticsId}
              onChange={(e) => setGoogleAnalyticsId(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
              }`}
            />
          </div>

          {/* Theme Settings Selector */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              Visual Preset Layout Theme (Future-Ready)
            </label>
            <select
              value={themeSettings}
              onChange={(e) => setThemeSettings(e.target.value)}
              className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
              }`}
            >
              <option value="premium-dark">High-Fidelity Premium Dark (Default)</option>
              <option value="neon-cyber">Dynamic Cyber Punk Palette</option>
              <option value="warm-editorial">Soft Warm Light Slate Editorial</option>
            </select>
          </div>

        </div>

        {/* Security / Deployment advice */}
        <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/10 flex items-start gap-2.5 text-xs">
          <ShieldCheck className="w-4.5 h-4.5 text-[#FF9B71] shrink-0 mt-0.5" />
          <div className="flex flex-col gap-0.5">
            <span className="font-bold dark:text-purple-200">Global Settings Applied</span>
            <span className="dark:text-purple-400/60 leading-normal">
              Any changes here are written directly to your Firestore configuration block and will take effect globally across the live system.
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-[#7C5D99] hover:bg-[#6b4d88] text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-md hover:scale-[1.01] active:scale-95 transition-all cursor-pointer"
        >
          <Save className="w-4 h-4 text-[#FF9B71] inline mr-1" />
          <span>Save System Preferences</span>
        </button>
      </form>
    </div>
  );
}
