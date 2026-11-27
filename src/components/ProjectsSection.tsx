import React, { useState } from "react";
import { Project } from "../types";
import { 
  Sparkles, Trash2, Plus, ExternalLink, XCircle, 
  Code, Palette, Github, Upload, Loader2, ArrowRight,
  FolderOpen, Globe, Compass, Cpu, Hexagon, Shield, Zap, Layers, Crown, Terminal
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import ProjectDetailModal from "./ProjectDetailModal";

interface ProjectsSectionProps {
  projects: Project[];
  darkMode: boolean;
  onAddProject: (proj: { 
    title: string; 
    category: string; 
    description: string; 
    image: string; 
    tags: string[]; 
    url?: string; 
    github?: string; 
  }) => void;
  onDeleteProject: (id: string) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 85,
      damping: 15,
    },
  },
};

export default function ProjectsSection({ projects, darkMode, onAddProject, onDeleteProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<"marketing-dev" | "design-art">("marketing-dev");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // Modal states
  const [modalOpen, setModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Development Work");
  const [newDescription, setNewDescription] = useState("");
  const [newImage, setNewImage] = useState("");
  const [newTagsStr, setNewTagsStr] = useState("");
  const [newUrl, setNewUrl] = useState("");
  const [newGithub, setNewGithub] = useState("");

  const [uploadOption, setUploadOption] = useState<"link" | "upload">("upload");
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const isVideoUrl = (url?: string) => {
    if (!url) return false;
    return (
      url.endsWith(".mp4") ||
      url.endsWith(".webm") ||
      url.endsWith(".ogg") ||
      url.endsWith(".mov") ||
      url.includes("mixkit.co") ||
      url.startsWith("data:video/") ||
      url.toLowerCase().split(/[?#]/)[0].endsWith(".mp4") ||
      url.toLowerCase().split(/[?#]/)[0].endsWith(".webm")
    );
  };

  const handleFileChange = async (file: File) => {
    if (!file) return;
    
    const isImage = file.type.startsWith("image/");
    const isVideo = file.type.startsWith("video/");
    if (!isImage && !isVideo) {
      setUploadError("Only images and videos are supported.");
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setUploadError("File is too large. Maximum allowed size is 15MB.");
      return;
    }

    setIsUploading(true);
    setUploadError(null);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64String = reader.result as string;
      try {
        const response = await fetch("/api/upload", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            filename: file.name,
            type: file.type,
            base64: base64String,
          }),
        });

        const data = await response.json();
        if (response.ok && data.success) {
          setNewImage(data.url);
        } else {
          setUploadError(data.error || "Failed to upload file.");
        }
      } catch (err) {
        console.error("Upload error:", err);
        setUploadError("Network error. Please try again.");
      } finally {
        setIsUploading(false);
      }
    };
    reader.onerror = () => {
      setUploadError("Error reading file.");
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newDescription) {
      alert("Please fill in the title and description fields.");
      return;
    }

    const defaultDevTags = ["React", "TypeScript", "Node.js", "Full Stack"];
    const defaultDesignTags = ["UI/UX", "Branding", "Creative"];

    const tagsArray = newTagsStr
      ? newTagsStr.split(",").map((t) => t.trim())
      : (newCategory === "Development Work" ? defaultDevTags : defaultDesignTags);

    onAddProject({
      title: newTitle,
      category: newCategory,
      description: newDescription,
      image: newImage || "https://images.unsplash.com/photo-1541462608141-27b2c7452167?auto=format&fit=crop&w=800&q=80",
      tags: tagsArray,
      url: newUrl,
      github: newGithub
    });

    // Reset fields
    setNewTitle("");
    setNewCategory("Development Work");
    setNewDescription("");
    setNewImage("");
    setNewTagsStr("");
    setNewUrl("");
    setNewGithub("");
    setModalOpen(false);
    alert("Project appended successfully!");
  };

  // Safe categorization filters that fallback nicely for dynamic database elements
  const currentDevProjects = projects.filter(
    (p) => p.category === "Development Work"
  );
  
  const currentDesignProjects = projects.filter(
    (p) => 
      p.category === "Design Work" || 
      p.category.toLowerCase().includes("design") ||
      p.category.toLowerCase().includes("brand") ||
      p.category.toLowerCase().includes("social") ||
      p.category.toLowerCase().includes("illustration")
  );

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
          <div className="text-center md:text-left max-w-2xl">
            <span className="text-[11px] font-bold uppercase tracking-widest block mb-3 text-[#FF9B71] font-mono">
              // CRAFT &amp; CODE ARCHIVE
            </span>
            <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"} mb-4`}>
              Curated Masterworks
            </h2>
            <p className={`text-sm leading-relaxed ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
              Bridging high-end brand aesthetics with functional modern software engineering. Toggle between my digital developer laboratories and creative design works.
            </p>
          </div>

          {/* Hiding public Add Work trigger per user request; option is now fully encapsulated inside the Backend DB Console */}
        </div>

        {/* Categories Hybrid Selector Tabs */}
        <div className="flex justify-center mb-16">
          <div className={`p-1.5 rounded-full flex gap-1 ${
            darkMode ? "bg-slate-900/60 border border-purple-950" : "bg-[#E0D7FF]/30 border border-[#E0D7FF]/60 shadow-sm shadow-[#E0D7FF]/20"
          }`}>
            <button
              onClick={() => setActiveCategory("marketing-dev")}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-extrabold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                activeCategory === "marketing-dev"
                  ? "bg-[#7C5D99] text-white shadow-md shadow-purple-950/10 scale-102"
                  : darkMode
                  ? "text-purple-300/60 hover:text-purple-200 hover:bg-slate-850/50"
                  : "text-[#7C5D99] hover:text-[#5e4179] hover:bg-white/55"
              }`}
            >
              <Code className="w-4 h-4 text-[#FF9B71]" />
              <span>Development Work</span>
              <span className={`text-[9px] px-2 py-0.5 rounded-full ${
                activeCategory === "marketing-dev" ? "bg-white/20 text-white" : "bg-purple-500/10 text-[#7C5D99]"
              }`}>
                {currentDevProjects.length}
              </span>
            </button>

            <button
              onClick={() => setActiveCategory("design-art")}
              className={`flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-extrabold tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                activeCategory === "design-art"
                  ? "bg-[#7C5D99] text-white shadow-md shadow-purple-950/10 scale-102"
                  : darkMode
                  ? "text-purple-300/60 hover:text-purple-200 hover:bg-slate-850/50"
                  : "text-[#7C5D99] hover:text-[#5e4179] hover:bg-white/55"
              }`}
            >
              <Palette className="w-4 h-4 text-[#FF9B71]" />
              <span>Design Work</span>
              <span className={`text-[9px] px-2 py-0.5 rounded-full ${
                activeCategory === "design-art" ? "bg-white/20 text-white" : "bg-purple-500/10 text-[#7C5D99]"
              }`}>
                {currentDesignProjects.length}
              </span>
            </button>
          </div>
        </div>

        {/* Dynamic Project Transition Box */}
        <div className="min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeCategory === "marketing-dev" ? (
              <motion.div
                key="marketing-dev"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.05 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {currentDevProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    variants={cardVariants}
                    onClick={() => setSelectedProject(project)}
                    className={`group flex flex-col rounded-[2rem] overflow-hidden border transition-all duration-500 relative cursor-pointer ${
                      darkMode
                        ? "bg-slate-900/40 border-purple-950/70 hover:bg-slate-950/80 hover:border-purple-900"
                        : "bg-white/40 border-white/55 hover:bg-white shadow-md shadow-purple-100/30 border-4 border border-white hover:border-[#E0D7FF]"
                    } hover:-translate-y-2`}
                  >
                    
                    {/* Media container */}
                    <div className="relative h-[220px] w-full overflow-hidden bg-slate-950/10 border-b border-purple-100/5">
                      
                      {/* Interactive window terminal dots overlay */}
                      <div className="absolute top-3.5 left-4 z-40 flex gap-1.5 items-center pointer-events-none">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-405" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-450 animate-pulse" />
                        <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-white/50 ml-2">localhost:3000</span>
                      </div>

                      {isVideoUrl(project.image) ? (
                        <video
                          src={project.image}
                          muted
                          loop
                          playsInline
                          autoPlay
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80";
                          }}
                        />
                      )}
                      
                      {/* Gradient Hover Cover */}
                      <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                        <span className="text-[9px] uppercase tracking-wider font-extrabold text-[#FF9B71] font-mono bg-slate-950/50 px-3 py-1 rounded-full border border-purple-900/30">
                          // DEPLOYED APP
                        </span>
                      </div>


                    </div>

                    {/* Developer Card Body */}
                    <div className="p-7 flex flex-col justify-between flex-1">
                      <div>
                        {/* Directory-like prefix path */}
                        <div className="flex items-center gap-1.5 mb-2.5 text-[9px] font-mono font-extrabold tracking-widest text-[#FF9B71]/90 select-none">
                          <Terminal className="w-2.5 h-2.5" />
                          <span>~/labs/{project.id}</span>
                        </div>

                        <h3 className={`font-sans text-xl font-bold mb-3 tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"} line-clamp-1`}>
                          {project.title}
                        </h3>

                        <p className={`text-xs leading-relaxed mb-6 ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"} line-clamp-3 h-15`}>
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-auto space-y-5">
                        {/* Tech pills array */}
                        <div className="flex flex-wrap gap-1.5 select-none max-h-12 overflow-hidden">
                          {(project.tags || ["Node.js", "Next.js", "Tailwind"]).map((tech, idx) => (
                            <span
                              key={idx}
                              className={`text-[9px] font-mono font-bold tracking-wide px-2 py-0.5 rounded-md ${
                                darkMode
                                  ? "bg-slate-900/80 border border-purple-950 text-purple-300/80"
                                  : "bg-[#FFE8D6]/70 border border-[#E0D7FF]/30 text-[#7C5D99]"
                              }`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Dual button layout */}
                        <div className="grid grid-cols-2 gap-3 pt-2">
                          {project.url ? (
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[11px] font-extrabold tracking-wider uppercase transition-all duration-300 border ${
                                darkMode
                                  ? "bg-linear-to-r from-purple-500/20 to-pink-500/20 border-purple-500/40 text-purple-100 hover:bg-purple-500/30 hover:scale-102"
                                  : "bg-[#7C5D99] border-[#7C5D99] text-white hover:bg-[#684b80] hover:scale-102 shadow-xs"
                              }`}
                            >
                              <Globe className="w-3.5 h-3.5 text-emerald-400" />
                              <span>Live Demo</span>
                            </a>
                          ) : (
                            <span className="text-center text-[10px] py-2.5 text-slate-500 italic select-none">No Live deployment</span>
                          )}

                          {project.github ? (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[11px] font-extrabold tracking-wider uppercase transition-all duration-300 border ${
                                darkMode
                                  ? "border-purple-950/80 bg-slate-950/40 text-purple-300 hover:bg-slate-950 hover:text-white"
                                  : "border-[#E0D7FF] bg-white text-[#7C5D99] hover:bg-[#E0D7FF]/30 hover:text-[#7C5D99]"
                              }`}
                            >
                              <Github className="w-3.5 h-3.5 transition-transform group-hover:rotate-12" />
                              <span>GitHub</span>
                            </a>
                          ) : (
                            <a
                              href="https://github.com/manshirai"
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[11px] font-extrabold tracking-wider uppercase transition-all duration-300 border border-transparent text-slate-500`}
                            >
                              <Github className="w-3.5 h-3.5 text-slate-400" />
                              <span>Not Public</span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>

                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="design-art"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="space-y-16"
              >
                {/* 3 Featured Design Projects */}
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.05 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {currentDesignProjects.map((project) => (
                    <motion.div
                      key={project.id}
                      variants={cardVariants}
                      onClick={() => setSelectedProject(project)}
                      className={`group flex flex-col rounded-[2.5rem] overflow-hidden border transition-all duration-500 relative cursor-pointer ${
                        darkMode
                          ? "bg-slate-900/40 border-purple-950/70 hover:bg-slate-950/80"
                          : "bg-white/40 border-white/55 hover:bg-white shadow-md shadow-purple-100/30 border-4 border-white hover:shadow-lg hover:shadow-purple-100/45"
                      } hover:-translate-y-2`}
                    >
                      {/* Media Container */}
                      <div className="relative h-[250px] w-full overflow-hidden bg-slate-950/10">
                        {isVideoUrl(project.image) ? (
                          <video
                            src={project.image}
                            muted
                            loop
                            playsInline
                            autoPlay
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80";
                            }}
                          />
                        )}

                        {/* Aesthetic Design Category Badge always visible on corner */}
                        <span className={`absolute top-4 left-4 text-[10px] font-sans font-bold tracking-widest uppercase px-3 py-1.5 rounded-full border z-20 backdrop-blur-md ${
                          darkMode
                            ? "bg-slate-950/80 border-purple-900/45 text-purple-200"
                            : "bg-white/85 border-[#E0D7FF] text-[#7C5D99] shadow-xs"
                        }`}>
                          {project.tags?.[0] || "UI/UX DESIGN"}
                        </span>

                        {/* Cover details visible on card hover */}
                        <div className="absolute inset-0 bg-linear-to-t from-purple-950/90 via-purple-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                          <div>
                            <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#FF9B71] bg-purple-900/50 px-3 py-1 rounded-full">
                              ART WORKCASE // {project.category}
                            </span>
                          </div>
                        </div>


                      </div>

                      {/* Design Card Body */}
                      <div className="p-7 flex flex-col justify-between flex-1">
                        <div>
                          <h3 className={`font-sans text-xl font-bold mb-3 tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"} line-clamp-1`}>
                            {project.title}
                          </h3>
                          <p className={`text-xs leading-relaxed mb-6 ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"} line-clamp-3 h-15`}>
                            {project.description}
                          </p>
                        </div>

                        <div className="mt-auto space-y-6">
                          {/* Aesthetic tags */}
                          <div className="flex flex-wrap gap-1.5 select-none max-h-12 overflow-hidden">
                            {(project.tags || ["Branding", "UI/UX", "System"]).map((tag, tIndex) => (
                              <span
                                key={tIndex}
                                className={`text-[9px] font-bold tracking-wide px-2.5 py-1 rounded-md ${
                                  darkMode
                                    ? "bg-purple-950/40 text-purple-300/80"
                                    : "bg-[#FFE8D6] text-[#7C5D99]"
                                }`}
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>

                          <div className="pt-2">
                            {project.url ? (
                              <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className={`w-full flex items-center justify-center gap-2 py-3 rounded-2xl text-xs font-bold transition-all duration-300 border ${
                                  darkMode
                                    ? "bg-purple-950/40 border-purple-900/60 text-purple-200 hover:bg-[#7C5D99] hover:text-white"
                                    : "bg-[#E0D7FF]/30 border-[#E0D7FF] text-[#7C5D99] hover:bg-[#7C5D99] hover:text-white shadow-xs"
                                } hover:-translate-y-0.5`}
                              >
                                <span>View Work</span>
                                <ExternalLink className="w-3.5 h-3.5 text-[#FF9B71]" />
                              </a>
                            ) : (
                              <span className="w-full text-center text-[10px] py-1.5 text-slate-500 italic block select-none">No link attached</span>
                            )}
                          </div>
                        </div>
                      </div>

                    </motion.div>
                  ))}
                </motion.div>

                {/* PREMIUM BENTO DRIVE BANNER AT THE BOTTOM */}
                <div className={`mt-12 rounded-[2.5rem] p-8 sm:p-12 relative overflow-hidden border ${
                  darkMode
                    ? "bg-linear-to-r from-purple-950/20 via-pink-900/5 to-[#FF9B71]/10 border-purple-950/80"
                    : "bg-[#E0D7FF]/20 border-white/60 shadow-xl shadow-purple-50 hover:bg-white/70"
                } transition-all duration-300 hover:scale-[1.005] group`}>
                  
                  {/* Background absolute glowing spheres */}
                  <div className="absolute right-0 top-0 bottom-0 w-[400px] h-[400px] bg-purple-500/10 dark:bg-purple-900/5 blur-3xl rounded-full pointer-events-none -mr-40 -mt-20" />
                  
                  <div className="flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
                    <div className="text-center md:text-left max-w-xl">
                      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[10px] font-mono tracking-widest uppercase mb-4 bg-[#FF9B71]/10 text-[#FF9B71] border border-[#FF9B71]/20">
                        <FolderOpen className="w-3.5 h-3.5" />
                        <span>Visual Asset Vault</span>
                      </div>
                      <h3 className={`font-sans text-2xl sm:text-3xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"} mb-3`}>
                        Curious to See More Creative Archives?
                      </h3>
                      <p className={`text-xs sm:text-sm leading-relaxed ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
                        Access my private Google Drive directory hosting full layout catalogs, pristine brand concept papers, vectors, original Figma boards, poster collections, and cinematic loops.
                      </p>
                    </div>

                    <a
                      href="https://drive.google.com/drive/folders/1Vumj54O_WjZJKTfa0kO5QJYCrsspnX_h"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-8 py-4 rounded-2xl bg-linear-to-r from-purple-500 to-pink-500 text-white font-bold text-xs tracking-wider uppercase shadow-xl hover:shadow-purple-500/10 transform hover:-translate-y-1 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 w-full md:w-auto text-center cursor-pointer"
                    >
                      <span>Explore Google Drive</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Project Detailed Case Study Modal */}
        <ProjectDetailModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          darkMode={darkMode}
        />

        {/* Modal dialog for adding custom CMS projects */}
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs">
            <div
              className={`w-full max-w-lg rounded-3xl p-6 sm:p-8 relative border shadow-2xl ${
                darkMode ? "bg-slate-900 border-purple-950 text-white" : "bg-white border-purple-100 text-slate-800"
              }`}
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-purple-100/10"
              >
                <XCircle className="w-6 h-6 text-pink-400 hover:text-pink-500" />
              </button>

              <h3 className="font-serif text-2xl font-bold mb-6 text-center text-transparent bg-clip-text bg-linear-to-r from-purple-500 via-pink-500 to-amber-500">
                Write Project to Firestore DB
              </h3>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-bold tracking-wider uppercase mb-1.5">Project Title</label>
                  <input
                    id="form-proj-title"
                    type="text"
                    required
                    placeholder="e.g. AuraCart Cosmetics storefront"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-purple-400 ${
                      darkMode ? "bg-slate-950/80 border-purple-950 text-white" : "bg-purple-50/55 border-purple-100 text-slate-800"
                    }`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold tracking-wider uppercase mb-1.5">Main Category</label>
                    <select
                      id="form-proj-category"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-purple-400 ${
                        darkMode ? "bg-slate-900 border-purple-900 text-white" : "bg-purple-50/55 border-purple-100 text-slate-800"
                      }`}
                    >
                      <option value="Development Work">Development Work</option>
                      <option value="Design Work">Design Work</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-wider uppercase mb-1.5">Tags (comma sep)</label>
                    <input
                      id="form-proj-tags"
                      type="text"
                      placeholder="e.g. React, UI/UX, Next.js"
                      value={newTagsStr}
                      onChange={(e) => setNewTagsStr(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-purple-400 ${
                        darkMode ? "bg-slate-950/80 border-purple-950 text-white" : "bg-purple-50/55 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-xs font-bold tracking-wider uppercase">Project Cover Image/Video</label>
                    <div className="flex gap-2 text-[10px] font-bold uppercase tracking-wider">
                      <button
                        type="button"
                        onClick={() => { setUploadOption("upload"); setNewImage(""); setUploadError(null); }}
                        className={`px-2.5 py-1 rounded-md transition-colors ${
                          uploadOption === "upload"
                            ? "bg-[#7C5D99] text-white font-extrabold"
                            : darkMode
                            ? "bg-slate-900 border border-purple-950 text-purple-300"
                            : "bg-[#E0D7FF]/30 border border-[#E0D7FF]/50 text-[#7C5D99]"
                        }`}
                      >
                        Upload Local
                      </button>
                      <button
                        type="button"
                        onClick={() => { setUploadOption("link"); setNewImage(""); setUploadError(null); }}
                        className={`px-2.5 py-1 rounded-md transition-colors ${
                          uploadOption === "link"
                            ? "bg-[#7C5D99] text-white font-extrabold"
                            : darkMode
                            ? "bg-slate-900 border border-purple-950 text-purple-300"
                            : "bg-[#E0D7FF]/30 border border-[#E0D7FF]/50 text-[#7C5D99]"
                        }`}
                      >
                        Paste Link
                      </button>
                    </div>
                  </div>

                  {uploadOption === "link" ? (
                    <input
                      id="form-proj-image"
                      type="url"
                      placeholder="e.g. Unsplash cover photo or video URL"
                      value={newImage}
                      onChange={(e) => setNewImage(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-purple-400 ${
                        darkMode ? "bg-slate-950/80 border-purple-950 text-white" : "bg-purple-50/55 border-purple-100 text-slate-800"
                      }`}
                    />
                  ) : (
                    <div className="space-y-3">
                      <div
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        className={`relative border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-300 ${
                          dragActive 
                            ? "border-[#7C5D99] bg-purple-500/5 scale-[1.01]" 
                            : darkMode 
                            ? "border-purple-950 hover:border-purple-800/80" 
                            : "border-purple-100 bg-[#E0D7FF]/10 hover:border-[#7C5D99]"
                        }`}
                      >
                        <input
                          id="form-file-input"
                          type="file"
                          accept="image/*,video/*"
                          className="hidden"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              handleFileChange(e.target.files[0]);
                            }
                          }}
                        />

                        {isUploading ? (
                          <div className="flex flex-col items-center justify-center py-4">
                            <Loader2 className="w-8 h-8 text-[#7C5D99] animate-spin mb-2" />
                            <span className="text-xs font-semibold text-slate-400">Processing file onto API servers...</span>
                          </div>
                        ) : newImage ? (
                          <div className="flex flex-col items-center justify-center">
                            {isVideoUrl(newImage) ? (
                              <video
                                src={newImage}
                                muted
                                playsInline
                                className="w-full max-h-36 object-cover rounded-xl border border-purple-100/10 mb-3"
                              />
                            ) : (
                              <img
                                src={newImage}
                                alt="Pre-upload custom draft thumbnail"
                                className="w-full max-h-36 object-cover rounded-xl border border-purple-100/10 mb-3"
                                referrerPolicy="no-referrer"
                              />
                            )}
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-emerald-400 block">✓ Attached</span>
                              <button
                                type="button"
                                onClick={() => setNewImage("")}
                                className="text-[10px] text-red-500 hover:text-red-400 font-extrabold uppercase tracking-wide underline cursor-pointer"
                              >
                                Remove File
                              </button>
                            </div>
                          </div>
                        ) : (
                          <label htmlFor="form-file-input" className="cursor-pointer flex flex-col items-center justify-center py-2 group">
                            <Upload className="w-8 h-8 text-[#7C5D99]/40 group-hover:text-[#7C5D99] group-hover:scale-110 transition-all duration-300 mb-2" />
                            <span className={`text-xs font-bold ${darkMode ? "text-purple-300" : "text-slate-700"}`}>
                              Drag &amp; Drop or <span className="text-[#7C5D99] underline">Browse file</span>
                            </span>
                            <span className="text-[10px] text-slate-400 mt-1">Supports images (PNG, JPG, SVG, GIF) and videos (MP4, WEBM)</span>
                          </label>
                        )}
                      </div>

                      {uploadError && (
                        <span className="text-[11px] block font-semibold text-red-400 text-center">
                          ⚠️ {uploadError}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold tracking-wider uppercase mb-1.5">Live/View URL</label>
                    <input
                      id="form-proj-url"
                      type="url"
                      placeholder="e.g. Vercel or Behance link"
                      value={newUrl}
                      onChange={(e) => setNewUrl(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-purple-400 ${
                        darkMode ? "bg-slate-950/85 border-purple-950 text-white" : "bg-purple-50/55 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold tracking-wider uppercase mb-1.5">GitHub URL (Devs only)</label>
                    <input
                      id="form-proj-github"
                      type="url"
                      disabled={newCategory !== "Development Work"}
                      placeholder={newCategory === "Development Work" ? "e.g. GitHub Repository" : "Restricted to Dev category"}
                      value={newGithub}
                      onChange={(e) => setNewGithub(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-purple-400 disabled:opacity-50 disabled:cursor-not-allowed ${
                        darkMode ? "bg-slate-950/85 border-purple-950 text-white" : "bg-purple-50/55 border-purple-100 text-slate-800"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wider uppercase mb-1.5">Description</label>
                  <textarea
                    id="form-proj-desc"
                    required
                    rows={3}
                    placeholder="Describe what you created in detail..."
                    value={newDescription}
                    onChange={(e) => setNewDescription(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-purple-400 resize-none ${
                      darkMode ? "bg-slate-950/80 border-purple-950 text-white" : "bg-purple-50/55 border-purple-100 text-slate-800"
                    }`}
                  />
                </div>

                <button
                  id="form-proj-submit"
                  type="submit"
                  className="mt-2 w-full py-3.5 rounded-xl bg-linear-to-r from-purple-500 to-pink-500 text-white text-xs font-extrabold tracking-widest uppercase shadow-md cursor-pointer hover:opacity-95 transition-all"
                >
                  Post to Cloud Firestore
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
