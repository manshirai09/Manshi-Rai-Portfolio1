import React, { useState, useEffect } from "react";
import { Experience } from "../../types";
import { Plus, Edit, Trash2, Save, XCircle, Search, ArrowUp, ArrowDown, Briefcase } from "lucide-react";

interface ExperienceTabProps {
  experiences: Experience[];
  adminDarkMode: boolean;
  onSaveExperience: (exp: Experience) => void;
  onDeleteExperience: (id: string) => void;
}

export default function ExperienceTab({
  experiences,
  adminDarkMode,
  onSaveExperience,
  onDeleteExperience
}: ExperienceTabProps) {
  const [editingExp, setEditingExp] = useState<Experience | null>(null);
  const [companyName, setCompanyName] = useState("");
  const [role, setRole] = useState("");
  const [employmentType, setEmploymentType] = useState("Full-Time");
  const [duration, setDuration] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [skillsUsedInput, setSkillsUsedInput] = useState("");
  const [companyLogo, setCompanyLogo] = useState("");
  const [displayOrder, setDisplayOrder] = useState<number>(1);

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!editingExp) {
      setDisplayOrder(experiences.length + 1);
    }
  }, [experiences, editingExp]);

  const resetForm = () => {
    setEditingExp(null);
    setCompanyName("");
    setRole("");
    setEmploymentType("Full-Time");
    setDuration("");
    setLocation("");
    setDescription("");
    setSkillsUsedInput("");
    setCompanyLogo("");
    setDisplayOrder(experiences.length + 1);
  };

  const startEdit = (exp: Experience) => {
    setEditingExp(exp);
    setCompanyName(exp.companyName);
    setRole(exp.role);
    setEmploymentType(exp.employmentType || "Full-Time");
    setDuration(exp.duration);
    setLocation(exp.location || "");
    setDescription(exp.description);
    setSkillsUsedInput((exp.skillsUsed || []).join(", "));
    setCompanyLogo(exp.companyLogo || "");
    setDisplayOrder(exp.displayOrder || 1);

    const formElement = document.getElementById("exp-form-anchor");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !role || !duration || !description) {
      alert("Please populate the required fields: Company Name, Role, Duration, and Description.");
      return;
    }

    const skillsArray = skillsUsedInput
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const payload: Experience = {
      id: editingExp ? editingExp.id : `exp-${Date.now()}`,
      companyName,
      role,
      employmentType,
      duration,
      location,
      description,
      skillsUsed: skillsArray,
      companyLogo: companyLogo || undefined,
      displayOrder: Number(displayOrder) || (experiences.length + 1)
    };

    onSaveExperience(payload);
    alert(editingExp ? "Experience timeline updated!" : "Experience added to timeline!");
    resetForm();
  };

  const handleReorder = (exp: Experience, direction: "up" | "down") => {
    const sorted = [...experiences].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    const currentIndex = sorted.findIndex((e) => e.id === exp.id);
    if (currentIndex === -1) return;

    let targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= sorted.length) return;

    const targetExp = sorted[targetIndex];

    const tempOrder = exp.displayOrder || 1;
    exp.displayOrder = targetExp.displayOrder || 2;
    targetExp.displayOrder = tempOrder;

    onSaveExperience(exp);
    onSaveExperience(targetExp);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this experience record from database?")) {
      onDeleteExperience(id);
    }
  };

  const filteredExperiences = experiences
    .filter((e) => {
      const matchSearch = e.companyName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          e.role.toLowerCase().includes(searchQuery.toLowerCase());
      return matchSearch;
    })
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  return (
    <div className="flex flex-col gap-8">
      {/* Form Container */}
      <div
        id="exp-form-anchor"
        className={`p-6 sm:p-8 rounded-[2rem] border transition-all ${
          adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-md shadow-purple-100/10"
        }`}
      >
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-purple-100/10">
          <div>
            <h3 className={`font-sans text-xl font-extrabold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
              {editingExp ? "✏️ Edit Professional Experience" : "💼 Add Professional Experience"}
            </h3>
            <p className={`text-[11px] ${adminDarkMode ? "text-purple-300/50" : "text-[#6B5A78]"}`}>
              Synchronize employment roles, duration, skills, and logos in the professional timeline.
            </p>
          </div>
          {editingExp && (
            <button
              type="button"
              onClick={resetForm}
              className="px-3.5 py-1.5 rounded-xl border text-xs font-bold bg-slate-200/5 hover:bg-slate-200/10 text-purple-300 border-purple-900/40 transition-all cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Company Name *
            </label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. Acme Tech Solutions"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Role / Position *
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Lead Full Stack Engineer"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Employment Type
            </label>
            <select
              value={employmentType}
              onChange={(e) => setEmploymentType(e.target.value)}
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            >
              <option value="Full-Time">Full-Time</option>
              <option value="Freelance">Freelance</option>
              <option value="Internship">Internship</option>
              <option value="Remote">Remote</option>
              <option value="Part-Time">Part-Time</option>
              <option value="Contract">Contract</option>
            </select>
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Duration * (e.g. June 2024 - Present)
            </label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="e.g. March 2024 - Present"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Bengaluru, India"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Company Logo Image URL
            </label>
            <input
              type="text"
              value={companyLogo}
              onChange={(e) => setCompanyLogo(e.target.value)}
              placeholder="e.g. https://images.unsplash.com/..."
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div className="md:col-span-2">
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Skills / Technologies Used (comma-separated list)
            </label>
            <input
              type="text"
              value={skillsUsedInput}
              onChange={(e) => setSkillsUsedInput(e.target.value)}
              placeholder="e.g. React, Node.js, Express, MongoDB, Firebase Security"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div className="md:col-span-2">
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Description *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detail your accomplishments, key feature milestones, and architecture choices..."
              rows={4}
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Display Order (Priority ranking in timeline)
            </label>
            <input
              type="number"
              value={displayOrder}
              onChange={(e) => setDisplayOrder(Number(e.target.value))}
              className={`w-full p-3 rounded-xl border text-xs ${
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
              <span>{editingExp ? "Update Record" : "Save Experience"}</span>
            </button>
          </div>
        </form>
      </div>

      {/* List Container */}
      <div
        className={`p-6 sm:p-8 rounded-[2rem] border transition-all ${
          adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-md shadow-purple-100/10"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-purple-100/10 pb-4">
          <h4 className={`font-sans font-bold text-base ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Timeline Directory ({filteredExperiences.length})
          </h4>
          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search experience..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`pl-9 pr-4 py-2 rounded-xl border text-xs ${
                  adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
                }`}
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>
        </div>

        {filteredExperiences.length === 0 ? (
          <div className="text-center py-12">
            <Briefcase className="w-12 h-12 text-slate-300 dark:text-purple-900 mx-auto mb-3 opacity-20" />
            <p className="text-xs text-slate-400">No experience logs found matching search filter.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredExperiences.map((exp, idx) => (
              <div
                key={exp.id}
                className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                  adminDarkMode ? "bg-slate-950/40 border-purple-950 hover:bg-slate-950" : "bg-purple-50/10 border-purple-100/40 hover:bg-purple-50/35"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {exp.companyLogo ? (
                    <img src={exp.companyLogo} alt="" className="w-10 h-10 rounded-xl object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
                      <Briefcase className="w-4.5 h-4.5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <span className={`text-xs font-bold block truncate ${adminDarkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                      {exp.role}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {exp.companyName} ({exp.duration})
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  {/* Reordering */}
                  <button
                    disabled={idx === 0}
                    onClick={() => handleReorder(exp, "up")}
                    className="p-1.5 rounded-lg bg-slate-100/10 hover:bg-slate-100/20 text-slate-400 disabled:opacity-20 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    disabled={idx === filteredExperiences.length - 1}
                    onClick={() => handleReorder(exp, "down")}
                    className="p-1.5 rounded-lg bg-slate-100/10 hover:bg-slate-100/20 text-slate-400 disabled:opacity-20 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => startEdit(exp)}
                    className="p-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 cursor-pointer ml-2"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(exp.id)}
                    className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 cursor-pointer"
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
