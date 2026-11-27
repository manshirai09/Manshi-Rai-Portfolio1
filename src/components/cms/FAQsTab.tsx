import React, { useState, useEffect } from "react";
import { FAQ } from "../../types";
import { Plus, Edit, Trash2, Save, XCircle, Search, ArrowUp, ArrowDown, HelpCircle } from "lucide-react";

interface FAQsTabProps {
  faqs: FAQ[];
  adminDarkMode: boolean;
  onSaveFAQ: (faq: FAQ) => void;
  onDeleteFAQ: (id: string) => void;
}

export default function FAQsTab({
  faqs,
  adminDarkMode,
  onSaveFAQ,
  onDeleteFAQ
}: FAQsTabProps) {
  const [editingFAQ, setEditingFAQ] = useState<FAQ | null>(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [displayOrder, setDisplayOrder] = useState<number>(1);

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!editingFAQ) {
      setDisplayOrder(faqs.length + 1);
    }
  }, [faqs, editingFAQ]);

  const resetForm = () => {
    setEditingFAQ(null);
    setQuestion("");
    setAnswer("");
    setDisplayOrder(faqs.length + 1);
  };

  const startEdit = (faq: FAQ) => {
    setEditingFAQ(faq);
    setQuestion(faq.question);
    setAnswer(faq.answer);
    setDisplayOrder(faq.displayOrder || 1);

    const formElement = document.getElementById("faq-form-anchor");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question || !answer) {
      alert("Please enter both the Question and the Answer.");
      return;
    }

    const payload: FAQ = {
      id: editingFAQ ? editingFAQ.id : `faq-${Date.now()}`,
      question,
      answer,
      displayOrder: Number(displayOrder) || (faqs.length + 1)
    };

    onSaveFAQ(payload);
    alert(editingFAQ ? "FAQ updated!" : "FAQ appended to database!");
    resetForm();
  };

  const handleReorder = (faq: FAQ, direction: "up" | "down") => {
    const sorted = [...faqs].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    const currentIndex = sorted.findIndex((e) => e.id === faq.id);
    if (currentIndex === -1) return;

    let targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= sorted.length) return;

    const targetFaq = sorted[targetIndex];

    const tempOrder = faq.displayOrder || 1;
    faq.displayOrder = targetFaq.displayOrder || 2;
    targetFaq.displayOrder = tempOrder;

    onSaveFAQ(faq);
    onSaveFAQ(targetFaq);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this FAQ record from database?")) {
      onDeleteFAQ(id);
    }
  };

  const filteredFAQs = faqs
    .filter((e) => e.question.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  return (
    <div className="flex flex-col gap-8">
      {/* Form Container */}
      <div
        id="faq-form-anchor"
        className={`p-6 sm:p-8 rounded-[2rem] border transition-all ${
          adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-md shadow-purple-100/10"
        }`}
      >
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-purple-100/10">
          <div>
            <h3 className={`font-sans text-xl font-extrabold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
              {editingFAQ ? "✏️ Edit FAQ Entry" : "❓ Add FAQ Entry"}
            </h3>
            <p className={`text-[11px] ${adminDarkMode ? "text-purple-300/50" : "text-[#6B5A78]"}`}>
              Configure answers for commonly asked developer questions regarding budgets, retainer support, and tech specs.
            </p>
          </div>
          {editingFAQ && (
            <button
              type="button"
              onClick={resetForm}
              className="px-3.5 py-1.5 rounded-xl border text-xs font-bold bg-slate-200/5 hover:bg-slate-200/10 text-purple-300 border-purple-900/40 transition-all cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5">
          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Question *
            </label>
            <input
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g. Do you offer post-launch support retianers?"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Detailed Answer *
            </label>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Enter the complete structured answer to display in the accordion layout..."
              rows={4}
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="px-6 py-3 rounded-xl font-bold bg-[#FF9B71] hover:bg-[#ff8a5c] text-white flex items-center gap-2 cursor-pointer transition-all duration-300 text-xs shadow-md shadow-[#FF9B71]/10"
            >
              <Save className="w-4 h-4" />
              <span>{editingFAQ ? "Update FAQ" : "Save FAQ"}</span>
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
            FAQs Directory ({filteredFAQs.length})
          </h4>
          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search FAQs..."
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

        {filteredFAQs.length === 0 ? (
          <div className="text-center py-12">
            <HelpCircle className="w-12 h-12 text-slate-300 dark:text-purple-900 mx-auto mb-3 opacity-20" />
            <p className="text-xs text-slate-400">No FAQ pairs found matching search query.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredFAQs.map((faq, idx) => (
              <div
                key={faq.id}
                className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                  adminDarkMode ? "bg-slate-950/40 border-purple-950 hover:bg-slate-950" : "bg-purple-50/10 border-purple-100/40 hover:bg-purple-50/35"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 font-bold text-xs shrink-0">
                    ?
                  </div>
                  <div className="min-w-0">
                    <span className={`text-xs font-bold block truncate ${adminDarkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                      {faq.question}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium line-clamp-1">
                      {faq.answer}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    disabled={idx === 0}
                    onClick={() => handleReorder(faq, "up")}
                    className="p-1.5 rounded-lg bg-slate-100/10 hover:bg-slate-100/20 text-slate-400 disabled:opacity-20 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    disabled={idx === filteredFAQs.length - 1}
                    onClick={() => handleReorder(faq, "down")}
                    className="p-1.5 rounded-lg bg-slate-100/10 hover:bg-slate-100/20 text-slate-400 disabled:opacity-20 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => startEdit(faq)}
                    className="p-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 cursor-pointer ml-2"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(faq.id)}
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
