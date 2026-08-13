import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, CheckCircle2, Clock, Terminal, ArrowUpRight, ShieldCheck, Cpu, Code2, Database, AlertCircle, FileCode2, Sparkles } from 'lucide-react';

interface Scenario {
  id: string;
  title: string;
  category: string;
  timeTaken: string;
  steps: {
    label: string;
    detail: string;
    status: 'completed' | 'active' | 'pending';
    time: string;
  }[];
  finalOutput: {
    type: 'link' | 'badge' | 'metric';
    title: string;
    subtitle: string;
    actionText?: string;
  };
}

const scenarios: Scenario[] = [
  {
    id: 'deploy-app',
    title: 'Deploy Full Web Application',
    category: 'Engineering & Dev',
    timeTaken: '4.2s',
    steps: [
      { label: 'Parsed Slack Prompt', detail: '"Build a portal for client file uploads with auth"', status: 'completed', time: '0.2s' },
      { label: 'Generated React + Express Engine', detail: 'Created 12 component files & database schema', status: 'completed', time: '1.4s' },
      { label: 'Provisioned Database & Auth', detail: 'Configured Firebase Auth and PostgreSQL rules', status: 'completed', time: '2.8s' },
      { label: 'Deployed to Cloud Run', detail: 'SSL certificate issued, health check passed 200 OK', status: 'completed', time: '4.2s' },
    ],
    finalOutput: {
      type: 'link',
      title: 'Portal Live at client-portal.app',
      subtitle: 'Database synced, login active, code repository connected.',
      actionText: 'Open Live Application'
    }
  },
  {
    id: 'ad-reconciliation',
    title: 'Overnight Revenue Audit',
    category: 'Finance & Ops',
    timeTaken: '2.1s',
    steps: [
      { label: 'Scraped Stripe & Facebook Ads API', detail: 'Fetched 1,420 transaction logs from last 24h', status: 'completed', time: '0.5s' },
      { label: 'Identified Billing Anomaly', detail: 'Detected $2,480 duplicate charge on AdSet #804', status: 'completed', time: '1.1s' },
      { label: 'Cross-Checked Salesforce CRM', detail: 'Flagged discrepancy between contract tier & invoice', status: 'completed', time: '1.8s' },
      { label: 'Filed Refund Request & Posted Audit', detail: 'Generated PDF summary & attached to Slack channel', status: 'completed', time: '2.1s' },
    ],
    finalOutput: {
      type: 'badge',
      title: 'Reconciliation PDF Delivered',
      subtitle: '$2,480 refund request submitted to ad network automatically.',
      actionText: 'View Audit Report'
    }
  },
  {
    id: 'customer-onboard',
    title: 'Automated Client Onboarding',
    category: 'Sales & Success',
    timeTaken: '1.8s',
    steps: [
      { label: 'Processed Signed DocuSign PDF', detail: 'Extracted company name, seat counts & start date', status: 'completed', time: '0.3s' },
      { label: 'Created HubSpot Deal', detail: 'Updated pipeline stage to "Closed Won" ($48,000 ARR)', status: 'completed', time: '0.9s' },
      { label: 'Provisioned Dedicated Slack Channel', detail: '#ext-acme-corp created, invited CSM & client team', status: 'completed', time: '1.4s' },
      { label: 'Sent Welcome Package', detail: 'Generated custom onboarding guide & shared link', status: 'completed', time: '1.8s' },
    ],
    finalOutput: {
      type: 'metric',
      title: '#ext-acme-corp Channel Active',
      subtitle: 'HubSpot synced, 5 client seats invited, onboarding docs generated.',
      actionText: 'Go to Slack Channel'
    }
  },
  {
    id: 'incident-triage',
    title: '3 AM Incident Detection & Fix',
    category: 'DevOps & Reliability',
    timeTaken: '3.5s',
    steps: [
      { label: 'Datadog Alert Received', detail: 'High memory usage detected on API container #3', status: 'completed', time: '0.4s' },
      { label: 'Isolated Memory Leak in Code', detail: 'Identified unclosed Redis connection in user session handler', status: 'completed', time: '1.5s' },
      { label: 'Generated GitHub Pull Request', detail: 'Created bugfix branch, added regression unit test', status: 'completed', time: '2.7s' },
      { label: 'Alerted On-Call Engineer', detail: 'Pings Slack with root cause & one-click merge button', status: 'completed', time: '3.5s' },
    ],
    finalOutput: {
      type: 'link',
      title: 'GitHub PR #249 Created',
      subtitle: 'Redis connection leak patched, all 48 test suites passing.',
      actionText: 'Review Pull Request'
    }
  }
];

