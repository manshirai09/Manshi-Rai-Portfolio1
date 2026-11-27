import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, Mail, MessageCircle, X, Sparkles, Send } from "lucide-react";
import { doc, onSnapshot, getDoc, setDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { LiveChatConfig } from "../types";

interface LiveChatWidgetProps {
  darkMode: boolean;
}

export default function LiveChatWidget({ darkMode }: LiveChatWidgetProps) {
  const [config, setConfig] = useState<LiveChatConfig>({
    whatsappEnabled: true,
    emailEnabled: true,
    whatsappNumber: "+91-7974499447",
    defaultMessage: "Hi Manshi, I'm interested in working with you on a project!",
    supportEmail: "er.manshirai@gmail.com",
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const chatConfigRef = doc(db, "configs", "live_chat");
    const unsub = onSnapshot(chatConfigRef, (docSnap) => {
      if (docSnap.exists()) {
        setConfig(docSnap.data() as LiveChatConfig);
      } else {
        // Seed default config in background
        setDoc(chatConfigRef, config).catch(err => console.warn(err));
      }
    }, (error) => {
      console.warn("Live chat subscription denied.", error);
    });

    return () => unsub();
  }, []);

  if (!config.whatsappEnabled && !config.emailEnabled) return null;

  const handleWhatsApp = () => {
    const formattedMsg = encodeURIComponent(config.defaultMessage);
    const cleanNumber = config.whatsappNumber.replace(/[^0-9+]/g, "");
    window.open(`https://wa.me/${cleanNumber}?text=${formattedMsg}`, "_blank");
  };

  const handleEmail = () => {
    window.open(`mailto:${config.supportEmail}?subject=Project Consultation Request`, "_blank");
  };

  return (
    <div id="live-chat-puck" className="fixed bottom-6 left-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 15 }}
            className={`absolute bottom-16 left-0 w-80 rounded-2xl shadow-2xl border overflow-hidden ${
              darkMode
                ? "bg-slate-900/95 border-purple-900/40 text-purple-100"
                : "bg-white border-[#E0D7FF] text-slate-800"
            }`}
          >
            {/* Header */}
            <div className={`p-4 flex items-center justify-between border-b ${
              darkMode ? "border-purple-950/80 bg-slate-950/40" : "border-[#E0D7FF]/60 bg-[#FAF7FF]"
            }`}>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FF9B71]" />
                <div>
                  <h4 className="text-xs font-black tracking-tight">Direct Client Comms</h4>
                  <p className={`text-[9px] ${darkMode ? "text-purple-400" : "text-slate-500"}`}>
                    Connect instantly with Manshi Rai
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className={`p-1 rounded-lg transition-all ${
                  darkMode ? "text-purple-400 hover:bg-slate-800" : "text-slate-500 hover:bg-slate-100"
                }`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content List */}
            <div className="p-4 flex flex-col gap-3">
              {config.whatsappEnabled && (
                <button
                  onClick={handleWhatsApp}
                  className="w-full flex items-center gap-3.5 p-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/25 border border-emerald-500/20 hover:border-emerald-500/40 text-emerald-400 transition-all text-left cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-emerald-300">WhatsApp Live Chat</span>
                    <span className="text-[10px] text-emerald-400/70">Average response: under 1 hour</span>
                  </div>
                </button>
              )}

              {config.emailEnabled && (
                <button
                  onClick={handleEmail}
                  className="w-full flex items-center gap-3.5 p-3 rounded-xl bg-purple-500/10 hover:bg-purple-500/25 border border-purple-500/20 hover:border-purple-500/40 text-purple-400 transition-all text-left cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-purple-400" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-purple-300">Direct Support Email</span>
                    <span className="text-[10px] text-purple-400/70">Inquiries answered in 12-24 hours</span>
                  </div>
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="p-4 rounded-full bg-linear-to-r from-emerald-500 via-[#7C5D99] to-pink-500 text-white shadow-xl cursor-pointer group flex items-center gap-2"
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <MessageSquare className="w-5 h-5" />
        <span className="text-xs font-bold leading-none hidden md:inline">Contact Support</span>
        {isOpen && <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-ping" />}
      </motion.button>
    </div>
  );
}
