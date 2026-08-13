import React, { useState } from 'react';
import { Bot, Send, Sparkles, CheckCircle2, Slack, User, RefreshCw, MessageSquare } from 'lucide-react';

export const InteractiveSlackPreview: React.FC = () => {
  const [platform, setPlatform] = useState<'slack' | 'teams'>('slack');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'Sarah (Product Lead)',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      time: '10:14 AM',
      text: '@Saturn AI Can you review PR #402 for security vulnerabilities and post the deployment summary?',
      isAi: false
    },
    {
      id: 2,
      sender: 'Saturn AI (Autonomous Employee)',
      avatar: 'ai',
      time: '10:14 AM',
      text: "On it! I reviewed PR #402. All 14 unit tests passed, standard OWASP checks cleared, and zero memory leaks detected. I've approved the PR and initiated staging deployment. 🚀",
      isAi: true,
      badge: 'Completed in 1.2s'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const samplePrompts = [
    "Summarize today's customer support tickets",
    "Prepare weekly release notes for Engineering",
    "Onboard new team member Alex to #engineering"
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: 'You',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: `@Saturn AI ${query}`,
      isAi: false
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let aiResponseText = `I've analyzed your request for "${query}". I've executed the automated workflow across Slack, GitHub, and Jira. Output report synced to your dashboard!`;
      
      if (query.toLowerCase().includes('ticket') || query.toLowerCase().includes('support')) {
        aiResponseText = "Resolved 28 tickets in queue: 24 automated via KB, 4 escalated to Senior Ops. CSAT rating holding at 99.4%.";
      } else if (query.toLowerCase().includes('release') || query.toLowerCase().includes('engineering')) {
        aiResponseText = "Compiled v2.4 Release Notes: 12 bug fixes, 3 performance upgrades, and security patch #89. Drafted announcement in #announcements.";
      } else if (query.toLowerCase().includes('onboard')) {
        aiResponseText = "Alex has been provisioned: GitHub access granted, Notion docs shared, and welcome meeting scheduled for 2:00 PM.";
      }

      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'Saturn AI (Autonomous Employee)',
          avatar: 'ai',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: aiResponseText,
          isAi: true,
          badge: 'Verified Task'
        }
      ]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <div className="relative z-20 max-w-4xl mx-auto px-4 -mt-6 mb-24">
      <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/60 overflow-hidden shadow-blue-950/25">
        
        {/* Top Channel Bar */}
        <div className="bg-gray-950 text-white px-6 py-4 flex items-center justify-between border-b border-gray-800">
          <div className="flex items-center gap-3">
            {/* Platform Toggle */}
            <div className="flex bg-gray-800 p-1 rounded-full text-xs font-semibold">
              <button 
                onClick={() => setPlatform('slack')} 
                className={`px-3 py-1 rounded-full flex items-center gap-1.5 transition-colors ${platform === 'slack' ? 'bg-[#1A1D21] text-white shadow-xs' : 'text-gray-400 hover:text-white'}`}
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Slack (#proj-saturn)
              </button>
              <button 
                onClick={() => setPlatform('teams')} 
                className={`px-3 py-1 rounded-full flex items-center gap-1.5 transition-colors ${platform === 'teams' ? 'bg-[#464EB8] text-white shadow-xs' : 'text-gray-400 hover:text-white'}`}
              >
                MS Teams (General)
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-blue-300 bg-blue-950/80 border border-blue-800/80 px-3 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
            Live Saturn AI Agent Active
          </div>
        </div>

        {/* Chat Feed */}
        <div className="p-6 bg-slate-50 min-h-[300px] max-h-[420px] overflow-y-auto flex flex-col gap-4 text-left">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex items-start gap-3 ${msg.isAi ? 'bg-blue-50/80 p-4 rounded-2xl border border-blue-100' : 'pl-2'}`}>
              {msg.isAi ? (
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-900 to-blue-600 flex items-center justify-center text-white shrink-0 shadow-md">
                  <Bot className="w-5 h-5" />
                </div>
              ) : (
                <img src={msg.avatar} alt={msg.sender} className="w-9 h-9 rounded-xl object-cover shrink-0" />
              )}

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-900 text-sm">{msg.sender}</span>
                  {msg.isAi && (
                    <span className="bg-blue-600 text-white text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-full">
                      APP
                    </span>
                  )}
                  <span className="text-xs text-gray-400">{msg.time}</span>
                  {msg.badge && (
                    <span className="ml-auto text-xs text-emerald-600 font-semibold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> {msg.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-700 mt-1 leading-relaxed">{msg.text}</p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-blue-600 font-medium pl-12 animate-pulse">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              Saturn AI is executing task...
            </div>
          )}
        </div>

        {/* Preset Prompt Suggestions */}
        <div className="bg-slate-100 px-6 py-2.5 border-t border-slate-200 flex flex-wrap gap-2 items-center">
          <span className="text-xs font-bold text-gray-500 mr-1 flex items-center gap-1">
            <MessageSquare className="w-3.5 h-3.5" /> Try asking:
          </span>
          {samplePrompts.map((p, i) => (
            <button 
              key={i}
              onClick={() => handleSend(p)}
              className="text-xs bg-white text-gray-700 hover:text-blue-700 hover:bg-blue-50 border border-gray-200 rounded-full px-3 py-1 transition-colors font-medium shadow-2xs"
            >
              "{p}"
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-gray-200 flex items-center gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={`Mention @Saturn AI in ${platform === 'slack' ? 'Slack' : 'Teams'}...`}
            className="flex-1 bg-gray-100 border border-gray-200 text-gray-900 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
          <button
            onClick={() => handleSend()}
            className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-xl transition-colors shadow-md"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
