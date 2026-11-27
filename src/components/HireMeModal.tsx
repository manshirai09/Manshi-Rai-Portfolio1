import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Paperclip, Loader2, Sparkles, AlertCircle, CheckCircle } from "lucide-react";
import { addDoc, collection, doc, setDoc } from "firebase/firestore";
import { db } from "../lib/firebase";

interface HireMeModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export default function HireMeModal({ isOpen, onClose, darkMode }: HireMeModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [country, setCountry] = useState("");
  const [projectType, setProjectType] = useState("Full Stack Web Application");
  const [budgetRange, setBudgetRange] = useState("$1,000 - $3,000");
  const [timeline, setTimeline] = useState("1 - 3 Months");
  const [preferredCommunication, setPreferredCommunication] = useState("Email");
  const [description, setDescription] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setAttachment(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !projectType || !budgetRange || !timeline || !description) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      let attachmentUrl = "";
      if (attachment) {
        setUploading(true);
        const base64Str = await fileToBase64(attachment);
        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            filename: attachment.name,
            base64: base64Str
          })
        });
        
        if (uploadRes.ok) {
          const data = await uploadRes.json();
          attachmentUrl = data.url;
        } else {
          console.error("Attachment upload failed");
        }
        setUploading(false);
      }

      const id = `hire-${Date.now()}`;
      const payload = {
        id,
        name,
        email,
        companyName,
        country,
        projectType,
        budgetRange,
        timeline,
        preferredCommunication,
        description,
        attachmentUrl,
        status: "new",
        createdAt: new Date().toISOString()
      };

      // Store in Firebase
      await setDoc(doc(db, "hireMe", id), payload);

      // Create an in-app notification for the CMS admin
      const notifId = `notif-hire-${Date.now()}`;
      await setDoc(doc(db, "notifications", notifId), {
        id: notifId,
        title: "New Hire Inquiry Received!",
        description: `Client ${name} requested a proposal for a ${projectType} with a budget of ${budgetRange}.`,
        type: "hire_me",
        read: false,
        createdAt: new Date().toISOString()
      });

      // Send Server Email Notification to Administrator
      try {
        await fetch("/api/notify-admin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "Hire Me Proposal Request",
            clientName: name,
            email,
            companyName,
            country,
            projectType,
            budgetRange,
            timeline,
            preferredCommunication,
            description,
            attachmentUrl
          })
        });
      } catch (err) {
        console.warn("Mail dispatch skipped or logged internally.", err);
      }

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        // Reset form
        setName("");
        setEmail("");
        setCompanyName("");
        setCountry("");
        setProjectType("Full Stack Web Application");
        setBudgetRange("$1,000 - $3,000");
        setTimeline("1 - 3 Months");
        setPreferredCommunication("Email");
        setDescription("");
        setAttachment(null);
      }, 3000);

    } catch (err: any) {
      console.error(err);
      setErrorMsg("Failed to submit request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 15 }}
            className={`relative w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border ${
              darkMode
                ? "bg-slate-900/95 border-purple-900/40 text-purple-100"
                : "bg-white border-[#E0D7FF] text-slate-800"
            }`}
          >
            {/* Modal Header */}
            <div className={`p-6 border-b flex items-center justify-between ${
              darkMode ? "border-purple-950/80 bg-slate-950/40" : "border-[#E0D7FF]/60 bg-[#FAF7FF]"
            }`}>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FF9B71]" />
                <div>
                  <h3 className={`font-sans text-xl font-bold tracking-tight ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                    Hire Me Proposal Request
                  </h3>
                  <p className={`text-[11px] ${darkMode ? "text-purple-400/60" : "text-slate-500"}`}>
                    Launch a project with tailored fullstack, design, or branding systems.
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className={`p-2 rounded-xl transition-all ${
                  darkMode ? "text-purple-400 hover:bg-slate-800 hover:text-white" : "text-slate-500 hover:bg-slate-100"
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 max-h-[70vh] overflow-y-auto">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle className="w-16 h-16 text-emerald-400 mb-4 animate-bounce" />
                  <h4 className="text-2xl font-bold tracking-tight mb-2 text-emerald-400">Proposal Dispatched!</h4>
                  <p className={`text-sm max-w-md ${darkMode ? "text-purple-300" : "text-slate-600"}`}>
                    Thank you for your proposal request. Your project details have been safely registered and the administrator has been notified. We will reach out shortly!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {errorMsg && (
                    <div className="p-4 rounded-xl flex items-center gap-2.5 bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Basic Info Rows */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Your Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Richard Hendricks"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                          darkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Contact Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. richard@piedpiper.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                          darkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Company Name (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Pied Piper Inc."
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                          darkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Your Location (Country)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. United States"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                          darkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Dropdowns fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Project Class / Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={projectType}
                        onChange={(e) => setProjectType(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                          darkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                        }`}
                      >
                        <option value="Full Stack Web Application">Full Stack Web Application</option>
                        <option value="MERN Stack Application">MERN Stack Application</option>
                        <option value="REST API Integration">REST API Integration</option>
                        <option value="Admin / Analytics Dashboard">Admin / Analytics Dashboard</option>
                        <option value="Firebase / Cloud Sync Setup">Firebase / Cloud Sync Setup</option>
                        <option value="UI/UX Visual Prototyping">UI/UX Visual Prototyping</option>
                        <option value="Brand Strategy & Graphic Assets">Brand Strategy & Graphic Assets</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Estimated Budget Scope <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={budgetRange}
                        onChange={(e) => setBudgetRange(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                          darkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                        }`}
                      >
                        <option value="Under $1,000">Under $1,000</option>
                        <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                        <option value="$3,000 - $5,000">$3,000 - $5,000</option>
                        <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                        <option value="$10,000+">$10,000+</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Timeline Requirement <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                          darkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                        }`}
                      >
                        <option value="Urgent (< 2 Weeks)">Urgent (&lt; 2 Weeks)</option>
                        <option value="2 - 4 Weeks">2 - 4 Weeks</option>
                        <option value="1 - 3 Months">1 - 3 Months</option>
                        <option value="3+ Months">3+ Months</option>
                        <option value="Ongoing Collaboration">Ongoing Collaboration</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Preferred Comms Method
                      </label>
                      <select
                        value={preferredCommunication}
                        onChange={(e) => setPreferredCommunication(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                          darkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                        }`}
                      >
                        <option value="Email">Email Contact</option>
                        <option value="Google Meet">Google Meet</option>
                        <option value="WhatsApp Text / Call">WhatsApp Text / Call</option>
                        <option value="Telegram Chat">Telegram Chat</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                      Detailed Project Scope / Requirements <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="e.g. We require a responsive dashboard tracking warehouse inventory with dual database backup, high security, and offline support..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] resize-none ${
                        darkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                      }`}
                    />
                  </div>

                  {/* Attachment Upload (Optional) */}
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                      Brief / Attachment File (PDF, Images - Optional)
                    </label>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className={`px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
                          darkMode
                            ? "bg-slate-800 hover:bg-slate-700 text-purple-300 border-purple-950/40"
                            : "bg-[#E0D7FF]/20 hover:bg-[#E0D7FF]/40 text-[#7C5D99] border-[#E0D7FF]"
                        }`}
                      >
                        <Paperclip className="w-4 h-4 text-pink-400" />
                        <span>{attachment ? "Change Attachment" : "Choose File"}</span>
                      </button>
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*,application/pdf"
                        className="hidden"
                      />
                      {attachment && (
                        <div className="flex items-center gap-1.5 bg-purple-950/30 text-purple-300 text-xs px-3 py-1.5 rounded-xl border border-purple-800/40">
                          <span className="truncate max-w-[200px]">{attachment.name}</span>
                          <button
                            type="button"
                            onClick={() => setAttachment(null)}
                            className="text-pink-400 hover:text-pink-300 ml-1"
                          >
                            &times;
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="mt-2 flex justify-end gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className={`px-5 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                        darkMode
                          ? "bg-slate-800 text-purple-300 border-purple-950/40 hover:bg-slate-700"
                          : "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200"
                      }`}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting || uploading}
                      className="px-6 py-2.5 rounded-xl bg-linear-to-r from-purple-500 via-pink-500 to-amber-500 hover:opacity-90 text-white font-extrabold text-xs shadow-lg shadow-purple-500/20 flex items-center gap-2 transition-all cursor-pointer"
                    >
                      {submitting || uploading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>{uploading ? "Uploading file..." : "Sending..."}</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Submit Proposal</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
