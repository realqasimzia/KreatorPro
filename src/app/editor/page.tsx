// src/app/editor/page.tsx
"use client";

import { useState, useEffect, useRef } from "react";
import { 
  Play, Pause, Type, Sparkles, Palette, Plus, Trash2, Download, 
  Scissors, ZoomIn, ZoomOut, Volume2, Maximize2, SkipBack, SkipForward, 
  Undo, Redo, Layers, Mic, Search, Copy, Merge,
  type LucideIcon 
} from "lucide-react";

interface Caption {
  id: number;
  text: string;
  start: number;
  end: number;
}

interface Template {
  id: string;
  name: string;
  font: string;
  weight: string;
  color: string;
  bg: string;
  stroke: string;
  radius: string;
  py: string;
  px: string;
  anim: string;
}

type DragMode = 'move' | 'resize-l' | 'resize-r';

const templates: Template[] = [
  { id: 'modern', name: 'Modern', font: 'sans', weight: 'bold', color: '#FFFFFF', bg: 'rgba(37, 99, 235, 0.9)', stroke: 'none', radius: '8px', py: '8px', px: '16px', anim: 'fade' },
  { id: 'clean', name: 'Clean', font: 'sans', weight: 'semibold', color: '#FFFFFF', bg: 'rgba(0, 0, 0, 0.7)', stroke: 'none', radius: '4px', py: '4px', px: '12px', anim: 'fade' },
  { id: 'hormozi', name: 'Hormozi', font: 'sans', weight: 'extrabold', color: '#FDE047', bg: 'rgba(0, 0, 0, 0.8)', stroke: '2px solid #000', radius: '0px', py: '6px', px: '12px', anim: 'pop' },
  { id: 'neon', name: 'Neon', font: 'mono', weight: 'bold', color: '#38BDF8', bg: 'transparent', stroke: 'none', radius: '0px', py: '2px', px: '4px', anim: 'glow' },
  { id: 'minimal', name: 'Minimal', font: 'serif', weight: 'normal', color: '#FFFFFF', bg: 'transparent', stroke: 'none', radius: '0px', py: '2px', px: '4px', anim: 'fade' },
];

