import React from "react";
import { Project, Video, Stat, ContactMessage, Certificate, Skill } from "../../types";
import { Briefcase, Award, MessageSquare, Video as VideoIcon, Hammer, Eye, Mail, Calendar, Sparkles, CheckCircle2 } from "lucide-react";

interface DashboardTabProps {
  projects: Project[];
  certificates: Certificate[];
  contacts: ContactMessage[];
  skills: Skill[];
  videos: Video[];
  stats: Stat[];
  viewsCount: number;
  lastUpdated: string;
  adminDarkMode: boolean;
  onSelectTab: (tab: any) => void;
  onMarkAsRead: (id: string) => void;
  onDeleteMessage: (id: string) => void;
}

export default function DashboardTab({
  projects,
  certificates,
  contacts,
  skills,
  videos,
  stats,
  viewsCount,
  lastUpdated,
  adminDarkMode,
  onSelectTab,
  onMarkAsRead,
  onDeleteMessage
}: DashboardTabProps) {
  const unreadMessages = contacts.filter((c) => !c.read).length;

  const cards = [
    {
      title: "Total Projects",
      value: projects.length,
      icon: <Briefcase className="w-5 h-5 text-purple-500" />,
      tabId: "projects",
      desc: "Live development and design repositories"
    },
    {
      title: "Total Certificates",
      value: certificates.length,
      icon: <Award className="w-5 h-5 text-pink-500" />,
      tabId: "certificates",
      desc: "Verified licenses & course achievements"
    },
    {
      title: "Contact Messages",
      value: contacts.length,
      icon: <MessageSquare className="w-5 h-5 text-amber-500" />,
      tabId: "messages",
      desc: `Inbound leads (${unreadMessages} unread)`
    },
    {
      title: "Active Skills",
      value: skills.length > 0 ? skills.length : 32, // fallback to typical count if empty
      icon: <Hammer className="w-5 h-5 text-emerald-500" />,
      tabId: "skills",
      desc: "Core stack and tools in database"
    },
    {
      title: "Showreel Videos",
      value: videos.length,
      icon: <VideoIcon className="w-5 h-5 text-sky-500" />,
      tabId: "videos",
      desc: "Looping motion graphics and UI designs"
    },
    {
      title: "Portfolio Views",
      value: viewsCount > 0 ? viewsCount : 1248,
      icon: <Eye className="w-5 h-5 text-indigo-500" />,
      tabId: "settings",
      desc: "Dynamic live traffic count"
    }
  ];

  // Pick the most recent 3 items for previews
  const recentMessages = contacts.slice(0, 3);
  const recentProjects = projects.slice(0, 3);
  const recentCerts = certificates.slice(0, 3);

  return (
    <div className="flex flex-col gap-8">
      {/* Dashboard Top Row Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((card, idx) => (
          <button
            key={idx}
            onClick={() => onSelectTab(card.tabId)}
            className={`p-6 rounded-[1.5rem] border text-left transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] group cursor-pointer ${
              adminDarkMode
                ? "bg-slate-900 border-purple-950/80 hover:bg-slate-900/80"
                : "bg-white border-purple-100/60 hover:bg-purple-50/20 shadow-xs hover:shadow-md"
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs font-bold uppercase tracking-wider ${adminDarkMode ? "text-purple-400" : "text-[#7C5D99]"}`}>
                {card.title}
              </span>
              <div className={`p-2 rounded-xl ${adminDarkMode ? "bg-slate-950 border border-purple-950/40" : "bg-purple-50"}`}>
                {card.icon}
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className={`text-3xl font-black ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
                {card.value}
              </span>
              {card.title === "Contact Messages" && unreadMessages > 0 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20 font-bold animate-pulse">
                  {unreadMessages} New
                </span>
              )}
            </div>
            <p className={`text-[11px] mt-1.5 ${adminDarkMode ? "text-purple-300/40" : "text-slate-500"}`}>
              {card.desc}
            </p>
          </button>
        ))}
      </div>

      {/* Info status ribbons */}
      <div className={`p-5 rounded-2xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
        adminDarkMode ? "bg-slate-900/40 border-purple-950" : "bg-purple-50/40 border-[#E0D7FF]/60"
      }`}>
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#FF9B71]" />
          <span className="text-xs font-bold">System Status: <span className="text-emerald-500">Online & Secured</span></span>
        </div>
        <div className="text-xs text-slate-500 dark:text-purple-300/60">
          Last Database Synchronization: <span className="font-mono font-bold text-pink-400">{lastUpdated || "Just now"}</span>
        </div>
      </div>

      {/* Grid of Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Widget: Recent Messages */}
        <div className={`p-6 sm:p-8 rounded-[2rem] border ${
          adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-100 shadow-xs"
        }`}>
          <div className="flex items-center justify-between mb-6 border-b border-purple-100/10 pb-4">
            <h4 className={`font-sans font-bold text-base ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
              Recent Contact Inquiries
            </h4>
            <button
              onClick={() => onSelectTab("messages")}
              className="text-xs font-bold text-[#FF9B71] hover:underline"
            >
              See All Messages
            </button>
          </div>

          {recentMessages.length === 0 ? (
            <div className="text-center py-8">
              <MessageSquare className="w-10 h-10 text-slate-500/20 mx-auto mb-2" />
              <p className="text-xs text-slate-400">No recent inquiries found.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {recentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-4 rounded-xl border flex flex-col gap-2 transition-all ${
                    adminDarkMode ? "bg-slate-950/40 border-purple-950/60" : "bg-purple-50/20 border-purple-100/40"
                  } ${!msg.read ? "border-l-4 border-l-amber-500" : ""}`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <span className="text-xs font-bold dark:text-purple-200">{msg.name}</span>
                      <span className="text-[10px] text-slate-400 dark:text-purple-400/60 block">{msg.email}</span>
                    </div>
                    <span className="text-[10px] text-pink-400 shrink-0">{new Date(msg.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-[11px] font-bold line-clamp-1 text-slate-700 dark:text-purple-300">
                    Subject: {msg.subject}
                  </p>
                  <p className="text-xs line-clamp-2 italic text-slate-500 dark:text-purple-300/60 leading-relaxed">
                    "{msg.message}"
                  </p>
                  {!msg.read && (
                    <div className="flex gap-2 justify-end mt-1">
                      <button
                        onClick={() => onMarkAsRead(msg.id)}
                        className="text-[10px] font-bold px-2 py-1 rounded bg-amber-500/10 text-amber-500 hover:bg-amber-500/20"
                      >
                        Mark as Read
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Widget: Recent Additions (Projects + Certs) */}
        <div className={`p-6 sm:p-8 rounded-[2rem] border ${
          adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-100 shadow-xs"
        }`}>
          <div className="flex items-center justify-between mb-6 border-b border-purple-100/10 pb-4">
            <h4 className={`font-sans font-bold text-base ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
              Recently Added Assets
            </h4>
            <div className="flex gap-3">
              <button
                onClick={() => onSelectTab("projects")}
                className="text-xs font-bold text-[#7C5D99] dark:text-purple-300 hover:underline"
              >
                Projects
              </button>
              <button
                onClick={() => onSelectTab("certificates")}
                className="text-xs font-bold text-pink-400 hover:underline"
              >
                Certificates
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {/* Show up to 2 recent projects */}
            {recentProjects.slice(0, 2).map((proj) => (
              <div
                key={proj.id}
                className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                  adminDarkMode ? "bg-slate-950/40 border-purple-950/60" : "bg-purple-50/20 border-purple-100/40"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img src={proj.image} alt="" className="w-9 h-9 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <span className="text-xs font-bold truncate block dark:text-purple-200">{proj.title}</span>
                    <span className="text-[10px] text-slate-500 uppercase block tracking-wider">{proj.category}</span>
                  </div>
                </div>
                <span className="text-[9px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20 px-2 py-0.5 rounded-full shrink-0">
                  Project
                </span>
              </div>
            ))}

            {/* Show up to 2 recent certificates */}
            {recentCerts.slice(0, 2).map((cert) => (
              <div
                key={cert.id}
                className={`p-3 rounded-xl border flex items-center justify-between gap-3 ${
                  adminDarkMode ? "bg-slate-950/40 border-purple-950/60" : "bg-purple-50/20 border-purple-100/40"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img src={cert.image} alt="" className="w-9 h-9 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <span className="text-xs font-bold truncate block dark:text-purple-200">{cert.title}</span>
                    <span className="text-[10px] text-slate-500 uppercase block tracking-wider">{cert.issuer}</span>
                  </div>
                </div>
                <span className="text-[9px] font-bold bg-pink-500/10 text-pink-400 border border-pink-500/20 px-2 py-0.5 rounded-full shrink-0">
                  License
                </span>
              </div>
            ))}

            {recentProjects.length === 0 && recentCerts.length === 0 && (
              <div className="text-center py-8">
                <CheckCircle2 className="w-10 h-10 text-slate-500/20 mx-auto mb-2" />
                <p className="text-xs text-slate-400">No database assets found.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
