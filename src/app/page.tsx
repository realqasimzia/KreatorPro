"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Zap, ArrowRight, Play, Wand2, Type, Download, CheckCircle, Upload, Globe, Mail, MessageCircle } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0C0E0E] text-white overflow-hidden font-sans">
      
      {/* Premium Ambient Background */}
      <div className="absolute inset-0 z-0 opacity-20" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#0A84FF]/10 rounded-full blur-[150px] z-0" />

      {/* Floating Glass Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-10 bg-[#14181C]/80 backdrop-blur-xl border border-white/5 px-8 py-3 rounded-full shadow-2xl">
        <div className="flex items-center gap-2 font-semibold text-lg tracking-tight">
          <div className="h-7 w-7 rounded-lg bg-[#0A84FF] flex items-center justify-center">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          KreatorPro
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#B8BEC7]">
          <Link href="#" className="hover:text-white transition-colors">Features</Link>
          <Link href="#" className="hover:text-white transition-colors">Templates</Link>
          <Link href="#" className="hover:text-white transition-colors">Pricing</Link>
          <Link href="#" className="hover:text-white transition-colors">Resources</Link>
        </div>
        <Link href="/dashboard" className="text-sm bg-white text-black font-semibold px-4 py-1.5 rounded-full hover:bg-gray-200 transition-colors flex items-center gap-1">
          Get Started <ArrowRight className="h-3 w-3" />
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen pt-32 pb-20 px-6 text-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-8 backdrop-blur-md"
        >
          <Zap className="h-3.5 w-3.5 text-[#0A84FF] fill-[#0A84FF]" />
          <span className="text-xs font-medium text-[#B8BEC7] tracking-wide">AI-POWERED CAPTION ENGINE</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 leading-[1.05] max-w-5xl"
        >
          Create <span className="text-[#0A84FF]">Professional Captions</span> In Seconds with AI
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-[#B8BEC7] mb-12 font-light"
        >
          Generate highly accurate AI captions, customize every word, and export creator-ready videos in minutes.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mb-20"
        >
          <Link href="/dashboard" className="group bg-[#0A84FF] hover:bg-[#3B9CFF] text-white font-semibold py-4 px-8 rounded-lg transition-all text-base flex items-center justify-center gap-2 shadow-lg shadow-[#0A84FF]/30">
            Start Creating Free <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold py-4 px-8 rounded-lg transition-all text-base flex items-center justify-center gap-2 backdrop-blur-md">
            <Play className="h-4 w-4 fill-white" /> Watch Demo
          </button>
        </motion.div>

        {/* Trust & Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl w-full border-t border-white/5 pt-12"
        >
          <StatCard value="500K+" label="Videos Processed" />
          <StatCard value="1000+" label="Active Creators" />
          <StatCard value="99%" label="AI Accuracy" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 max-w-6xl mx-auto py-24 px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          >
            Everything you need to go viral
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#B8BEC7] text-lg max-w-2xl mx-auto"
          >
            Professional-grade tools powered by AI, designed for speed and precision.
          </motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Wand2, title: "AI Transcription", desc: "99% accurate speech recognition with word-level timestamps." },
            { icon: Type, title: "Smart Editor", desc: "Edit every word with precision. Split, merge, and style instantly." },
            { icon: Sparkles, title: "Custom Templates", desc: "Fonts, colors, animations, and effects. Match your brand perfectly." },
            { icon: Download, title: "1-Click Export", desc: "TikTok, Reels, YouTube, SRT, ASS, VTT. Ready in seconds." }
          ].map((feature, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-[#14181C] border border-white/5 rounded-xl p-6 hover:bg-[#1a1f24] hover:border-white/10 transition-all group">
              <div className="h-10 w-10 rounded-lg bg-[#0A84FF]/10 border border-[#0A84FF]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="h-5 w-5 text-[#0A84FF]" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-white">{feature.title}</h3>
              <p className="text-[#7C8592] text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Workflow Section */}
      <section className="relative z-10 max-w-5xl mx-auto py-24 px-6">
        <div className="text-center mb-16">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-4xl md:text-5xl font-bold tracking-tight mb-4">A simpler, faster workflow</motion.h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-6 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
          {[
            { icon: Upload, title: "1. Upload Video", desc: "Drag & drop your file." },
            { icon: Wand2, title: "2. AI Transcribes", desc: "99% accurate text." },
            { icon: Type, title: "3. Customize", desc: "Edit words & style." },
            { icon: Download, title: "4. Export", desc: "Ready in seconds." }
          ].map((step, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.15 }} className="flex flex-col items-center text-center relative z-10">
              <div className="h-12 w-12 rounded-full bg-[#0C0E0E] border border-white/10 flex items-center justify-center mb-4">
                <step.icon className="h-5 w-5 text-[#0A84FF]" />
              </div>
              <h3 className="text-base font-semibold text-white mb-1">{step.title}</h3>
              <p className="text-sm text-[#7C8592]">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="relative z-10 max-w-5xl mx-auto py-24 px-6">
        <div className="text-center mb-16">
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Simple, transparent pricing</motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="text-[#B8BEC7] text-lg">Start for free. Upgrade when you need more.</motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-[#14181C] border border-white/5 rounded-xl p-8 flex flex-col">
            <h3 className="text-lg font-bold text-white mb-1">Free</h3>
            <p className="text-sm text-[#7C8592] mb-6">For trying things out</p>
            <div className="mb-6"><span className="text-4xl font-bold">$0</span></div>
            <ul className="space-y-3 mb-8 text-sm text-[#B8BEC7] flex-1">
              <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#0A84FF]" /> 3 Videos / month</li>
              <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#0A84FF]" /> 720p Export</li>
              <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#0A84FF]" /> Basic Templates</li>
            </ul>
            <button className="w-full py-2.5 rounded-lg border border-white/10 text-white font-medium hover:bg-white/5 transition-colors">Get Started</button>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }} className="bg-[#14181C] border border-[#0A84FF] rounded-xl p-8 flex flex-col relative shadow-2xl shadow-[#0A84FF]/10">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0A84FF] text-white text-xs font-semibold px-3 py-1 rounded-full">RECOMMENDED</div>
            <h3 className="text-lg font-bold text-white mb-1">Creator</h3>
            <p className="text-sm text-[#7C8592] mb-6">For professional creators</p>
            <div className="mb-6"><span className="text-4xl font-bold">$19</span> <span className="text-[#7C8592]">/mo</span></div>
            <ul className="space-y-3 mb-8 text-sm text-[#B8BEC7] flex-1">
              <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#0A84FF]" /> Unlimited Videos</li>
              <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#0A84FF]" /> 4K Export</li>
              <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#0A84FF]" /> Premium Templates</li>
              <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#0A84FF]" /> AI Audio Cleanup</li>
            </ul>
            <button className="w-full py-2.5 rounded-lg bg-[#0A84FF] hover:bg-[#3B9CFF] text-white font-medium transition-colors">Start Free Trial</button>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-[#14181C] border border-white/5 rounded-xl p-8 flex flex-col">
            <h3 className="text-lg font-bold text-white mb-1">Business</h3>
            <p className="text-sm text-[#7C8592] mb-6">For teams & agencies</p>
            <div className="mb-6"><span className="text-4xl font-bold">$49</span> <span className="text-[#7C8592]">/mo</span></div>
            <ul className="space-y-3 mb-8 text-sm text-[#B8BEC7] flex-1">
              <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#0A84FF]" /> Everything in Creator</li>
              <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#0A84FF]" /> Team Workspace</li>
              <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#0A84FF]" /> Brand Kit</li>
              <li className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-[#0A84FF]" /> Priority Support</li>
            </ul>
            <button className="w-full py-2.5 rounded-lg border border-white/10 text-white font-medium hover:bg-white/5 transition-colors">Contact Sales</button>
          </motion.div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative z-10 max-w-4xl mx-auto py-24 px-6 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-[#14181C] border border-white/5 rounded-3xl p-16 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-[#0A84FF]/10 rounded-full blur-[100px] z-0"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Ready to create better captions?</h2>
            <p className="text-[#B8BEC7] text-lg mb-8 max-w-xl mx-auto">Join thousands of creators using KreatorPro to make viral videos.</p>
            <Link href="/dashboard" className="inline-block bg-[#0A84FF] hover:bg-[#3B9CFF] text-white font-semibold py-4 px-10 rounded-lg transition-all text-lg shadow-lg shadow-[#0A84FF]/30">Start Creating Free</Link>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 mt-16">
        <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 font-bold text-lg mb-4">
              <div className="h-7 w-7 rounded-lg bg-[#0A84FF] flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              KreatorPro
            </div>
            <p className="text-[#7C8592] text-sm">The AI caption editor for creators.</p>
          </div>
          <FooterCol title="Product" links={["Features", "Templates", "Pricing", "API"]} />
          <FooterCol title="Resources" links={["Blog", "Documentation", "Help Center", "Contact"]} />
          <FooterCol title="Legal" links={["Privacy", "Terms", "Security", "Cookies"]} />
        </div>
        <div className="border-t border-white/5 py-6 flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto px-6">
          <p className="text-[#7C8592] text-sm mb-4 md:mb-0">© 2024 KreatorPro. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-[#7C8592] hover:text-white transition-colors"><Globe className="h-5 w-5" /></a>
            <a href="#" className="text-[#7C8592] hover:text-white transition-colors"><Mail className="h-5 w-5" /></a>
            <a href="#" className="text-[#7C8592] hover:text-white transition-colors"><MessageCircle className="h-5 w-5" /></a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-white mb-2">{value}</div>
      <div className="text-sm text-[#7C8592] uppercase tracking-wider">{label}</div>
    </div>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="font-semibold text-white mb-4 text-sm">{title}</h4>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link} className="text-sm text-[#7C8592] hover:text-white transition-colors cursor-pointer">{link}</li>
        ))}
      </ul>
    </div>
  );
}