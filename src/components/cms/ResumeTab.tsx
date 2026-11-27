import React, { useState } from "react";
import { ResumeConfig } from "../../types";
import { UploadCloud, File, Save, CheckCircle2, AlertCircle, Eye, RefreshCw, ExternalLink } from "lucide-react";

interface ResumeTabProps {
  resumeConfig: ResumeConfig | null;
  adminDarkMode: boolean;
  onSaveResume: (cfg: ResumeConfig) => void;
}

export default function ResumeTab({
  resumeConfig,
  adminDarkMode,
  onSaveResume
}: ResumeTabProps) {
  const [resumeUrl, setResumeUrl] = useState(resumeConfig?.resumeUrl || "");
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload a valid PDF file.");
      return;
    }

    setUploadingPdf(true);
    setStatusMsg("");

    try {
      const fileToBase64 = (f: File): Promise<string> => {
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.readAsDataURL(f);
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = (error) => reject(error);
        });
      };

      const base64Str = await fileToBase64(file);
      const res = await fetch("/api/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filename: file.name,
          base64: base64Str
        })
      });

      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      
      setResumeUrl(data.url);
      setStatusMsg("PDF uploaded successfully to local storage! Press save below to finalize changes in Firestore.");
    } catch (err) {
      console.error(err);
      alert("Failed to upload PDF. Please try again.");
    } finally {
      setUploadingPdf(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resumeUrl) {
      alert("Please provide a resume URL or upload a PDF file first.");
      return;
    }

    onSaveResume({ resumeUrl });
    alert("Resume configuration updated successfully in Firestore!");
    setStatusMsg("Saved successfully!");
  };

  return (
    <div className="flex flex-col gap-8">
      <div className={`p-6 sm:p-8 rounded-[2rem] border ${
        adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-md shadow-purple-100/10"
      }`}>
        <div className="mb-6 pb-4 border-b border-purple-100/10">
          <h3 className={`font-sans text-xl font-extrabold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            📄 Resume PDF Manager
          </h3>
          <p className={`text-[11px] ${adminDarkMode ? "text-purple-300/50" : "text-[#6B5A78]"}`}>
            Upload, update, or replace your professional resume. This updates all "Download Resume" CTA buttons across the portfolio instantly.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
            
            {/* Link view */}
            <div className="md:col-span-8">
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                Current Resume Link / File URL
              </label>
              <input
                type="text"
                placeholder="/uploads/my-resume.pdf"
                value={resumeUrl}
                onChange={(e) => setResumeUrl(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                }`}
              />
            </div>

            {/* Drag & Drop Upload trigger */}
            <div className="md:col-span-4">
              <label className="relative flex flex-col items-center justify-center h-10 border border-dashed border-[#7C5D99]/40 rounded-xl cursor-pointer hover:bg-purple-500/5 duration-200">
                <div className="flex items-center gap-2">
                  <UploadCloud className="w-4 h-4 text-[#FF9B71]" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7C5D99] dark:text-purple-300">
                    {uploadingPdf ? "Uploading..." : "Replace Resume PDF"}
                  </span>
                </div>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={uploadingPdf}
                />
              </label>
            </div>

          </div>

          {/* Status Message */}
          {statusMsg && (
            <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/10 flex items-start gap-2 text-xs">
              <CheckCircle2 className="w-4 h-4 text-[#FF9B71] shrink-0 mt-0.5" />
              <span className="dark:text-purple-200 leading-normal font-medium">{statusMsg}</span>
            </div>
          )}

          {/* Current file visual metadata card */}
          {resumeUrl && (
            <div className={`p-5 rounded-2xl border flex items-center justify-between gap-4 ${
              adminDarkMode ? "bg-slate-950/40 border-purple-950" : "bg-purple-50/20 border-purple-100/40"
            }`}>
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-500/10 text-[#FF9B71]">
                  <File className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold block dark:text-purple-200">Active Resume File</span>
                  <span className="text-[10px] font-mono text-slate-400 block break-all max-w-md">{resumeUrl}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-xl border text-[10px] font-bold flex items-center gap-1.5 bg-[#7C5D99]/10 border-[#7C5D99]/20 text-[#7C5D99] dark:text-purple-300 hover:bg-[#7C5D99]/20"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View PDF</span>
                </a>
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3.5 bg-[#7C5D99] hover:bg-[#6b4d88] text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-md hover:scale-[1.01] active:scale-95 transition-all cursor-pointer"
          >
            <Save className="w-4 h-4 text-[#FF9B71] inline mr-1" />
            <span>Apply Changes &amp; Save in Firestore</span>
          </button>
        </form>
      </div>

      {/* Embedded Resume Preview block */}
      {resumeUrl && (
        <div className={`p-6 rounded-[2rem] border ${
          adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-xs"
        }`}>
          <h4 className={`font-sans font-bold text-sm mb-4 ${adminDarkMode ? "text-purple-200" : "text-[#4A3B52]"}`}>
            Interactive Resume Viewer Frame
          </h4>
          <div className="w-full h-[550px] border border-purple-500/10 rounded-2xl overflow-hidden bg-slate-950/10 relative">
            <iframe
              src={`${resumeUrl}#toolbar=0`}
              className="w-full h-full border-0"
              title="Resume Preview"
            />
          </div>
        </div>
      )}
    </div>
  );
}
