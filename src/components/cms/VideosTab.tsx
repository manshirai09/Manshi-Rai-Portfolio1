import React, { useState, useEffect } from "react";
import { Video } from "../../types";
import { Plus, Edit, Trash2, Save, XCircle, Search, UploadCloud, ArrowUp, ArrowDown, ExternalLink, ShieldAlert } from "lucide-react";

interface VideosTabProps {
  videos: Video[];
  adminDarkMode: boolean;
  onSaveVideo: (vid: Video) => void;
  onDeleteVideo: (id: string) => void;
}

export default function VideosTab({
  videos,
  adminDarkMode,
  onSaveVideo,
  onDeleteVideo
}: VideosTabProps) {
  const [editingVid, setEditingVid] = useState<Video | null>(null);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [duration, setDuration] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [displayOrder, setDisplayOrder] = useState<number>(1);
  const [featured, setFeatured] = useState(false);
  const [status, setStatus] = useState<"published" | "draft">("published");

  const [searchQuery, setSearchQuery] = useState("");
  const [uploadingImg, setUploadingImg] = useState(false);

  useEffect(() => {
    if (!editingVid) {
      setDisplayOrder(videos.length + 1);
    }
  }, [videos, editingVid]);

  const resetForm = () => {
    setEditingVid(null);
    setTitle("");
    setUrl("");
    setDuration("");
    setThumbnail("");
    setDisplayOrder(videos.length + 1);
    setFeatured(false);
    setStatus("published");
  };

  const startEdit = (vid: Video) => {
    setEditingVid(vid);
    setTitle(vid.title);
    setUrl(vid.url);
    setDuration(vid.duration);
    setThumbnail(vid.thumbnail);
    setDisplayOrder(vid.displayOrder || 1);
    setFeatured(vid.featured || false);
    setStatus(vid.status || "published");

    const formElement = document.getElementById("video-form-anchor");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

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
      setThumbnail(data.url);
    } catch (err) {
      console.error(err);
      alert("Failed to upload thumbnail. Please try again.");
    } finally {
      setUploadingImg(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !url) {
      alert("Please fill in Title and Video URL.");
      return;
    }

    const payload: Video = {
      id: editingVid ? editingVid.id : `vid-${Date.now()}`,
      title,
      url,
      duration: duration || "1:00",
      thumbnail: thumbnail || "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=500&q=80",
      displayOrder: Number(displayOrder) || (videos.length + 1),
      featured,
      status,
      isCustom: true
    };

    onSaveVideo(payload);
    alert(editingVid ? "Video showreel updated!" : "Video showreel added!");
    resetForm();
  };

  const handleReorder = async (vid: Video, direction: "up" | "down") => {
    const sorted = [...videos].sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));
    const currentIndex = sorted.findIndex((v) => v.id === vid.id);
    if (currentIndex === -1) return;

    let targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
    if (targetIndex < 0 || targetIndex >= sorted.length) return;

    const targetVid = sorted[targetIndex];

    const tempOrder = vid.displayOrder || 1;
    vid.displayOrder = targetVid.displayOrder || 2;
    targetVid.displayOrder = tempOrder;

    onSaveVideo(vid);
    onSaveVideo(targetVid);
  };

  const handleDelete = (id: string, isCustom?: boolean) => {
    if (!isCustom) {
      alert("Default system templates cannot be deleted.");
      return;
    }
    if (window.confirm("Are you sure you want to delete this showreel record permanently from Firestore?")) {
      onDeleteVideo(id);
    }
  };

  const filteredVideos = videos
    .filter((v) => v.title.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  return (
    <div className="flex flex-col gap-8">
      {/* Editor Form Panel */}
      <div
        id="video-form-anchor"
        className={`p-6 sm:p-8 rounded-[2rem] border transition-all ${
          adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-md shadow-purple-100/10"
        }`}
      >
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-purple-100/10">
          <div>
            <h3 className={`font-sans text-xl font-extrabold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
              {editingVid ? "✏️ Edit Showreel Record" : "🎥 Add New Motion Showreel"}
            </h3>
            <p className={`text-[11px] ${adminDarkMode ? "text-purple-300/50" : "text-[#6B5A78]"}`}>
              Deploy cinematic video assets, 3D motion animations, and kinetic poster presentations.
            </p>
          </div>
          {editingVid && (
            <button
              type="button"
              onClick={resetForm}
              className="px-3.5 py-1.5 rounded-xl border text-xs font-bold bg-slate-200/5 hover:bg-slate-200/10 text-purple-300 border-purple-900/40 transition-all cursor-pointer"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Title */}
            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                Video Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Kinetic Typography Promo Showcase"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                }`}
              />
            </div>

            {/* Video File/Stream URL */}
            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                Video URL (Direct MP4 Stream link) <span className="text-red-500">*</span>
              </label>
              <input
                type="url"
                required
                placeholder="https://assets.mixkit.co/videos/preview/..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                }`}
              />
            </div>

            {/* Video Duration */}
            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                Track Duration
              </label>
              <input
                type="text"
                placeholder="e.g. 0:45, 1:15"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                }`}
              />
            </div>

            {/* Display Order */}
            <div>
              <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                Display Order
              </label>
              <input
                type="number"
                min="1"
                required
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
                className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                  adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
                }`}
              />
            </div>

            {/* Thumbnail Upload/Link */}
            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
              <div className="md:col-span-8">
                <label className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">
                  Reel Poster Thumbnail URL
                </label>
                <input
                  type="text"
                  placeholder="Paste an image link or click upload on the right"
                  value={thumbnail}
                  onChange={(e) => setThumbnail(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-xl border text-xs focus:outline-hidden focus:ring-2 focus:ring-[#7C5D99] ${
                    adminDarkMode ? "bg-slate-950 border-purple-950 text-white placeholder-purple-300/10" : "bg-purple-50/40 border-purple-100 text-slate-800 placeholder-slate-400"
                  }`}
                />
              </div>

              <div className="md:col-span-4">
                <label className="relative flex flex-col items-center justify-center h-10 border border-dashed border-[#7C5D99]/40 rounded-xl cursor-pointer hover:bg-purple-500/5 duration-200">
                  <div className="flex items-center gap-2">
                    <UploadCloud className="w-4 h-4 text-[#FF9B71]" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#7C5D99] dark:text-purple-300">
                      {uploadingImg ? "Uploading..." : "Upload Thumbnail"}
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
              </div>
            </div>

            {/* Poster Preview */}
            {thumbnail && (
              <div className="md:col-span-2">
                <span className="block text-[10px] uppercase font-extrabold tracking-wider text-purple-400 mb-1.5">Thumbnail Preview</span>
                <div className="relative w-40 h-24 rounded-xl overflow-hidden border border-purple-500/20 bg-slate-950/20">
                  <img src={thumbnail} alt="Preview" className="w-full h-full object-cover" />
                </div>
              </div>
            )}

            {/* Feature & Status options */}
            <div className="md:col-span-2 flex flex-col sm:flex-row gap-6 p-4 rounded-xl bg-purple-500/5 border border-purple-500/10 mt-2">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="rounded text-[#7C5D99] focus:ring-[#7C5D99]"
                />
                <span className="text-xs font-bold text-slate-700 dark:text-purple-200">
                  ⭐ Featured Video Showreel
                </span>
              </label>

              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-slate-700 dark:text-purple-200">Status:</span>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="video-status"
                    value="published"
                    checked={status === "published"}
                    onChange={() => setStatus("published")}
                    className="text-[#7C5D99] focus:ring-[#7C5D99]"
                  />
                  <span className="text-xs font-semibold">Published</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="radio"
                    name="video-status"
                    value="draft"
                    checked={status === "draft"}
                    onChange={() => setStatus("draft")}
                    className="text-[#7C5D99] focus:ring-[#7C5D99]"
                  />
                  <span className="text-xs font-semibold text-amber-500">Draft</span>
                </label>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-[#7C5D99] hover:bg-[#6b4d88] text-white text-xs font-bold uppercase tracking-widest rounded-full shadow-md hover:scale-[1.01] active:scale-95 transition-all cursor-pointer"
          >
            <Save className="w-4 h-4 text-[#FF9B71] inline mr-1" />
            <span>Commit Video to Database</span>
          </button>
        </form>
      </div>

      {/* Videos List Inventory */}
      <div className={`p-6 sm:p-8 rounded-[2rem] border ${
        adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-xs"
      }`}>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-purple-100/10">
          <h3 className={`font-sans text-lg font-bold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
            Videos Database Inventory ({filteredVideos.length})
          </h3>

          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search reels..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-9 pr-4 py-1.5 rounded-xl border text-xs focus:outline-hidden ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
              }`}
            />
          </div>
        </div>

        {filteredVideos.length === 0 ? (
          <div className="text-center py-12">
            <ShieldAlert className="w-12 h-12 text-[#7C5D99]/20 mx-auto mb-2" />
            <p className="text-xs text-slate-400">No video records match your query.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filteredVideos.map((vid, idx) => (
              <div
                key={vid.id}
                className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                  adminDarkMode ? "bg-slate-950/40 border-purple-950/60 hover:bg-slate-950/80" : "bg-[#E0D7FF]/10 border-purple-100/40 hover:bg-white"
                }`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  {/* Reorder actions */}
                  <div className="flex flex-col items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => handleReorder(vid, "up")}
                      className={`p-1 rounded-sm border ${idx === 0 ? "text-slate-600 border-transparent cursor-not-allowed" : "text-[#7C5D99] dark:text-purple-300 border-purple-900/10 hover:bg-purple-500/5 cursor-pointer"}`}
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <span className="text-[10px] font-mono font-extrabold">{vid.displayOrder || idx + 1}</span>
                    <button
                      type="button"
                      disabled={idx === filteredVideos.length - 1}
                      onClick={() => handleReorder(vid, "down")}
                      className={`p-1 rounded-sm border ${idx === filteredVideos.length - 1 ? "text-slate-600 border-transparent cursor-not-allowed" : "text-[#7C5D99] dark:text-purple-300 border-purple-900/10 hover:bg-purple-500/5 cursor-pointer"}`}
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                  </div>

                  <img src={vid.thumbnail} alt="" className="w-12 h-12 rounded-lg object-cover bg-slate-950/20 shrink-0" />

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h4 className="text-xs font-black truncate max-w-[200px] dark:text-purple-100">{vid.title}</h4>
                      {vid.featured && (
                        <span className="text-[9px] px-1.5 py-0.2 bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 font-extrabold rounded-sm uppercase">
                          Featured
                        </span>
                      )}
                      {vid.status === "draft" && (
                        <span className="text-[9px] px-1.5 py-0.2 bg-amber-500/10 text-amber-500 border border-amber-500/20 font-extrabold rounded-sm uppercase">
                          Draft
                        </span>
                      )}
                    </div>
                    <p className="text-[10px] text-slate-500 dark:text-purple-300/60 block truncate max-w-md">
                      Source Stream URL: <span className="font-mono">{vid.url}</span>
                    </p>
                    <span className="text-[9px] text-[#FF9B71] font-bold uppercase tracking-wider block mt-1">
                      Duration: {vid.duration}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => startEdit(vid)}
                    className="p-2 rounded-lg bg-[#7C5D99]/10 border border-[#7C5D99]/20 text-[#7C5D99] dark:text-purple-300 hover:bg-[#7C5D99]/20 transition-all cursor-pointer"
                    title="Edit Record"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(vid.id, vid.isCustom)}
                    disabled={!vid.isCustom}
                    className={`p-2 rounded-lg transition-all ${
                      vid.isCustom
                        ? "bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 cursor-pointer"
                        : "bg-slate-200/5 text-slate-400 cursor-not-allowed border border-transparent"
                    }`}
                    title={vid.isCustom ? "Delete Record" : "Default system assets cannot be deleted"}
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
