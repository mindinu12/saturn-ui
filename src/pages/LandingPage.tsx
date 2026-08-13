import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { FloatingShapes } from '../components/FloatingShapes';
import { InteractiveSlackPreview } from '../components/InteractiveSlackPreview';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { ValuePropositionSection } from '../components/ValuePropositionSection';
import { FourThingsSection } from '../components/FourThingsSection';
import { DifferenceComparisonSection } from '../components/DifferenceComparisonSection';
import { InteractiveRoiCalculator } from '../components/InteractiveRoiCalculator';
import { LiveExecutionShowcase } from '../components/LiveExecutionShowcase';
import { LuveoTechSection } from '../components/LuveoTechSection';
import { Footer } from '../components/Footer';
import { AuthModal } from '../components/AuthModal';

export default function LandingPage() {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    mode: 'login' | 'signup';
  }>({
    isOpen: false,
    mode: 'signup',
  });

  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const handleOpenAuth = (mode: 'login' | 'signup') => {
    setModalState({ isOpen: true, mode });
  };

  const handleCloseAuth = () => {
    setModalState({ isOpen: false, mode: 'signup' });
  };

  return (
    <div className="min-h-screen font-['Plus_Jakarta_Sans',sans-serif] text-slate-900 bg-[#FAF5F1]">
      
      <Navbar onOpenAuth={handleOpenAuth} />

      <div className="relative overflow-hidden bg-[#060a20] rounded-b-[60px] sm:rounded-b-[85px] md:rounded-b-[110px] shadow-2xl shadow-blue-950/30 pb-20 -mt-[76px] pt-16 sm:pt-20">
        
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          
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
          <div 
            className="absolute top-[15%] left-[20%] w-[55vw] h-[55vw] max-w-[700px] max-h-[700px] rounded-full blur-[90px] opacity-70 mix-blend-screen"
            style={{
              background: 'radial-gradient(circle, rgba(147,197,253,0.85) 0%, rgba(59,130,246,0.5) 50%, transparent 80%)'
            }}
          />
          <div 
            className="absolute bottom-0 left-0 right-0 h-[280px]"
            style={{
              background: 'linear-gradient(to bottom, transparent 0%, #060a20 100%)'
            }}
          />
        </div>

        <FloatingShapes />

        <div className="relative z-10">
          <Hero onOpenAuth={handleOpenAuth} />
          <div id="overview">
            <InteractiveSlackPreview />
          </div>
        </div>
      </div>

      <div id="how-it-works">
        <HowItWorksSection />
      </div>

      <div id="features">
        <ValuePropositionSection onOpenFree={() => handleOpenAuth('signup')} />
      </div>

      <div id="capabilities">
        <FourThingsSection />
      </div>

      <div id="difference">
        <DifferenceComparisonSection />
      </div>

      <div id="calculator">
        <InteractiveRoiCalculator onOpenAuth={handleOpenAuth} />
      </div>

      <div id="execution">
        <LiveExecutionShowcase />
      </div>

      <div id="luveo">
        <LuveoTechSection />
      </div>

      <Footer />

      <AuthModal
        isOpen={modalState.isOpen}
        defaultMode={modalState.mode}
        onClose={handleCloseAuth}
      />
    </div>
  );
}
