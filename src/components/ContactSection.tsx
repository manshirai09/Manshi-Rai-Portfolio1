import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, Sparkles, MessageSquare, Linkedin, Instagram, Github, Youtube } from "lucide-react";
import { AboutConfig } from "../types";

interface ContactSectionProps {
  aboutConfig: AboutConfig | null;
  darkMode: boolean;
  onSubmitMessage: (msg: { name: string; email: string; subject: string; message: string }) => Promise<boolean>;
}

export default function ContactSection({ aboutConfig, darkMode, onSubmitMessage }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      alert("Please fill in all mandatory fields.");
      return;
    }

    setSending(true);
    const result = await onSubmitMessage({ name, email, subject, message });
    setSending(false);

    if (result) {
      setSuccess(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      // Hide success banner after 5 seconds
      setTimeout(() => setSuccess(false), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute bottom-[2%] left-[10%] w-72 h-72 rounded-full bg-linear-to-tr from-purple-200/20 to-pink-200/20 blur-3xl animate-float" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest block mb-3 text-[#FF9B71]">
            Let's Collaborate
          </span>
          <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Get in Touch
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Contact info & Interactive Vector Layout */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-between">
            <div className="flex flex-col gap-6">
              <h3 className={`font-sans text-2xl sm:text-3xl font-light tracking-tight ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                Let’s build something incredible.
              </h3>
              <p className={`text-sm leading-relaxed ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
                Looking to collaborate on a full-stack web application, custom software integration, or responsive user interface workflow? Drop me a line below or send an email directly. I usually respond within 24 hours.
              </p>

              {/* Decorative List */}
              <div className="flex flex-col gap-5 mt-4">
                {[
                  { 
                    icon: <Mail className="w-4 h-4 text-[#7C5D99]" />, 
                    label: "Email Directly", 
                    val: aboutConfig?.email || "er.manshirai@gmail.com",
                    href: `mailto:${aboutConfig?.email || "er.manshirai@gmail.com"}`
                  },
                  { 
                    icon: <Phone className="w-4 h-4 text-[#FF9B71]" />, 
                    label: "Call / WhatsApp", 
                    val: aboutConfig?.phone || "+91-7974499447",
                    href: aboutConfig?.phone ? `tel:${aboutConfig.phone}` : "tel:+917974499447"
                  },
                  { 
                    icon: <MapPin className="w-4 h-4 text-[#7C5D99]" />, 
                    label: "Location Hub", 
                    val: "Mumbai, Maharashtra, India",
                    href: null
                  },
                ].map((item, id) => {
                  const Container = item.href ? "a" : "div";
                  const extraProps = item.href ? { href: item.href, target: "_blank", rel: "noopener noreferrer" } : {};
                  return (
                    <Container
                      key={id}
                      {...extraProps}
                      className={`flex items-center gap-4 group/item ${
                        item.href ? "hover:translate-x-1.5 transition-transform duration-300 cursor-pointer" : ""
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                        darkMode 
                          ? "bg-slate-900 border border-purple-950/40 group-hover/item:border-[#7C5D99]" 
                          : "bg-[#E0D7FF]/40 border border-[#E0D7FF]/60 group-hover/item:border-[#7C5D99] group-hover/item:bg-white"
                      }`}>
                        {item.icon}
                      </div>
                      <div>
                        <span className={`text-[10px] block font-bold tracking-wider uppercase ${darkMode ? "text-purple-300/40" : "text-[#7C5D99]/40"}`}>
                          {item.label}
                        </span>
                        <span className={`text-xs font-semibold block transition-colors duration-200 ${
                          darkMode ? "text-purple-100 group-hover/item:text-[#FF9B71]" : "text-slate-700 group-hover/item:text-[#7C5D99]"
                        }`}>
                          {item.val}
                        </span>
                      </div>
                    </Container>
                  );
                })}
              </div>

              {/* Social Connections */}
              <div className="mt-8 pt-6 border-t border-purple-100/10">
                <span className={`text-[10px] block font-bold tracking-wider uppercase mb-4 ${darkMode ? "text-purple-300/40" : "text-[#7C5D99]/40"}`}>
                  Social Profiles
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    { icon: <Linkedin className="w-4 h-4" />, href: aboutConfig?.socials?.linkedin || "https://www.linkedin.com/in/manshi-rai09/", label: "LinkedIn" },
                    { 
                      icon: (
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                          <path d="M8.228 15.01c.49 0 .855-.094 1.097-.281.24-.188.362-.489.362-.904 0-.38-.114-.66-.341-.838-.228-.178-.58-.267-1.058-.267H5.663v2.29H8.23zm-.233-4.112c.384 0 .685-.081.905-.244.22-.164.331-.416.331-.756 0-.335-.111-.571-.332-.705-.221-.135-.55-.202-.988-.202H5.663v1.907H7.995zM4 3h5.185c1.192 0 2.115.263 2.766.79.651.526.977 1.258.977 2.193 0 .692-.191 1.272-.573 1.74-.383.468-.908.795-1.576.982.842.192 1.487.587 1.936 1.185.45.597.674 1.353.674 2.268 0 1.077-.354 1.937-1.062 2.581C11.699 15.657 10.662 16 9.28 16H4V3zm15.402 6.78c.451 0 .848.077 1.19.231.343.154.622.378.837.673.215.295.367.653.456 1.073.09.421.127.893.111 1.417h-4.908c.026.541.173.961.442 1.261.269.3.655.45 1.157.45.385 0 .7-.063.948-.189.247-.126.471-.341.67-.645l1.047.669c-.332.533-.768.941-1.306 1.222C19.37 16.142 18.665 16.275 17.8 16.275c-.808 0-1.503-.153-2.083-.459-.58-.306-1.046-.732-1.398-1.278-.352-.546-.612-1.188-.781-1.927-.168-.738-.252-1.528-.252-2.371 0-.87.09-1.666.271-2.389.181-.722.457-1.328.828-1.817.371-.489.835-.858 1.39-1.107.556-.25 1.205-.374 1.947-.374.717 0 1.341.118 1.872.353.531.235.973.567 1.326.996.353.429.615.938.786 1.528.17.59.242 1.229.215 1.916H15.69c.007-.492.13-.88.371-1.164.24-.284.593-.426 1.057-.426zm-.124-2.146c-.366 0-.663.11-.893.331-.23.22-.38.544-.45.972h2.646c-.015-.436-.128-.767-.341-.993-.213-.226-.532-.34-.962-.34z M14 5h7v1h-7V5z" />
                        </svg>
                      ), 
                      href: aboutConfig?.socials?.behance || "https://www.behance.net/raisahab6", 
                      label: "Behance" 
                    },
                    { icon: <Instagram className="w-4 h-4" />, href: aboutConfig?.socials?.instagram || "https://www.instagram.com/rai_developer09?igsh=MTQ3dnIwcjFmeno1MA==", label: "Instagram" },
                    { icon: <Github className="w-4 h-4" />, href: aboutConfig?.socials?.github || "https://github.com/manshirai09", label: "GitHub" },
                  ].map((social, i) => (
                    <a
                      key={i}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.label}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-[11px] font-semibold border transition-all duration-300 ${
                        darkMode
                          ? "bg-slate-900 text-purple-300/80 border-purple-950/40 hover:bg-[#7C5D99] hover:text-white hover:scale-105"
                          : "bg-white border-[#E0D7FF] text-[#7C5D99] hover:bg-[#7C5D99] hover:text-white hover:scale-105 hover:shadow-xs hover:shadow-purple-100"
                      }`}
                    >
                      {social.icon}
                      <span>{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Availability and Opportunities Block */}
            <div className={`mt-8 p-6 rounded-[2rem] border relative overflow-hidden group ${
              darkMode ? "bg-purple-950/20 border-purple-900/30" : "bg-white/40 border-white/50 shadow-xs"
            }`}>
              <div className="absolute top-[-30px] right-[-30px] w-20 h-20 rounded-full bg-linear-to-tr from-[#7C5D99]/10 to-pink-500/10 blur-xs group-hover:scale-150 transition-transform duration-500 pointer-events-none" />
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-[#FF9B71] shrink-0 animate-pulse" />
                  <h4 className={`text-sm font-bold uppercase tracking-wider ${darkMode ? "text-purple-200" : "text-[#7C5D99]"}`}>
                    Current Availability
                  </h4>
                </div>
                <p className={`text-xs mb-4 leading-relaxed ${darkMode ? "text-purple-300/70" : "text-[#6B5A78]"}`}>
                  {aboutConfig?.availability || "Available for Hire / Open for New Projects"}
                </p>
                
                <span className={`text-[10px] block font-bold uppercase tracking-widest mb-2 ${darkMode ? "text-purple-300/50" : "text-[#7C5D99]/50"}`}>
                  Open for:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Full-Time Roles",
                    "Internships",
                    "Freelance Contracts",
                    "Remote Opportunities"
                  ].map((opp, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span className={darkMode ? "text-purple-200/90" : "text-slate-700"}>{opp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Request Submit Form */}
          <div className="lg:col-span-12 xl:col-span-7">
            <div className={`p-8 rounded-[2rem] border relative ${
              darkMode ? "bg-slate-900/60 border-purple-950/85 glass-panel-dark animate-float" : "bg-white/40 border-white/50 glass-panel-light shadow-md shadow-purple-100/30 border-4 border-white"
            }`}>
              
              {/* Submission success Banner */}
              {success && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 flex items-center gap-3 animate-pulse-subtle">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <span className="font-bold text-xs block">Message Kept Secure!</span>
                    <span className="text-[10px] text-emerald-400/80">Message written directly to our custom database files.</span>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className={`block text-[10px] font-bold tracking-wider uppercase mb-1.5 ${darkMode ? "text-purple-200" : "text-[#7C5D99]"}`}>How should I call you?</label>
                    <input
                      id="form-contact-name"
                      type="text"
                      required
                      placeholder="Your beautiful name *"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={`w-full px-4.5 py-3 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                        darkMode ? "bg-slate-950/80 border-purple-950/50 text-white" : "bg-white border-purple-100 text-slate-850"
                      }`}
                    />
                  </div>

                  <div>
                    <label className={`block text-[10px] font-bold tracking-wider uppercase mb-1.5 ${darkMode ? "text-purple-200" : "text-[#7C5D99]"}`}>Your Email ID</label>
                    <input
                      id="form-contact-email"
                      type="email"
                      required
                      placeholder="hello@example.com *"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full px-4.5 py-3 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                        darkMode ? "bg-slate-950/80 border-purple-950/50 text-white" : "bg-white border-purple-100 text-slate-850"
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-[10px] font-bold tracking-wider uppercase mb-1.5 ${darkMode ? "text-purple-200" : "text-[#7C5D99]"}`}>Subject of Collaboration</label>
                  <input
                    id="form-contact-subject"
                    type="text"
                    placeholder="e.g., Brand Package, App Mockup Design *"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={`w-full px-4.5 py-3 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                      darkMode ? "bg-slate-950/80 border-purple-950/50 text-white" : "bg-white border-purple-100 text-slate-850"
                    }`}
                  />
                </div>

                <div>
                  <label className={`block text-[10px] font-bold tracking-wider uppercase mb-1.5 ${darkMode ? "text-purple-200" : "text-[#7C5D99]"}`}>Detailed Message</label>
                  <textarea
                    id="form-contact-message"
                    required
                    rows={5}
                    placeholder="Write down details of your design ideas here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`w-full px-4.5 py-3 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] resize-none ${
                      darkMode ? "bg-slate-950/80 border-purple-950/50 text-white" : "bg-white border-purple-100 text-slate-850"
                    }`}
                  />
                </div>

                <button
                  id="form-contact-submit"
                  type="submit"
                  disabled={sending}
                  className="w-full py-3.5 rounded-full bg-[#7C5D99] text-white font-black text-xs tracking-widest uppercase shadow-md hover:shadow-purple-200/40 transform hover:-translate-y-0.5 hover:scale-[1.01] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {sending ? (
                    <span>Writing to DB...</span>
                  ) : (
                    <>
                      <span>Transmit Message</span>
                      <Send className="w-4 h-4 text-white" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
