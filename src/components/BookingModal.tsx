import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, Clock, Video, User, Mail, Sparkles, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../lib/firebase";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export default function BookingModal({ isOpen, onClose, darkMode }: BookingModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [meetingType, setMeetingType] = useState<"meet" | "zoom" | "phone" | "whatsapp">("meet");
  const [purpose, setPurpose] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !date || !time || !meetingType || !purpose) {
      setErrorMsg("Please fill in all mandatory fields.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      const id = `booking-${Date.now()}`;
      const payload = {
        id,
        name,
        email,
        company,
        date,
        time,
        meetingType,
        purpose,
        notes,
        createdAt: new Date().toISOString()
      };

      // Store in Firebase
      await setDoc(doc(db, "bookings", id), payload);

      // Create Notification in CMS
      const notifId = `notif-booking-${Date.now()}`;
      await setDoc(doc(db, "notifications", notifId), {
        id: notifId,
        title: "New Booking Scheduled!",
        description: `${name} has requested a ${meetingType === "meet" ? "Google Meet" : meetingType === "zoom" ? "Zoom" : meetingType === "whatsapp" ? "WhatsApp Call" : "Phone Call"} on ${date} at ${time}.`,
        type: "booking",
        read: false,
        createdAt: new Date().toISOString()
      });

      // Send Server Email Notification to Administrator
      try {
        await fetch("/api/notify-admin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            type: "Meeting Appointment Booking",
            clientName: name,
            email,
            company,
            date,
            time,
            meetingType,
            purpose,
            notes
          })
        });
      } catch (err) {
        console.warn("Mail dispatch skipped.", err);
      }

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        // Reset form
        setName("");
        setEmail("");
        setCompany("");
        setDate("");
        setTime("");
        setMeetingType("meet");
        setPurpose("");
        setNotes("");
      }, 3000);

    } catch (err: any) {
      console.error(err);
      setErrorMsg("Failed to book appointment. Please try again.");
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

          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 15 }}
            className={`relative w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl border ${
              darkMode
                ? "bg-slate-900/95 border-purple-900/40 text-purple-100"
                : "bg-white border-[#E0D7FF] text-slate-800"
            }`}
          >
            {/* Header */}
            <div className={`p-6 border-b flex items-center justify-between ${
              darkMode ? "border-purple-950/80 bg-slate-950/40" : "border-[#E0D7FF]/60 bg-[#FAF7FF]"
            }`}>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#FF9B71]" />
                <div>
                  <h3 className={`font-sans text-xl font-bold tracking-tight ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                    Schedule a Meeting
                  </h3>
                  <p className={`text-[11px] ${darkMode ? "text-purple-400/60" : "text-slate-500"}`}>
                    Sync calendars to discuss projects, integrations, or career tracks.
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

            {/* Content */}
            <div className="p-6 max-h-[70vh] overflow-y-auto">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle className="w-16 h-16 text-emerald-400 mb-4 animate-bounce" />
                  <h4 className="text-2xl font-bold tracking-tight mb-2 text-emerald-400">Meeting Requested!</h4>
                  <p className={`text-sm max-w-sm ${darkMode ? "text-purple-300" : "text-slate-600"}`}>
                    Your scheduled slot has been successfully transmitted. The administrator has been notified. We will confirm the meeting invite link shortly!
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  {errorMsg && (
                    <div className="p-4 rounded-xl flex items-center gap-2.5 bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* Basic user info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Gilfoyle"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                          darkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Your Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. gilfoyle@piedpiper.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                          darkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                        }`}
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Company Name / Brand
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Pied Piper"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                          darkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Date & Time selection */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Preferred Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split("T")[0]}
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                          darkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Preferred Time slot <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="time"
                        required
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                          darkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Meeting Type & Purpose */}
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Preferred Meeting platform <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          { value: "meet", label: "Google Meet" },
                          { value: "zoom", label: "Zoom Call" },
                          { value: "phone", label: "Phone Call" },
                          { value: "whatsapp", label: "WhatsApp" }
                        ].map((item) => (
                          <button
                            type="button"
                            key={item.value}
                            onClick={() => setMeetingType(item.value as any)}
                            className={`px-3 py-2.5 rounded-xl border text-center text-xs font-semibold transition-all cursor-pointer ${
                              meetingType === item.value
                                ? "bg-linear-to-r from-purple-500 to-pink-500 text-white border-transparent shadow-xs"
                                : darkMode
                                ? "bg-slate-950 border-purple-950 text-purple-300 hover:bg-slate-800"
                                : "bg-purple-50/40 border-purple-100 text-slate-700 hover:bg-purple-100/40"
                            }`}
                          >
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Meeting Purpose <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Full Stack Project scoping & timeline review"
                        value={purpose}
                        onChange={(e) => setPurpose(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                          darkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                        }`}
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-wider text-purple-400 mb-1.5">
                        Agenda Notes (Optional)
                      </label>
                      <textarea
                        rows={3}
                        placeholder="e.g. Let's discuss backend options (NodeJS vs Python) and security requirements..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] resize-none ${
                          darkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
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
                      disabled={submitting}
                      className="px-6 py-2.5 rounded-xl bg-linear-to-r from-purple-500 via-pink-500 to-amber-500 hover:opacity-90 text-white font-extrabold text-xs shadow-lg shadow-purple-500/20 flex items-center gap-2 transition-all cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Scheduling...</span>
                        </>
                      ) : (
                        <>
                          <Clock className="w-4 h-4" />
                          <span>Confirm Booking</span>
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
