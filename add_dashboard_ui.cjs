const fs = require('fs');
let code = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf-8');

const modalUI = `
      {showPricingModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-950/70 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
          <div className="bg-[#FAF5F1] rounded-3xl shadow-2xl w-full max-w-6xl p-6 sm:p-8 relative border border-gray-100 animate-in zoom-in-95 duration-200 my-8">
            <button 
              onClick={() => setShowPricingModal(false)}
              className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors z-50"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="pt-4 h-full max-h-[80vh] overflow-y-auto pb-8">
               <PricingSection onSelectPlan={handleSelectPlan} />
            </div>
          </div>
        </div>
      )}
`;

code = code.replace(
  "return (\n    <div className=\"flex h-screen bg-[#FAF5F1] overflow-hidden\">",
  "const isEmailVerified = user?.emailVerified || user?.providerData.some((p: any) => p.providerId === 'google.com');\n  return (\n    <div className=\"flex h-screen bg-[#FAF5F1] overflow-hidden\">" + modalUI
);

// Add verification banner
const bannerUI = `
          {!isEmailVerified && (
            <div className="mb-6 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 text-amber-700 rounded-full">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-amber-800 font-bold text-sm">Verify your email address</h3>
                  <p className="text-amber-700 text-xs mt-0.5">Please check your inbox and verify your email to unlock all features.</p>
                </div>
              </div>
            </div>
          )}
`;

code = code.replace(
  "<div className=\"flex-1 overflow-y-auto\">\n        <header className=\"bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm\">\n          <div className=\"px-8 py-4 flex items-center justify-between\">\n            <h1 className=\"text-xl font-bold text-slate-900\">\n              {activeTab === 'overview' && 'Dashboard Overview'}\n              {activeTab === 'agents' && 'My Agents'}\n              {activeTab === 'settings' && 'Account Settings'}\n            </h1>\n            <div className=\"flex items-center gap-4\">\n              <div className=\"flex items-center gap-2\">\n                <img src={user.photoURL || \"https://ui-avatars.com/api/?name=\" + (user.displayName || 'User') + \"&background=EBF4FF&color=1E3A8A\"} alt=\"Profile\" className=\"w-8 h-8 rounded-full shadow-sm\" />\n                <span className=\"text-sm font-semibold text-slate-700\">{user.displayName || user.email}</span>\n              </div>\n            </div>\n          </div>\n        </header>\n\n        <main className=\"p-8 max-w-7xl mx-auto\">",
  "<div className=\"flex-1 overflow-y-auto\">\n        <header className=\"bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm\">\n          <div className=\"px-8 py-4 flex items-center justify-between\">\n            <h1 className=\"text-xl font-bold text-slate-900\">\n              {activeTab === 'overview' && 'Dashboard Overview'}\n              {activeTab === 'agents' && 'My Agents'}\n              {activeTab === 'settings' && 'Account Settings'}\n            </h1>\n            <div className=\"flex items-center gap-4\">\n              <div className=\"flex items-center gap-2\">\n                <img src={user.photoURL || \"https://ui-avatars.com/api/?name=\" + (user.displayName || 'User') + \"&background=EBF4FF&color=1E3A8A\"} alt=\"Profile\" className=\"w-8 h-8 rounded-full shadow-sm\" />\n                <span className=\"text-sm font-semibold text-slate-700\">{user.displayName || user.email}</span>\n              </div>\n            </div>\n          </div>\n        </header>\n\n        <main className=\"p-8 max-w-7xl mx-auto\">\n" + bannerUI
);

fs.writeFileSync('src/pages/DashboardPage.tsx', code);
