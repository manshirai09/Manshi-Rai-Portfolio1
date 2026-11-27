import React, { useState, useEffect } from "react";
import { Education } from "../../types";
import { Plus, Edit, Trash2, Save, XCircle, Search, ArrowUp, ArrowDown, GraduationCap } from "lucide-react";

interface EducationTabProps {
  education: Education[];
  adminDarkMode: boolean;
  onSaveEducation: (edu: Education) => void;
  onDeleteEducation: (id: string) => void;
}

export default function EducationTab({
  education,
  adminDarkMode,
  onSaveEducation,
  onDeleteEducation
}: EducationTabProps) {
  const [editingEdu, setEditingEdu] = useState<Education | null>(null);
  const [institute, setInstitute] = useState("");
  const [degree, setDegree] = useState("");
  const [branch, setBranch] = useState("");
  const [startYear, setStartYear] = useState("");
  const [endYear, setEndYear] = useState("");
  const [grade, setGrade] = useState("");
  const [description, setDescription] = useState("");
  const [displayOrder, setDisplayOrder] = useState<number>(1);

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!editingEdu) {
      setDisplayOrder(education.length + 1);
    }
  }, [education, editingEdu]);

  const resetForm = () => {
    setEditingEdu(null);
    setInstitute("");
    setDegree("");
    setBranch("");
    setStartYear("");
    setEndYear("");
    setGrade("");
    setDescription("");
    setDisplayOrder(education.length + 1);
  };

  const startEdit = (edu: Education) => {
    setEditingEdu(edu);
    setInstitute(edu.institute);
    setDegree(edu.degree);
    setBranch(edu.branch);
    setStartYear(edu.startYear);
    setEndYear(edu.endYear);
    setGrade(edu.grade || "");
    setDescription(edu.description);
    setDisplayOrder(edu.displayOrder || 1);

    const formElement = document.getElementById("edu-form-anchor");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!institute || !degree || !branch || !startYear || !endYear || !description) {
      alert("Please fill in all required fields (Institute, Degree, Branch, Years, and Description).");
      return;
    }

    const payload: Education = {
      id: editingEdu ? editingEdu.id : `edu-${Date.now()}`,
      institute,
      degree,
      branch,
      startYear,
      endYear,
      grade: grade || undefined,
      description,
      displayOrder: Number(displayOrder) || (education.length + 1)
    };

    onSaveEducation(payload);
    alert(editingEdu ? "Education milestone updated!" : "Education milestone added!");
    resetForm();
  };

  const handleReorder = (edu: Education, direction: "up" | "down") => {
    const sorted = [...education].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    const currentIndex = sorted.findIndex((e) => e.id === edu.id);
    if (currentIndex === -1) return;

    let targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= sorted.length) return;

    const targetEdu = sorted[targetIndex];

    const tempOrder = edu.displayOrder || 1;
    edu.displayOrder = targetEdu.displayOrder || 2;
    targetEdu.displayOrder = tempOrder;

    onSaveEducation(edu);
    onSaveEducation(targetEdu);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this academic record?")) {
      onDeleteEducation(id);
    }
  };

  const filteredEducation = education
    .filter((e) => {
      const matchSearch = e.institute.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          e.degree.toLowerCase().includes(searchQuery.toLowerCase());
      return matchSearch;
    })
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  return (
    <div className="flex flex-col gap-8">
      {/* Form Container */}
      <div
        id="edu-form-anchor"
        className={`p-6 sm:p-8 rounded-[2rem] border transition-all ${
          adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-md shadow-purple-100/10"
        }`}
      >
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-purple-100/10">
          <div>
            <h3 className={`font-sans text-xl font-extrabold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
              {editingEdu ? "✏️ Edit Academic Milestone" : "🎓 Add Academic Milestone"}
            </h3>
            <p className={`text-[11px] ${adminDarkMode ? "text-purple-300/50" : "text-[#6B5A78]"}`}>
              Deploy dynamic academic certificates, CGPA achievements, and degrees onto the education segment.
            </p>
          </div>
          {editingEdu && (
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
              Institute Name *
            </label>
            <input
              type="text"
              value={institute}
              onChange={(e) => setInstitute(e.target.value)}
              placeholder="e.g. Delhi Technological University"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Degree / Qualification *
            </label>
            <input
              type="text"
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
              placeholder="e.g. Bachelor of Technology"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Branch / Major *
            </label>
            <input
              type="text"
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              placeholder="e.g. Computer Science & Engineering"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
                Start Year *
              </label>
              <input
                type="text"
                value={startYear}
                onChange={(e) => setStartYear(e.target.value)}
                placeholder="2021"
                className={`w-full p-3 rounded-xl border text-xs ${
                  adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
                }`}
              />
            </div>
            <div>
              <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
                End Year *
              </label>
              <input
                type="text"
                value={endYear}
                onChange={(e) => setEndYear(e.target.value)}
                placeholder="2025"
                className={`w-full p-3 rounded-xl border text-xs ${
                  adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
                }`}
              />
            </div>
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Grade / CGPA (Optional)
            </label>
            <input
              type="text"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              placeholder="e.g. 9.1 CGPA or 96.4%"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Display Order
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

          <div className="md:col-span-2">
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Description *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add key highlights, coursework, medals, clubs, or academic focus..."
              rows={4}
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
              <span>{editingEdu ? "Update Milestone" : "Save Milestone"}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Directory List */}
      <div
        className={`p-6 sm:p-8 rounded-[2rem] border transition-all ${
          adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-md shadow-purple-100/10"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-purple-100/10 pb-4">
          <h4 className={`font-sans font-bold text-base ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Academic Directory ({filteredEducation.length})
          </h4>
          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search education..."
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

        {filteredEducation.length === 0 ? (
          <div className="text-center py-12">
            <GraduationCap className="w-12 h-12 text-slate-300 dark:text-purple-900 mx-auto mb-3 opacity-20" />
            <p className="text-xs text-slate-400">No education achievements found matching query.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredEducation.map((edu, idx) => (
              <div
                key={edu.id}
                className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                  adminDarkMode ? "bg-slate-950/40 border-purple-950 hover:bg-slate-950" : "bg-purple-50/10 border-purple-100/40 hover:bg-purple-50/35"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400">
                    <GraduationCap className="w-4.5 h-4.5" />
                  </div>
                  <div className="min-w-0">
                    <span className={`text-xs font-bold block truncate ${adminDarkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                      {edu.degree}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {edu.institute} ({edu.startYear} - {edu.endYear}) {edu.grade ? `| Grade: ${edu.grade}` : ""}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    disabled={idx === 0}
                    onClick={() => handleReorder(edu, "up")}
                    className="p-1.5 rounded-lg bg-slate-100/10 hover:bg-slate-100/20 text-slate-400 disabled:opacity-20 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    disabled={idx === filteredEducation.length - 1}
                    onClick={() => handleReorder(edu, "down")}
                    className="p-1.5 rounded-lg bg-slate-100/10 hover:bg-slate-100/20 text-slate-400 disabled:opacity-20 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => startEdit(edu)}
                    className="p-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 cursor-pointer ml-2"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(edu.id)}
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
