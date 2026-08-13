import React from 'react';
import { Globe, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="relative w-full overflow-hidden mt-16 sm:mt-24 pt-12 pb-16 px-4 sm:px-8 bg-gradient-to-b from-[#FAF5F1] via-[#f0e8e1] to-[#e4d8cd] text-slate-900 border-t border-white/40">
      
      {/* 
        Frosted Glass Overlay Container 
        Applies backdrop-filter blur(12px), semi-transparent white backdrop, 
        subtle top border reflective glass edge, and diffused box shadow.
      */}
      <div 
        className="max-w-7xl mx-auto rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 md:p-12 relative overflow-hidden transition-all"
        style={{
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.45) 0%, rgba(240, 230, 250, 0.35) 50%, rgba(210, 220, 255, 0.3) 100%)',
          borderTop: '1px solid rgba(255, 255, 255, 0.8)',
          borderLeft: '1px solid rgba(255, 255, 255, 0.5)',
          borderRight: '1px solid rgba(255, 255, 255, 0.5)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.9)'
        }}
      >
        {/* Soft Ambient Pastel Glow Orbs behind glass */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gradient-to-tr from-purple-300/30 via-indigo-300/30 to-blue-300/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-gradient-to-tr from-cyan-200/40 via-blue-200/40 to-indigo-200/30 rounded-full blur-3xl pointer-events-none" />

        {/* Top Controls Row */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-4 mb-12">
          {/* Language Selector Pill */}
          <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-md border border-white/80 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-slate-800 shadow-xs hover:bg-white transition-colors cursor-pointer">
            <Globe className="w-4 h-4 text-slate-600" />
            <span className="flex items-center gap-1.5">
              <span>🇺🇸</span>
              <span>English (US)</span>
            </span>
          </div>

          {/* Copyright, Company Credit & Quick Links */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm font-medium text-slate-700">
            <span>© 2026 Saturn AI Inc.</span>
            <span className="inline-flex items-center gap-1.5 bg-white/80 border border-white/90 px-3 py-1 rounded-full text-blue-900 font-bold shadow-2xs">
              A product of <span className="text-blue-600 font-ulm">LUVEO Tech</span>
            </span>
            <a href="#privacy" className="hover:text-blue-600 transition-colors">Privacy</a>
            <a href="#terms" className="hover:text-blue-600 transition-colors">Terms</a>
            <a href="#security" className="hover:text-blue-600 transition-colors">Security</a>
          </div>
        </div>

        {/* 
          GIANT FROSTED GLASS "saturn" LOGO GRAPHIC
          Matches the exact large translucent glass typography style in the uploaded reference, scaled up even larger.
        */}
        <div className="relative z-10 w-full overflow-hidden flex items-center justify-center select-none pt-2 sm:pt-4 pb-0">
          <h1 
            className="text-[22vw] sm:text-[24vw] lg:text-[280px] font-bold font-ulm tracking-tighter leading-none text-center"
            style={{
              color: 'rgba(255, 255, 255, 0.3)',
              WebkitTextStroke: '2px rgba(255, 255, 255, 0.95)',
              textShadow: '0 12px 50px rgba(120, 100, 220, 0.3), inset 0 2px 6px rgba(255, 255, 255, 0.95)',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.85) 0%, rgba(200,210,255,0.4) 50%, rgba(160,170,240,0.6) 100%)',
              WebkitBackgroundClip: 'text',
              filter: 'drop-shadow(0 16px 32px rgba(90, 80, 180, 0.2))'
            }}
          >
            saturn
          </h1>
        </div>

      </div>
    </footer>
  );
};
