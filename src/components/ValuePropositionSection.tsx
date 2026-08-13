import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';

interface ValuePropositionSectionProps {
  onOpenFree: () => void;
}

const phrases = [
  "shouldn't be doing yourself.",
  "can't get to.",
  "can't justify hiring for."
];

export const ValuePropositionSection: React.FC<ValuePropositionSectionProps> = ({ onOpenFree }) => {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#FAF5F1] text-slate-900 py-16 sm:py-24 md:py-28 px-4 sm:px-8 flex flex-col items-center justify-center text-center relative overflow-hidden">
      
      {/* Abstract Background Shapes for extra engagement (Subtle 3D/2D) */}
      <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden">
        
        {/* Large slow rotating ring */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute w-[800px] h-[800px] rounded-full border border-slate-300/40 border-dashed opacity-50"
        />

        {/* 3D Glassmorphic Floating Prism */}
        <motion.div
          animate={{ y: [0, -30, 0], rotateZ: [0, 45, 90], rotateX: [0, 20, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[15%] right-[20%] w-24 h-24 bg-white/40 backdrop-blur-md border border-white shadow-xl rounded-2xl opacity-70"
          style={{ transform: 'rotate(45deg)' }}
        />

        {/* 3D Floating Torus (CSS representation) */}
        <motion.div
          animate={{ rotateX: [0, 180, 360], rotateY: [0, 180, 360] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[20%] left-[15%] w-32 h-32 rounded-full border-[12px] border-blue-100/50 opacity-80"
          style={{ transformStyle: 'preserve-3d', boxShadow: 'inset 0 10px 20px rgba(255,255,255,0.8), 0 10px 20px rgba(0,0,0,0.05)' }}
        />

        {/* Blurred ambient light orbs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[10%] left-[20%] w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[10%] right-[15%] w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"
        />

        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -60, 0],
              x: [0, i % 2 === 0 ? 30 : -30, 0],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
            className="absolute w-3 h-3 rounded-full bg-blue-400/30 blur-[1px]"
            style={{
              top: `${20 + i * 10}%`,
              left: `${15 + i * 15}%`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center w-full">
        {/* Saturn App Icon Badge */}
        <div className="mb-6 sm:mb-8 flex items-center justify-center">
          <div className="w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[-10px] border border-blue-200/50 rounded-full border-dashed"
            />
            <img src="/saturn(transparent).png" alt="Saturn Logo" className="w-full h-full object-contain drop-shadow-md opacity-90 relative z-10" />
          </div>
        </div>

        {/* Main Headline with exact proportional sizing matching the uploaded reference image */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-[62px] font-bold font-ulm tracking-tight text-[#161823] max-w-4xl leading-[1.12] mb-8 sm:mb-10 px-2">
          Saturn is the AI employee
          <br />
          that does the work you
          <br />
          <span className="block w-full min-h-[1.35em] mt-1 relative overflow-visible">
            <AnimatePresence mode="wait">
              <motion.span
                key={phrases[index]}
                initial={{ opacity: 0, filter: 'blur(10px)', y: 6 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                exit={{ opacity: 0, filter: 'blur(10px)', y: -6 }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                className="inline-block px-3 py-1 pb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 font-ulm leading-normal"
              >
                {phrases[index]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h2>

        {/* Dark Pill CTA Button */}
        <button
          onClick={onOpenFree}
          className="bg-[#181a28] hover:bg-[#25283b] text-white font-semibold text-sm sm:text-base px-7 py-3 rounded-full shadow-lg transition-all duration-200 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
        >
          Get Started
        </button>
      </div>
    </section>
  );
};
