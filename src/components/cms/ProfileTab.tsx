import React, { useState } from "react";
import { ProfileConfig } from "../../types";
import { Save, User, Mail, UploadCloud, ShieldAlert, CheckCircle } from "lucide-react";

interface ProfileTabProps {
  profileConfig: ProfileConfig | null;
  currentUserEmail: string | null;
  adminDarkMode: boolean;
  onSaveProfile: (cfg: ProfileConfig) => void;
}

export default function ProfileTab({
  profileConfig,
  currentUserEmail,
  adminDarkMode,
  onSaveProfile
}: ProfileTabProps) {
  const [name, setName] = useState(profileConfig?.name || "Manshi Rai");
  const [email, setEmail] = useState(profileConfig?.email || currentUserEmail || "er.manshirai@gmail.com");
  const [profilePicture, setProfilePicture] = useState(
    profileConfig?.profilePicture || 
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
  );
  const [uploadingImg, setUploadingImg] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImg(true);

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
      setProfilePicture(data.url);
    } catch (err) {
      console.error(err);
      alert("Failed to upload profile picture. Please try again.");
    } finally {
      setUploadingImg(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert("Please fill in Name and Email.");
      return;
    }

    onSaveProfile({
      name,
      email,
      profilePicture: profilePicture || undefined
    });

    alert("Admin Profile updated successfully in Firestore!");
  };

  return (
    <div className={`p-6 sm:p-8 rounded-[2rem] border ${
      adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-md shadow-purple-100/10"
    }`}>
      <div className="mb-6 pb-4 border-b border-purple-100/10">
        <h3 className={`font-sans text-xl font-extrabold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
          👨‍💼 Admin Profile settings
        </h3>
        <p className={`text-[11px] ${adminDarkMode ? "text-purple-300/50" : "text-[#6B5A78]"}`}>
          Modify your personal identity information, upload an avatar image, and check active session access privileges.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
          
          {/* Avatar frame */}
          <div className="md:col-span-2 flex flex-col sm:flex-row items-center gap-6 p-4 rounded-xl bg-purple-500/5 border border-purple-500/10">
            <div className="relative w-20 h-20 rounded-full overflow-hidden border-2 border-[#7C5D99] bg-slate-950">
              <img src={profilePicture} alt="Avatar" className="w-full h-full object-cover" />
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold dark:text-purple-200">Replace Profile Avatar Picture</span>
              <label className="relative flex items-center justify-center px-4 py-2 border border-dashed border-[#7C5D99]/40 rounded-xl cursor-pointer hover:bg-purple-500/5 duration-200">
                <div className="flex items-center gap-2">
                  <UploadCloud className="w-4 h-4 text-[#FF9B71]" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7C5D99] dark:text-purple-300">
                    {uploadingImg ? "Uploading..." : "Upload New Picture"}
                  </span>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  disabled={uploadingImg}
                />
              </label>
              <input
                type="text"
                value={profilePicture}
                onChange={(e) => setProfilePicture(e.target.value)}
                placeholder="Or paste profile photo URL"
                className={`w-full max-w-md px-3 py-1.5 rounded-lg border text-[10px] focus:outline-hidden ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                }`}
              />
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              Admin Representative Name
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-3 w-4 h-4 text-purple-400" />
              <input
                type="text"
                required
                placeholder="Manshi Rai"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                }`}
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
              Authorized Control Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3 w-4 h-4 text-purple-400" />
              <input
                type="email"
                required
                placeholder="er.manshirai@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                }`}
              />
            </div>
          </div>

        </div>

        {/* Auth Badge status */}
        <div className="p-4 rounded-xl bg-purple-500/5 border border-purple-500/10 flex items-start gap-2.5 text-xs">
          <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
          <div className="flex flex-col gap-0.5">
            <span className="font-bold dark:text-purple-200">Active Authentication Session</span>
            <span className="dark:text-purple-400/60 leading-normal">
              Logged in as: <span className="font-mono font-bold text-pink-400">{currentUserEmail}</span> (Owner / Representative)
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-[#7C5D99] hover:bg-[#6b4d88] text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-md hover:scale-[1.01] active:scale-95 transition-all cursor-pointer"
        >
          <Save className="w-4 h-4 text-[#FF9B71] inline mr-1" />
          <span>Apply Identity Changes</span>
        </button>
      </form>
    </div>
  );
}