export const LiveExecutionShowcase: React.FC = () => {
  const [activeScenarioId, setActiveScenarioId] = useState<string>('deploy-app');
  const [stepProgress, setStepProgress] = useState<number>(4);

  const scenario = scenarios.find((s) => s.id === activeScenarioId) || scenarios[0];

  useEffect(() => {
    setStepProgress(1);
    const interval = setInterval(() => {
      setStepProgress((prev) => {
        if (prev < 4) return prev + 1;
        return prev;
      });
    }, 450);

    return () => clearInterval(interval);
  }, [activeScenarioId]);

  return (
    <section className="bg-[#FAF5F1] text-slate-900 py-20 sm:py-28 px-4 sm:px-6 w-full relative overflow-hidden my-8">
      
      {/* Ambient Background Shapes (3D & 2D) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Floating Particles */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-blue-500/10 blur-[2px]"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 18 + 6}px`,
              height: `${Math.random() * 18 + 6}px`,
              animation: `float ${12 + i * 2}s infinite ease-in-out ${i * 0.7}s`,
            }}
          />
        ))}

        {/* Ambient Glows */}
        <div className="absolute top-[10%] right-[10%] w-[350px] h-[350px] bg-cyan-400/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] left-[10%] w-[450px] h-[450px] bg-indigo-500/10 rounded-full blur-[120px]" />
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0) scale(1); }
          50% { transform: translateY(-30px) translateX(15px) scale(1.1); }
        }
      `}</style>

      <div className="relative z-10 max-w-7xl mx-auto">
      
      {/* Eyebrow Pill */}
      <div className="flex justify-center mb-4">
        <span className="text-xs font-semibold text-blue-700 bg-blue-100/80 border border-blue-200/80 px-4 py-1.5 rounded-full shadow-2xs">
          Autonomous Execution Engine
        </span>
      </div>

      {/* Main Section Heading */}
      <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-ulm tracking-tight text-center text-[#161823] mb-4">
        Watch Saturn in action
      </h2>

      {/* Subtitle */}
      <p className="text-sm sm:text-base text-gray-600 text-center max-w-2xl mx-auto mb-12 font-medium">
        Select a real-world task to see how Saturn plans, accesses your tools, verifies data, and completes execution in seconds.
      </p>

      {/* Scenario Selector Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 max-w-4xl mx-auto">
        {scenarios.map((s) => {
          const isActive = s.id === activeScenarioId;
          return (
            <button
              key={s.id}
              onClick={() => setActiveScenarioId(s.id)}
              className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer flex items-center gap-2.5 ${
                isActive
                  ? 'bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25 scale-[1.02]'
                  : 'bg-white text-gray-700 border border-gray-200/80 hover:bg-gray-50'
              }`}
            >
              <Cpu className={`w-4 h-4 ${isActive ? 'text-white' : 'text-blue-600'}`} />
              <span>{s.title}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Execution Terminal Window */}
      <div className="bg-[#060b21] rounded-[32px] sm:rounded-[40px] p-6 sm:p-10 border border-blue-900/40 shadow-2xl shadow-blue-950/40 relative overflow-hidden">
        
        {/* Background Ambient Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between pb-6 border-b border-blue-900/50 mb-8">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
            </div>
            <div className="ml-3 flex items-center gap-2 bg-blue-950/80 border border-blue-800/50 px-3 py-1 rounded-lg text-xs font-mono text-blue-200">
              <Terminal className="w-3.5 h-3.5 text-cyan-400" />
              <span>saturn-execution-node-01</span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-800/40 px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Task executed in {scenario.timeTaken}</span>
          </div>
        </div>

        {/* Scenario Body: Steps Timeline + Final Output Box */}
        <div className="grid md:grid-cols-12 gap-8 items-start relative z-10">
          
          {/* Left Column: Timeline Steps (7 cols) */}
          <div className="md:col-span-7 space-y-4">
            <h4 className="text-xs font-mono text-blue-300/70 uppercase tracking-wider mb-4">
              Execution Logs & Step Verification
            </h4>

            {scenario.steps.map((step, idx) => {
              const isDone = idx < stepProgress;
              return (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: isDone ? 1 : 0.4, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`p-4 rounded-2xl border transition-all ${
                    isDone
                      ? 'bg-blue-950/40 border-blue-500/30 text-white'
                      : 'bg-blue-950/10 border-blue-900/20 text-blue-300/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 rounded-full p-0.5 ${isDone ? 'text-emerald-400' : 'text-blue-800'}`}>
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold font-ulm tracking-wide text-white">
                          {step.label}
                        </div>
                        <div className="text-xs font-mono text-blue-200/80 mt-1">
                          {step.detail}
                        </div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-blue-400/80 shrink-0">
                      +{step.time}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Final Delivered Result Box (5 cols) */}
          <div className="md:col-span-5">
            <div className="bg-gradient-to-br from-blue-900/90 via-indigo-900/80 to-slate-900 rounded-3xl p-6 border border-blue-400/30 shadow-xl relative overflow-hidden h-full flex flex-col justify-between">
              
              <div>
                <div className="inline-flex items-center gap-1.5 bg-cyan-400/20 border border-cyan-400/40 px-3 py-1 rounded-full text-xs font-bold text-cyan-200 mb-6">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Final Result Delivered</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold font-ulm text-white mb-2">
                  {scenario.finalOutput.title}
                </h3>
                <p className="text-sm text-blue-100/90 leading-relaxed font-medium mb-6">
                  {scenario.finalOutput.subtitle}
                </p>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-blue-800/60">
                <button className="w-full bg-white hover:bg-blue-50 text-blue-950 font-bold text-sm px-5 py-3 rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer">
                  <span>{scenario.finalOutput.actionText || 'View Live Output'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>

      </div>
    </section>
  );
};
