import React, { useState, useEffect } from "react";
import { Project, Video, Stat, ContactMessage, Certificate, Skill, AboutConfig, ResumeConfig, SettingsConfig, ProfileConfig, Experience, Education, Testimonial, FAQ } from "../types";
import { 
  Trash2, MessageSquare, Briefcase, Video as VideoIcon, Plus, Save, Award, 
  RefreshCw, XCircle, Sun, Moon, Lock, LogOut, Edit, ChevronUp, ChevronDown, 
  File, UploadCloud, Globe, Search, Check, AlertCircle, LayoutDashboard, 
  Hammer, User, Settings, ShieldCheck, UserCheck, GraduationCap, Star, HelpCircle, TrendingUp 
} from "lucide-react";

// Import modular CMS Tab Views
import DashboardTab from "./cms/DashboardTab";
import ProjectsTab from "./cms/ProjectsTab";
import VideosTab from "./cms/VideosTab";
import SkillsTab from "./cms/SkillsTab";
import ResumeTab from "./cms/ResumeTab";
import AboutTab from "./cms/AboutTab";
import SettingsTab from "./cms/SettingsTab";
import ProfileTab from "./cms/ProfileTab";
import ContactMessagesTab from "./cms/ContactMessagesTab";
import ExperienceTab from "./cms/ExperienceTab";
import EducationTab from "./cms/EducationTab";
import TestimonialsTab from "./cms/TestimonialsTab";
import FAQsTab from "./cms/FAQsTab";
import SEOAnalyticsTab from "./cms/SEOAnalyticsTab";

interface AdminDashboardProps {
  projects: Project[];
  videos: Video[];
  stats: Stat[];
  contacts: ContactMessage[];
  certificates?: Certificate[];
  skills: Skill[];
  experiences: Experience[];
  education: Education[];
  testimonials: Testimonial[];
  faqs: FAQ[];
  aboutConfig: AboutConfig | null;
  resumeConfig: ResumeConfig | null;
  settingsConfig: SettingsConfig | null;
  profileConfig: ProfileConfig | null;
  viewsCount: number;
  lastUpdated: string;
  darkMode: boolean;
  
  onDeleteMessage: (id: string) => void;
  onUpdateStats: (newStats: Stat[]) => void;
  
  onSaveProject: (proj: Project) => void;
  onDeleteProject: (id: string) => void;
  
  onSaveVideo: (vid: Video) => void;
  onDeleteVideo: (id: string) => void;
  
  onSaveCertificate?: (cert: Certificate) => void;
  onDeleteCertificate?: (id: string) => void;
  
  onSaveSkill: (skill: Skill) => void;
  onDeleteSkill: (id: string) => void;

  onSaveExperience: (exp: Experience) => void;
  onDeleteExperience: (id: string) => void;

  onSaveEducation: (edu: Education) => void;
  onDeleteEducation: (id: string) => void;

  onSaveTestimonial: (test: Testimonial) => void;
  onDeleteTestimonial: (id: string) => void;

  onSaveFAQ: (faq: FAQ) => void;
  onDeleteFAQ: (id: string) => void;
  
  onSaveAbout: (cfg: AboutConfig) => void;
  onSaveResume: (cfg: ResumeConfig) => void;
  onSaveSettings: (cfg: SettingsConfig) => void;
  onSaveProfile: (cfg: ProfileConfig) => void;
  onMarkAsRead: (id: string) => void;

  // Firebase Auth additions
  user: any;
  isAdminUser: boolean;
  onSignInWithGoogle: () => void;
  onSignOut: () => void;
}

type TabType = 
  | "dashboard" 
  | "projects" 
  | "certificates" 
  | "videos" 
  | "messages" 
  | "skills" 
  | "experiences"
  | "education"
  | "testimonials"
  | "faqs"
  | "seo-analytics"
  | "about" 
  | "resume" 
  | "settings" 
  | "profile";

