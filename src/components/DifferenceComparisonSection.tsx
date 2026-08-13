import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Check, Bot, Zap, Code, Video, FileText, Sparkles } from 'lucide-react';

interface TabData {
  id: string;
  label: string;
  icon: React.ElementType;
  competitor: {
    name: string;
    logo: string;
    description: string;
  };
  saturn: {
    highlightPill: string;
    description: string;
    fileName?: string;
  };
}

const tabs: TabData[] = [
  {
    id: 'audit',
    label: 'Ad Spend Audit',
    icon: Search,
    competitor: {
      name: 'ChatGPT',
      logo: 'openai',
      description: 'Tells you step-by-step how to audit your ad campaigns.'
    },
    saturn: {
      highlightPill: 'Audits automatically.',
      description: 'Hands you the completed PDF report in Slack.',
      fileName: 'Ad-Spend-Audit.pdf'
    }
  },
  {
    id: 'meetings',
    label: 'Meeting Follow-ups',
    icon: Video,
    competitor: {
      name: 'Copilot',
      logo: 'copilot',
      description: 'Summarizes your video calls in text.'
    },
    saturn: {
      highlightPill: 'Creates the tasks,',
      description: 'sends the follow-ups, and updates the CRM.'
    }
  },
  {
    id: 'automation',
    label: 'Workflow Automation',
    icon: Zap,
    competitor: {
      name: 'Zapier',
      logo: 'zapier',
      description: 'Follows fixed rules you write manually.'
    },
    saturn: {
      highlightPill: 'Figures out',
      description: 'what needs automating and handles it end-to-end.'
    }
  },
  {
    id: 'tools',
    label: 'Building Tools',
    icon: Code,
    competitor: {
      name: 'Claude Code',
      logo: 'claude',
      description: 'Writes the code. You figure out hosting and setup.'
    },
    saturn: {
      highlightPill: 'Builds it,',
      description: 'ships it, and sends you the live link.'
    }
  }
];

