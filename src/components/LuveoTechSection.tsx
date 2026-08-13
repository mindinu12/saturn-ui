import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Sparkles, Layers, ShieldCheck, Cpu, ArrowUpRight, Globe } from 'lucide-react';

export const LuveoTechSection: React.FC = () => {
  return (
    <section className="bg-[#FAF5F1] text-slate-900 py-20 sm:py-28 px-4 sm:px-6 w-full relative overflow-hidden">
      
      {/* Ambient Background Shapes (3D & 2D) behind the card */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Floating Particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-indigo-500/10 blur-[2px]"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 24 + 8}px`,
              height: `${Math.random() * 24 + 8}px`,
              animation: `float ${10 + i * 2}s infinite ease-in-out ${i * 0.5}s`,
            }}
          />
        ))}

        {/* Ambient Glows */}
        <div className="absolute top-[30%] left-[5%] w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[20%] right-[10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]" />
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          50% { transform: translateY(-40px) translateX(20px) scale(1.1); }
        }
      `}</style>

      {/* Outer Card: Deep Gradient with Glass Accents */}
      <div className="bg-gradient-to-br from-[#0a1128] via-[#0d1738] to-[#121c44] rounded-[36px] sm:rounded-[48px] p-8 sm:p-12 md:p-16 text-white border border-blue-500/30 shadow-2xl shadow-blue-950/50 relative overflow-hidden max-w-7xl mx-auto z-10">
        
        {/* Background Ambient Orbs */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" 
        />
        <motion.div 
          animate={{ scale: [1, 1.5, 1], x: [0, 50, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" 
        />
        
        {/* Floating tech nodes */}
        <motion.div
          animate={{ y: [0, -40, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[30%] left-[10%] w-32 h-32 border border-white/5 rounded-2xl pointer-events-none rotate-12 backdrop-blur-sm"
        />
        <motion.div
          animate={{ y: [0, 30, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[30%] right-[10%] w-24 h-24 border border-cyan-400/10 rounded-full pointer-events-none -rotate-12 backdrop-blur-sm"
        />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-cyan-400/30 px-4 py-1.5 rounded-full text-xs font-bold text-cyan-300 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>The Innovation Lab Behind Saturn</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-ulm tracking-tight text-white leading-[1.1] flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
            Engineered by <img src="/luveo-logo.png" alt="LUVEO Tech" className="h-8 sm:h-12 md:h-14 object-contain inline-block" />
          </h2>

          {/* Description */}
          <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed font-medium max-w-2xl mx-auto">
            Saturn is proud to be designed, developed, and powered by <strong>LUVEO Tech</strong> — an advanced artificial intelligence and automation laboratory pioneering autonomous AI employees, enterprise multi-agent workflows, and secure real-time execution architectures.
          </p>

          {/* Pillars Grid */}
          <div className="grid sm:grid-cols-3 gap-4 pt-4 text-left">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md">
              <Cpu className="w-5 h-5 text-cyan-400 mb-2" />
              <h4 className="text-sm font-bold font-ulm text-white">Autonomous Engines</h4>
              <p className="text-xs text-blue-200/70 mt-1">End-to-end task execution without manual intervention.</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md">
              <ShieldCheck className="w-5 h-5 text-emerald-400 mb-2" />
              <h4 className="text-sm font-bold font-ulm text-white">Enterprise Privacy</h4>
              <p className="text-xs text-blue-200/70 mt-1">Strict isolation & zero model data training.</p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md">
              <Layers className="w-5 h-5 text-indigo-400 mb-2" />
              <h4 className="text-sm font-bold font-ulm text-white">Seamless Sync</h4>
              <p className="text-xs text-blue-200/70 mt-1">Directly integrated into Slack, Teams & cloud stacks.</p>
            </div>
          </div>

          {/* CTA Link Button to luveo.net */}
          <div className="pt-6 flex justify-center">
            <a
              href="https://luveo.net"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950 font-bold text-sm sm:text-base px-8 py-4 rounded-2xl shadow-xl shadow-cyan-500/20 transition-all duration-300 hover:scale-[1.03] group cursor-pointer"
            >
              <Globe className="w-5 h-5 text-slate-950" />
              <span>Visit luveo.net</span>
              <ArrowUpRight className="w-5 h-5 text-slate-950 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

        </div>

      </div>

    </section>
  );
};
