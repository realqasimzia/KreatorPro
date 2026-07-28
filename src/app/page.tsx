// src/app/page.tsx
import Link from "next/link";
import { Sparkles, Zap, ArrowRight, Play } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#13151A] text-white overflow-hidden">
      
      <div className="absolute inset-0 z-0 opacity-30" style={{ backgroundImage: 'linear-gradient(#ffffff10 1px, transparent 1px), linear-gradient(90deg, #ffffff10 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
      <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-600/20 rounded-full blur-[150px] z-0" />
      <div className="absolute top-[40%] right-[-10%] w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[120px] z-0" />

      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-10 bg-white/5 backdrop-blur-md border border-white/10 px-8 py-3 rounded-full shadow-2xl shadow-blue-950/30">
        <div className="flex items-center gap-2 font-bold text-lg tracking-tight">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          CreatorPro
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-400">
          <Link href="#" className="hover:text-white transition-colors">Features</Link>
          <Link href="#" className="hover:text-white transition-colors">Templates</Link>
          <Link href="#" className="hover:text-white transition-colors">Pricing</Link>
        </div>
        <Link href="/dashboard" className="text-sm bg-white text-black font-semibold px-4 py-1.5 rounded-full hover:bg-gray-200 transition-colors flex items-center gap-1">
          Get Started <ArrowRight className="h-3 w-3" />
        </Link>
      </nav>

      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen pt-32 pb-16 px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 px-4 py-1.5 rounded-full mb-8 backdrop-blur-md">
          <Zap className="h-3.5 w-3.5 text-sky-400" />
          <span className="text-xs font-medium text-sky-300 tracking-wide">AI-POWERED CAPTION ENGINE</span>
        </div>

        <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 leading-[1.1] max-w-5xl">
          Captions that <br/>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-blue-500">
            convert & engage
          </span>
        </h1>

        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10 font-light">
          The ultimate AI video editor for creators. Auto-generate captions, apply viral templates, enhance audio, and export studio-quality videos in seconds. Roman Urdu supported.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/dashboard" className="group bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold py-4 px-8 rounded-xl transition-all text-base flex items-center justify-center gap-2 shadow-lg shadow-blue-900/40">
            Start Creating Free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold py-4 px-8 rounded-xl transition-all text-base flex items-center justify-center gap-2 backdrop-blur-md">
            <Play className="h-4 w-4 fill-white" /> Watch Demo
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 max-w-4xl w-full">
          <StatCard value="98%" label="AI Accuracy" />
          <StatCard value="13+" label="Languages" />
          <StatCard value="100K+" label="Videos Processed" />
          <StatCard value="50+" label="Viral Templates" />
        </div>
      </section>
    </main>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500 mb-2">{value}</div>
      <div className="text-sm text-gray-400 uppercase tracking-wider">{label}</div>
    </div>
  );
}