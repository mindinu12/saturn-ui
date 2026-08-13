import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Zap, Sparkles, Crown, CheckCircle2, ShieldAlert, ArrowUpRight } from 'lucide-react';

interface HeroProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

const liveEvents = [
  { text: "Saturn just audited 42 Stripe ad invoices for Acme Corp", badge: "Live Action", time: "Just now" },
  { text: "Deployed client file-upload portal to Cloud Run", badge: "DevOps", time: "2m ago" },
  { text: "Drafted 14 meeting follow-ups and updated HubSpot CRM", badge: "Sales Ops", time: "5m ago" },
  { text: "Patched memory leak in Redis queue & created GitHub PR #204", badge: "Engineering", time: "8m ago" }
];

export const Hero: React.FC<HeroProps> = ({ onOpenAuth }) => {
  const navigate = useNavigate();
  const [eventIndex, setEventIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setEventIndex((prev) => (prev + 1) % liveEvents.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const currentEvent = liveEvents[eventIndex];

  return (
    <section className="relative z-10 pt-12 md:pt-20 pb-20 md:pb-32 px-4 max-w-6xl mx-auto flex flex-col items-center text-center">
      
      {/* Live Moving Activity Banner at Top */}
      <div className="mb-8 overflow-hidden min-h-[38px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentEvent.text}
            initial={{ opacity: 0, y: -12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="inline-flex items-center gap-2.5 bg-blue-950/70 backdrop-blur-md border border-cyan-400/40 px-4 py-1.5 rounded-full text-xs font-semibold text-blue-100 shadow-lg shadow-blue-950/40"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping shrink-0" />
            <span className="bg-cyan-400/20 text-cyan-300 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">
              {currentEvent.badge}
            </span>
            <span className="truncate max-w-xs sm:max-w-md font-medium">{currentEvent.text}</span>
            <span className="text-blue-300/60 text-[11px] shrink-0">· {currentEvent.time}</span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Main Headline in Ulm Grotesk Bold */}
      <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6 leading-[1.08] drop-shadow-md font-ulm">
        Work less, get more done.
      </h1>

      {/* Subtitle */}
      <p className="text-lg sm:text-xl lg:text-2xl text-blue-100/95 font-medium max-w-3xl leading-relaxed mb-10 tracking-wide">
        Saturn, the autonomous AI employee
        <br />
        <span className="text-blue-200/90 text-base sm:text-lg lg:text-xl font-normal">
          Saturn does the boring work, so you can have fun in the mean time!
        </span>
      </p>

      {/* CTA Buttons Row */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-14 w-full sm:w-auto">
        <button
          onClick={() => onOpenAuth('signup')}
          className="w-full sm:w-auto bg-white text-gray-950 font-bold text-base px-8 py-4 rounded-full shadow-xl shadow-blue-950/20 hover:bg-blue-50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          Get Started
        </button>

        <button
          onClick={() => navigate('/pricing')}
          className="w-full sm:w-auto bg-white/20 backdrop-blur-md border border-white/40 text-white font-bold text-base px-8 py-4 rounded-full hover:bg-white/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          View Plans
        </button>
      </div>

      {/* Trust Badges Row */}
      <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-white/90 text-sm font-semibold tracking-wide">
        {/* Badge 1: get work done FAST */}
        <div className="flex items-center gap-2.5 bg-blue-950/40 backdrop-blur-md px-4 py-2 rounded-full border border-blue-400/30">
          <div className="w-6 h-6 rounded-full bg-blue-400/30 flex items-center justify-center text-cyan-200">
            <Zap className="w-4 h-4 fill-cyan-300 text-cyan-300" />
          </div>
          <span>get work done FAST</span>
        </div>

        {/* Badge 2: Does all the hard stuff */}
        <div className="flex items-center gap-2.5 bg-blue-950/40 backdrop-blur-md px-4 py-2 rounded-full border border-blue-400/30">
          <div className="w-6 h-6 rounded-full bg-blue-400/30 flex items-center justify-center text-blue-200">
            <Sparkles className="w-4 h-4 text-blue-300" />
          </div>
          <span>Does all the hard stuff</span>
        </div>

        {/* Badge 3: The ultimate employee */}
        <div className="flex items-center gap-2.5 bg-blue-950/40 backdrop-blur-md px-4 py-2 rounded-full border border-blue-400/30">
          <div className="w-6 h-6 rounded-full bg-blue-400/30 flex items-center justify-center text-amber-200">
            <Crown className="w-4 h-4 text-amber-300" />
          </div>
          <span>The ultimate employee</span>
        </div>
      </div>
    </section>
  );
};
