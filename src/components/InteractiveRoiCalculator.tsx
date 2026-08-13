import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calculator, Clock, DollarSign, TrendingUp, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

interface InteractiveRoiCalculatorProps {
  onOpenAuth: (type: 'login' | 'signup') => void;
}

export const InteractiveRoiCalculator: React.FC<InteractiveRoiCalculatorProps> = ({ onOpenAuth }) => {
  const [teamSize, setTeamSize] = useState<number>(10);
  const [hoursPerWeek, setHoursPerWeek] = useState<number>(12);
  const [hourlyRate, setHourlyRate] = useState<number>(55);

  // Calculations
  const totalWeeklyRepetitiveHours = teamSize * hoursPerWeek;
  const monthlyHoursSaved = Math.round(totalWeeklyRepetitiveHours * 4.33 * 0.75); // Saturn saves ~75% of repetitive task time
  const monthlyDollarSavings = Math.round(monthlyHoursSaved * hourlyRate);
  const annualDollarSavings = monthlyDollarSavings * 12;

  return (
    <section className="bg-white text-slate-900 py-20 sm:py-28 px-4 sm:px-6 relative overflow-hidden my-10 w-full border-y border-slate-100">
      
      {/* Ambient Background Shapes (3D / 2D) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        
        {/* Floating 3D Donut / Torus (Light Theme) */}
        <motion.div
          animate={{ rotateX: [0, 180, 360], rotateY: [0, 180, 360], y: [0, -30, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute top-[10%] left-[5%] sm:left-[15%] w-32 h-32 rounded-full border-[16px] border-blue-100/60 opacity-70"
          style={{ transformStyle: 'preserve-3d', boxShadow: 'inset 0 10px 30px rgba(255,255,255,1), 0 10px 20px rgba(0,0,0,0.05)' }}
        />

        {/* Floating 3D Geometric Pill */}
        <motion.div
          animate={{ rotateZ: [-15, 15, -15], y: [0, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[10%] right-[5%] sm:right-[15%] w-48 h-16 bg-gradient-to-r from-blue-50 to-cyan-50 backdrop-blur-md rounded-full border border-white shadow-xl opacity-80"
          style={{ transformStyle: 'preserve-3d' }}
        >
           <div className="absolute inset-2 border border-blue-200/50 rounded-full" />
        </motion.div>

        {/* Floating Dots / Particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -80, 0],
              x: [0, Math.random() * 40 - 20, 0],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
            className="absolute rounded-full bg-cyan-400/40 blur-[1px]"
            style={{
              top: `${Math.random() * 80 + 10}%`,
              left: `${Math.random() * 80 + 10}%`,
              width: `${Math.random() * 6 + 4}px`,
              height: `${Math.random() * 6 + 4}px`,
            }}
          />
        ))}

        {/* Ambient Glows */}
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -30, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-[5%] w-96 h-96 bg-blue-400/10 rounded-full blur-[80px]"
        />
        <motion.div
          animate={{ rotate: [0, 180, 360] }}
          transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-10 right-[5%] w-64 h-64 border border-blue-200/50 rounded-[40px] opacity-40"
          style={{ transform: 'rotate(45deg)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
      {/* Eyebrow Pill */}
      <div className="flex justify-center mb-4">
        <span className="text-xs font-semibold text-blue-700 bg-blue-100/80 border border-blue-200/80 px-4 py-1.5 rounded-full shadow-2xs flex items-center gap-1.5">
          <Calculator className="w-3.5 h-3.5" />
          <span>Interactive Impact Calculator</span>
        </span>
      </div>

      {/* Main Section Heading */}
      <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-ulm tracking-tight text-center text-[#161823] mb-4">
        Calculate your team's savings
      </h2>

      {/* Subtitle */}
      <p className="text-sm sm:text-base text-gray-600 text-center max-w-2xl mx-auto mb-14 font-medium">
        Drag the sliders to see how much time and money Saturn saves by automating repetitive administrative, engineering, and customer workflows.
      </p>

      {/* Interactive Main Box */}
      <div className="bg-white/80 backdrop-blur-xl rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 md:p-12 border border-gray-200/80 shadow-xl shadow-gray-200/50 grid lg:grid-cols-12 gap-10 items-center">
        
        {/* Left Column: Interactive Controls & Sliders (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Slider 1: Team Size */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm sm:text-base font-bold text-gray-900 font-ulm flex items-center gap-2">
                <span>Team Members</span>
              </label>
              <span className="text-lg font-bold font-mono text-blue-600 bg-blue-50 px-3 py-1 rounded-xl border border-blue-100">
                {teamSize} {teamSize === 1 ? 'person' : 'people'}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={500}
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-[11px] text-gray-400 font-semibold mt-1.5">
              <span>1 person</span>
              <span>250 people</span>
              <span>500+ team</span>
            </div>
          </div>

          {/* Slider 2: Repetitive Hours per Week */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm sm:text-base font-bold text-gray-900 font-ulm flex items-center gap-2">
                <span>Repetitive Task Hours / Person / Week</span>
              </label>
              <span className="text-lg font-bold font-mono text-blue-600 bg-blue-50 px-3 py-1 rounded-xl border border-blue-100">
                {hoursPerWeek} hrs / wk
              </span>
            </div>
            <input
              type="range"
              min={2}
              max={40}
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(Number(e.target.value))}
              className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-[11px] text-gray-400 font-semibold mt-1.5">
              <span>2 hrs (Light)</span>
              <span>20 hrs (Moderate)</span>
              <span>40 hrs (Heavy Admin)</span>
            </div>
          </div>

          {/* Slider 3: Average Hourly Rate */}
          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-sm sm:text-base font-bold text-gray-900 font-ulm flex items-center gap-2">
                <span>Average Hourly Rate ($)</span>
              </label>
              <span className="text-lg font-bold font-mono text-blue-600 bg-blue-50 px-3 py-1 rounded-xl border border-blue-100">
                ${hourlyRate} / hr
              </span>
            </div>
            <input
              type="range"
              min={20}
              max={250}
              step={5}
              value={hourlyRate}
              onChange={(e) => setHourlyRate(Number(e.target.value))}
              className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <div className="flex justify-between text-[11px] text-gray-400 font-semibold mt-1.5">
              <span>$20/hr</span>
              <span>$135/hr</span>
              <span>$250/hr</span>
            </div>
          </div>

          {/* Quick Info Box */}
          <div className="bg-blue-50/60 border border-blue-100 rounded-2xl p-4 flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />
            <p className="text-xs sm:text-sm text-gray-700 font-medium">
              Calculates 75% efficiency gain based on real Slack & Teams deployment data across 500+ teams.
            </p>
          </div>

        </div>

        {/* Right Column: Live Animated Results Dashboard (5 cols) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 text-white border border-blue-400/30 shadow-xl shadow-blue-900/30 relative overflow-hidden flex flex-col justify-between min-h-[380px]">
          
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none" />

          <div>
            <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-xs font-semibold text-cyan-200 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Real-Time ROI Metrics</span>
            </div>

            {/* Metric 1: Monthly Hours Saved */}
            <div className="mb-6">
              <span className="text-xs uppercase font-mono tracking-wider text-blue-200">
                Monthly Time Recovered
              </span>
              <div className="text-4xl sm:text-5xl font-bold font-ulm tracking-tight text-white mt-1">
                {monthlyHoursSaved.toLocaleString()} <span className="text-2xl text-cyan-300">hrs/mo</span>
              </div>
            </div>

            {/* Metric 2: Estimated Annual Dollar Value */}
            <div className="mb-6 pt-4 border-t border-blue-500/30">
              <span className="text-xs uppercase font-mono tracking-wider text-blue-200">
                Estimated Annual Savings
              </span>
              <div className="text-3xl sm:text-4xl font-bold font-ulm text-cyan-300 mt-1">
                ${annualDollarSavings.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Action CTA */}
          <div className="pt-4 border-t border-blue-500/30">
            <button
              onClick={() => onOpenAuth('signup')}
              className="w-full bg-white hover:bg-blue-50 text-blue-950 font-bold text-sm sm:text-base px-6 py-3.5 rounded-2xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02]"
            >
              <span>Reclaim {monthlyHoursSaved.toLocaleString()} Hours Today</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      </div>
    </section>
  );
};
