import React, { useState } from "react";
import { ContactMessage } from "../../types";
import { Search, Mail, Calendar, Trash2, CheckSquare, Eye, ShieldAlert, MessageSquare, Reply, X, ArrowUpDown } from "lucide-react";

interface ContactMessagesTabProps {
  contacts: ContactMessage[];
  adminDarkMode: boolean;
  onMarkAsRead: (id: string) => void;
  onDeleteMessage: (id: string) => void;
}

export default function ContactMessagesTab({
  contacts,
  adminDarkMode,
  onMarkAsRead,
  onDeleteMessage
}: ContactMessagesTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "unread" | "read">("all");
  const [sortDirection, setSortDirection] = useState<"desc" | "asc">("desc");

  const [activeMessage, setActiveMessage] = useState<ContactMessage | null>(null);

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to permanently delete this contact query from Firestore?")) {
      onDeleteMessage(id);
      if (activeMessage?.id === id) {
        setActiveMessage(null);
      }
    }
  };

  const handleOpenMessage = (msg: ContactMessage) => {
    setActiveMessage(msg);
    if (!msg.read) {
      onMarkAsRead(msg.id);
    }
  };

  // Processing search & filtering
  const filteredMessages = contacts
    .filter((msg) => {
      const matchesSearch =
        msg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.message.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "unread" && !msg.read) ||
        (statusFilter === "read" && msg.read);

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const timeA = new Date(a.createdAt).getTime();
      const timeB = new Date(b.createdAt).getTime();
      return sortDirection === "desc" ? timeB - timeA : timeA - timeB;
    });

  return (
    <div className="flex flex-col gap-8">
      {/* Search & Filter Header bar */}
      <div className={`p-6 rounded-[2rem] border flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 ${
        adminDarkMode ? "bg-slate-900 border-purple-950/80" : "bg-white border-purple-150 shadow-xs"
      }`}>
        <h3 className={`font-sans text-lg font-bold ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
          📬 Contact Inquiries Database ({filteredMessages.length})
        </h3>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search bar */}
          <div className="relative flex-1 sm:flex-initial">
            <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search contact logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-9 pr-4 py-1.5 rounded-xl border text-xs focus:outline-hidden ${
                adminDarkMode ? "bg-slate-950 border-purple-950 text-white" : "bg-purple-50/40 border-purple-100 text-slate-800"
              }`}
            />
          </div>

          {/* Status filter dropdown */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold focus:outline-hidden ${
              adminDarkMode ? "bg-slate-950 border-purple-950 text-purple-200" : "bg-white border-purple-100 text-slate-700"
            }`}
          >
            <option value="all">All Inquiries</option>
            <option value="unread">Unread Only</option>
            <option value="read">Read Only</option>
          </select>

          {/* Sort Direction Toggle */}
          <button
            onClick={() => setSortDirection(sortDirection === "desc" ? "asc" : "desc")}
            className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold flex items-center gap-1.5 hover:bg-purple-500/5 duration-200 cursor-pointer ${
              adminDarkMode ? "bg-slate-950 border-purple-950 text-purple-200" : "bg-white border-purple-100 text-slate-700"
            }`}
            title="Sort Date"
          >
            <ArrowUpDown className="w-3 h-3 text-[#FF9B71]" />
            <span>{sortDirection === "desc" ? "Newest First" : "Oldest First"}</span>
          </button>
        </div>
      </div>

      {/* Main Panel grid: Left List, Right Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Messages List */}
        <div className={`lg:col-span-6 flex flex-col gap-3 max-h-[600px] overflow-y-auto pr-1`}>
          {filteredMessages.length === 0 ? (
            <div className="text-center py-12 bg-purple-500/5 border border-purple-500/10 rounded-[2rem]">
              <MessageSquare className="w-12 h-12 text-[#7C5D99]/20 mx-auto mb-2" />
              <p className="text-xs text-slate-400">No contact messages logged yet.</p>
            </div>
          ) : (
            filteredMessages.map((msg) => {
              const isActive = activeMessage?.id === msg.id;
              return (
                <button
                  key={msg.id}
                  onClick={() => handleOpenMessage(msg)}
                  className={`p-5 rounded-2xl border text-left transition-all duration-300 relative group cursor-pointer ${
                    isActive
                      ? adminDarkMode
                        ? "bg-purple-950/40 border-purple-800"
                        : "bg-purple-50/80 border-[#7C5D99]/60 shadow-xs"
                      : adminDarkMode
                        ? "bg-slate-900 border-purple-950/60 hover:bg-slate-900/80"
                        : "bg-[#E0D7FF]/10 border-purple-100/30 hover:bg-white"
                  } ${!msg.read ? "border-l-4 border-l-amber-500" : ""}`}
                >
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <div>
                      <h4 className={`text-xs font-black ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>{msg.name}</h4>
                      <span className="text-[10px] text-slate-400 font-mono block leading-tight">{msg.email}</span>
                    </div>
                    <span className="text-[9px] font-mono text-pink-400 shrink-0">
                      {new Date(msg.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <p className="text-[11px] font-bold text-slate-700 dark:text-purple-300 line-clamp-1 mb-1 leading-normal">
                    Subject: {msg.subject}
                  </p>
                  
                  <p className="text-xs line-clamp-2 text-slate-500 dark:text-purple-300/60 italic leading-relaxed">
                    "{msg.message}"
                  </p>

                  <div className="flex items-center justify-between gap-2 mt-3.5 border-t border-purple-100/10 pt-2 opacity-0 group-hover:opacity-100 duration-200">
                    <span className="text-[9px] uppercase tracking-wider font-bold text-purple-400">
                      Click to read detail
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(msg.id);
                      }}
                      className="p-1 rounded bg-red-500/10 text-red-400 hover:bg-red-500/20"
                      title="Delete inquiry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Column: Active Message Details Modal / Panel */}
        <div className="lg:col-span-6">
          {activeMessage ? (
            <div className={`p-6 sm:p-8 rounded-[2rem] border flex flex-col gap-6 relative ${
              adminDarkMode ? "bg-slate-900 border-purple-900" : "bg-white border-purple-150 shadow-md shadow-purple-100/20 animate-fade-in"
            }`}>
              <div className="flex justify-between items-start gap-4 border-b border-purple-100/10 pb-4">
                <div>
                  <h4 className={`text-sm font-black ${adminDarkMode ? "text-purple-100" : "text-[#4A3B52]"}`}>
                    {activeMessage.name}
                  </h4>
                  <a
                    href={`mailto:${activeMessage.email}`}
                    className="text-xs font-mono text-pink-400 hover:underline break-all block"
                  >
                    {activeMessage.email}
                  </a>
                </div>
                
                <button
                  onClick={() => setActiveMessage(null)}
                  className="p-1.5 rounded-full hover:bg-purple-500/10 text-slate-400"
                  title="Close Detail"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-purple-400" />
                    Date Logged: {new Date(activeMessage.createdAt).toLocaleString()}
                  </span>
                </div>

                <div className={`p-4 rounded-xl border leading-relaxed ${
                  adminDarkMode ? "bg-slate-950/40 border-purple-950 text-purple-200" : "bg-purple-50/20 border-purple-100/50 text-[#4A3B52]"
                }`}>
                  <p className="text-xs font-bold mb-3 border-b border-purple-100/5 pb-2">
                    Subject: {activeMessage.subject}
                  </p>
                  <p className="text-xs font-medium italic select-text whitespace-pre-wrap">
                    "{activeMessage.message}"
                  </p>
                </div>
              </div>

              {/* Action row */}
              <div className="flex gap-3 justify-end border-t border-purple-100/10 pt-4">
                <button
                  onClick={() => handleDelete(activeMessage.id)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete Inquiry</span>
                </button>

                <a
                  href={`mailto:${activeMessage.email}?subject=Re: ${encodeURIComponent(activeMessage.subject)}&body=Hello ${encodeURIComponent(activeMessage.name)},%0D%0D`}
                  className="px-4 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 bg-[#7C5D99]/10 border-[#7C5D99]/20 text-[#7C5D99] dark:text-purple-300 hover:bg-[#7C5D99]/20"
                >
                  <Reply className="w-3.5 h-3.5 text-[#FF9B71]" />
                  <span>Reply via Mail</span>
                </a>
              </div>
            </div>
          ) : (
            <div className="text-center py-16 bg-purple-500/5 border border-purple-500/10 rounded-[2rem] flex flex-col items-center justify-center gap-2">
              <Mail className="w-12 h-12 text-[#7C5D99]/20" />
              <h4 className="text-xs font-bold dark:text-purple-300">No message selected</h4>
              <p className="text-[11px] text-slate-400">Click any contact item in the list to reveal their details and draft replies.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
