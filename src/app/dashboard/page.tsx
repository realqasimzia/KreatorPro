"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDropzone } from "react-dropzone";
import { 
  Home, FolderOpen, Film, Mic, Palette, Download, Plug, CreditCard, 
  Settings, HelpCircle, Upload, Search, Bell, User, ChevronRight, 
  Sparkles, Loader2, Volume2, Smile, Languages, 
  type LucideIcon 
} from "lucide-react";
import { generateTranscription } from "@/lib/transcribe";

export default function Dashboard() {
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [statusText, setStatusText] = useState("Uploading...");
  const [showMediaModal, setShowMediaModal] = useState(false);
  const [currentVideoUrl, setCurrentVideoUrl] = useState("");
  const [currentFile, setCurrentFile] = useState<File | null>(null);

  const handleUpload = async (file: File) => {
    setIsUploading(true);
    setUploadProgress(0);
    setStatusText("Uploading to Cloud...");

    const videoUrl = URL.createObjectURL(file);
    setCurrentVideoUrl(videoUrl);
    localStorage.setItem("currentVideoUrl", videoUrl);
    localStorage.setItem("currentVideoName", file.name);
    setCurrentFile(file);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          setStatusText("Processing...");
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsUploading(false);
    setShowMediaModal(true);
  };

  const selectLanguage = async (lang: string) => {
    if (!currentFile) return;

    setStatusText("AI Transcribing...");
    setIsUploading(true);
    setShowMediaModal(false);
    setUploadProgress(95);

    const result = await generateTranscription(currentFile, lang);
    
    if (result && !result.error) {
      localStorage.setItem("transcriptLanguage", lang);
      localStorage.setItem("transcriptData", JSON.stringify(result));
      setUploadProgress(100);
      router.push("/editor");
    } else {
      alert("Transcription failed. Please try again.");
      setIsUploading(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "video/*": [] },
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) handleUpload(acceptedFiles[0]);
    },
  });

  return (
    <div className="flex min-h-screen bg-[#0C0E0E] text-white">
      <aside className="hidden md:flex flex-col w-64 h-screen border-r border-white/5 bg-[#14181C] sticky top-0 p-3 z-20">
        <div className="px-3 py-4 mb-2 flex items-center gap-2 font-bold text-lg">
          <div className="h-8 w-8 rounded-lg bg-[#0A84FF] flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          KreatorPro
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto">
          <SidebarItem icon={Home} label="Home" active />
          <SidebarItem icon={FolderOpen} label="Recent Projects" />
          <SidebarItem icon={Film} label="My Projects" />
          <SidebarItem icon={Palette} label="Templates" />
          <SidebarItem icon={Mic} label="AI Voices" />
          <SidebarItem icon={Download} label="Exports" />
          <SidebarItem icon={Plug} label="Plugins" />
          <div className="pt-4 mt-4 border-t border-white/5">
            <SidebarItem icon={CreditCard} label="Subscription" />
            <SidebarItem icon={Settings} label="Settings" />
            <SidebarItem icon={HelpCircle} label="Help & Support" />
          </div>
        </nav>

        <div className="mt-auto p-3 bg-[#0C0E0E] border border-white/5 rounded-lg">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-semibold text-white">Free Plan</span>
            <button className="text-xs bg-[#0A84FF] hover:bg-[#3B9CFF] text-white px-2 py-1 rounded font-medium transition-colors">Upgrade</button>
          </div>
          <div className="space-y-2 text-xs text-[#7C8592]">
            <div className="flex justify-between"><span>Storage</span><span>3.5 / 10 GB</span></div>
            <div className="w-full h-1 bg-white/10 rounded-full"><div className="w-1/3 h-full bg-[#0A84FF] rounded-full"></div></div>
            <div className="flex justify-between"><span>Credits</span><span>85 / 100</span></div>
            <div className="w-full h-1 bg-white/10 rounded-full"><div className="w-4/5 h-full bg-[#0A84FF] rounded-full"></div></div>
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-[#14181C] shrink-0">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7C8592]" />
            <input 
              type="text" 
              placeholder="Search projects..." 
              className="w-full bg-[#0C0E0E] border border-white/5 rounded-md py-2 pl-9 pr-4 text-sm text-white placeholder:text-[#7C8592] focus:outline-none focus:border-[#0A84FF]"
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="text-[#7C8592] hover:text-white"><Bell className="h-5 w-5" /></button>
            <button className="text-[#7C8592] hover:text-white"><Settings className="h-5 w-5" /></button>
            <div className="h-8 w-8 rounded-full bg-[#0C0E0E] border border-white/5 flex items-center justify-center cursor-pointer">
              <User className="h-4 w-4 text-[#7C8592]" />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="mb-8">
            <div 
              {...getRootProps()} 
              className={`border-2 border-dashed rounded-xl bg-[#14181C] flex flex-col items-center justify-center transition-colors cursor-pointer p-10 h-48 ${isDragActive ? 'border-[#0A84FF] bg-[#0A84FF]/5' : 'border-white/5 hover:border-[#0A84FF]'}`}
            >
              <input {...getInputProps()} />
              {isUploading ? (
                <div className="flex flex-col items-center w-full max-w-xs">
                  <Loader2 className="h-8 w-8 text-[#0A84FF] animate-spin mb-3" />
                  <h3 className="text-base font-semibold text-white mb-2">{statusText}</h3>
                  <div className="w-64 h-1.5 bg-white/10 rounded-full">
                    <div className="h-full bg-[#0A84FF] rounded-full transition-all" style={{ width: `${uploadProgress}%` }} />
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  <div className="h-12 w-12 rounded-full bg-[#0A84FF]/10 flex items-center justify-center mb-3">
                    <Upload className="h-6 w-6 text-[#0A84FF]" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-1">Drop your videos here</h3>
                  <p className="text-[#7C8592] text-sm">or click to browse</p>
                  <p className="text-[#7C8592] text-xs mt-2 opacity-60">MP4, MOV, AVI • Max 2GB • 2hr duration</p>
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold text-white">Recent Projects</h2>
              <button className="text-sm text-[#7C8592] hover:text-white flex items-center gap-1">View All <ChevronRight className="h-4 w-4" /></button>
            </div>
            
            {isUploading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-[#14181C] border border-white/5 rounded-lg overflow-hidden animate-pulse">
                    <div className="aspect-video bg-[#0C0E0E]"></div>
                    <div className="p-3">
                      <div className="h-3 bg-[#0C0E0E] rounded w-3/4 mb-2"></div>
                      <div className="h-2 bg-[#0C0E0E] rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { title: "Podcast Ep. 12", lang: "English", dur: "45:20" },
                  { title: "Gaming Montage", lang: "Hinglish", dur: "08:15" },
                  { title: "Product Launch", lang: "Urdu", dur: "01:30" }
                ].map((p, i) => (
                  <div key={i} className="bg-[#14181C] border border-white/5 rounded-lg overflow-hidden cursor-pointer group hover:border-[#0A84FF] transition-all">
                    <div className="aspect-video bg-[#0C0E0E] flex items-center justify-center relative">
                      <Film className="h-8 w-8 text-[#7C8592]" />
                      <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded">{p.dur}</div>
                    </div>
                    <div className="p-3 flex justify-between items-center">
                      <div>
                        <h3 className="text-sm font-medium text-white">{p.title}</h3>
                        <p className="text-xs text-[#7C8592]">{p.lang}</p>
                      </div>
                      <button className="text-[#7C8592] hover:text-white p-1"><Settings className="h-4 w-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {showMediaModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#14181C] border border-white/5 rounded-xl w-full max-w-lg shadow-2xl">
            <div className="p-5 border-b border-white/5">
              <h2 className="text-xl font-bold text-white">Prepare Your Media</h2>
              <p className="text-sm text-[#7C8592] mt-1">Configure your transcription settings</p>
            </div>

            <div className="p-5 space-y-4">
              <div className="aspect-video bg-black rounded-lg border border-white/5 flex items-center justify-center overflow-hidden">
                <video src={currentVideoUrl} className="h-full w-full object-contain rounded-lg" />
              </div>

              <div className="bg-[#0C0E0E] p-4 rounded-lg border border-white/5">
                <h3 className="text-sm font-semibold text-white mb-3">Language Settings</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-[#7C8592] block mb-1.5">Spoken Language</label>
                    <select className="w-full bg-[#14181C] border border-white/5 rounded-md py-2 px-3 text-sm text-white focus:outline-none focus:border-[#0A84FF]">
                      <option>English</option>
                      <option>Urdu</option>
                      <option>Hindi</option>
                      <option>Hinglish</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-[#7C8592] block mb-1.5">Writing Script</label>
                    <select className="w-full bg-[#14181C] border border-white/5 rounded-md py-2 px-3 text-sm text-white focus:outline-none focus:border-[#0A84FF]">
                      <option>Roman (English Letters)</option>
                      <option>Native Script</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <ModalToggle icon={Languages} label="Translation" desc="Translate captions to another language" />
                <ModalToggle icon={Volume2} label="Audio Enhancement" desc="Remove background noise & boost voice" />
                <ModalToggle icon={Smile} label="Emoji Generation" desc="Auto-add relevant emojis to captions" />
              </div>
            </div>

            <div className="p-5 border-t border-white/5 flex justify-end">
              <button 
                onClick={() => selectLanguage('English')}
                className="bg-[#0A84FF] hover:bg-[#3B9CFF] text-white font-semibold py-2.5 px-6 rounded-md transition-all"
              >
                Generate Transcription
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SidebarItem({ icon: Icon, label, active }: { icon: LucideIcon; label: string; active?: boolean }) {
  return (
    <div className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium cursor-pointer transition-colors ${active ? 'bg-[#0A84FF]/10 text-[#0A84FF]' : 'text-[#7C8592] hover:bg-white/5 hover:text-white'}`}>
      <Icon className="h-4 w-4" />
      {label}
    </div>
  );
}

function ModalToggle({ icon: Icon, label, desc }: { icon: LucideIcon; label: string; desc: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="flex items-center justify-between bg-[#0C0E0E] p-3 rounded-lg border border-white/5">
      <div className="flex items-center gap-3">
        <Icon className="h-4 w-4 text-[#7C8592]" />
        <div>
          <p className="text-sm font-medium text-white">{label}</p>
          <p className="text-xs text-[#7C8592]">{desc}</p>
        </div>
      </div>
      <button onClick={() => setOn(!on)} className={`w-10 h-5 rounded-full transition-colors relative ${on ? 'bg-[#0A84FF]' : 'bg-white/10'}`}>
        <div className={`absolute top-0.5 h-4 w-4 bg-white rounded-full transition-transform ${on ? 'translate-x-5' : 'translate-x-0.5'}`}></div>
      </button>
    </div>
  );
}