export const DifferenceComparisonSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('audit');

  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];

  return (
    <section className="bg-[#FAF5F1] text-slate-900 py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto relative overflow-hidden rounded-3xl sm:rounded-[3rem] my-8 shadow-sm border border-white">
      
      {/* Ambient Background Elements (3D & 2D) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        
        {/* Large Rotating Ring */}
        <motion.div
          animate={{ rotate: [360, 0] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute -left-32 top-[10%] w-[500px] h-[500px] border border-blue-300/30 rounded-full border-dashed opacity-50"
        />

        {/* Floating 3D Geometric Cube (Light Theme) */}
        <motion.div
          animate={{ y: [0, 40, 0], x: [0, -20, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] right-[10%] w-20 h-20 opacity-60"
        >
          <div className="relative w-full h-full" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-20deg) rotateY(-35deg)' }}>
            <motion.div 
              animate={{ rotateY: [360, 0] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="w-full h-full relative" style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="absolute inset-0 border border-blue-200 bg-white/30 backdrop-blur-sm" style={{ transform: 'translateZ(40px)' }} />
              <div className="absolute inset-0 border border-blue-200 bg-white/30 backdrop-blur-sm" style={{ transform: 'rotateY(180deg) translateZ(40px)' }} />
              <div className="absolute inset-0 border border-blue-200 bg-white/30 backdrop-blur-sm" style={{ transform: 'rotateY(90deg) translateZ(40px)' }} />
              <div className="absolute inset-0 border border-blue-200 bg-white/30 backdrop-blur-sm" style={{ transform: 'rotateY(-90deg) translateZ(40px)' }} />
              <div className="absolute inset-0 border border-blue-200 bg-white/30 backdrop-blur-sm" style={{ transform: 'rotateX(90deg) translateZ(40px)' }} />
              <div className="absolute inset-0 border border-blue-200 bg-white/30 backdrop-blur-sm" style={{ transform: 'rotateX(-90deg) translateZ(40px)' }} />
            </motion.div>
          </div>
        </motion.div>

        {/* Subtle Floating Spheres */}
        <motion.div
          animate={{ y: [0, -25, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[10%] left-[10%] w-16 h-16 bg-white/60 backdrop-blur-md rounded-full shadow-lg border border-white"
        />

        {/* Ambient Glows */}
        <motion.div
          animate={{ y: [0, 40, 0], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[20%] right-[5%] w-64 h-64 bg-cyan-400/20 rounded-full blur-[80px]"
        />
        <motion.div
          animate={{ y: [0, -30, 0], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[10%] left-[30%] w-72 h-72 bg-blue-500/10 rounded-full blur-[80px]"
        />
      </div>

      <div className="relative z-10">
        {/* Eyebrow Pill Tag */}
        <div className="flex justify-center mb-4">
          <span className="text-xs font-semibold text-blue-700 bg-blue-100/80 border border-blue-200/80 px-4 py-1.5 rounded-full shadow-2xs">
            The difference
          </span>
        </div>

        {/* Main Heading in Ulm Grotesk */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-ulm tracking-tight text-center text-[#161823] mb-3">
          A chatbot answers. <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500">Saturn executes.</span>
        </h2>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-gray-600 text-center max-w-xl mx-auto mb-10 font-medium">
          Standard AI gives you advice and waits. Saturn completes the actual job and posts the result.
        </p>

        {/* Interactive Tabs Row */}
        <div className="bg-white/80 backdrop-blur-md p-1.5 rounded-full border border-gray-200/80 shadow-md max-w-3xl mx-auto mb-12 flex flex-wrap sm:flex-nowrap items-center justify-between gap-1 relative z-20">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white shadow-md shadow-blue-500/20'
                    : 'text-gray-700 hover:text-gray-950 hover:bg-gray-100/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500'}`} />
                <span className="whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Comparison Cards Grid (Side by Side) */}
        <div className="grid md:grid-cols-2 gap-6 items-stretch min-h-[280px] relative z-20">
          
          {/* LEFT CARD: Traditional Competitor Tool */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`left-${activeTab}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.25 }}
              className="bg-white/90 backdrop-blur-xl rounded-[28px] sm:rounded-[32px] p-8 border border-gray-200/80 shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Competitor Header with Brand Logo */}
                <div className="flex items-center gap-3 mb-10">
                  {currentTab.competitor.logo === 'openai' && (
                    <img src="/app-images/chatgpt.png" alt="ChatGPT" className="w-8 h-8 rounded-full object-cover shadow-sm" />
                  )}
                  {currentTab.competitor.logo === 'copilot' && (
                    <img src="/app-images/ms-copilot.jpg" alt="MS Copilot" className="w-8 h-8 rounded-full object-cover shadow-sm" />
                  )}
                  {currentTab.competitor.logo === 'zapier' && (
                    <img src="/app-images/zapier.png" alt="Zapier" className="w-8 h-8 rounded-full object-cover shadow-sm bg-white" />
                  )}
                  {currentTab.competitor.logo === 'claude' && (
                    <img src="/app-images/claude-code.png" alt="Claude Code" className="w-8 h-8 rounded-xl object-cover shadow-sm" />
                  )}
                  <span className="text-xl font-bold font-ulm text-gray-900">
                    {currentTab.competitor.name}
                  </span>
                </div>

                {/* Description */}
                <p className="text-base sm:text-lg text-gray-600 font-medium leading-relaxed">
                  {currentTab.competitor.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* RIGHT CARD: Saturn AI Autonomous Execution */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`right-${activeTab}`}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.25 }}
              className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 text-white rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 border border-blue-400/30 shadow-xl shadow-blue-900/30 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Header: Saturn Brand Logo */}
              <div className="flex items-center justify-between mb-8 z-10">
                <div className="flex items-center">
                  <img src="/saturn(transparent).png" alt="Saturn Logo" className="h-7 w-auto object-contain brightness-0 invert opacity-90" />
                </div>

                {/* Graphic Icon Badge */}
                <div className="w-12 h-12 bg-white text-blue-950 rounded-2xl flex items-center justify-center shadow-lg relative">
                  <Bot className="w-6 h-6 stroke-[2.2]" />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center text-white border-2 border-blue-900">
                    <Check className="w-2.5 h-2.5 stroke-[3]" />
                  </div>
                </div>
              </div>

              {/* Bottom Content / Highlight Action Tag */}
              <div className="z-10 mt-auto">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="bg-white text-blue-950 text-sm font-bold font-ulm px-3 py-1 rounded-lg shadow-sm">
                    {currentTab.saturn.highlightPill}
                  </span>
                  <span className="text-base sm:text-lg font-medium text-blue-100">
                    {currentTab.saturn.description}
                  </span>
                </div>

                {/* Optional File Attachment Graphic Badge */}
                {currentTab.saturn.fileName && (
                  <div className="mt-4 inline-flex items-center gap-2 bg-blue-950/50 backdrop-blur-md border border-blue-300/30 px-4 py-2 rounded-xl text-xs text-blue-100 font-semibold shadow-inner">
                    <FileText className="w-4 h-4 text-cyan-300" />
                    <span>{currentTab.saturn.fileName}</span>
                    <span className="text-[10px] text-blue-300">· 6 pages</span>
                  </div>
                )}
              </div>

              {/* Subtle Ambient Light Orb Background */}
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-cyan-400/20 rounded-full blur-3xl pointer-events-none" />
            </motion.div>
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};
