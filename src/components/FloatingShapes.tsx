import React from 'react';
import { motion } from 'motion/react';

export const FloatingShapes: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      
      {/* --- 3D GLOWING SPHERES --- */}
      
      {/* 3D-like Sphere 1 - Top Left */}
      <motion.div
        animate={{
          y: [0, -60, 0],
          x: [0, 30, 0],
          rotate: [0, 15, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[5%] left-[8%] w-32 h-32 md:w-56 md:h-56 rounded-full opacity-80"
        style={{
          background: 'radial-gradient(circle at 30% 30%, rgba(56,189,248,0.95) 0%, rgba(29,78,216,0.85) 40%, rgba(3,8,26,0.95) 100%)',
          boxShadow: 'inset -15px -15px 30px rgba(0,0,0,0.6), 0 30px 60px rgba(0,180,255,0.25)',
          border: '1px solid rgba(147,197,253,0.4)',
        }}
      />

      {/* 3D-like Sphere 2 - Bottom Right */}
      <motion.div
        animate={{
          y: [0, 70, 0],
          x: [0, -40, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-[45%] right-[5%] w-48 h-48 md:w-72 md:h-72 rounded-full opacity-70"
        style={{
          background: 'radial-gradient(circle at 70% 30%, rgba(99,102,241,0.85) 0%, rgba(30,58,138,0.9) 50%, rgba(3,8,26,1) 100%)',
          boxShadow: 'inset 20px -20px 40px rgba(0,0,0,0.7), 0 30px 60px rgba(99,102,241,0.25)',
          border: '1px solid rgba(165,180,252,0.3)',
        }}
      />
      
      {/* 3D-like Sphere 3 - Small Center Left */}
      <motion.div
        animate={{
          y: [0, -40, 0],
          x: [0, -20, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-[60%] left-[15%] w-16 h-16 md:w-24 md:h-24 rounded-full opacity-90"
        style={{
          background: 'radial-gradient(circle at 40% 20%, rgba(244,114,182,0.8) 0%, rgba(219,39,119,0.7) 40%, rgba(3,8,26,0.9) 100%)',
          boxShadow: 'inset -8px -8px 16px rgba(0,0,0,0.5), 0 15px 30px rgba(236,72,153,0.3)',
          border: '1px solid rgba(249,168,212,0.4)',
        }}
      />

      {/* --- FLOATING 3D ISO CUBES --- */}

      {/* Floating 3D Cube 1 */}
      <motion.div
        animate={{
          y: [0, 50, 0],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute top-[20%] right-[25%] w-20 h-20 pointer-events-none opacity-80"
      >
        <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-25deg) rotateY(45deg)' }}>
          <motion.div 
            animate={{ rotateY: [0, 360] }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="w-full h-full relative" style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="absolute inset-0 bg-cyan-500/20 border border-cyan-400/50 backdrop-blur-md" style={{ transform: 'translateZ(40px)' }} />
            <div className="absolute inset-0 bg-blue-700/20 border border-cyan-400/50 backdrop-blur-md" style={{ transform: 'rotateY(180deg) translateZ(40px)' }} />
            <div className="absolute inset-0 bg-blue-500/20 border border-cyan-400/50 backdrop-blur-md" style={{ transform: 'rotateY(90deg) translateZ(40px)' }} />
            <div className="absolute inset-0 bg-indigo-500/20 border border-cyan-400/50 backdrop-blur-md" style={{ transform: 'rotateY(-90deg) translateZ(40px)' }} />
            <div className="absolute inset-0 bg-cyan-400/30 border border-cyan-300/60 backdrop-blur-md" style={{ transform: 'rotateX(90deg) translateZ(40px)' }} />
            <div className="absolute inset-0 bg-blue-900/40 border border-cyan-800/50 backdrop-blur-md" style={{ transform: 'rotateX(-90deg) translateZ(40px)' }} />
          </motion.div>
        </div>
      </motion.div>

      {/* Floating 3D Cube 2 - Smaller */}
      <motion.div
        animate={{
          y: [0, -30, 0],
          x: [0, 30, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute top-[75%] left-[25%] w-12 h-12 pointer-events-none opacity-60"
      >
        <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-35deg) rotateY(-45deg)' }}>
          <motion.div 
            animate={{ rotateY: [360, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-full h-full relative" style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="absolute inset-0 bg-indigo-500/20 border border-indigo-400/50 backdrop-blur-md" style={{ transform: 'translateZ(24px)' }} />
            <div className="absolute inset-0 bg-purple-700/20 border border-indigo-400/50 backdrop-blur-md" style={{ transform: 'rotateY(180deg) translateZ(24px)' }} />
            <div className="absolute inset-0 bg-blue-500/20 border border-indigo-400/50 backdrop-blur-md" style={{ transform: 'rotateY(90deg) translateZ(24px)' }} />
            <div className="absolute inset-0 bg-indigo-500/20 border border-indigo-400/50 backdrop-blur-md" style={{ transform: 'rotateY(-90deg) translateZ(24px)' }} />
            <div className="absolute inset-0 bg-indigo-400/30 border border-indigo-300/60 backdrop-blur-md" style={{ transform: 'rotateX(90deg) translateZ(24px)' }} />
            <div className="absolute inset-0 bg-purple-900/40 border border-indigo-800/50 backdrop-blur-md" style={{ transform: 'rotateX(-90deg) translateZ(24px)' }} />
          </motion.div>
        </div>
      </motion.div>

      {/* --- GEOMETRIC SHAPES & RINGS --- */}

      {/* Floating 3D Torus/Ring (CSS simulation) */}
      <motion.div
        animate={{
          rotateX: [0, 180, 360],
          rotateY: [0, 180, 360],
          y: [0, 40, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute top-[10%] right-[10%] w-40 h-40 md:w-56 md:h-56 rounded-full opacity-60"
        style={{
          border: '18px solid transparent',
          backgroundImage: 'linear-gradient(#060a20, #060a20), linear-gradient(120deg, rgba(56,189,248,0.9), rgba(99,102,241,0.3), rgba(56,189,248,0.9))',
          backgroundOrigin: 'border-box',
          backgroundClip: 'content-box, border-box',
          transformStyle: 'preserve-3d',
          boxShadow: '0 10px 40px rgba(56,189,248,0.2), inset 0 10px 40px rgba(56,189,248,0.2)',
        }}
      />

      {/* Huge Hollow Ring */}
      <motion.div
        animate={{
          rotate: [0, 360],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        className="absolute top-[15%] left-[20%] w-72 h-72 md:w-[500px] md:h-[500px] rounded-full border border-cyan-400/20 opacity-40"
        style={{ borderStyle: 'dashed', borderWidth: '1.5px' }}
      />
      
      {/* Secondary Huge Ring */}
      <motion.div
        animate={{
          rotate: [360, 0],
        }}
        transition={{ duration: 55, repeat: Infinity, ease: "linear" }}
        className="absolute top-[5%] left-[10%] w-[350px] h-[350px] md:w-[650px] md:h-[650px] rounded-full border border-blue-500/10 opacity-50"
      />

      {/* Glassmorphic Prism / Diamond */}
      <motion.div
        animate={{
          y: [0, -60, 0],
          rotateZ: [0, 45, 90],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-[65%] right-[35%] w-24 h-24 bg-gradient-to-tr from-cyan-400/10 to-indigo-500/20 backdrop-blur-md border border-cyan-300/40 shadow-2xl shadow-cyan-500/30"
        style={{ borderRadius: '24px', transform: 'rotate(45deg)' }}
      />

      {/* Glassmorphic Pill */}
      <motion.div
        animate={{
          y: [0, -40, 0],
          x: [0, -20, 0],
          rotate: [-15, -5, -15],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[20%] left-[35%] w-48 h-14 rounded-full backdrop-blur-md border border-blue-400/40"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.3)'
        }}
      />

      {/* --- GRID AND TECH PATTERNS --- */}

      {/* Animated Grid Element */}
      <motion.div
        animate={{
          opacity: [0.15, 0.4, 0.15],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[10%] left-[45%] w-[250px] h-[250px] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(56,189,248,0.4) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'radial-gradient(circle, black 0%, transparent 60%)',
          WebkitMaskImage: 'radial-gradient(circle, black 0%, transparent 60%)'
        }}
      />
      
      {/* Animated Grid Element 2 */}
      <motion.div
        animate={{
          opacity: [0.1, 0.3, 0.1],
          y: [0, 20, 0]
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-[50%] right-[10%] w-[300px] h-[300px] pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(99,102,241,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.2) 1px, transparent 1px)',
          backgroundSize: '30px 30px',
          maskImage: 'radial-gradient(circle, black 0%, transparent 60%)',
          WebkitMaskImage: 'radial-gradient(circle, black 0%, transparent 60%)'
        }}
      />

      {/* --- ABSTRACT CURVES & PARTICLES --- */}

      {/* Abstract Glowing Curve 1 */}
      <motion.svg
        animate={{
          strokeDashoffset: [1500, 0, 1500],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute top-[5%] right-[20%] w-[400px] h-[400px] opacity-40 text-cyan-400 pointer-events-none"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeDasharray="1500"
      >
        <path d="M 10 100 C 50 180 150 20 190 100" />
        <path d="M 10 120 C 50 200 150 40 190 120" />
        <path d="M 10 140 C 50 220 150 60 190 140" />
      </motion.svg>

      {/* Floating Plus/Cross Icons */}
      <motion.div
        animate={{ y: [0, 30, 0], rotate: [0, 90, 180] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[25%] left-[10%] text-cyan-400/50"
      >
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
          <path d="M12 4v16M4 12h16" />
        </svg>
      </motion.div>
      
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, -90, -180] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-[20%] left-[30%] text-indigo-400/50"
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
          <path d="M12 4v16M4 12h16" />
        </svg>
      </motion.div>

      <motion.div
        animate={{ y: [0, 40, 0], rotate: [0, 45, 90] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute top-[60%] right-[15%] text-purple-400/40"
      >
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
          <path d="M12 2v20M2 12h20" />
        </svg>
      </motion.div>

      {/* Wireframe Cylinder/Pyramid CSS Simulation */}
      <motion.div
        animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute top-[40%] right-[40%] w-32 h-32 opacity-40 pointer-events-none"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="absolute inset-0 border-2 border-indigo-500/30 rounded-full" style={{ transform: 'rotateX(75deg)' }} />
        <div className="absolute inset-0 border-2 border-cyan-500/30 rounded-full" style={{ transform: 'rotateY(75deg)' }} />
        <div className="absolute inset-0 border-2 border-blue-500/30 rounded-full" style={{ transform: 'rotateZ(75deg)' }} />
      </motion.div>

      {/* Massive Background Rotating Hexagon */}
      <motion.svg
        animate={{ rotate: [0, 360] }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        className="absolute top-[10%] left-[-10%] w-[800px] h-[800px] opacity-10 text-cyan-500 pointer-events-none"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.2"
      >
        <polygon points="50 0, 93.3 25, 93.3 75, 50 100, 6.7 75, 6.7 25" />
        <polygon points="50 5, 89 27.5, 89 72.5, 50 95, 11 72.5, 11 27.5" />
        <polygon points="50 10, 84.6 30, 84.6 70, 50 90, 15.4 70, 15.4 30" />
      </motion.svg>

      {/* Floating Dots / Particles */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          animate={{
            y: [0, Math.random() * -150 - 50, 0],
            x: [0, Math.random() * 150 - 75, 0],
            opacity: [0, Math.random() * 0.8 + 0.2, 0],
            scale: [0, Math.random() * 2 + 0.5, 0]
          }}
          transition={{
            duration: Math.random() * 8 + 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 10
          }}
          className="absolute rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 6 + 2}px`,
            height: `${Math.random() * 6 + 2}px`,
            backgroundColor: i % 3 === 0 ? '#38bdf8' : i % 3 === 1 ? '#818cf8' : '#c084fc',
            boxShadow: `0 0 12px ${i % 3 === 0 ? 'rgba(56,189,248,0.8)' : 'rgba(129,140,248,0.8)'}`
          }}
        />
      ))}
    </div>
  );
};
