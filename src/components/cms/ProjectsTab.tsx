import React, { useState, useEffect } from "react";
import { Project } from "../../types";
import { Plus, Edit, Trash2, Save, XCircle, Search, UploadCloud, ArrowUp, ArrowDown, ExternalLink, ShieldAlert } from "lucide-react";

interface ProjectsTabProps {
  projects: Project[];
  adminDarkMode: boolean;
  onSaveProject: (proj: Project) => void;
  onDeleteProject: (id: string) => void;
}

export default function ProjectsTab({
  projects,
  adminDarkMode,
  onSaveProject,
  onDeleteProject
}: ProjectsTabProps) {
  const [editingProj, setEditingProj] = useState<Project | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Development Work");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [tags, setTags] = useState("");
  const [url, setUrl] = useState("");
  const [github, setGithub] = useState("");
  const [displayOrder, setDisplayOrder] = useState<number>(1);
  const [featured, setFeatured] = useState(false);
  const [status, setStatus] = useState<"published" | "draft">("published");

  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [uploadingImg, setUploadingImg] = useState(false);

  useEffect(() => {
    if (!editingProj) {
      setDisplayOrder(projects.length + 1);
    }
  }, [projects, editingProj]);

  const resetForm = () => {
    setEditingProj(null);
    setTitle("");
    setCategory("Development Work");
    setDescription("");
    setImage("");
    setTags("");
    setUrl("");
    setGithub("");
    setDisplayOrder(projects.length + 1);
    setFeatured(false);
    setStatus("published");
  };

  const startEdit = (proj: Project) => {
    setEditingProj(proj);
    setTitle(proj.title);
    setCategory(proj.category);
    setDescription(proj.description);
    setImage(proj.image);
    setTags(proj.tags ? proj.tags.join(", ") : "");
    setUrl(proj.url || "");
    setGithub(proj.github || "");
    setDisplayOrder(proj.displayOrder || 1);
    setFeatured(proj.featured || false);
    setStatus(proj.status || "published");

    const formElement = document.getElementById("project-form-anchor");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImg(true);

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
      setImage(data.url);
    } catch (err) {
      console.error(err);
      alert("Failed to upload image. Please try again.");
    } finally {
      setUploadingImg(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) {
      alert("Please fill in Title and Description.");
      return;
    }

    const payload: Project = {
      id: editingProj ? editingProj.id : `proj-${Date.now()}`,
      title,
      category,
      description,
      image: image || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      tags: tags ? tags.split(",").map(t => t.trim()).filter(Boolean) : [category],
      url: url || undefined,
      github: github || undefined,
      displayOrder: Number(displayOrder) || (projects.length + 1),
      featured,
      status,
      isCustom: true
    };

    onSaveProject(payload);
    alert(editingProj ? "Project updated successfully!" : "Project added successfully!");
    resetForm();
  };

  const handleReorder = async (proj: Project, direction: "up" | "down") => {
    const sorted = [...projects].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    const currentIndex = sorted.findIndex((p) => p.id === proj.id);
    if (currentIndex === -1) return;

    let targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= sorted.length) return;

    const targetProj = sorted[targetIndex];

    const tempOrder = proj.displayOrder || 1;
    proj.displayOrder = targetProj.displayOrder || 2;
    targetProj.displayOrder = tempOrder;

    onSaveProject(proj);
    onSaveProject(targetProj);
  };

  const handleDelete = (id: string, isCustom?: boolean) => {
    if (!isCustom) {
      alert("Default system templates cannot be deleted.");
      return;
    }
    if (window.confirm("Are you sure you want to delete this project permanently from Firestore?")) {
      onDeleteProject(id);
    }
  };

  // Filtered lists
  const filteredProjects = projects
    .filter((proj) => {
      const matchesSearch =
        proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        proj.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory =
        categoryFilter === "all" ||
        proj.category === categoryFilter;

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "published" && proj.status !== "draft") ||
        (statusFilter === "draft" && proj.status === "draft");

      return matchesSearch && matchesCategory && matchesStatus;
    })
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  return (
    <div className="flex flex-col gap-8">
      {/* Editor Form Panel */}
      <div
        id="project-form-anchor"
        className={`p-6 sm:p-8 rounded-[2rem] border transition-all ${
          adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-md shadow-purple-100/10"
        }`}
      >
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-purple-100/10">
          <div>
            <h3 className={`font-sans text-xl font-extrabold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
              {editingProj ? "✏️ Edit Project Record" : "➕ Add New Portfolio Project"}
            </h3>
            <p className={`text-[11px] ${adminDarkMode ? "text-purple-300/50" : "text-[#6B5A78]"}`}>
              Deploy robust MERN stack applications or Graphic Design case files directly to the showcase grids.
            </p>
          </div>
          {editingProj && (
            <button
              type="button"
              onClick={resetForm}
              className="px-3.5 py-1.5 rounded-xl border text-xs font-bold bg-slate-200/5 hover:bg-slate-200/10 text-purple-300 border-purple-900/40 transition-all cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Title */}
            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                Project Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. zenith-commerce-api"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                }`}
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                Category Selection <span className="text-red-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                }`}
              >
                <option value="Development Work">Full Stack Development Work</option>
                <option value="Design Work">UI / Graphic Design Work</option>
              </select>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                Tech Stack / Tag badges (Comma-separated)
              </label>
              <input
                type="text"
                placeholder="React.js, Node.js, Express, Tailwind CSS, Firestore"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                }`}
              />
            </div>

            {/* Display Order */}
            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                Display Order
              </label>
              <input
                type="number"
                min="1"
                required
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                }`}
              />
            </div>

            {/* GitHub Repo Link */}
            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                GitHub Repository Link
              </label>
              <input
                type="url"
                placeholder="https://github.com/manshirai/..."
                value={github}
                onChange={(e) => setGithub(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                }`}
              />
            </div>

            {/* Live Demo URL */}
            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                Live Production / Demo Link
              </label>
              <input
                type="url"
                placeholder="https://app.manshirai.com"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                }`}
              />
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                required
                rows={3}
                placeholder="Describe your design patterns, architectural challenges, database structures, or graphic guidelines implemented..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                }`}
              />
            </div>

            {/* Image Upload/Link */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-8">
                <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                  Project Showcase Image URL
                </label>
                <input
                  type="text"
                  placeholder="Paste an Unsplash image URL or click upload on the right"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                    adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                  }`}
                />
              </div>

              <div className="md:col-span-4">
                <label className="relative flex flex-col items-center justify-center h-10 border border-dashed border-[#7C5D99]/40 rounded-xl cursor-pointer hover:bg-purple-500/5 duration-200">
                  <div className="flex items-center gap-2">
                    <UploadCloud className="w-4 h-4 text-[#FF9B71]" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#7C5D99] dark:text-purple-300">
                      {uploadingImg ? "Uploading..." : "Upload File"}
                    </span>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    disabled={uploadingImg}
                  />
                </label>
              </div>
            </div>

            {/* Quick Preview Image */}
            {image && (
              <div className="md:col-span-2">
                <span className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">Image Preview</span>
                <div className="relative w-40 h-24 rounded-xl overflow-hidden border border-purple-500/20 bg-slate-950/20">
                  <img src={image} alt="Preview" className="w-full h-full object-cover" />
                </div>
              </div>
            )}

            {/* Feature & Status row */}
            <div className="md:col-span-2 flex flex-col sm:flex-row gap-6 p-4 rounded-xl bg-purple-500/5 border border-purple-500/10 mt-2">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="rounded text-[#7C5D99] focus:ring-[#7C5D99]"
                />
                <span className="text-xs font-bold text-slate-700 dark:text-purple-200">
                  ⭐ Featured Project
                </span>
              </label>

              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-700 dark:text-purple-200">Status:</span>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="project-status"
                    value="published"
                    checked={status === "published"}
                    onChange={() => setStatus("published")}
                    className="text-[#7C5D99] focus:ring-[#7C5D99]"
                  />
                  <span className="text-xs font-semibold">Published</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="project-status"
                    value="draft"
                    checked={status === "draft"}
                    onChange={() => setStatus("draft")}
                    className="text-[#7C5D99] focus:ring-[#7C5D99]"
                  />
                  <span className="text-xs font-semibold text-amber-500">Draft</span>
                </label>
              </div>
            </div>

          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-[#7C5D99] hover:bg-[#6b4d88] text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-md hover:scale-[1.01] active:scale-95 transition-all cursor-pointer"
          >
            <Save className="w-4 h-4 text-[#FF9B71] inline mr-1" />
            <span>Commit Project to Database</span>
          </button>
        </form>
      </div>

      {/* Database Inventory Search Board */}
      <div className={`p-6 sm:p-8 rounded-[2rem] border ${
        adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-xs"
      }`}>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 pb-4 border-b border-purple-100/10">
          <h3 className={`font-sans text-lg font-bold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Projects Database Inventory ({filteredProjects.length})
          </h3>

          {/* Search and Filters panel */}
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 sm:flex-initial">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-9 pr-4 py-1.5 rounded-xl border text-xs focus:outline-hidden ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                }`}
              />
            </div>

            {/* Category Filter */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold focus:outline-hidden ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-purple-200" : "bg-white border-purple-100 text-slate-700"
              }`}
            >
              <option value="all">All Categories</option>
              <option value="Development Work">Full Stack Dev</option>
              <option value="Design Work">Graphic Design</option>
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold focus:outline-hidden ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-purple-200" : "bg-white border-purple-100 text-slate-700"
              }`}
            >
              <option value="all">All Status</option>
              <option value="published">Published</option>
              <option value="draft">Drafts Only</option>
            </select>
          </div>
        </div>

        {/* Projects inventory table list */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-12">
            <ShieldAlert className="w-12 h-12 text-[#7C5D99]/20 mx-auto mb-2" />
            <p className="text-xs text-slate-400">No project records match the current filters.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filteredProjects.map((proj, idx) => (
              <div
                key={proj.id}
                className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                  adminDarkMode ? "bg-slate-950/40 border-purple-950/60 hover:bg-slate-950/80" : "bg-[#E0D7FF]/10 border-purple-100/40 hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  {/* Handle order indicators */}
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => handleReorder(proj, "up")}
                      className={`p-1 rounded-sm border ${idx === 0 ? "text-slate-600 border-transparent cursor-not-allowed" : "text-[#7C5D99] dark:text-purple-300 border-purple-900/10 hover:bg-purple-500/5 cursor-pointer"}`}
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <span className="text-[10px] font-mono font-extrabold">{proj.displayOrder || idx + 1}</span>
                    <button
                      type="button"
                      disabled={idx === filteredProjects.length - 1}
                      onClick={() => handleReorder(proj, "down")}
                      className={`p-1 rounded-sm border ${idx === filteredProjects.length - 1 ? "text-slate-600 border-transparent cursor-not-allowed" : "text-[#7C5D99] dark:text-purple-300 border-purple-900/10 hover:bg-purple-500/5 cursor-pointer"}`}
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                  </div>

                  <img src={proj.image} alt="" className="w-12 h-12 rounded-lg object-cover bg-slate-950/20 shrink-0" />

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h4 className="text-xs font-black truncate max-w-[200px] dark:text-purple-100">{proj.title}</h4>
                      {proj.featured && (
                        <span className="text-[9px] px-1.5 py-0.2 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 font-extrabold rounded-sm uppercase">
                          Featured
                        </span>
                      )}
                      {proj.status === "draft" && (
                        <span className="text-[9px] px-1.5 py-0.2 bg-amber-500/10 text-amber-500 border border-amber-500/20 font-extrabold rounded-sm uppercase">
                          Draft
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-500 dark:text-purple-300/60 line-clamp-1 mb-1 leading-normal max-w-lg">
                      {proj.description}
                    </p>
                    <div className="flex gap-2">
                      <span className="text-[9px] uppercase font-bold text-[#7C5D99] dark:text-purple-400">
                        {proj.category}
                      </span>
                      {proj.github && (
                        <a href={proj.github} target="_blank" rel="noreferrer" className="text-[9px] text-[#FF9B71] hover:underline inline-flex items-center gap-0.5">
                          <span>GitHub</span>
                          <ExternalLink className="w-2 h-2" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => startEdit(proj)}
                    className="p-2 rounded-lg bg-[#7C5D99]/10 border border-[#7C5D99]/20 text-[#7C5D99] dark:text-purple-300 hover:bg-[#7C5D99]/20 transition-all cursor-pointer"
                    title="Edit Record"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(proj.id, proj.isCustom)}
                    disabled={!proj.isCustom}
                    className={`p-2 rounded-lg transition-all ${
                      proj.isCustom
                        ? "bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 cursor-pointer"
                        : "bg-slate-200/5 text-slate-400 cursor-not-allowed border border-transparent"
                    }`}
                    title={proj.isCustom ? "Delete Record" : "Default system assets cannot be deleted"}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
