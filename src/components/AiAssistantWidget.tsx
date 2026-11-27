import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bot, Send, X, Loader2, Sparkles, MessageSquare } from "lucide-react";

interface ChatMessage {
  role: "user" | "assistant";
  text: string;
}

interface AiAssistantWidgetProps {
  darkMode: boolean;
}

export default function AiAssistantWidget({ darkMode }: AiAssistantWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Hi! I'm Manshi's AI Portfolio Assistant. Ask me anything about her skills, experience, verified certificates, MERN stacks, services, or completed projects!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: userText }]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userText,
          chatHistory: messages.slice(-8), // Send last 8 messages for context
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
      } else {
        const errData = await res.json().catch(() => ({}));
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            text: errData.error || "I'm having trouble connecting to my brain right now. Please try again or email Manshi directly!",
          },
        ]);
      }
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Oops, network error! Please verify your internet connection and try querying again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="ai-assistant-puck" className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 15 }}
            className={`absolute bottom-16 right-0 w-85 rounded-2xl shadow-2xl border overflow-hidden flex flex-col h-[450px] ${
              darkMode
                ? "bg-slate-900/95 border-purple-900/40 text-purple-100"
                : "bg-white border-[#E0D7FF] text-slate-800"
            }`}
          >
            {/* Header */}
            <div className={`p-4 flex items-center justify-between border-b shrink-0 ${
              darkMode ? "border-purple-950/80 bg-slate-950/40" : "border-[#E0D7FF]/60 bg-[#FAF7FF]"
            }`}>
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5 text-purple-400" />
                <div>
                  <h4 className="text-xs font-black tracking-tight">Manshi's AI Assistant</h4>
                  <p className={`text-[9px] ${darkMode ? "text-purple-400" : "text-slate-500"}`}>
                    Powered by Gemini 3.5-flash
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

            {/* Scrollable Conversation area */}
            <div
              ref={scrollRef}
              className="p-4 flex-1 overflow-y-auto flex flex-col gap-3 text-xs scroll-smooth"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      msg.role === "user"
                        ? "bg-linear-to-r from-purple-500 to-pink-500 text-white font-semibold rounded-tr-xs"
                        : darkMode
                        ? "bg-slate-950 border border-purple-950/50 text-purple-200 rounded-tl-xs"
                        : "bg-purple-50/70 border border-purple-100 text-slate-700 rounded-tl-xs"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className={`rounded-2xl px-4 py-3 flex items-center gap-2 ${
                    darkMode ? "bg-slate-950 text-purple-400" : "bg-purple-50/50 text-slate-500"
                  }`}>
                    <Loader2 className="w-4 h-4 animate-spin text-[#FF9B71]" />
                    <span className="text-[10px]">Thinking...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Form Input Footer */}
            <form
              onSubmit={handleSend}
              className={`p-3 border-t flex gap-2 shrink-0 ${
                darkMode ? "border-purple-950/85 bg-slate-950/40" : "border-[#E0D7FF]/60 bg-[#FAF7FF]"
              }`}
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask: 'What MERN projects has she completed?'"
                className={`flex-1 px-3 py-2 rounded-xl text-xs border focus:outline-hidden focus:ring-2 focus:ring-purple-500/50 ${
                  darkMode
                    ? "bg-slate-900 border-purple-950/60 text-white placeholder-purple-300/10"
                    : "bg-white border-purple-200 text-slate-800 placeholder-slate-400"
                }`}
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-linear-to-r from-purple-500 to-pink-500 text-white hover:opacity-90 shadow-sm transition-all cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher Puck */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="p-4 rounded-full bg-linear-to-r from-purple-600 via-pink-500 to-amber-500 text-white shadow-xl cursor-pointer group flex items-center gap-2"
        whileHover={{ scale: 1.08, y: -2 }}
        whileTap={{ scale: 0.95 }}
      >
        <Bot className="w-5 h-5 animate-pulse" />
        <span className="text-xs font-bold leading-none hidden md:inline">AI Agent Support</span>
        {isOpen && <div className="absolute -top-1 -right-1 w-3 h-3 bg-pink-500 rounded-full animate-ping" />}
      </motion.button>
    </div>
  );
}
