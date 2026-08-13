import React, { useState, useEffect } from 'react';
import { auth, db } from '../lib/firebase';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Check, 
  Zap, 
  Cpu, 
  Server, 
  Sparkles, 
  Key, 
  Clock, 
  ArrowRight, 
  Terminal,
  Activity,
  Shield,
  Layers
} from 'lucide-react';

interface PricingSectionProps {
  onSelectPlan?: (planName: string, price: string, optionType: string) => void;
  onOpenAuth?: (type: 'demo' | 'free' | 'sales') => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan, onOpenAuth }) => {
  // Toggle mode: 'byok' (Bring Your Own Key) comes first, or 'managed' (Fully Managed AI)
  
  const navigate = useNavigate();
  const [modelOption, setModelOption] = useState<'byok' | 'managed'>('byok');

  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setCurrentUser(user);
    });
    return unsubscribe;
  }, []);

  const handleCtaClick = (planName: string, price: string, optionLabel: string) => {
    if (onSelectPlan) {
      onSelectPlan(planName, price, optionLabel);
      return;
    }
    
    if (onOpenAuth) {
      sessionStorage.setItem('pendingCheckout', planName);
      onOpenAuth('signup');
      return;
    }
    
    alert('Please sign up or log in first.');
  };


  return (
    <section id="pricing" className="relative bg-[#FAF5F1] text-slate-900 py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
      
      {/* Background Animated Ambient Glows & Grid Mesh */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Radial Neon Cyan/Blue Floating Orb Top-Left */}
        <motion.div 
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.35, 0.5, 0.35],
            x: [0, 20, 0],
            y: [0, -15, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full blur-[100px] mix-blend-screen"
          style={{
            background: 'radial-gradient(circle, rgba(56,189,248,0.5) 0%, rgba(29,78,216,0.3) 50%, transparent 80%)'
          }}
        />

        {/* Electric Purple Floating Orb Bottom-Right */}
        <motion.div 
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.25, 0.4, 0.25],
            x: [0, -25, 0],
            y: [0, 20, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full blur-[120px] mix-blend-screen"
          style={{
            background: 'radial-gradient(circle, rgba(168,85,247,0.4) 0%, rgba(59,130,246,0.2) 60%, transparent 80%)'
          }}
        />

        {/* Subtle Grid Line Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.8) 1px, transparent 0)`,
            backgroundSize: '32px 32px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Header Badge & Title */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-blue-100/80 border border-blue-200 px-4 py-1.5 rounded-full text-xs font-bold text-blue-700 shadow-lg shadow-blue-200/50 mb-6">
            <Server className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
            <span>Dedicated 24/7 Execution VM Infrastructure</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-bold font-ulm tracking-tight text-gray-900 mb-6 leading-[1.08]">
            Built for power users. <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400">
              Zero compromises on execution.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed max-w-2xl mx-auto">
            Saturn agents run continuously in isolated, dedicated background VM containers. 
            No free tier limits, no session timeouts—just raw, 24/7 autonomous compute.
          </p>

          {/* Interactive Toggle Pill: BYOK vs Fully Managed AI with Motion Sliding Pill */}
          <div className="mt-10 inline-flex items-center bg-[#0d1536] p-1.5 rounded-2xl border border-blue-500/30 shadow-2xl shadow-gray-200/50 relative">
            
            {/* BYOK Button (FIRST) */}
            <button
              onClick={() => setModelOption('byok')}
              className={`relative z-10 px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors duration-200 flex items-center gap-2 cursor-pointer ${
                modelOption === 'byok' ? 'text-white' : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              <Key className="w-4 h-4 text-emerald-600" />
              <span>BYOK (Bring Your Own Key)</span>
              <span className="text-[10px] bg-emerald-400/20 text-emerald-600 border border-emerald-400/30 px-2 py-0.5 rounded-md font-extrabold uppercase tracking-wider ml-1">
                Save 35%
              </span>

              {modelOption === 'byok' && (
                <motion.div
                  layoutId="activeTogglePill"
                  className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl -z-10 shadow-lg shadow-cyan-500/25"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>

            {/* Fully Managed AI Button (SECOND) */}
            <button
              disabled
              className="relative z-10 px-5 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors duration-200 flex items-center gap-2 cursor-not-allowed text-gray-500 opacity-60"
            >
              <Sparkles className="w-4 h-4 text-gray-500" />
              <span>Fully Managed AI</span>
              <span className="text-[10px] bg-amber-100 text-amber-700 border border-amber-300 px-2 py-0.5 rounded-md font-extrabold uppercase tracking-wider ml-1">
                Coming Soon
              </span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards Grid (2 Tiers) */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-20 items-stretch">
          
          {/* TIER 1: SATURN DEVELOPER */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="relative bg-gradient-to-b from-[#0b132e] to-[#070d22] rounded-[32px] sm:rounded-[40px] p-8 sm:p-10 border border-blue-500/20 shadow-2xl flex flex-col justify-between group hover:border-blue-400/40 transition-colors duration-300"
          >
            <div>
              {/* Card Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold font-mono uppercase tracking-wider text-cyan-400 bg-cyan-950/50 border border-blue-200 px-3 py-1 rounded-lg mb-3">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>Single Agent Dedicated VM</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold font-ulm text-white">Saturn AI</h3>
                  <p className="text-xs sm:text-sm text-blue-200/70 mt-1 font-medium">
                    Ideal for individual developers, solo founders, and core workflow automation.
                  </p>
                </div>
              </div>

              {/* Dynamic Price Display */}
              <div className="my-8 pb-8 border-b border-blue-800/40">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={modelOption}
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl sm:text-6xl font-extrabold font-ulm text-white tracking-tight">
                        {modelOption === 'byok' ? '$20' : 'Coming Soon'}
                      </span>
                      <span className="text-sm font-semibold text-blue-200/70">/ month</span>
                    </div>

                    <div className="mt-3 text-xs sm:text-sm text-cyan-300 font-medium flex items-center gap-1.5">
                      {modelOption === 'byok' ? (
                        <>
                          <Key className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Option A: Bring your own Anthropic / OpenAI API keys</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>Option B: Zero setup. Fully managed high-performance AI token pool included</span>
                        </>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Feature Highlights */}
              <div className="space-y-4 mb-8">
                <div className="text-xs uppercase font-mono tracking-wider text-blue-200/70 font-bold">
                  Included Infrastructure:
                </div>

                <ul className="space-y-3.5 text-sm text-blue-100/90 font-medium">
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5 border border-cyan-500/20"><Check className="w-4 h-4" /></div>
                    <span><strong>4 vCPU</strong> & <strong>8 GB RAM</strong> dedicated VMs</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5 border border-cyan-500/20"><Check className="w-4 h-4" /></div>
                    <span><strong>100 GB SSD</strong> storage</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5 border border-cyan-500/20"><Check className="w-4 h-4" /></div>
                    <span><strong>200 MB/s</strong> port & unlimited traffic</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5 border border-cyan-500/20"><Check className="w-4 h-4" /></div>
                    <span><strong>5,000 monthly credits</strong> for agent task executions</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-cyan-500/10 text-cyan-400 shrink-0 mt-0.5 border border-cyan-500/20"><Check className="w-4 h-4" /></div>
                    <span><strong>Live Demo</strong> environment included</span>
                  </motion.li>
                </ul>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-6 border-t border-blue-800/40">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleCtaClick('Saturn Core', modelOption === 'byok' ? '$20' : 'Coming Soon', modelOption === 'byok' ? 'Option A (BYOK)' : 'Option B (Managed AI)')}
                className="w-full bg-white hover:bg-gray-100 text-slate-950 font-bold text-base py-4 rounded-2xl shadow-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Deploy Saturn AI</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>

          {/* TIER 2: SATURN PRO (POPULAR TIER) */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="relative bg-gradient-to-b from-[#0e1b42] via-[#091233] to-[#070c24] rounded-[32px] sm:rounded-[40px] p-8 sm:p-10 border-2 border-cyan-400/60 shadow-2xl shadow-cyan-500/10 flex flex-col justify-between group hover:border-cyan-400 transition-colors duration-300"
          >
            
            {/* Featured Animated Badge */}
            <motion.div 
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 right-8 bg-gradient-to-r from-cyan-400 to-blue-500 text-white px-4 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-lg flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5 fill-current text-white animate-pulse" />
              <span>Most Popular · Power Users</span>
            </motion.div>

            <div>
              {/* Card Header */}
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold font-mono uppercase tracking-wider text-cyan-300 bg-cyan-500/20 border border-blue-200 px-3 py-1 rounded-lg mb-3">
                    <Cpu className="w-3.5 h-3.5 text-cyan-300" />
                    <span>3 Parallel Multi-Agent Cluster</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold font-ulm text-white">Saturn Pro</h3>
                  <p className="text-xs sm:text-sm text-blue-100/80 mt-1 font-medium">
                    Engineered for high-throughput teams, multi-tasking agents, and complex automated pipelines.
                  </p>
                </div>
              </div>

              {/* Dynamic Price Display */}
              <div className="my-8 pb-8 border-b border-blue-800/40">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={modelOption}
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl sm:text-6xl font-extrabold font-ulm text-white tracking-tight ">
                        {modelOption === 'byok' ? '$45' : 'Coming Soon'}
                      </span>
                      <span className="text-sm font-semibold text-blue-200/70">/ month</span>
                    </div>

                    <div className="mt-3 text-xs sm:text-sm text-cyan-300 font-medium flex items-center gap-1.5">
                      {modelOption === 'byok' ? (
                        <>
                          <Key className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>Option C: Bring your own API keys for all 3 agents</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>Option D: Fully managed enterprise AI model routing for all 3 agents</span>
                        </>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Feature Highlights */}
              <div className="space-y-4 mb-8">
                <div className="text-xs uppercase font-mono tracking-wider text-cyan-300 font-bold">
                  Everything in Saturn AI, plus:
                </div>

                <ul className="space-y-3.5 text-sm text-blue-100/90 font-medium">
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-blue-600 text-white shrink-0 mt-0.5 font-bold shadow-md shadow-blue-600/30"><Check className="w-4 h-4" /></div>
                    <span><strong>6 vCPU</strong> & <strong>12 GB RAM</strong> (more capabilities for multi-agent)</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-blue-600 text-white shrink-0 mt-0.5 font-bold shadow-md shadow-blue-600/30"><Check className="w-4 h-4" /></div>
                    <span><strong>200 GB SSD</strong> storage</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-blue-600 text-white shrink-0 mt-0.5 font-bold shadow-md shadow-blue-600/30"><Check className="w-4 h-4" /></div>
                    <span><strong>300 MB/s</strong> port & unlimited traffic</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-blue-600 text-white shrink-0 mt-0.5 font-bold shadow-md shadow-blue-600/30"><Check className="w-4 h-4" /></div>
                    <span><strong>10,000 monthly credits</strong> for agent task executions</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-blue-600 text-white shrink-0 mt-0.5 font-bold shadow-md shadow-blue-600/30"><Check className="w-4 h-4" /></div>
                    <span>Integrations managed via <strong>Composio</strong> (1000+ cross-connection apps)</span>
                  </motion.li>
                  <motion.li whileHover={{ x: 4 }} className="flex items-start gap-3 transition-transform">
                    <div className="p-1 rounded-full bg-blue-600 text-white shrink-0 mt-0.5 font-bold shadow-md shadow-blue-600/30"><Check className="w-4 h-4" /></div>
                    <span><strong>Live Demo</strong> environment included</span>
                  </motion.li>
                </ul>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-6 border-t border-blue-800/40">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleCtaClick('Saturn Pro', modelOption === 'byok' ? '$45' : 'Coming Soon', modelOption === 'byok' ? 'Option C (BYOK)' : 'Option D (Managed AI)')}
                className="w-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-base py-4 rounded-2xl shadow-xl shadow-cyan-500/20 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>Deploy Pro Agent Cluster</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>
          </motion.div>

        </div>

        {/* 24/7 PERSISTENT BACKGROUND RUNNER COMPARISON TABLE */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-[32px] sm:rounded-[40px] p-6 sm:p-12 border border-gray-200 shadow-2xl max-w-5xl mx-auto"
        >
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-semibold text-blue-700 bg-blue-100/60 border border-blue-200 px-3.5 py-1 rounded-full inline-flex items-center gap-1.5 mb-3">
              <Activity className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
              <span>Architectural Advantage</span>
            </span>
            <h3 className="text-2xl sm:text-4xl font-bold font-ulm text-gray-900">
              Why Saturn over transient AI assistants?
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-2 font-medium">
              Saturn is designed like OpenClaw — running continuously on dedicated background containers, not temporary browser sessions.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6 text-left">
            <motion.div 
              whileHover={{ y: -4, borderColor: 'rgba(56, 189, 248, 0.5)' }}
              className="bg-white border border-gray-200 rounded-2xl p-5 transition-colors"
            >
              <div className="flex items-center gap-2 text-blue-600 font-bold text-sm mb-2 font-ulm">
                <Clock className="w-4 h-4 shrink-0" />
                <span>24/7 Persistent Runtime</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                Standard AI assistants shut down when your browser closes. Saturn agents run 24 hours a day on dedicated Linux VMs listening for webhooks, schedules, and triggers.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -4, borderColor: 'rgba(56, 189, 248, 0.5)' }}
              className="bg-white border border-gray-200 rounded-2xl p-5 transition-colors"
            >
              <div className="flex items-center gap-2 text-blue-600 font-bold text-sm mb-2 font-ulm">
                <Server className="w-4 h-4 shrink-0" />
                <span>Isolated User Execution VMs</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                Each subscriber gets dedicated VM compute environment. Run real terminal scripts, cron jobs, file transformations, and git pushes securely.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -4, borderColor: 'rgba(56, 189, 248, 0.5)' }}
              className="bg-white border border-gray-200 rounded-2xl p-5 transition-colors"
            >
              <div className="flex items-center gap-2 text-blue-600 font-bold text-sm mb-2 font-ulm">
                <Shield className="w-4 h-4 shrink-0 text-blue-600" />
                <span>Zero AI Training Guarantee</span>
              </div>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                Your credentials, codebase, CRM records, and business conversations are never used to train foundational AI models. Strict enterprise privacy protocols.
              </p>
            </motion.div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200 flex items-center justify-center text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-emerald-600" />
              <span>Isolated Container Compute & Encrypted Data Handling</span>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};
