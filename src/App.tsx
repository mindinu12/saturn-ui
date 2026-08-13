import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import PricingPage from './pages/PricingPage';
import DashboardPage from './pages/DashboardPage';
import { auth } from './lib/firebase';
import { X, AlertTriangle } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState<any>(undefined);
  const [showDemoPopup, setShowDemoPopup] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
    });
    return unsubscribe;
  }, []);

  if (user === undefined) {
    return <div className="min-h-screen bg-[#FAF5F1]"></div>;
  }

  return (
    <Router>
      {/* Top Banner - Fixed to always be visible */}
      <div className="fixed top-0 left-0 right-0 bg-red-600 text-white text-center py-2 px-4 font-bold flex items-center justify-center gap-2 z-[9999]">
        <AlertTriangle className="w-5 h-5 flex-shrink-0" />
        <span className="text-sm sm:text-base">DEMO SITE ONLY: Please do NOT enter real payment information. This site is for Dodo payment verification testing only.</span>
      </div>

      {/* Popup Modal */}
      {showDemoPopup && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 relative shadow-2xl animate-in zoom-in-95">
            <button 
              onClick={() => setShowDemoPopup(false)}
              className="absolute top-4 right-4 p-2 text-gray-500 hover:text-gray-800 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                <AlertTriangle className="w-8 h-8 text-red-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Important Notice: Demo Site</h2>
              <p className="text-gray-600 mb-6">
                This website is a demonstration environment created strictly for the purpose of verifying Dodo payment integration. 
                <br /><br />
                <strong>Please do NOT enter any real credit card details, personal payment information, or expect any actual service delivery.</strong>
              </p>
              <button
                onClick={() => setShowDemoPopup(false)}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-xl transition-colors"
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area - padded to avoid hiding behind fixed banner */}
      <div className="min-h-screen flex flex-col pt-10 sm:pt-12">
        <div className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={user ? <Navigate to="/dashboard" /> : <LandingPage />} />
            <Route path="/pricing" element={user ? <Navigate to="/dashboard" /> : <PricingPage />} />
            <Route path="/dashboard" element={user ? <DashboardPage /> : <Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