export default function AdminDashboard({
  projects,
  videos,
  stats,
  contacts,
  certificates = [],
  skills = [],
  experiences = [],
  education = [],
  testimonials = [],
  faqs = [],
  aboutConfig,
  resumeConfig,
  settingsConfig,
  profileConfig,
  viewsCount = 1248,
  lastUpdated = "",
  darkMode,
  onDeleteMessage,
  onUpdateStats,
  onSaveProject,
  onDeleteProject,
  onSaveVideo,
  onDeleteVideo,
  onSaveCertificate,
  onDeleteCertificate,
  onSaveSkill,
  onDeleteSkill,
  onSaveExperience,
  onDeleteExperience,
  onSaveEducation,
  onDeleteEducation,
  onSaveTestimonial,
  onDeleteTestimonial,
  onSaveFAQ,
  onDeleteFAQ,
  onSaveAbout,
  onSaveResume,
  onSaveSettings,
  onSaveProfile,
  onMarkAsRead,
  user,
  isAdminUser,
  onSignInWithGoogle,
  onSignOut,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const [adminDarkMode, setAdminDarkMode] = useState<boolean>(darkMode);

  // Certificate Tab Inner States (Kept here or in a separate certificates block if preferred)
  const [editingCert, setEditingCert] = useState<Certificate | null>(null);
  const [certTitle, setCertTitle] = useState("");
  const [certIssuer, setCertIssuer] = useState("");
  const [certIssueDate, setCertIssueDate] = useState("");
  const [certExpiryDate, setCertExpiryDate] = useState("");
  const [certCredentialId, setCertCredentialId] = useState("");
  const [certSkills, setCertSkills] = useState("");
  const [certDescription, setCertDescription] = useState("");
  const [certImage, setCertImage] = useState("");
  const [certPdf, setCertPdf] = useState("");
  const [certDriveLink, setCertDriveLink] = useState("");
  const [certVerificationLink, setCertVerificationLink] = useState("");
  const [certDisplayOrder, setCertDisplayOrder] = useState<number>(1);
  const [certFeatured, setCertFeatured] = useState(false);
  const [certStatus, setCertStatus] = useState<"published" | "draft">("published");

  const [certSearchQuery, setCertSearchQuery] = useState("");
  const [certPage, setCertPage] = useState(1);
  const [uploadingImg, setUploadingImg] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);

  useEffect(() => {
    if (!editingCert) {
      setCertDisplayOrder(certificates.length + 1);
    }
  }, [certificates, editingCert]);

  const resetCertForm = () => {
    setEditingCert(null);
    setCertTitle("");
    setCertIssuer("");
    setCertIssueDate("");
    setCertExpiryDate("");
    setCertCredentialId("");
    setCertSkills("");
    setCertDescription("");
    setCertImage("");
    setCertPdf("");
    setCertDriveLink("");
    setCertVerificationLink("");
    setCertDisplayOrder(certificates.length + 1);
    setCertFeatured(false);
    setCertStatus("published");
  };

  const startEditCert = (cert: Certificate) => {
    setEditingCert(cert);
    setCertTitle(cert.title);
    setCertIssuer(cert.issuer);
    setCertIssueDate(cert.issueDate);
    setCertExpiryDate(cert.expiryDate || "");
    setCertCredentialId(cert.credentialId || "");
    setCertSkills(cert.skills ? cert.skills.join(", ") : "");
    setCertDescription(cert.description);
    setCertImage(cert.image);
    setCertPdf(cert.pdf || "");
    setCertDriveLink(cert.driveLink || "");
    setCertVerificationLink(cert.verificationLink || "");
    setCertDisplayOrder(cert.displayOrder);
    setCertFeatured(cert.featured || false);
    setCertStatus(cert.status || "published");

    const formElement = document.getElementById("certificate-form-anchor");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleCertFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, fieldType: "image" | "pdf") => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (fieldType === "image") setUploadingImg(true);
    else setUploadingPdf(true);

    try {
      const fileToBase64 = (f: File): Promise<string> => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(f);
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = (error) => reject(error);
        });
      };

      const base64Str = await fileToBase64(file);
      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filename: file.name,
          base64: base64Str
        })
      });

      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();

      if (fieldType === "image") {
        setCertImage(data.url);
      } else {
        setCertPdf(data.url);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to upload file. Please try again.");
    } finally {
      if (fieldType === "image") setUploadingImg(false);
      else setUploadingPdf(false);
    }
  };

  const handleCertSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certTitle || !certIssuer || !certIssueDate) {
      alert("Please fill in all required fields (Title, Issuer, and Issue Date).");
      return;
    }

    const payload: Certificate = {
      id: editingCert ? editingCert.id : `cert-${Date.now()}`,
      title: certTitle,
      issuer: certIssuer,
      issueDate: certIssueDate,
      expiryDate: certExpiryDate || undefined,
      credentialId: certCredentialId || undefined,
      skills: certSkills ? certSkills.split(",").map(s => s.trim()).filter(Boolean) : [],
      description: certDescription,
      image: certImage || "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=500&q=80",
      pdf: certPdf || undefined,
      driveLink: certDriveLink || undefined,
      verificationLink: certVerificationLink || undefined,
      displayOrder: Number(certDisplayOrder) || (certificates.length + 1),
      featured: certFeatured,
      status: certStatus
    };

    if (onSaveCertificate) {
      onSaveCertificate(payload);
      alert(editingCert ? "Certificate updated successfully!" : "Certificate added successfully!");
      resetCertForm();
    }
  };

  const moveCertOrder = async (cert: Certificate, direction: "up" | "down") => {
    const sorted = [...certificates].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    const currentIndex = sorted.findIndex((c) => c.id === cert.id);
    if (currentIndex === -1) return;

    let targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= sorted.length) return;

    const targetCert = sorted[targetIndex];

    const tempOrder = cert.displayOrder || 1;
    cert.displayOrder = targetCert.displayOrder || 2;
    targetCert.displayOrder = tempOrder;

    if (onSaveCertificate) {
      await onSaveCertificate(cert);
      await onSaveCertificate(targetCert);
    }
  };

  // Google Sign-In Gate
  if (!user) {
    return (
      <div className="py-24 max-w-xl mx-auto px-6 relative z-10 w-full text-center">
        <div className={`p-8 sm:p-12 rounded-[2rem] border ${adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white/40 border-white/50 shadow-md shadow-purple-100/30 border-4 border border-white"}`}>
          <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Lock className="w-8 h-8 text-[#7C5D99]" />
          </div>
          <h3 className={`font-sans text-2xl font-extrabold mb-3 ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            CMS Administrator Login
          </h3>
          <p className={`text-sm mb-8 leading-relaxed ${adminDarkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
            Welcome to Manshi Rai's digital backoffice core. Please sign in with Google to securely manage live projects and view enquiries.
          </p>

          <button
            onClick={onSignInWithGoogle}
            className="w-full flex items-center justify-center gap-3 px-6 py-3.5 rounded-2xl font-bold bg-[#7C5D99] text-white hover:bg-[#6b4d88] transition-all duration-300 shadow-md hover:scale-[1.02] active:scale-95 cursor-pointer"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
            <span>Continue with Google</span>
          </button>
        </div>
      </div>
    );
  }

  // Access Restriction Gate for standard users
  if (!isAdminUser) {
    return (
      <div className="py-24 max-w-xl mx-auto px-6 relative z-10 w-full text-center">
        <div className={`p-8 sm:p-12 rounded-[2rem] border ${adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white/40 border-white/50 shadow-md shadow-purple-100/30 border-4 border border-white"}`}>
          <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <XCircle className="w-8 h-8 text-red-500" />
          </div>
          <h3 className={`font-sans text-2xl font-extrabold mb-3 ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Access Restricted
          </h3>
          <p className={`text-sm mb-1 leading-relaxed ${adminDarkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
            Successfully signed in as:
          </p>
          <div className="px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs text-[#7C5D99] dark:text-purple-300 font-bold max-w-xs mx-auto mb-6 truncate">
            {user.email}
          </div>
          <p className={`text-xs mb-8 leading-relaxed ${adminDarkMode ? "text-purple-300/40" : "text-[#6B5A78]"}`}>
            Administrative access is reserved exclusively for the portfolio owner <strong className="text-pink-400">raiisahab009@gmail.com</strong>. Switch your Google account below to request access.
          </p>

          <button
            onClick={onSignOut}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold bg-slate-800 text-white hover:bg-slate-700 transition-all duration-300 cursor-pointer text-xs"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out &amp; Switch Account</span>
          </button>
        </div>
      </div>
    );
  }

  // Sidebar Menu Definitions
  const menuItems: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "projects", label: "Projects", icon: <Briefcase className="w-4 h-4" /> },
    { id: "experiences", label: "Professional Timeline", icon: <Briefcase className="w-4 h-4 text-purple-400" /> },
    { id: "education", label: "Academic Milestones", icon: <GraduationCap className="w-4 h-4 text-pink-400" /> },
    { id: "testimonials", label: "Client Testimonials", icon: <Star className="w-4 h-4 text-amber-400" /> },
    { id: "faqs", label: "FAQs Manager", icon: <HelpCircle className="w-4 h-4 text-[#FF9B71]" /> },
    { id: "seo-analytics", label: "SEO & Traffic Analytics", icon: <TrendingUp className="w-4 h-4 text-emerald-400" /> },
    { id: "certificates", label: "Licenses & Certifications", icon: <Award className="w-4 h-4 text-sky-400" /> },
    { id: "videos", label: "Videos", icon: <VideoIcon className="w-4 h-4" /> },
    { id: "messages", label: "Contact Messages", icon: <MessageSquare className="w-4 h-4 text-purple-400" /> },
    { id: "skills", label: "Skills", icon: <Hammer className="w-4 h-4 text-emerald-400" /> },
    { id: "about", label: "About Information", icon: <User className="w-4 h-4" /> },
    { id: "resume", label: "Resume Manager", icon: <File className="w-4 h-4 text-sky-400" /> },
    { id: "settings", label: "Portfolio Settings", icon: <Settings className="w-4 h-4" /> },
    { id: "profile", label: "Admin Profile", icon: <UserCheck className="w-4 h-4 text-indigo-400" /> }
  ];

  return (
    <div className="py-24 max-w-7xl mx-auto px-6 relative z-10 w-full">
      {/* DB Admin Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12 border-b border-purple-100/10 pb-8">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase bg-[#E0D7FF]/60 text-[#7C5D99] dark:bg-purple-500/10 dark:text-purple-400 border border-[#E0D7FF] dark:border-purple-500/20 mb-3 animate-pulse-subtle">
            Database Control Panel
          </div>
          <h2 className={`font-sans text-4xl font-extrabold tracking-tight ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Manshi’s Backend CMS Console
          </h2>
          <p className={`text-xs mt-1 ${adminDarkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
            Reading &amp; writing cloud Firestore records securely through zero-trust attribute security.
          </p>
        </div>

        {/* Console Controls */}
        <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
          {/* Dashboard Theme Toggle Button */}
          <button
            type="button"
            onClick={() => setAdminDarkMode(!adminDarkMode)}
            className={`px-4.5 py-2.5 rounded-2xl border text-xs font-bold transition-all duration-300 hover:scale-[1.03] active:scale-95 flex items-center gap-2 cursor-pointer ${
              adminDarkMode
                ? "bg-[#7C5D99]/20 border-purple-900/40 text-purple-200 hover:bg-[#7C5D99]/30"
                : "bg-white/60 border-purple-150 text-[#7C5D99] hover:bg-[#E0D7FF]/30 shadow-xs border-2"
            }`}
          >
            {adminDarkMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>Light Desk</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#7C5D99]" />
                <span>Dark Desk</span>
              </>
            )}
          </button>

          {/* Logout Button */}
          <button
            onClick={onSignOut}
            className="px-4.5 py-2.5 rounded-2xl border text-xs font-bold bg-red-500/10 border-red-500/20 text-red-500 hover:bg-red-500/20 hover:scale-[1.03] cursor-pointer inline-flex items-center gap-2 transition-all"
            title="Sign out of Console"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Panel grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Sidebar Navigation */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-3 lg:pb-0 scrollbar-none">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-2.5 px-4.5 py-3 rounded-xl text-xs font-bold tracking-wide transition-all select-none text-left w-full shrink-0 lg:shrink-1 cursor-pointer ${
                activeTab === item.id
                  ? "bg-[#7C5D99] text-white shadow-md shadow-purple-200/40"
                  : adminDarkMode
                  ? "bg-slate-900/50 text-purple-200 border border-purple-950/40 hover:bg-slate-900"
                  : "bg-white/50 text-[#7C5D99] border border-purple-100/50 hover:bg-[#E0D7FF]/30"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Right Side: Tab Viewports */}
        <div className="lg:col-span-9 animate-fade-in">
          {activeTab === "dashboard" && (
            <DashboardTab
              projects={projects}
              certificates={certificates}
              contacts={contacts}
              skills={skills}
              videos={videos}
              stats={stats}
              viewsCount={viewsCount}
              lastUpdated={lastUpdated}
              adminDarkMode={adminDarkMode}
              onSelectTab={(tabId) => setActiveTab(tabId)}
              onMarkAsRead={onMarkAsRead}
              onDeleteMessage={onDeleteMessage}
            />
          )}

          {activeTab === "projects" && (
            <ProjectsTab
              projects={projects}
              adminDarkMode={adminDarkMode}
              onSaveProject={onSaveProject}
              onDeleteProject={onDeleteProject}
            />
          )}

          {activeTab === "experiences" && (
            <ExperienceTab
              experiences={experiences}
              adminDarkMode={adminDarkMode}
              onSaveExperience={onSaveExperience}
              onDeleteExperience={onDeleteExperience}
            />
          )}

          {activeTab === "education" && (
            <EducationTab
              education={education}
              adminDarkMode={adminDarkMode}
              onSaveEducation={onSaveEducation}
              onDeleteEducation={onDeleteEducation}
            />
          )}

          {activeTab === "testimonials" && (
            <TestimonialsTab
              testimonials={testimonials}
              adminDarkMode={adminDarkMode}
              onSaveTestimonial={onSaveTestimonial}
              onDeleteTestimonial={onDeleteTestimonial}
            />
          )}

          {activeTab === "faqs" && (
            <FAQsTab
              faqs={faqs}
              adminDarkMode={adminDarkMode}
              onSaveFAQ={onSaveFAQ}
              onDeleteFAQ={onDeleteFAQ}
            />
          )}

          {activeTab === "seo-analytics" && (
            <SEOAnalyticsTab
              settingsConfig={settingsConfig}
              adminDarkMode={adminDarkMode}
              onSaveSettings={onSaveSettings}
              viewsCount={viewsCount}
              certificatesCount={certificates.length}
              contactsCount={contacts.length}
            />
          )}

          {activeTab === "certificates" && (
            <div className={`p-6 sm:p-8 rounded-[2rem] border ${
              adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-xs"
            }`}>
              <div id="certificate-form-anchor" className="mb-8 pb-4 border-b border-purple-100/10">
                <h3 className={`font-sans text-xl font-extrabold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
                  🏆 Certificate &amp; Achievement Manager
                </h3>
                <p className={`text-[11px] ${adminDarkMode ? "text-purple-300/50" : "text-[#6B5A78]"}`}>
                  Manage issuing organization, credentials, featured highlights, and PDF verify anchors.
                </p>
              </div>

              {/* Certificate Form */}
              <form onSubmit={handleCertSubmit} className="flex flex-col gap-5 mb-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-purple-400 mb-1">Certificate Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="React Masterclass"
                      value={certTitle}
                      onChange={(e) => setCertTitle(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-hidden ${
                        adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-purple-400 mb-1">Issuing Organization *</label>
                    <input
                      type="text"
                      required
                      placeholder="Meta / Coursera"
                      value={certIssuer}
                      onChange={(e) => setCertIssuer(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-hidden ${
                        adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-purple-400 mb-1">Issue Date *</label>
                    <input
                      type="text"
                      required
                      placeholder="December 2025"
                      value={certIssueDate}
                      onChange={(e) => setCertIssueDate(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-hidden ${
                        adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-purple-400 mb-1">Expiry Date (Optional)</label>
                    <input
                      type="text"
                      placeholder="Never Expires"
                      value={certExpiryDate}
                      onChange={(e) => setCertExpiryDate(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-hidden ${
                        adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-purple-400 mb-1">Credential ID (Optional)</label>
                    <input
                      type="text"
                      placeholder="META-REACT-9821"
                      value={certCredentialId}
                      onChange={(e) => setCertCredentialId(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-hidden ${
                        adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-purple-400 mb-1">Skills Covered (Comma-separated)</label>
                    <input
                      type="text"
                      placeholder="React.js, Redux, API integration"
                      value={certSkills}
                      onChange={(e) => setCertSkills(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-hidden ${
                        adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-purple-400 mb-1">Display Order</label>
                    <input
                      type="number"
                      required
                      value={certDisplayOrder}
                      onChange={(e) => setCertDisplayOrder(Number(e.target.value))}
                      className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-hidden ${
                        adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-purple-400 mb-1">Google Drive Link</label>
                    <input
                      type="url"
                      placeholder="https://drive.google.com/..."
                      value={certDriveLink}
                      onChange={(e) => setCertDriveLink(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-hidden ${
                        adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-purple-400 mb-1">Credential Verification Link</label>
                    <input
                      type="url"
                      placeholder="https://verify.coursera.org/..."
                      value={certVerificationLink}
                      onChange={(e) => setCertVerificationLink(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-hidden ${
                        adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[10px] uppercase font-bold text-purple-400 mb-1">Short Description</label>
                    <textarea
                      rows={2}
                      placeholder="Provide brief details on what was covered..."
                      value={certDescription}
                      onChange={(e) => setCertDescription(e.target.value)}
                      className={`w-full px-3 py-2 rounded-xl border text-xs focus:outline-hidden ${
                        adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>

                  {/* Image and PDF Upload */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:col-span-2">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-purple-400 mb-1">Thumbnail Showcase Image</label>
                      <input
                        type="text"
                        placeholder="Image URL link"
                        value={certImage}
                        onChange={(e) => setCertImage(e.target.value)}
                        className={`w-full px-3 py-2 rounded-xl border text-xs mb-2 ${
                          adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                        }`}
                      />
                      <label className="flex items-center gap-2 justify-center py-1.5 border border-dashed border-purple-500/30 rounded-xl cursor-pointer hover:bg-purple-500/5">
                        <UploadCloud className="w-4 h-4 text-[#FF9B71]" />
                        <span className="text-[10px] font-bold text-purple-400">{uploadingImg ? "Uploading..." : "Upload image"}</span>
                        <input type="file" accept="image/*" onChange={(e) => handleCertFileUpload(e, "image")} className="hidden" />
                      </label>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-purple-400 mb-1">Certificate PDF File</label>
                      <input
                        type="text"
                        placeholder="PDF File URL link"
                        value={certPdf}
                        onChange={(e) => setCertPdf(e.target.value)}
                        className={`w-full px-3 py-2 rounded-xl border text-xs mb-2 ${
                          adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                        }`}
                      />
                      <label className="flex items-center gap-2 justify-center py-1.5 border border-dashed border-purple-500/30 rounded-xl cursor-pointer hover:bg-purple-500/5">
                        <UploadCloud className="w-4 h-4 text-[#FF9B71]" />
                        <span className="text-[10px] font-bold text-purple-400">{uploadingPdf ? "Uploading..." : "Upload PDF file"}</span>
                        <input type="file" accept="application/pdf" onChange={(e) => handleCertFileUpload(e, "pdf")} className="hidden" />
                      </label>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 md:col-span-2 py-2">
                    <label className="flex items-center gap-2 cursor-pointer text-xs font-bold">
                      <input type="checkbox" checked={certFeatured} onChange={(e) => setCertFeatured(e.target.checked)} className="rounded text-[#7C5D99]" />
                      <span>⭐ Featured Certificate</span>
                    </label>

                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold">Status:</span>
                      <label className="flex items-center gap-1.5 text-xs">
                        <input type="radio" checked={certStatus === "published"} onChange={() => setCertStatus("published")} className="text-[#7C5D99]" />
                        <span>Published</span>
                      </label>
                      <label className="flex items-center gap-1.5 text-xs">
                        <input type="radio" checked={certStatus === "draft"} onChange={() => setCertStatus("draft")} className="text-[#7C5D99]" />
                        <span className="text-amber-500">Draft</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2.5">
                  <button type="submit" className="flex-1 py-3 bg-[#7C5D99] text-white text-xs font-bold uppercase rounded-xl hover:scale-[1.01] transition-transform">
                    {editingCert ? "Apply Changes" : "Create Certificate record"}
                  </button>
                  {editingCert && (
                    <button type="button" onClick={resetCertForm} className="px-5 py-3 border border-purple-950 text-xs font-bold text-purple-300 rounded-xl">
                      Cancel
                    </button>
                  )}
                </div>
              </form>

              {/* Certificates Inventory Listing */}
              <div className="mt-8 border-t border-purple-100/10 pt-6">
                <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
                  <h4 className="text-sm font-bold">Certificates Database Inventory</h4>
                  <input
                    type="text"
                    placeholder="Search certificates..."
                    value={certSearchQuery}
                    onChange={(e) => setCertSearchQuery(e.target.value)}
                    className={`px-3 py-1.5 rounded-xl border text-xs focus:outline-hidden ${
                      adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                    }`}
                  />
                </div>

                {certificates.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-6">No certificates found.</p>
                ) : (
                  <div className="flex flex-col gap-3">
                    {certificates
                      .filter(c => c.title.toLowerCase().includes(certSearchQuery.toLowerCase()))
                      .map((cert, idx) => (
                        <div key={cert.id} className="p-3.5 rounded-xl border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-purple-500/5 border-purple-500/10">
                          <div className="flex items-center gap-3">
                            <img src={cert.image} className="w-10 h-10 object-cover rounded-lg" alt="" />
                            <div>
                              <span className="text-xs font-black block">{cert.title}</span>
                              <span className="text-[10px] text-pink-400">{cert.issuer} &bull; {cert.issueDate}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <button type="button" onClick={() => moveCertOrder(cert, "up")} disabled={idx === 0} className="p-1 border border-purple-900/10 disabled:opacity-35"><ChevronUp className="w-3 h-3" /></button>
                            <span className="text-[10px] font-mono">{cert.displayOrder}</span>
                            <button type="button" onClick={() => moveCertOrder(cert, "down")} disabled={idx === certificates.length - 1} className="p-1 border border-purple-900/10 disabled:opacity-35"><ChevronDown className="w-3 h-3" /></button>
                            
                            <button type="button" onClick={() => startEditCert(cert)} className="p-1.5 rounded bg-purple-500/10 text-purple-400"><Edit className="w-3 h-3" /></button>
                            <button type="button" onClick={() => onDeleteCertificate?.(cert.id)} className="p-1.5 rounded bg-red-500/10 text-red-400"><Trash2 className="w-3 h-3" /></button>
                          </div>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "videos" && (
            <VideosTab
              videos={videos}
              adminDarkMode={adminDarkMode}
              onSaveVideo={onSaveVideo}
              onDeleteVideo={onDeleteVideo}
            />
          )}

          {activeTab === "messages" && (
            <ContactMessagesTab
              contacts={contacts}
              adminDarkMode={adminDarkMode}
              onMarkAsRead={onMarkAsRead}
              onDeleteMessage={onDeleteMessage}
            />
          )}

          {activeTab === "skills" && (
            <SkillsTab
              skills={skills}
              adminDarkMode={adminDarkMode}
              onSaveSkill={onSaveSkill}
              onDeleteSkill={onDeleteSkill}
            />
          )}

          {activeTab === "about" && (
            <AboutTab
              aboutConfig={aboutConfig}
              adminDarkMode={adminDarkMode}
              onSaveAbout={onSaveAbout}
            />
          )}

          {activeTab === "resume" && (
            <ResumeTab
              resumeConfig={resumeConfig}
              adminDarkMode={adminDarkMode}
              onSaveResume={onSaveResume}
            />
          )}

          {activeTab === "settings" && (
            <SettingsTab
              settingsConfig={settingsConfig}
              adminDarkMode={adminDarkMode}
              onSaveSettings={onSaveSettings}
            />
          )}

          {activeTab === "profile" && (
            <ProfileTab
              profileConfig={profileConfig}
              currentUserEmail={user.email}
              adminDarkMode={adminDarkMode}
              onSaveProfile={onSaveProfile}
            />
          )}
        </div>
      </div>
    </div>
  );
}
