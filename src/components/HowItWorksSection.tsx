import React from 'react';
import { Zap } from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="bg-[#FAF5F1] text-slate-900 py-24 px-4 w-full relative overflow-hidden my-8">
      
      {/* Ambient Background Shapes (3D & 2D) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Abstract Floating Shapes */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-blue-500/10 blur-[2px]"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 20 + 5}px`,
              height: `${Math.random() * 20 + 5}px`,
              animation: `float ${10 + i * 2}s infinite ease-in-out ${i * 0.5}s`,
            }}
          />
        ))}

        {/* Ambient Glows */}
        <div className="absolute top-[20%] right-[10%] w-[300px] h-[300px] bg-cyan-400/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[20%] left-[10%] w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px]" />
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-40px) translateX(20px); }
        }
      `}</style>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
        <span className="text-xs font-semibold text-blue-700 bg-blue-100/80 border border-blue-200/80 px-4 py-1.5 rounded-full shadow-2xs mb-6 inline-flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5" />
          <span>How it works</span>
        </span>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold font-ulm tracking-tight text-[#161823] mb-5">
          Plug-and-play. Live in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">two minutes.</span>
        </h2>
        <p className="text-base sm:text-lg text-gray-600 font-medium">
          No setup project. No IT ticket. No training videos.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 sm:gap-10 max-w-5xl mx-auto">
        {/* Box 1 */}
        <div className="bg-white rounded-[32px] sm:rounded-[40px] overflow-hidden shadow-xl shadow-gray-200/60 border border-gray-100 flex flex-col group hover:-translate-y-1 transition-transform duration-300">
          <div className="w-full relative flex items-center justify-center bg-gray-50 overflow-hidden">
            <img 
              src="/app-images/slack-teams.png" 
              alt="Add to Slack or Teams... and More!" 
              className="w-full h-auto object-cover scale-[1.3] group-hover:scale-[1.33] transition-transform duration-700 ease-out"
            />
          </div>
          <div className="p-8 sm:p-10 bg-white">
            <div className="flex items-center gap-4 mb-4">
              <span className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold text-sm shrink-0">1</span>
              <h3 className="text-2xl sm:text-3xl font-bold font-ulm text-gray-900 tracking-tight">Add to Slack or Teams... and More!</h3>
            </div>
            <p className="text-gray-600 font-medium leading-relaxed sm:text-lg">
              Install Saturn from the app directory. It shows up like any new teammate, ready to talk.
            </p>
          </div>
        </div>

        {/* Box 2 */}
        <div className="bg-white rounded-[32px] sm:rounded-[40px] overflow-hidden shadow-xl shadow-gray-200/60 border border-gray-100 flex flex-col group hover:-translate-y-1 transition-transform duration-300">
          <div className="w-full relative flex items-center justify-center bg-gray-50 overflow-hidden">
            <img 
              src="/app-images/connect-apps.png" 
              alt="Connect your tools" 
              className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
          </div>
          <div className="p-8 sm:p-10 bg-white">
            <div className="flex items-center gap-4 mb-4">
              <span className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold text-sm shrink-0">2</span>
              <h3 className="text-2xl sm:text-3xl font-bold font-ulm text-gray-900 tracking-tight">Connect your tools</h3>
            </div>
            <p className="text-gray-600 font-medium leading-relaxed sm:text-lg">
              Link your CRM, Drive, calendar, and analytics. Each connection lets Saturn act, not just read.
            </p>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
};