export default function EditorPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(10);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoName, setVideoName] = useState<string>("Untitled Project");
  const [captions, setCaptions] = useState<Caption[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [activeTemplate, setActiveTemplate] = useState<Template>(templates[0]);
  const [zoom, setZoom] = useState(1);
  const [history, setHistory] = useState<Caption[][]>([]);
  const [future, setFuture] = useState<Caption[][]>([]);
  const [leftTab, setLeftTab] = useState('templates');
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const timelineTrackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const url = localStorage.getItem("currentVideoUrl");
    const name = localStorage.getItem("currentVideoName");
    const data = localStorage.getItem("transcriptData");
    if (url) setVideoUrl(url);
    if (name) setVideoName(name);
    if (data) {
      try {
        const parsed = JSON.parse(data);
        setCaptions(parsed.segments || []);
        if (parsed.duration) setDuration(parsed.duration);
      } catch (e) { 
        console.error("Failed to load transcript", e); 
      }
    }
  }, []);

  const pushHistory = (newCaps: Caption[]) => {
    setHistory(prev => [...prev, captions]);
    setFuture([]);
    setCaptions(newCaps);
  };

  const undo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setFuture(prevFuture => [captions, ...prevFuture]);
    setHistory(prevHist => prevHist.slice(0, -1));
    setCaptions(prev);
  };

  const redo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setHistory(prevHist => [...prevHist, captions]);
    setFuture(prevFuture => prevFuture.slice(1));
    setCaptions(next);
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause(); else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const seekRelative = (delta: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, Math.min(duration, videoRef.current.currentTime + delta));
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineTrackRef.current) return;
    const rect = timelineTrackRef.current.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * duration;
    if (videoRef.current) { 
      videoRef.current.currentTime = newTime; 
      setCurrentTime(newTime); 
    }
  };

  const updateCaptionText = (id: number, newText: string) => {
    pushHistory(captions.map(c => c.id === id ? { ...c, text: newText } : c));
  };

  const deleteSelected = () => {
    pushHistory(captions.filter(c => !selectedIds.includes(c.id)));
    setSelectedIds([]);
  };

  const addCaption = () => {
    const newId = Math.max(...captions.map(c => c.id), 0) + 1;
    pushHistory([...captions, { id: newId, text: "New Caption", start: currentTime, end: currentTime + 2 }]);
    setSelectedIds([newId]);
  };

  const splitCaption = (id: number) => {
    const cap = captions.find(c => c.id === id);
    if (!cap) return;
    const mid = (cap.start + cap.end) / 2;
    const newId = Math.max(...captions.map(c => c.id), 0) + 1;
    pushHistory([
      ...captions.map(c => c.id === id ? { ...c, end: mid } : c),
      { ...cap, id: newId, start: mid }
    ]);
  };

  const mergeSelected = () => {
    if (selectedIds.length < 2) return;
    const sorted = [...selectedIds].sort((a, b) => captions.find(c => c.id === a)!.start - captions.find(c => c.id === b)!.start);
    const first = captions.find(c => c.id === sorted[0])!;
    const last = captions.find(c => c.id === sorted[sorted.length - 1])!;
    const mergedText = sorted.map(id => captions.find(c => c.id === id)!.text).join(' ');
    pushHistory([
      ...captions.filter(c => !sorted.includes(c.id)),
      { ...first, end: last.end, text: mergedText }
    ]);
    setSelectedIds([first.id]);
  };

  const copySelected = () => {
    if (selectedIds.length === 1) {
      const cap = captions.find(c => c.id === selectedIds[0]);
      if (cap) localStorage.setItem('clipboardCaption', JSON.stringify(cap));
    }
  };

  const pasteCaption = () => {
    const clip = localStorage.getItem('clipboardCaption');
    if (clip) {
      const cap: Caption = JSON.parse(clip);
      const newId = Math.max(...captions.map(c => c.id), 0) + 1;
      pushHistory([...captions, { ...cap, id: newId, start: currentTime, end: currentTime + (cap.end - cap.start) }]);
      setSelectedIds([newId]);
    }
  };

  const onDragCaption = (e: React.MouseEvent, id: number, mode: DragMode) => {
    e.stopPropagation();
    setSelectedIds([id]);
    if (!timelineTrackRef.current) return;
    
    const trackRect = timelineTrackRef.current.getBoundingClientRect();
    const startX = e.clientX;
    const cap = captions.find(c => c.id === id);
    if (!cap) return;
    
    const origStart = cap.start;
    const origEnd = cap.end;
    const durationCap = origEnd - origStart;
    
    const onMouseMove = (moveE: MouseEvent) => {
      const deltaX = moveE.clientX - startX;
      const deltaSeconds = (deltaX / trackRect.width) * duration;
      
      if (mode === 'move') {
        let newStart = Math.max(0, origStart + deltaSeconds);
        newStart = Math.min(newStart, duration - durationCap);
        pushHistory(captions.map(c => c.id === id ? { ...c, start: newStart, end: newStart + durationCap } : c));
      } else if (mode === 'resize-l') {
        let newStart = Math.max(0, origStart + deltaSeconds);
        newStart = Math.min(newStart, origEnd - 0.2);
        pushHistory(captions.map(c => c.id === id ? { ...c, start: newStart } : c));
      } else if (mode === 'resize-r') {
        let newEnd = Math.min(duration, origEnd + deltaSeconds);
        newEnd = Math.max(newEnd, origStart + 0.2);
        pushHistory(captions.map(c => c.id === id ? { ...c, end: newEnd } : c));
      }
    };
    
    const onMouseUp = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
    
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    const frames = Math.floor((time % 1) * 30);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}:${frames.toString().padStart(2, '0')}`;
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (e.code === "Space") { e.preventDefault(); togglePlay(); }
    else if (e.code === "ArrowLeft") { e.preventDefault(); seekRelative(-0.1); }
    else if (e.code === "ArrowRight") { e.preventDefault(); seekRelative(0.1); }
    else if (e.code === "Delete" || e.code === "Backspace") { if (selectedIds.length) { e.preventDefault(); deleteSelected(); } }
else if ((e.metaKey || e.ctrlKey) && e.key === "z") { e.preventDefault(); if (e.shiftKey) { redo(); } else { undo(); } }    else if ((e.metaKey || e.ctrlKey) && e.key === "c") { if (selectedIds.length) { e.preventDefault(); copySelected(); } }
    else if ((e.metaKey || e.ctrlKey) && e.key === "v") { e.preventDefault(); pasteCaption(); }
  };

 useEffect(() => {
  window.addEventListener("keydown", handleKeyDown);
  return () => window.removeEventListener("keydown", handleKeyDown);
  // eslint-disable-next-line react-hooks/exhaustive-deps
}, [isPlaying, selectedIds, history, future, captions]);

  const activeCap = captions.find(c => selectedIds.includes(c.id));

  return (
    <div className="flex flex-col h-screen bg-[#0A0B0D] text-white">
      <header className="h-12 border-b border-[#1F2123] flex items-center justify-between px-4 bg-[#0E0F11] shrink-0 z-30">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 font-bold text-sm">
            <div className="h-6 w-6 rounded-md bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center">
              <Sparkles className="h-3 w-3 text-white" />
            </div>
            CreatorPro
          </div>
          <div className="text-xs text-gray-500">{videoName}</div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={undo} className="p-1.5 rounded hover:bg-white/5 text-gray-400 hover:text-white"><Undo className="h-4 w-4" /></button>
          <button onClick={redo} className="p-1.5 rounded hover:bg-white/5 text-gray-400 hover:text-white"><Redo className="h-4 w-4" /></button>
          <div className="w-px h-5 bg-[#1F2123] mx-1"></div>
          <button onClick={() => videoRef.current?.requestFullscreen()} className="p-1.5 rounded hover:bg-white/5 text-gray-400 hover:text-white"><Maximize2 className="h-4 w-4" /></button>
          <button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-medium text-xs py-1.5 px-4 rounded-md transition-colors flex items-center gap-2 ml-2">
            <Download className="h-3.5 w-3.5" /> Export
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <aside className="w-72 border-r border-[#1F2123] bg-[#0E0F11] flex flex-col shrink-0 z-20">
          <div className="flex border-b border-[#1F2123]">
            <LeftTabBtn icon={Palette} label="Templates" active={leftTab==='templates'} onClick={()=>setLeftTab('templates')} />
            <LeftTabBtn icon={Type} label="Text" active={leftTab==='text'} onClick={()=>setLeftTab('text')} />
            <LeftTabBtn icon={Mic} label="Audio" active={leftTab==='audio'} onClick={()=>setLeftTab('audio')} />
            <LeftTabBtn icon={Layers} label="Brand" active={leftTab==='brand'} onClick={()=>setLeftTab('brand')} />
          </div>
          
          <div className="flex-1 overflow-y-auto p-4">
            {leftTab === 'templates' && (
              <div className="space-y-3">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Viral Styles</h3>
                {templates.map(tpl => (
                  <div key={tpl.id} onClick={() => setActiveTemplate(tpl)}
                    className={`p-2 rounded-md cursor-pointer transition-all border ${activeTemplate.id === tpl.id ? 'bg-blue-500/10 border-blue-500' : 'bg-transparent border-[#1F2123] hover:border-gray-700'}`}>
                    <div className="bg-black h-12 rounded flex items-center justify-center mb-1">
                      <span className="text-sm" style={{ 
                        fontFamily: tpl.font === 'serif' ? 'serif' : tpl.font === 'mono' ? 'monospace' : 'sans-serif',
                        fontWeight: tpl.weight === 'extrabold' ? 800 : tpl.weight === 'bold' ? 700 : tpl.weight === 'semibold' ? 600 : 400,
                        color: tpl.color, 
                        background: tpl.bg, 
                        border: tpl.stroke, 
                        borderRadius: tpl.radius,
                        padding: `${tpl.py} ${tpl.px}`,
                        textTransform: tpl.id === 'hormozi' || tpl.id === 'neon' ? 'uppercase' : 'none',
                        boxShadow: tpl.anim === 'glow' ? '0 0 10px #38BDF8' : 'none'
                      }}>{tpl.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {leftTab === 'text' && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Typography</h3>
                <div><label className="text-xs text-gray-400 block mb-1">Font Family</label><select className="w-full bg-[#1F2123] border border-[#2A2D30] rounded py-2 px-3 text-sm text-white focus:outline-none focus:border-blue-500"><option>Inter</option><option>Sans Serif</option><option>Monospace</option></select></div>
                <div className="grid grid-cols-2 gap-2">
                  <div><label className="text-xs text-gray-400 block mb-1">Size</label><input type="number" defaultValue={32} className="w-full bg-[#1F2123] border border-[#2A2D30] rounded py-2 px-3 text-sm text-white focus:outline-none focus:border-blue-500"/></div>
                  <div><label className="text-xs text-gray-400 block mb-1">Weight</label><select className="w-full bg-[#1F2123] border border-[#2A2D30] rounded py-2 px-3 text-sm text-white focus:outline-none focus:border-blue-500"><option>Bold</option><option>Normal</option></select></div>
                </div>
              </div>
            )}
            {leftTab === 'audio' && (
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">AI Audio</h3>
                <div className="bg-[#1F2123] p-3 rounded-md text-sm text-gray-300 border border-[#2A2D30]">
                  <p className="mb-2 font-medium text-white">Audio Cleanup</p>
                  <p className="text-xs text-gray-500 mb-3">Remove background noise and enhance voice.</p>
                  <button className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs py-2 rounded font-medium">Enhance Audio</button>
                </div>
              </div>
            )}
            {leftTab === 'brand' && <div className="text-xs text-gray-500">Brand Kit Panel</div>}
          </div>
        </aside>

        <main className="flex-1 flex flex-col bg-[#0A0B0D] overflow-hidden">
          <div className="flex-1 flex items-center justify-center p-6 relative">
            <div className="relative w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden border border-[#1F2123] shadow-2xl">
              {videoUrl ? (
                <video ref={videoRef} src={videoUrl} className="w-full h-full object-contain" 
                  onTimeUpdate={() => { 
                    if(videoRef.current) { 
                      setCurrentTime(videoRef.current.currentTime); 
                      const active = captions.find(c => videoRef.current!.currentTime >= c.start && videoRef.current!.currentTime <= c.end); 
                      setSelectedIds(active ? [active.id] : []); 
                    } 
                  }}
                  onPlay={() => setIsPlaying(true)} 
                  onPause={() => setIsPlaying(false)}
                  onLoadedMetadata={() => { if(videoRef.current) setDuration(videoRef.current.duration); }} 
                />
              ) : <div className="flex items-center justify-center h-full"><p className="text-gray-600">No media loaded</p></div>}
              
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
                {activeCap && (
                  <div style={{ 
                    background: activeTemplate.bg, 
                    borderRadius: activeTemplate.radius, 
                    padding: `${activeTemplate.py} ${activeTemplate.px}`, 
                    border: activeTemplate.stroke,
                    boxShadow: activeTemplate.anim === 'glow' ? '0 0 15px #38BDF8' : 'none'
                  }}>
                    <span style={{ 
                      fontFamily: activeTemplate.font === 'serif' ? 'serif' : activeTemplate.font === 'mono' ? 'monospace' : 'sans-serif',
                      fontWeight: activeTemplate.weight === 'extrabold' ? 800 : activeTemplate.weight === 'bold' ? 700 : activeTemplate.weight === 'semibold' ? 600 : 400,
                      color: activeTemplate.color, 
                      fontSize: '24px',
                      textTransform: (activeTemplate.id === 'hormozi' || activeTemplate.id === 'neon') ? 'uppercase' : 'none'
                    }}>{activeCap.text}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="h-12 border-t border-[#1F2123] flex items-center justify-between px-6 bg-[#0E0F11]">
            <div className="text-xs font-mono text-gray-400">{formatTime(currentTime)} / {formatTime(duration)}</div>
            <div className="flex items-center gap-4">
              <button onClick={() => { if (videoRef.current) videoRef.current.currentTime = 0; }} className="text-gray-400 hover:text-white"><SkipBack className="h-4 w-4" /></button>
              <button onClick={togglePlay} className="h-8 w-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-gray-200">
                {isPlaying ? <Pause className="h-4 w-4 fill-black" /> : <Play className="h-4 w-4 fill-black" />}
              </button>
              <button onClick={() => { if (videoRef.current) videoRef.current.currentTime = duration; }} className="text-gray-400 hover:text-white"><SkipForward className="h-4 w-4" /></button>
            </div>
            <div className="flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-gray-400" />
              <input type="range" defaultValue="100" className="w-16 accent-blue-500" />
            </div>
          </div>
        </main>

        <aside className="w-80 border-l border-[#1F2123] bg-[#0E0F11] flex flex-col shrink-0 z-20">
          <div className="h-10 border-b border-[#1F2123] flex items-center justify-between px-4 shrink-0">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Caption Workspace</h3>
            <div className="flex gap-1">
              <button onClick={addCaption} className="text-gray-400 hover:text-white p-1"><Plus className="h-4 w-4" /></button>
              {selectedIds.length > 1 && <button onClick={mergeSelected} className="text-gray-400 hover:text-white p-1"><Merge className="h-4 w-4" /></button>}
              <button onClick={copySelected} className="text-gray-400 hover:text-white p-1"><Copy className="h-4 w-4" /></button>
              <button onClick={deleteSelected} className="text-gray-400 hover:text-red-400 p-1"><Trash2 className="h-4 w-4" /></button>
            </div>
          </div>
          
          <div className="p-3 border-b border-[#1F2123] space-y-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-gray-500" />
              <input placeholder="Search captions..." className="w-full bg-[#1F2123] border border-[#2A2D30] rounded py-1.5 pl-8 pr-3 text-xs text-white focus:outline-none focus:border-blue-500" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {captions.map((cap) => (
              <div key={cap.id} onClick={() => setSelectedIds([cap.id])}
                className={`bg-[#1F2123] border rounded-sm p-2 cursor-pointer transition-colors ${selectedIds.includes(cap.id) ? 'border-blue-500 bg-blue-500/10' : 'border-transparent hover:border-[#2A2D30]'}`}>
                <div className="flex justify-between items-center mb-1">
                  <p className="text-[10px] text-gray-500 font-mono">{formatTime(cap.start)}</p>
                  <button onClick={(e) => { e.stopPropagation(); splitCaption(cap.id); }} className="text-gray-500 hover:text-white"><Scissors className="h-3 w-3" /></button>
                </div>
                <textarea 
                  value={cap.text} 
                  onChange={(e) => updateCaptionText(cap.id, e.target.value)} 
                  onClick={(e) => e.stopPropagation()}
                  className="bg-transparent text-xs text-white w-full resize-none focus:outline-none" 
                  rows={2} 
                />
              </div>
            ))}
          </div>
        </aside>
      </div>

      <div className="h-44 border-t border-[#1F2123] bg-[#0E0F11] flex flex-col shrink-0 z-30">
        <div className="h-8 border-b border-[#1F2123] flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Timeline</span>
            <div className="flex gap-1">
              <button onClick={() => setZoom(Math.max(0.5, zoom - 0.2))} className="p-1 rounded hover:bg-white/5 text-gray-400 hover:text-white"><ZoomOut className="h-3.5 w-3.5" /></button>
              <button onClick={() => setZoom(Math.min(4, zoom + 0.2))} className="p-1 rounded hover:bg-white/5 text-gray-400 hover:text-white"><ZoomIn className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="h-5 flex border-b border-[#1F2123]">
            <div className="w-16 border-r border-[#1F2123] shrink-0"></div>
            <div ref={timelineTrackRef} className="flex-1 relative cursor-pointer" onClick={handleSeek}>
              {Array.from({ length: Math.ceil(duration) + 1 }).map((_, i) => (
                <div key={i} className="absolute top-0 h-full border-l border-gray-800 text-[8px] text-gray-600 pl-1" style={{ left: `${(i / duration) * 100 * zoom}%` }}>
                  {i % 5 === 0 ? `${i}s` : ''}
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="h-7 flex border-b border-[#1F2123]">
              <div className="w-16 border-r border-[#1F2123] shrink-0 flex items-center px-2 text-[10px] text-gray-500 font-medium">V1</div>
              <div className="flex-1 relative bg-[#0A0B0D]">
                <div className="absolute inset-y-0.5 left-0 bg-blue-900/40 border border-blue-800/50 rounded-sm" style={{ width: `${100 * zoom}%` }}></div>
              </div>
            </div>
            
            <div className="h-7 flex border-b border-[#1F2123]">
              <div className="w-16 border-r border-[#1F2123] shrink-0 flex items-center px-2 text-[10px] text-gray-500 font-medium">A1</div>
              <div className="flex-1 relative bg-[#0A0B0D] overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-around px-2 opacity-60">
                  {Array.from({ length: Math.ceil(100 * zoom) }).map((_, i) => {
                    const h = Math.sin(i * 0.5) * 8 + Math.cos(i * 0.3) * 6 + 8;
                    return <div key={i} className="w-px bg-sky-500/80" style={{ height: `${Math.abs(h)}px` }}></div>;
                  })}
                </div>
              </div>
            </div>

            <div className="h-12 flex">
              <div className="w-16 border-r border-[#1F2123] shrink-0 flex items-center px-2 text-[10px] text-gray-500 font-medium">C1</div>
              <div className="flex-1 relative bg-[#111316] cursor-pointer" onClick={handleSeek}>
                <div className="absolute top-[-20px] bottom-0 w-px bg-blue-500 z-20 pointer-events-none" style={{ left: `calc(1rem + ${(currentTime / duration) * 100 * zoom}% - 1rem)` }}>
                  <div className="w-2.5 h-2.5 bg-blue-500 rotate-45 -mt-1 -ml-[4px]"></div>
                </div>
                
                {captions.map((cap) => {
                  const leftPct = (cap.start / duration) * 100 * zoom;
                  const widthPct = ((cap.end - cap.start) / duration) * 100 * zoom;
                  return (
                    <div key={cap.id}
                      onMouseDown={(e) => onDragCaption(e, cap.id, 'move')}
                      onClick={(e) => { e.stopPropagation(); setSelectedIds([cap.id]); }}
                      className={`absolute top-1 bottom-1 rounded-sm flex items-center justify-center text-[10px] font-medium text-white truncate px-2 cursor-grab active:cursor-grabbing transition-colors ${selectedIds.includes(cap.id) ? 'bg-blue-600/80 border border-blue-400' : 'bg-blue-900/50 border border-blue-700/50 hover:bg-blue-800/60'}`}
                      style={{ left: `${leftPct}%`, width: `${widthPct}%` }}>
                      <div onMouseDown={(e) => onDragCaption(e, cap.id, 'resize-l')} className="absolute left-0 top-0 bottom-0 w-1 bg-blue-300/50 cursor-ew-resize"></div>
                      <div onMouseDown={(e) => onDragCaption(e, cap.id, 'resize-r')} className="absolute right-0 top-0 bottom-0 w-1 bg-blue-300/50 cursor-ew-resize"></div>
                      {cap.text}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LeftTabBtn({ icon: Icon, label, active, onClick }: { icon: LucideIcon; label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className={`flex-1 py-2.5 flex flex-col items-center text-[10px] font-medium transition-colors ${active ? 'text-blue-400 border-b-2 border-blue-500' : 'text-gray-500 hover:text-gray-300 border-b-2 border-transparent'}`}>
      <Icon className="h-4 w-4 mb-0.5" /> {label}
    </button>
  );
}