import React, { useState } from "react";
import { FAQ } from "../types";
import { HelpCircle, ChevronDown, ChevronUp, MessageCircle } from "lucide-react";

interface FAQSectionProps {
  faqs: FAQ[];
  darkMode: boolean;
}

export default function FAQSection({ faqs, darkMode }: FAQSectionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const sorted = [...faqs].sort((a, b) => a.displayOrder - b.displayOrder);

  const fallbackFAQs: FAQ[] = [
    {
      id: "faq-fallback-1",
      question: "What is your typical budget range for custom freelance projects?",
      answer: "My typical budget range is $1,000 to $10,000+ depending on the complexity, scale, and timeline of the application. I also work with pre-defined milestone scopes for early-stage startup MVPs.",
      displayOrder: 1
    },
    {
      id: "faq-fallback-2",
      question: "Do you offer post-launch maintenance and support?",
      answer: "Yes, I offer monthly retainer agreements covering serverless database optimization, analytics monitoring, performance tuning, and scaling support as your client base expands.",
      displayOrder: 2
    },
    {
      id: "faq-fallback-3",
      question: "What is your main technology stack for web development?",
      answer: "My primary stack is the MERN stack (MongoDB, Express, React, Node.js) paired with TypeScript, Tailwind CSS, and Firestore for highly-secure serverless database needs. I prioritize clean, type-safe structures.",
      displayOrder: 3
    },
    {
      id: "faq-fallback-4",
      question: "How do you handle security in full-stack applications?",
      answer: "I implement zero-trust Firebase rules, encrypted JWT authorization headers, secure cookie-handling, schema validation on API gateways, and rigorous input sanitation to defend against malicious exploits.",
      displayOrder: 4
    }
  ];

  const listToRender = sorted.length > 0 ? sorted : fallbackFAQs;

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FF9B71]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-widest block mb-3 text-[#FF9B71]">
            Curated Answers
          </span>
          <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Frequently Asked Questions
          </h2>
          <p className={`text-sm mt-4 max-w-lg mx-auto leading-relaxed ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
            Clear, honest answers regarding my professional engineering guidelines, timelines, and collaboration practices.
          </p>
        </div>

        {/* Accordion List */}
        <div className="flex flex-col gap-4">
          {listToRender.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-[1.5rem] border overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? darkMode
                      ? "bg-purple-950/25 border-purple-800/40"
                      : "bg-white border-[#E0D7FF] shadow-md shadow-purple-150/10"
                    : darkMode
                      ? "bg-purple-950/10 border-purple-900/15 hover:bg-purple-950/15"
                      : "bg-white/40 backdrop-blur-md border-[#E0D7FF]/40 hover:bg-white"
                }`}
              >
                {/* Accordion Trigger Header */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className={`p-2 rounded-xl shrink-0 ${
                      darkMode ? "bg-slate-900 border border-purple-950" : "bg-purple-50"
                    }`}>
                      <HelpCircle className="w-4 h-4 text-purple-400" />
                    </div>
                    <span className={`font-sans font-bold text-sm tracking-tight leading-snug truncate sm:whitespace-normal ${
                      darkMode ? "text-purple-200" : "text-[#4A3B52]"
                    }`}>
                      {faq.question}
                    </span>
                  </div>

                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#FF9B71] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#7C5D99] shrink-0" />
                  )}
                </button>

                {/* Accordion Expandable Content Panel */}
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[500px] border-t border-purple-100/5 dark:border-purple-950/10" : "max-h-0"
                  }`}
                >
                  <div className={`p-6 text-xs leading-relaxed ${darkMode ? "text-purple-300/75" : "text-[#6B5A78]"}`}>
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
