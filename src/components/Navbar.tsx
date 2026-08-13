import React, { useState } from 'react';
import { SaturnLogo } from './SaturnLogo';
import { Menu, X, ChevronDown, Sparkles, Cpu, Layers, Terminal, ShieldCheck, Calculator, Zap, Tag } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

interface NavbarProps {
  onOpenAuth: (type: 'login' | 'signup') => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuth }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isPricingPage = location.pathname === '/pricing';

  const productSubLinks = [
    { label: 'How it works', href: 'how-it-works', desc: 'Plug-and-play in two minutes', icon: Zap },
    { label: 'Features', href: 'features', desc: 'Core automation & value proposition', icon: Sparkles },
    { label: 'Capabilities', href: 'capabilities', desc: 'Autonomous skills & integrations', icon: Cpu },
    { label: 'Pricing', href: 'pricing', desc: 'Saturn Core & Pro VM infrastructure tiers', icon: Tag, isRoute: true },
    { label: 'The Difference', href: 'difference', desc: 'Execution engine vs simple chatbots', icon: Layers },
    { label: 'Live Execution', href: 'execution', desc: 'Real-time terminal showcase', icon: Terminal },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    setMobileMenuOpen(false);
    setProductDropdownOpen(false);

    if (isPricingPage) {
       // if we are on pricing page and click a hash link, go to home page with hash
       navigate(`/#${targetId}`);
    } else {
      e.preventDefault();
      const element = document.getElementById(targetId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-3 z-50 px-4 max-w-7xl mx-auto transition-all duration-300">
      {/* Floating White Pill Nav */}
      <div className="bg-white/95 backdrop-blur-md rounded-full shadow-lg shadow-blue-950/10 px-4 sm:px-6 py-2.5 flex items-center justify-between border border-white/60">
        
        {/* Left: Brand Logo */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center">
            <SaturnLogo />
          </Link>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 text-[14px] font-medium text-gray-700">
            {/* Overview */}
            <a
              href={isPricingPage ? "/#overview" : "#overview"}
              onClick={(e) => handleScroll(e, 'overview')}
              className="hover:text-blue-600 transition-colors py-1 text-gray-800 font-semibold text-xs sm:text-sm whitespace-nowrap"
            >
              Overview
            </a>

            {/* Product Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setProductDropdownOpen(true)}
              onMouseLeave={() => setProductDropdownOpen(false)}
            >
              <button
                onClick={() => setProductDropdownOpen(!productDropdownOpen)}
                className="flex items-center gap-1 hover:text-blue-600 transition-colors py-1 text-gray-800 font-semibold text-xs sm:text-sm whitespace-nowrap cursor-pointer"
              >
                <span>Product</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${productDropdownOpen ? 'rotate-180 text-blue-600' : 'text-gray-400 group-hover:text-blue-600'}`} />
              </button>

              {/* Dropdown Menu Box */}
              {productDropdownOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-72 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-2.5 flex flex-col gap-1 text-left">
                    {productSubLinks.map((sub) => {
                      const IconComp = sub.icon;
                      
                      if (sub.isRoute) {
                        return (
                          <Link
                            key={sub.href}
                            to={`/${sub.href}`}
                            onClick={() => { setMobileMenuOpen(false); setProductDropdownOpen(false); }}
                            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-blue-50/70 transition-colors group/item"
                          >
                            <div className="p-2 rounded-lg bg-blue-50 text-blue-600 group-hover/item:bg-blue-600 group-hover/item:text-white transition-colors shrink-0 mt-0.5">
                              <IconComp className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-gray-900 group-hover/item:text-blue-600 transition-colors">
                                {sub.label}
                              </div>
                              <div className="text-[11px] text-gray-500 line-clamp-1">
                                {sub.desc}
                              </div>
                            </div>
                          </Link>
                        );
                      }

                      return (
                        <a
                          key={sub.href}
                          href={isPricingPage ? `/#${sub.href}` : `#${sub.href}`}
                          onClick={(e) => handleScroll(e, sub.href)}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-blue-50/70 transition-colors group/item"
                        >
                          <div className="p-2 rounded-lg bg-blue-50 text-blue-600 group-hover/item:bg-blue-600 group-hover/item:text-white transition-colors shrink-0 mt-0.5">
                            <IconComp className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-gray-900 group-hover/item:text-blue-600 transition-colors">
                              {sub.label}
                            </div>
                            <div className="text-[11px] text-gray-500 line-clamp-1">
                              {sub.desc}
                            </div>
                          </div>
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Pricing */}
            <Link
              to="/pricing"
              className={`hover:text-blue-600 transition-colors py-1 font-semibold text-xs sm:text-sm whitespace-nowrap ${isPricingPage ? 'text-blue-600' : 'text-gray-800'}`}
            >
              Pricing
            </Link>

            {/* Calculator */}
            <a
              href={isPricingPage ? "/#calculator" : "#calculator"}
              onClick={(e) => handleScroll(e, 'calculator')}
              className="hover:text-blue-600 transition-colors py-1 text-gray-800 font-semibold text-xs sm:text-sm whitespace-nowrap"
            >
              ROI Calculator
            </a>

            {/* LUVEO Tech */}
            <a
              href={isPricingPage ? "/#luveo" : "#luveo"}
              onClick={(e) => handleScroll(e, 'luveo')}
              className="hover:text-blue-600 transition-colors py-1 text-gray-800 font-semibold text-xs sm:text-sm whitespace-nowrap text-cyan-600 font-bold"
            >
              LUVEO Tech
            </a>
          </nav>
        </div>

        {/* Right: Actions */}
        <div className="hidden md:flex items-center gap-3 sm:gap-4">
          
          <button 
            onClick={() => { onOpenAuth('login'); setMobileMenuOpen(false); }}
            className="hover:bg-gray-100 text-gray-800 text-xs font-bold px-4 py-2 rounded-full transition-all duration-200 cursor-pointer border border-gray-200"
          >
            Sign In
          </button>
          
          <button 
            onClick={() => { navigate('/pricing'); setMobileMenuOpen(false); }}
            className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:opacity-95 text-white text-xs font-bold px-4 py-2 rounded-full transition-all duration-200 shadow-md shadow-blue-500/20 cursor-pointer"
          >
            Get Started
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-1.5 text-gray-700 hover:text-black rounded-lg"
          aria-label="Toggle Navigation"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 bg-white rounded-3xl shadow-2xl p-5 border border-gray-100 flex flex-col gap-4 text-left text-gray-800 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-2 font-medium">
            <span className="text-xs uppercase font-bold text-gray-400 tracking-wider">Navigation</span>
            <a
              href={isPricingPage ? "/#overview" : "#overview"}
              onClick={(e) => handleScroll(e, 'overview')}
              className="py-1.5 text-base text-gray-900 font-semibold hover:text-blue-600 transition-colors"
            >
              Overview
            </a>

            <div className="py-1">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-2">Product Features</span>
              <div className="pl-3 border-l-2 border-blue-100 flex flex-col gap-2">
                {productSubLinks.map((sub) => {
                  if (sub.isRoute) {
                    return (
                      <Link
                        key={sub.href}
                        to={`/${sub.href}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="text-sm text-gray-800 font-medium hover:text-blue-600 transition-colors"
                      >
                        {sub.label}
                      </Link>
                    );
                  }
                  return (
                    <a
                      key={sub.href}
                      href={isPricingPage ? `/#${sub.href}` : `#${sub.href}`}
                      onClick={(e) => handleScroll(e, sub.href)}
                      className="text-sm text-gray-800 font-medium hover:text-blue-600 transition-colors"
                    >
                      {sub.label}
                    </a>
                  );
                })}
              </div>
            </div>

            <Link
              to="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 text-base text-gray-900 font-semibold hover:text-blue-600 transition-colors"
            >
              Pricing
            </Link>

            <a
              href={isPricingPage ? "/#calculator" : "#calculator"}
              onClick={(e) => handleScroll(e, 'calculator')}
              className="py-1.5 text-base text-gray-900 font-semibold hover:text-blue-600 transition-colors"
            >
              ROI Calculator
            </a>

            <a
              href={isPricingPage ? "/#luveo" : "#luveo"}
              onClick={(e) => handleScroll(e, 'luveo')}
              className="py-1.5 text-base text-cyan-600 font-bold hover:text-blue-600 transition-colors"
            >
              LUVEO Tech
            </a>
          </div>

          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2.5">
            <button 
              onClick={() => { onOpenAuth('login'); setMobileMenuOpen(false); }}
              className="w-full bg-white text-gray-800 font-bold py-3 rounded-full text-center hover:bg-gray-50 transition-colors shadow-sm border border-gray-200"
            >
              Sign In
            </button>
            <button 
              onClick={() => { navigate('/pricing'); setMobileMenuOpen(false); }}
              className="w-full bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white font-bold py-3 rounded-full text-center hover:opacity-95 transition-opacity shadow-md"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
