import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { PricingSection } from '../components/PricingSection';
import { Footer } from '../components/Footer';
import { AuthModal } from '../components/AuthModal';
import { FloatingShapes } from '../components/FloatingShapes';

export default function PricingPage() {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    mode: 'login' | 'signup';
  }>({
    isOpen: false,
    mode: 'signup',
  });

  const handleOpenAuth = (mode: 'login' | 'signup') => {
    setModalState({ isOpen: true, mode });
  };

  const handleCloseAuth = () => {
    setModalState({ isOpen: false, mode: 'signup' });
  };

  return (
    <div className="min-h-screen font-['Plus_Jakarta_Sans',sans-serif] text-slate-900 bg-[#FAF5F1] relative">
      
      {/* Abstract Background Shapes for extra engagement (Subtle 3D/2D background stuff) */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[#060a20]">
        
        {/* Vibrant Light Blue & Dark Blue Background Gradient */}
        <div 
          className="absolute inset-0 opacity-100"
          style={{
            background: `linear-gradient(180deg, #03081a 0%, #081e4f 20%, #1044ab 45%, #1d58d8 65%, #0d2358 82%, #060a20 100%)`
          }}
        />
        <div 
          className="absolute top-[-10%] right-[-10%] w-[75vw] h-[75vw] max-w-[950px] max-h-[950px] rounded-full blur-[80px] opacity-90 mix-blend-screen"
          style={{
            background: 'radial-gradient(circle, rgba(56,189,248,0.95) 0%, rgba(0,180,255,0.65) 35%, rgba(29,78,216,0.3) 70%, transparent 90%)'
          }}
        />
        <FloatingShapes />
      </div>

      <div className="relative z-10">
        <Navbar onOpenAuth={handleOpenAuth} />
        
        <div className="pt-24 pb-16 min-h-screen flex flex-col justify-between">
          <PricingSection onOpenAuth={handleOpenAuth} />
          
          <div className="mt-16">
            <Footer />
          </div>
        </div>
      </div>

      <AuthModal
        isOpen={modalState.isOpen}
        defaultMode={modalState.mode}
        onClose={handleCloseAuth}
      />
    </div>
  );
}
