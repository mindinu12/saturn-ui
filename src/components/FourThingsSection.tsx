import React from 'react';
import { Download, Check, RefreshCw, Calendar, Brain, ArrowUpRight, FileText, Database, Shield, Layers } from 'lucide-react';

export const FourThingsSection: React.FC = () => {
  return (
    <section className="bg-[#FAF5F1] text-slate-900 py-16 sm:py-24 px-4 sm:px-6 md:px-8 w-full relative overflow-hidden my-8">
      
      {/* Ambient Background Shapes (3D & 2D) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Floating Particles */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-blue-400/20 blur-[2px]"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 16 + 6}px`,
              height: `${Math.random() * 16 + 6}px`,
              animation: `float ${12 + i * 2}s infinite ease-in-out ${i * 0.7}s`,
            }}
          />
        ))}

        {/* Ambient Glows */}
        <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] bg-cyan-400/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]" />
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          50% { transform: translateY(-40px) translateX(20px) scale(1.1); }
        }
      `}</style>

      <div className="relative z-10 max-w-7xl mx-auto">
      
      {/* Eyebrow Pill */}
      <div className="flex justify-center mb-4">
        <span className="text-xs font-semibold text-blue-700 bg-blue-100/80 border border-blue-200/80 px-4 py-1.5 rounded-full shadow-2xs">
          Why it feels like a hire
        </span>
      </div>

      {/* Main Section Heading */}
      <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold font-ulm tracking-tight text-center text-[#161823] mb-10 sm:mb-14">
        Four things that make <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">Saturn</span> a hire
      </h2>

      {/* 2x2 Grid of Feature Cards */}
      <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
        
        {/* CARD 1: Real output, not just text */}
        <div className="bg-white rounded-[32px] sm:rounded-[36px] p-2.5 sm:p-3.5 border border-gray-200/80 shadow-lg shadow-gray-200/50 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
          
          {/* Top Blue Ambient Graphic Container - Rounded on all four sides */}
          <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 min-h-[260px] sm:min-h-[290px] flex flex-col justify-between relative overflow-hidden">
            
            {/* App Message Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-white font-bold text-sm tracking-tight">Saturn</span>
                <span className="bg-blue-400/30 text-blue-100 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border border-blue-300/30">
                  APP
                </span>
              </div>
              <p className="text-blue-100 text-sm font-medium leading-relaxed max-w-md">
                Shipped. The deck's in the channel — and your portal's live.
              </p>
            </div>

            {/* Illustration 1: File Card with Download Icon and Green Check */}
            <div className="my-auto pt-6 flex flex-col items-center justify-center">
              <div className="relative group">
                {/* White Floating Icon Card */}
                <div className="w-20 h-20 bg-white rounded-2xl shadow-2xl flex items-center justify-center relative z-10">
                  <Download className="w-9 h-9 text-blue-900 stroke-[2.2]" />
                  {/* Green Checkmark Badge */}
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center border-2 border-white shadow-md">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                </div>

                {/* PDF File Pill connected below */}
                <div className="mt-3 bg-blue-300/30 backdrop-blur-md border border-blue-200/40 px-5 py-2.5 rounded-2xl text-white text-center shadow-md">
                  <div className="text-xs font-bold font-ulm tracking-wide">Weekly-Performance.pdf</div>
                  <div className="text-[11px] text-blue-100/80 font-medium">6 pages • PDF</div>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Card Content */}
          <div className="p-5 sm:p-6 sm:px-7 pt-4 sm:pt-6">
            <h3 className="text-xl sm:text-2xl font-bold font-ulm text-gray-900 mb-2">
              Real output, not just text
            </h3>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Finished decks, dashboards, full web apps with logins and a database. Deployed at a live link, not described.
            </p>
          </div>
        </div>

        {/* CARD 2: One message, your whole stack */}
        <div className="bg-white rounded-[32px] sm:rounded-[36px] p-2.5 sm:p-3.5 border border-gray-200/80 shadow-lg shadow-gray-200/50 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
          
          {/* Top Blue Ambient Graphic Container - Rounded on all four sides */}
          <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 min-h-[260px] sm:min-h-[290px] flex flex-col justify-between relative overflow-hidden">
            
            {/* App Message Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-white font-bold text-sm tracking-tight">Saturn</span>
                <span className="bg-blue-400/30 text-blue-100 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border border-blue-300/30">
                  APP
                </span>
              </div>
              <p className="text-blue-100 text-sm font-medium leading-relaxed max-w-md">
                Cross-checked Stripe, Salesforce, and Notion. Fixed the two mismatches.
              </p>
            </div>

            {/* Illustration 2: Integration Connected Stack */}
            <div className="my-auto pt-6 flex items-center justify-center gap-3">
              {/* Core Refresh Icon Card */}
              <div className="relative">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-2xl flex items-center justify-center z-10">
                  <RefreshCw className="w-7 h-7 text-blue-900 stroke-[2.2]" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center border-2 border-white shadow-md">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
              </div>

              {/* Connector line */}
              <div className="w-8 sm:w-12 h-0.5 bg-blue-300/60" />

              {/* Stack Pill with Stripe, Salesforce, Notion logos */}
              <div className="bg-blue-300/30 backdrop-blur-md border border-blue-200/40 px-4 sm:px-6 py-3 rounded-2xl flex items-center gap-4 shadow-md text-white">
                <span className="font-extrabold text-sm sm:text-base tracking-tight text-white font-['Plus_Jakarta_Sans']">stripe</span>
                <div className="flex items-center gap-1 text-xs font-bold">
                  <span className="w-3 h-3 rounded-full bg-cyan-300 inline-block"></span> salesforce
                </div>
                <div className="w-6 h-6 bg-white text-gray-900 rounded-lg flex items-center justify-center font-bold text-xs shadow-xs">
                  N
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Card Content */}
          <div className="p-5 sm:p-6 sm:px-7 pt-4 sm:pt-6">
            <h3 className="text-xl sm:text-2xl font-bold font-ulm text-gray-900 mb-2">
              One message, your whole stack
            </h3>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              3,200+ tools in a single request. No integration? Hand him the docs — he writes his own.
            </p>
          </div>
        </div>

        {/* CARD 3: It works while you sleep */}
        <div className="bg-white rounded-[32px] sm:rounded-[36px] p-2.5 sm:p-3.5 border border-gray-200/80 shadow-lg shadow-gray-200/50 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
          
          {/* Top Blue Ambient Graphic Container - Rounded on all four sides */}
          <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 min-h-[260px] sm:min-h-[290px] flex flex-col justify-between relative overflow-hidden">
            
            {/* App Message Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-white font-bold text-sm tracking-tight">Saturn</span>
                <span className="bg-blue-400/30 text-blue-100 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border border-blue-300/30">
                  APP
                </span>
              </div>
              <p className="text-blue-100 text-sm font-medium leading-relaxed max-w-md">
                Caught a billing spike at 3am. Fixed it — morning numbers attached.
              </p>
            </div>

            {/* Illustration 3: Nighttime Automated Metrics Cards */}
            <div className="my-auto pt-6 flex items-center justify-center gap-4">
              {/* Calendar Icon Card */}
              <div className="relative">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-2xl flex items-center justify-center">
                  <Calendar className="w-7 h-7 text-blue-900 stroke-[2.2]" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center border-2 border-white shadow-md">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
              </div>

              {/* Stacked Metric Pills */}
              <div className="flex flex-col gap-2.5">
                <div className="bg-blue-300/30 backdrop-blur-md border border-blue-200/40 px-5 py-2 rounded-2xl text-white text-xs sm:text-sm font-semibold shadow-md flex items-center gap-2">
                  <span className="text-emerald-300">Revenue +12% WoW</span>
                </div>
                <div className="bg-blue-300/30 backdrop-blur-md border border-blue-200/40 px-5 py-2 rounded-2xl text-blue-100 text-xs sm:text-sm font-medium shadow-md">
                  Ad spend $4.1k
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Card Content */}
          <div className="p-5 sm:p-6 sm:px-7 pt-4 sm:pt-6">
            <h3 className="text-xl sm:text-2xl font-bold font-ulm text-gray-900 mb-2">
              It works while you sleep
            </h3>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Scheduled reports, overnight checks, fixes ready before sunrise. In your channel before you ask.
            </p>
          </div>
        </div>

        {/* CARD 4: It learns your company */}
        <div className="bg-white rounded-[32px] sm:rounded-[36px] p-2.5 sm:p-3.5 border border-gray-200/80 shadow-lg shadow-gray-200/50 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
          
          {/* Top Blue Ambient Graphic Container - Rounded on all four sides */}
          <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 min-h-[260px] sm:min-h-[290px] flex flex-col justify-between relative overflow-hidden">
            
            {/* App Message Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-white font-bold text-sm tracking-tight">Saturn</span>
                <span className="bg-blue-400/30 text-blue-100 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border border-blue-300/30">
                  APP
                </span>
              </div>
              <p className="text-blue-100 text-sm font-medium leading-relaxed max-w-md">
                Used your usual format. I remembered.
              </p>
            </div>

            {/* Illustration 4: Brain Knowledge Neural Nodes */}
            <div className="my-auto pt-6 flex items-center justify-center relative">
              {/* Center Brain Node */}
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-2xl flex items-center justify-center">
                  <Brain className="w-8 h-8 text-blue-900 stroke-[2.2]" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 text-white rounded-full flex items-center justify-center border-2 border-white shadow-md">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
              </div>

              {/* Connecting Nodes (Left & Right) */}
              <div className="absolute inset-0 flex items-center justify-between px-4 sm:px-10 pointer-events-none">
                <div className="w-9 h-9 rounded-xl bg-blue-300/30 backdrop-blur-md border border-blue-200/40 flex items-center justify-center text-white">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="w-9 h-9 rounded-xl bg-blue-300/30 backdrop-blur-md border border-blue-200/40 flex items-center justify-center text-white">
                  <Layers className="w-4 h-4" />
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Card Content */}
          <div className="p-5 sm:p-6 sm:px-7 pt-4 sm:pt-6">
            <h3 className="text-xl sm:text-2xl font-bold font-ulm text-gray-900 mb-2">
              It learns your company
            </h3>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              It remembers your decisions and preferences. Screen-record a task once — Saturn learns it for good.
            </p>
          </div>
        </div>

      </div>

      </div>
    </section>
  );
};
