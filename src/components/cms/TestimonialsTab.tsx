import React, { useState, useEffect } from "react";
import { Testimonial } from "../../types";
import { Plus, Edit, Trash2, Save, XCircle, Search, ArrowUp, ArrowDown, Star, MessageSquare } from "lucide-react";

interface TestimonialsTabProps {
  testimonials: Testimonial[];
  adminDarkMode: boolean;
  onSaveTestimonial: (test: Testimonial) => void;
  onDeleteTestimonial: (id: string) => void;
}

export default function TestimonialsTab({
  testimonials,
  adminDarkMode,
  onSaveTestimonial,
  onDeleteTestimonial
}: TestimonialsTabProps) {
  const [editingTest, setEditingTest] = useState<Testimonial | null>(null);
  const [clientName, setClientName] = useState("");
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [review, setReview] = useState("");
  const [clientPhoto, setClientPhoto] = useState("");
  const [rating, setRating] = useState<number>(5);
  const [displayOrder, setDisplayOrder] = useState<number>(1);

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (!editingTest) {
      setDisplayOrder(testimonials.length + 1);
    }
  }, [testimonials, editingTest]);

  const resetForm = () => {
    setEditingTest(null);
    setClientName("");
    setCompany("");
    setPosition("");
    setReview("");
    setClientPhoto("");
    setRating(5);
    setDisplayOrder(testimonials.length + 1);
  };

  const startEdit = (test: Testimonial) => {
    setEditingTest(test);
    setClientName(test.clientName);
    setCompany(test.company || "");
    setPosition(test.position || "");
    setReview(test.review);
    setClientPhoto(test.clientPhoto || "");
    setRating(test.rating || 5);
    setDisplayOrder(test.displayOrder || 1);

    const formElement = document.getElementById("test-form-anchor");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !review) {
      alert("Please enter the Client Name and Review text.");
      return;
    }

    const payload: Testimonial = {
      id: editingTest ? editingTest.id : `test-${Date.now()}`,
      clientName,
      company,
      position,
      review,
      clientPhoto: clientPhoto || undefined,
      rating: Number(rating) || 5,
      displayOrder: Number(displayOrder) || (testimonials.length + 1)
    };

    onSaveTestimonial(payload);
    alert(editingTest ? "Testimonial updated!" : "Testimonial added successfully!");
    resetForm();
  };

  const handleReorder = (test: Testimonial, direction: "up" | "down") => {
    const sorted = [...testimonials].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    const currentIndex = sorted.findIndex((e) => e.id === test.id);
    if (currentIndex === -1) return;

    let targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= sorted.length) return;

    const targetTest = sorted[targetIndex];

    const tempOrder = test.displayOrder || 1;
    test.displayOrder = targetTest.displayOrder || 2;
    targetTest.displayOrder = tempOrder;

    onSaveTestimonial(test);
    onSaveTestimonial(targetTest);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this client testimonial from database?")) {
      onDeleteTestimonial(id);
    }
  };

  const filteredTestimonials = testimonials
    .filter((e) => e.clientName.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  return (
    <div className="flex flex-col gap-8">
      {/* Form Container */}
      <div
        id="test-form-anchor"
        className={`p-6 sm:p-8 rounded-[2rem] border transition-all ${
          adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-md shadow-purple-100/10"
        }`}
      >
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-purple-100/10">
          <div>
            <h3 className={`font-sans text-xl font-extrabold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
              {editingTest ? "✏️ Edit Client Testimonial" : "⭐ Add Client Testimonial"}
            </h3>
            <p className={`text-[11px] ${adminDarkMode ? "text-purple-300/50" : "text-[#6B5A78]"}`}>
              Display verified 5-star recommendations from freelance design or web development projects.
            </p>
          </div>
          {editingTest && (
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
              Client Name *
            </label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="e.g. John Doe"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Company / Agency
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Stripe Inc."
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Client Position
            </label>
            <input
              type="text"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              placeholder="e.g. Senior Product Lead"
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Client Photo URL
            </label>
            <input
              type="text"
              value={clientPhoto}
              onChange={(e) => setClientPhoto(e.target.value)}
              placeholder="e.g. https://images.unsplash.com/..."
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            />
          </div>

          <div>
            <label className={`block text-xs font-bold mb-2 ${adminDarkMode ? "text-purple-300" : "text-[#4A3B52]"}`}>
              Star Rating (1 to 5)
            </label>
            <select
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className={`w-full p-3 rounded-xl border text-xs ${
                adminDarkMode ? "bg-slate-950 border-purple-900/30 text-purple-100" : "bg-purple-50/50 border-purple-150 text-slate-800"
              }`}
            >
              <option value={5}>⭐⭐⭐⭐⭐ (5 Stars)</option>
              <option value={4}>⭐⭐⭐⭐ (4 Stars)</option>
              <option value={3}>⭐⭐⭐ (3 Stars)</option>
              <option value={2}>⭐⭐ (2 Stars)</option>
              <option value={1}>⭐ (1 Star)</option>
            </select>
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
              Review Description *
            </label>
            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Describe their feedback about your communication speed, code precision, and visual standards..."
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
              <span>{editingTest ? "Update Testimonial" : "Save Testimonial"}</span>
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
            Testimonials Directory ({filteredTestimonials.length})
          </h4>
          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search clients..."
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

        {filteredTestimonials.length === 0 ? (
          <div className="text-center py-12">
            <MessageSquare className="w-12 h-12 text-slate-300 dark:text-purple-900 mx-auto mb-3 opacity-20" />
            <p className="text-xs text-slate-400">No client reviews found matching query.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {filteredTestimonials.map((test, idx) => (
              <div
                key={test.id}
                className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                  adminDarkMode ? "bg-slate-950/40 border-purple-950 hover:bg-slate-950" : "bg-purple-50/10 border-purple-100/40 hover:bg-purple-50/35"
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  {test.clientPhoto ? (
                    <img src={test.clientPhoto} alt="" className="w-10 h-10 rounded-full object-cover" />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400 font-bold text-xs shrink-0">
                      {test.clientName.substring(0, 2).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <span className={`text-xs font-bold block truncate ${adminDarkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                      {test.clientName}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {test.position} @ {test.company} | Rating: {test.rating} Stars
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    disabled={idx === 0}
                    onClick={() => handleReorder(test, "up")}
                    className="p-1.5 rounded-lg bg-slate-100/10 hover:bg-slate-100/20 text-slate-400 disabled:opacity-20 cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    disabled={idx === filteredTestimonials.length - 1}
                    onClick={() => handleReorder(test, "down")}
                    className="p-1.5 rounded-lg bg-slate-100/10 hover:bg-slate-100/20 text-slate-400 disabled:opacity-20 cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => startEdit(test)}
                    className="p-1.5 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 cursor-pointer ml-2"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(test.id)}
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
