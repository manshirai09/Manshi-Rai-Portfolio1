import React, { useState, useMemo } from "react";
import { Certificate } from "../types";
import { Search, Award, ExternalLink, Calendar, CheckCircle, FileText, Bookmark, Share2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CertificatesSectionProps {
  certificates: Certificate[];
  darkMode: boolean;
}

export default function CertificatesSection({ certificates, darkMode }: CertificatesSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterFeatured, setFilterFeatured] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  // Filter only published certificates
  const publishedCerts = useMemo(() => {
    return certificates.filter((cert) => cert.status === "published");
  }, [certificates]);

  // Extract all unique skills across all certificates for filter buttons
  const allSkills = useMemo(() => {
    const skillsSet = new Set<string>();
    publishedCerts.forEach((cert) => {
      if (cert.skills && Array.isArray(cert.skills)) {
        cert.skills.forEach((skill) => {
          if (skill.trim()) skillsSet.add(skill.trim());
        });
      }
    });
    return Array.from(skillsSet);
  }, [publishedCerts]);

  // Filter logic
  const filteredCerts = useMemo(() => {
    return publishedCerts.filter((cert) => {
      const matchesSearch =
        cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cert.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (cert.description && cert.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (cert.skills && cert.skills.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase())));

      const matchesFeatured = !filterFeatured || cert.featured;
      const matchesSkill = !selectedSkill || (cert.skills && cert.skills.includes(selectedSkill));

      return matchesSearch && matchesFeatured && matchesSkill;
    });
  }, [publishedCerts, searchQuery, filterFeatured, selectedSkill]);

  return (
    <section id="certifications" className="py-24 relative overflow-hidden">
      {/* Background radial gradient glow effects */}
      <div className="absolute top-[30%] left-[10%] w-96 h-96 rounded-full bg-purple-500/10 dark:bg-purple-900/5 blur-3xl pointer-events-none animate-pulse-subtle" />
      <div className="absolute bottom-[20%] right-[5%] w-80 h-80 rounded-full bg-pink-500/10 dark:bg-pink-900/5 blur-3xl pointer-events-none animate-float" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest block mb-3 text-[#FF9B71]">
            Verified Achievements
          </span>
          <h2 className={`font-sans text-4xl sm:text-5xl font-extrabold tracking-tight ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Licenses &amp; Certifications
          </h2>
          <p className={`text-sm mt-3 max-w-2xl mx-auto ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
            A verified record of my ongoing professional training, specialized developer credentials, and creative design achievements.
          </p>
        </div>

        {/* CMS/Admin Sync Notice if empty */}
        {publishedCerts.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="w-10 h-10 text-purple-400" />
            </div>
            <h3 className={`font-sans text-2xl font-bold mb-3 ${darkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
              No Certifications Published Yet
            </h3>
            <p className={`text-sm max-w-md mx-auto leading-relaxed ${darkMode ? "text-purple-300/40" : "text-[#6B5A78]"}`}>
              Use the Backend CMS Console to securely upload and publish your professional licenses and credentials directly from your dashboard!
            </p>
          </div>
        ) : (
          <>
            {/* Search, Featured Filter, and Skills Badges Bar */}
            <div className={`p-6 sm:p-8 rounded-[2rem] border mb-12 backdrop-blur-md transition-all ${
              darkMode ? "bg-slate-900/60 border-purple-950/60" : "bg-white/45 border-[#E0D7FF]/50 shadow-sm"
            }`}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                {/* Search Input */}
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400" />
                  <input
                    type="text"
                    placeholder="Search by certificate title, issuer, or tag..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`w-full pl-11 pr-4 py-3 rounded-2xl border text-sm transition-all focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                      darkMode
                        ? "bg-slate-950/80 border-purple-950 text-white placeholder-purple-300/30"
                        : "bg-white border-purple-100 text-[#4A3B52] placeholder-[#6B5A78]/50"
                    }`}
                  />
                </div>

                {/* Featured Toggle Filter */}
                <div className="flex items-center gap-3 shrink-0">
                  <span className={`text-xs font-bold ${darkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
                    Show Featured Only:
                  </span>
                  <button
                    type="button"
                    onClick={() => setFilterFeatured(!filterFeatured)}
                    className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
                      filterFeatured ? "bg-pink-500" : darkMode ? "bg-slate-950" : "bg-slate-200"
                    }`}
                  >
                    <span
                      className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-all duration-300 transform ${
                        filterFeatured ? "translate-x-6" : ""
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Skills Quick Filter Badges */}
              {allSkills.length > 0 && (
                <div className="mt-6 pt-6 border-t border-purple-100/10">
                  <span className={`block text-[10px] uppercase font-bold tracking-wider mb-3 ${darkMode ? "text-purple-400" : "text-[#7C5D99]"}`}>
                    Filter by Skill Covered:
                  </span>
                  <div className="flex items-center gap-2 flex-wrap max-h-32 overflow-y-auto">
                    <button
                      onClick={() => setSelectedSkill(null)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                        selectedSkill === null
                          ? "bg-[#7C5D99] text-white"
                          : darkMode
                          ? "bg-purple-950/40 text-purple-200 hover:bg-purple-900/40 border border-purple-900/30"
                          : "bg-purple-100/50 text-[#7C5D99] hover:bg-[#E0D7FF]/40"
                      }`}
                    >
                      All Skills
                    </button>
                    {allSkills.map((skill) => (
                      <button
                        key={skill}
                        onClick={() => setSelectedSkill(selectedSkill === skill ? null : skill)}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all cursor-pointer ${
                          selectedSkill === skill
                            ? "bg-[#7C5D99] text-white"
                            : darkMode
                            ? "bg-purple-950/40 text-purple-200 hover:bg-purple-900/40 border border-purple-900/30"
                            : "bg-purple-100/50 text-[#7C5D99] hover:bg-[#E0D7FF]/40"
                        }`}
                      >
                        {skill}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Grid of Certificate Cards */}
            <AnimatePresence mode="popLayout">
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {filteredCerts.map((cert) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    key={cert.id}
                    className={`rounded-[2rem] border overflow-hidden flex flex-col h-full group relative transition-all duration-300 ${
                      darkMode
                        ? "bg-slate-900/40 border-purple-950/50 hover:bg-slate-900/70 hover:border-purple-800/40"
                        : "bg-white/40 border-[#E0D7FF]/40 hover:bg-white hover:shadow-lg shadow-purple-100/50"
                    }`}
                  >
                    {/* Featured Star/Badge glow effect */}
                    {cert.featured && (
                      <div className="absolute top-4 right-4 z-20 flex items-center gap-1 px-3 py-1 rounded-full bg-linear-to-r from-amber-400 to-pink-500 text-white text-[9px] font-extrabold tracking-wider uppercase shadow-md animate-pulse">
                        <Bookmark className="w-3 h-3 fill-current" />
                        <span>Featured</span>
                      </div>
                    )}

                    {/* Thumbnail Image Container */}
                    <div className="relative aspect-video overflow-hidden bg-slate-950 border-b border-purple-100/10">
                      <img
                        src={cert.image || "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=500&q=80"}
                        alt={cert.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-60" />
                      
                      {/* Issuer overlay pill */}
                      <span className="absolute bottom-4 left-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-900/80 backdrop-blur-md text-[10px] font-extrabold tracking-wide uppercase text-purple-200 border border-purple-800/30">
                        {cert.issuer}
                      </span>
                    </div>

                    {/* Content Section */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Dates of Issue */}
                        <div className="flex items-center gap-1.5 text-[11px] text-[#FF9B71] font-bold mb-2.5">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{cert.issueDate}</span>
                          {cert.expiryDate && (
                            <>
                              <span>•</span>
                              <span>Expires: {cert.expiryDate}</span>
                            </>
                          )}
                        </div>

                        {/* Title */}
                        <h3 className={`font-sans text-lg font-extrabold tracking-tight mb-2.5 ${
                          darkMode ? "text-purple-100 group-hover:text-pink-400" : "text-[#4A3B52] group-hover:text-[#7C5D99]"
                        } transition-colors`}>
                          {cert.title}
                        </h3>

                        {/* Description */}
                        <p className={`text-xs leading-relaxed mb-5 line-clamp-3 ${darkMode ? "text-purple-300/60" : "text-[#6B5A78]"}`}>
                          {cert.description}
                        </p>

                        {/* ID verification code */}
                        {cert.credentialId && (
                          <div className={`mb-5 px-3 py-1.5 rounded-xl border text-[10px] font-mono tracking-wider truncate flex items-center gap-1.5 ${
                            darkMode ? "bg-slate-950/60 border-purple-950 text-purple-300/40" : "bg-[#E0D7FF]/10 border-[#E0D7FF]/20 text-[#7C5D99]/60"
                          }`}>
                            <span className="font-extrabold text-[#FF9B71] uppercase">Credential ID:</span>
                            <span>{cert.credentialId}</span>
                          </div>
                        )}
                      </div>

                      <div>
                        {/* Skills Covered Pills */}
                        {cert.skills && cert.skills.length > 0 && (
                          <div className="flex items-center gap-1.5 flex-wrap mb-6">
                            {cert.skills.slice(0, 5).map((skill, index) => (
                              <span
                                key={index}
                                className={`text-[9px] font-extrabold tracking-wide uppercase px-2 py-0.5 rounded-sm ${
                                  darkMode
                                    ? "bg-purple-950/30 text-purple-300/70 border border-purple-950"
                                    : "bg-[#E0D7FF]/20 text-[#7C5D99] border border-purple-100/10"
                                }`}
                              >
                                {skill}
                              </span>
                            ))}
                            {cert.skills.length > 5 && (
                              <span className="text-[9px] font-extrabold text-[#FF9B71]">
                                +{cert.skills.length - 5}
                              </span>
                            )}
                          </div>
                        )}

                        {/* Actions Links Bar */}
                        <div className="flex items-center gap-2 pt-4 border-t border-purple-100/10">
                          {/* Main Link prioritizing credentialVerificationLink then PDF then Drive */}
                          {cert.verificationLink && (
                            <a
                              href={cert.verificationLink}
                              target="_blank"
                              rel="noreferrer"
                              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#7C5D99] text-white text-[11px] font-bold uppercase transition-all duration-300 hover:bg-[#6b4d88]"
                            >
                              <CheckCircle className="w-3.5 h-3.5" />
                              <span>Verify Credentials</span>
                            </a>
                          )}

                          {cert.pdf && (
                            <a
                              href={cert.pdf}
                              target="_blank"
                              rel="noreferrer"
                              className={`p-2 rounded-xl border flex items-center justify-center gap-1 transition-all duration-300 text-[11px] font-bold uppercase ${
                                !cert.verificationLink ? "flex-1 py-2" : "w-9 h-9"
                              } ${
                                darkMode
                                  ? "bg-slate-950/80 border-purple-950 text-purple-300 hover:text-[#FF9B71]"
                                  : "bg-purple-50 border-purple-100 text-[#7C5D99] hover:bg-white"
                              }`}
                              title="Download/View Certificate PDF"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              {!cert.verificationLink && <span>View PDF Document</span>}
                            </a>
                          )}

                          {cert.driveLink && (
                            <a
                              href={cert.driveLink}
                              target="_blank"
                              rel="noreferrer"
                              className={`p-2 rounded-xl border flex items-center justify-center gap-1 transition-all duration-300 text-[11px] font-bold uppercase ${
                                !cert.verificationLink && !cert.pdf ? "flex-1 py-2" : "w-9 h-9"
                              } ${
                                darkMode
                                  ? "bg-slate-950/80 border-purple-950 text-purple-300 hover:text-[#FF9B71]"
                                  : "bg-purple-50 border-purple-100 text-[#7C5D99] hover:bg-white"
                              }`}
                              title="Google Drive Link"
                            >
                              <Share2 className="w-3.5 h-3.5" />
                              {!cert.verificationLink && !cert.pdf && <span>Google Drive</span>}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </>
        )}
      </div>
    </section>
  );
}
