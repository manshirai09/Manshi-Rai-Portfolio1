import React, { useState, useEffect } from "react";
import { Skill } from "../../types";
import { Plus, Edit, Trash2, Save, XCircle, Search, ArrowUp, ArrowDown, Sparkles, ShieldCheck } from "lucide-react";

interface SkillsTabProps {
  skills: Skill[];
  adminDarkMode: boolean;
  onSaveSkill: (skill: Skill) => void;
  onDeleteSkill: (id: string) => void;
}

export default function SkillsTab({
  skills,
  adminDarkMode,
  onSaveSkill,
  onDeleteSkill
}: SkillsTabProps) {
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState<"development" | "design" | "tools" | "progress">("development");
  const [percentage, setPercentage] = useState<number>(85);
  const [color, setColor] = useState("");
  const [displayOrder, setDisplayOrder] = useState<number>(1);
  const [isDevTool, setIsDevTool] = useState(true); // Helper to define tool division

  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  useEffect(() => {
    if (!editingSkill) {
      setDisplayOrder(skills.length + 1);
    }
  }, [skills, editingSkill]);

  const resetForm = () => {
    setEditingSkill(null);
    setName("");
    setCategory("development");
    setPercentage(85);
    setColor("");
    setDisplayOrder(skills.length + 1);
    setIsDevTool(true);
  };

  const startEdit = (sk: Skill) => {
    setEditingSkill(sk);
    setName(sk.name);
    setCategory(sk.category);
    setPercentage(sk.percentage || 85);
    setColor(sk.color || "");
    setDisplayOrder(sk.displayOrder || 1);
    setIsDevTool(!sk.id.includes("design"));

    const formElement = document.getElementById("skill-form-anchor");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      alert("Please enter a skill name.");
      return;
    }

    // Generate clean ID depending on tool type or generic prefix
    let genId = editingSkill ? editingSkill.id : `skill-${Date.now()}`;
    if (!editingSkill && category === "tools") {
      genId = isDevTool ? `tool-dev-${Date.now()}` : `tool-design-${Date.now()}`;
    }

    const payload: Skill = {
      id: genId,
      name,
      category,
      percentage: category === "progress" ? Number(percentage) : undefined,
      color: color || undefined,
      displayOrder: Number(displayOrder) || (skills.length + 1),
      tags: category === "tools" ? [isDevTool ? "dev" : "design"] : undefined
    };

    onSaveSkill(payload);
    alert(editingSkill ? "Skill updated in database!" : "Skill appended to database!");
    resetForm();
  };

  const handleReorder = async (sk: Skill, direction: "up" | "down") => {
    const sorted = [...skills].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    const currentIndex = sorted.findIndex((s) => s.id === sk.id);
    if (currentIndex === -1) return;

    let targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= sorted.length) return;

    const targetSk = sorted[targetIndex];

    const tempOrder = sk.displayOrder || 1;
    sk.displayOrder = targetSk.displayOrder || 2;
    targetSk.displayOrder = tempOrder;

    onSaveSkill(sk);
    onSaveSkill(targetSk);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this skill from technical ecosystem?")) {
      onDeleteSkill(id);
    }
  };

  const filteredSkills = skills
    .filter((sk) => {
      const matchesSearch = sk.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = categoryFilter === "all" || sk.category === categoryFilter;
      return matchesSearch && matchesCat;
    })
    .sort((a, b) => {
      // Sort by category first, then order
      const catOrder = { development: 1, design: 2, tools: 3, progress: 4 };
      const catA = catOrder[a.category] || 99;
      const catB = catOrder[b.category] || 99;
      if (catA !== catB) return catA - catB;
      return (a.displayOrder || 0) - (b.displayOrder || 0);
    });

  return (
    <div className="flex flex-col gap-8">
      {/* Editor Form Panel */}
      <div
        id="skill-form-anchor"
        className={`p-6 sm:p-8 rounded-[2rem] border transition-all ${
          adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-md shadow-purple-100/10"
        }`}
      >
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-purple-100/10">
          <div>
            <h3 className={`font-sans text-xl font-extrabold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
              {editingSkill ? "✏️ Edit Technical Skill" : "🛠️ Add Dynamic Technical Skill"}
            </h3>
            <p className={`text-[11px] ${adminDarkMode ? "text-purple-300/50" : "text-[#6B5A78]"}`}>
              Deploy technologies, proficiency values, or tool configurations dynamically onto the portfolio.
            </p>
          </div>
          {editingSkill && (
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
            {/* Skill Name */}
            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                Skill/Technology Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Docker, TypeScript, Webpack"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                }`}
              />
            </div>

            {/* Category selection */}
            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                Ecosystem Placement <span className="text-red-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                }`}
              >
                <option value="development">Core Competency - Full Stack Development</option>
                <option value="design">Core Competency - UI / Graphic Design</option>
                <option value="tools">Tool Badge (VS Code, Figma, Photoshop, Git)</option>
                <option value="progress">Proficiency Progress Bar (Frontend, Backend)</option>
              </select>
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

            {/* Conditional Tools properties */}
            {category === "tools" && (
              <div className="flex flex-col gap-2">
                <span className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-0.5">
                  Tool Domain Division
                </span>
                <div className="flex gap-4 mt-1.5">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="tool-domain"
                      checked={isDevTool}
                      onChange={() => setIsDevTool(true)}
                      className="text-[#7C5D99] focus:ring-[#7C5D99]"
                    />
                    <span className="text-xs font-semibold">Development Tools</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="tool-domain"
                      checked={!isDevTool}
                      onChange={() => setIsDevTool(false)}
                      className="text-[#7C5D99] focus:ring-[#7C5D99]"
                    />
                    <span className="text-xs font-semibold">Design Tools</span>
                  </label>
                </div>
              </div>
            )}

            {/* Conditional Progress properties */}
            {category === "progress" && (
              <div>
                <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                  Proficiency Percentage (1 - 100) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  required
                  value={percentage}
                  onChange={(e) => setPercentage(Number(e.target.value))}
                  className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                    adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                  }`}
                />
              </div>
            )}

            {/* Color field (hex value or gradient classes) */}
            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                {category === "progress"
                  ? "Tailwind Gradient Color class (e.g. 'from-purple-400 to-pink-400')"
                  : "Hex Color (e.g. '#007ACC' for tool, or ignore for competency)"}
              </label>
              <input
                type="text"
                placeholder={category === "progress" ? "from-purple-400 to-pink-400" : "#7C5D99"}
                value={color}
                onChange={(e) => setColor(e.target.value)}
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
            <span>Commit Skill to Database</span>
          </button>
        </form>
      </div>

      {/* Dynamic Skills Grid board */}
      <div className={`p-6 sm:p-8 rounded-[2rem] border ${
        adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-xs"
      }`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-purple-100/10">
          <h3 className={`font-sans text-lg font-bold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Skills Ecosystem Listing ({filteredSkills.length})
          </h3>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            {/* Search */}
            <div className="relative flex-1 sm:flex-initial">
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-9 pr-4 py-1.5 rounded-xl border text-xs focus:outline-hidden ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                }`}
              />
            </div>

            {/* Filter Category */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold focus:outline-hidden ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-purple-200" : "bg-white border-purple-100 text-slate-700"
              }`}
            >
              <option value="all">All Layers</option>
              <option value="development">Full Stack</option>
              <option value="design">UI/UX Design</option>
              <option value="tools">Tools</option>
              <option value="progress">Proficiency Bars</option>
            </select>
          </div>
        </div>

        {/* Skills list table inventory */}
        {filteredSkills.length === 0 ? (
          <div className="text-center py-12">
            <Sparkles className="w-12 h-12 text-[#7C5D99]/20 mx-auto mb-2" />
            <p className="text-xs text-slate-400">No skill records in local view. Click "Return" or edit queries.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3.5">
            {filteredSkills.map((sk, idx) => (
              <div
                key={sk.id}
                className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                  adminDarkMode ? "bg-slate-950/40 border-purple-950/60 hover:bg-slate-950/80" : "bg-[#E0D7FF]/10 border-purple-100/40 hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  {/* Reordering indicators */}
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => handleReorder(sk, "up")}
                      className={`p-1 rounded-sm border ${idx === 0 ? "text-slate-600 border-transparent cursor-not-allowed" : "text-[#7C5D99] dark:text-purple-300 border-purple-900/10 hover:bg-purple-500/5 cursor-pointer"}`}
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <span className="text-[10px] font-mono font-extrabold">{sk.displayOrder || idx + 1}</span>
                    <button
                      type="button"
                      disabled={idx === filteredSkills.length - 1}
                      onClick={() => handleReorder(sk, "down")}
                      className={`p-1 rounded-sm border ${idx === filteredSkills.length - 1 ? "text-slate-600 border-transparent cursor-not-allowed" : "text-[#7C5D99] dark:text-purple-300 border-purple-900/10 hover:bg-purple-500/5 cursor-pointer"}`}
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-xs font-black dark:text-purple-100">{sk.name}</h4>
                      <span className={`text-[8px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        sk.category === "development" ? "bg-purple-500/10 text-purple-400 border border-purple-500/20" :
                        sk.category === "design" ? "bg-pink-500/10 text-pink-400 border border-pink-500/20" :
                        sk.category === "tools" ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" :
                        "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      }`}>
                        {sk.category}
                      </span>
                      {sk.category === "tools" && (
                        <span className="text-[8px] text-slate-400">
                          ({sk.tags && sk.tags.includes("dev") ? "Dev Tool" : "Design Tool"})
                        </span>
                      )}
                    </div>

                    {sk.category === "progress" && (
                      <div className="flex items-center gap-2 w-48 sm:w-64 mt-1.5">
                        <div className="w-full bg-slate-950 p-[1px] rounded-full h-2 border border-purple-950/20 overflow-hidden">
                          <div className={`h-full rounded-full bg-linear-to-r ${sk.color || "from-purple-400 to-pink-400"}`} style={{ width: `${sk.percentage}%` }} />
                        </div>
                        <span className="text-[10px] font-bold text-pink-400">{sk.percentage}%</span>
                      </div>
                    )}

                    {sk.category === "tools" && sk.color && (
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: sk.color }} />
                        <span className="text-[9px] font-mono font-bold text-slate-500">{sk.color}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => startEdit(sk)}
                    className="p-2 rounded-lg bg-[#7C5D99]/10 border border-[#7C5D99]/20 text-[#7C5D99] dark:text-purple-300 hover:bg-[#7C5D99]/20 transition-all cursor-pointer"
                    title="Edit Record"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(sk.id)}
                    className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all cursor-pointer"
                    title="Delete Record"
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
