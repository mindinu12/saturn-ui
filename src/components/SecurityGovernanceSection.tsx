import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Lock, EyeOff, UserCheck, FileSearch, Key, Check } from 'lucide-react';

interface SecurityFeature {
  icon: React.ElementType;
  title: string;
  badge: string;
  description: string;
  statusText: string;
}

const features: SecurityFeature[] = [
  {
    icon: Lock,
    title: 'SOC-2 Type II & GDPR Ready',
    badge: 'Bank-Grade AES-256',
    description: 'All data in transit and at rest is protected with top-tier cryptographic standards.',
    statusText: 'Compliant'
  },
  {
    icon: EyeOff,
    title: 'Zero Model Data Training',
    badge: 'Strict Privacy Guarantee',
    description: 'Your proprietary company data, documents, and messages are never used to train public LLM models.',
    statusText: '100% Private'
  },
  {
    icon: UserCheck,
    title: 'Granular Role & Scope Limits',
    badge: 'Scoped Integrations',
    description: 'Restrict Saturn to specific Slack channels, Notion databases, or Drive folders with custom OAuth scopes.',
    statusText: 'Role Controlled'
  },
  {
    icon: ShieldCheck,
    title: 'Human-in-the-Loop Guardrails',
    badge: 'Approval Workflows',
    description: 'Require manager approval before Saturn deploys code to production or executes wire transfers over $500.',
    statusText: 'Active Safeguards'
  },
  {
    icon: FileSearch,
    title: 'Complete Audit Telemetry',
    badge: 'Immutable Logs',
    description: 'Inspect every single API call, file edit, and database query Saturn executes with timestamped logs.',
    statusText: 'Full Visibility'
  },
  {
    icon: Key,
    title: 'Enterprise Single Sign-On (SSO)',
    badge: 'SAML / Okta / Google',
    description: 'Enforce two-factor authentication and central access controls using your company’s identity provider.',
    statusText: 'SSO Enabled'
  }
];

export const SecurityGovernanceSection: React.FC = () => {
  const [activeToggle, setActiveToggle] = useState<boolean>(true);

  return (
    <section className="bg-[#FAF5F1] text-slate-900 py-20 sm:py-28 px-4 sm:px-6 max-w-7xl mx-auto">
      
      {/* Eyebrow Tag */}
      <div className="flex justify-center mb-4">
        <span className="text-xs font-semibold text-blue-700 bg-blue-100/80 border border-blue-200/80 px-4 py-1.5 rounded-full shadow-2xs">
          Enterprise Security & Control
        </span>
      </div>

      {/* Main Heading */}
      <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold font-ulm tracking-tight text-center text-[#161823] mb-4">
        Built for total security & governance
      </h2>

      {/* Subtitle */}
      <p className="text-sm sm:text-base text-gray-600 text-center max-w-2xl mx-auto mb-16 font-medium">
        Deploy an AI employee without compromising data privacy, compliance, or team permissions. You retain full control over every action.
      </p>

      {/* Security Cards Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {features.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-[32px] p-6 sm:p-8 border border-gray-200/80 shadow-lg shadow-gray-200/40 flex flex-col justify-between hover:shadow-xl transition-all"
            >
              <div>
                {/* Top Badge & Icon Row */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-xs font-bold px-3 py-1 rounded-full">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                    <span>{item.statusText}</span>
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold font-ulm text-gray-900 mb-2">
                  {item.title}
                </h3>

                {/* Sub-Pill */}
                <div className="inline-block bg-blue-50 text-blue-700 text-[11px] font-bold px-2.5 py-0.5 rounded-md mb-3">
                  {item.badge}
                </div>

                {/* Description */}
                <p className="text-sm text-gray-600 font-medium leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Bottom Subtle Indicator */}
              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-gray-400">
                <span>Verification Active</span>
                <span className="text-blue-600 font-mono">100% Verified</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Interactive Safety Banner at Bottom */}
      <div className="mt-12 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-[32px] p-6 sm:p-8 text-white flex flex-wrap items-center justify-between gap-6 shadow-xl border border-blue-700/40">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-cyan-400/20 text-cyan-300 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-base sm:text-lg font-bold font-ulm text-white">
              Zero Data Retention Guarantee
            </h4>
            <p className="text-xs sm:text-sm text-blue-200 font-medium">
              Saturn operates on isolated compute containers with automatic session memory scrubbing.
            </p>
          </div>
        </div>

        {/* Interactive Toggle Switch */}
        <div className="flex items-center gap-3 bg-blue-950/80 border border-blue-800/60 px-4 py-2 rounded-full">
          <span className="text-xs font-semibold text-blue-200">Strict Scoped Mode</span>
          <button
            onClick={() => setActiveToggle(!activeToggle)}
            className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 cursor-pointer ${
              activeToggle ? 'bg-cyan-400' : 'bg-gray-600'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full bg-slate-950 transition-transform duration-200 ${
                activeToggle ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

    </section>
  );
};
