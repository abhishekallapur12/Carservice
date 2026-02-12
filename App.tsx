
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Phone, ChevronRight, Instagram, Twitter, Facebook, MapPin, Clock, ArrowRight
} from 'lucide-react';
import FluidBackground from './components/FluidBackground';
import CustomCursor from './components/CustomCursor';
import SimpleChatbot from './components/SimpleChatbot';

// Pages
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import WheelRepairPage from './pages/WheelRepairPage';
import BreakdownPage from './pages/BreakdownPage';
import GalleryPage from './pages/GalleryPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

export type PageType = 'home' | 'services' | 'wheel-repair' | 'breakdown' | 'gallery' | 'about' | 'contact';

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<PageType>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    window.scrollTo(0, 0); 
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPath]);

  const navigate = (path: PageType) => {
    setCurrentPath(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPath) {
      case 'home': return <HomePage onNavigate={navigate} />;
      case 'services': return <ServicesPage onNavigate={navigate} />;
      case 'wheel-repair': return <WheelRepairPage />;
      case 'breakdown': return <BreakdownPage />;
      case 'gallery': return <GalleryPage />;
      case 'about': return <AboutPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage onNavigate={navigate} />;
    }
  };

  const navLinks: { label: string; path: PageType }[] = [
    { label: 'Home', path: 'home' },
    { label: 'Services', path: 'services' },
    { label: 'Alignment & Alloy', path: 'wheel-repair' },
    { label: 'Breakdown', path: 'breakdown' },
    { label: 'Gallery', path: 'gallery' },
    { label: 'About', path: 'about' },
    { label: 'Contact', path: 'contact' },
  ];

  const pageTransition = {
    initial: { opacity: 0, scale: 0.98, y: 10 },
    animate: { opacity: 1, scale: 1, y: 0 },
    exit: { opacity: 0, scale: 1.02, y: -10 },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }
  };

  return (
    <div className="relative min-h-screen text-black selection:bg-black selection:text-white font-body bg-white">
      <CustomCursor />
      <FluidBackground />
      <SimpleChatbot />

      {/* Navigation - Floating Pill Wrapper */}
      <nav className={`fixed left-0 right-0 z-50 transition-all duration-700 flex justify-center ${scrolled ? 'top-6 px-4 md:px-8' : 'top-0 px-0'}`}>
        <div 
          className={`transition-all duration-700 ease-[0.22,1,0.36,1] flex items-center justify-between w-full border-black/10 ${
            scrolled 
              ? 'max-w-7xl bg-white/90 backdrop-blur-2xl border py-2 px-6 md:px-10 rounded-full shadow-[0_10px_40px_rgba(0,0,0,0.15)]' 
              : 'max-w-[1600px] bg-transparent border-b-0 py-8 px-8'
          }`}
        >
          
          {/* Brand Logo - Left */}
          <div className="flex items-center gap-3 group cursor-pointer shrink-0" onClick={() => navigate('home')}>
            <motion.div 
              layout
              className={`bg-black text-white flex items-center justify-center font-black rounded-sm group-hover:rotate-12 transition-all duration-500 shadow-lg shadow-black/10 ${scrolled ? 'w-8 h-8 text-base' : 'w-10 h-10 text-xl'}`}
            >
              AC
            </motion.div>
            <motion.span 
              layout
              className={`font-heading font-black tracking-tighter uppercase hidden sm:inline-block transition-all duration-500 text-black ${scrolled ? 'text-lg' : 'text-2xl'}`}
            >
              AUTOCARE<span className="text-black/50 ml-0.5">PREMIUM</span>
            </motion.span>
          </div>

          {/* Nav Links - Centered */}
          <div className="hidden lg:flex items-center justify-center gap-8 xl:gap-12 flex-1 px-10">
            {navLinks.map((link) => (
              <button 
                key={link.path} 
                onClick={() => navigate(link.path)}
                className={`text-[10px] font-black tracking-[0.25em] uppercase transition-all duration-500 hover:text-black relative py-1 ${
                  currentPath === link.path 
                    ? 'text-black' 
                    : 'text-black/60 hover:text-black'
                }`}
              >
                {link.label}
                {currentPath === link.path && (
                  <motion.div 
                    layoutId="nav-pill-underline"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-black"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Action Button - Right */}
          <div className="flex items-center gap-4 shrink-0">
            <button 
              onClick={() => navigate('contact')}
              className={`hidden sm:block bg-black text-white font-black uppercase transition-all duration-500 rounded-full shadow-xl shadow-black/10 active:scale-95 hover:bg-zinc-800 ${
                scrolled ? 'px-6 py-2.5 text-[10px] tracking-[0.2em]' : 'px-8 py-3.5 text-[11px] tracking-[0.25em]'
              }`}
            >
              Book Service
            </button>
            
            <button className={`lg:hidden text-black p-2 transition-all ${scrolled ? 'scale-90' : 'scale-100'}`} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(20px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            className="fixed inset-0 z-[51] bg-white/98 flex flex-col items-center justify-center lg:hidden"
          >
            <div className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.button 
                  key={link.path}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                  onClick={() => navigate(link.path)} 
                  className={`text-4xl font-heading font-black uppercase tracking-tighter ${currentPath === link.path ? 'text-black' : 'text-black/40'}`}
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                onClick={() => navigate('contact')} 
                className="mt-8 bg-black text-white px-12 py-5 font-bold uppercase tracking-widest rounded-full text-lg"
              >
                Book Service
              </motion.button>
            </div>
            <button onClick={() => setMobileMenuOpen(false)} className="absolute top-6 right-6 text-black/50 hover:text-black transition-colors p-2"><X size={32}/></button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            {...pageTransition}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="py-24 px-6 border-t border-black/10 bg-[#fdfdfd] relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-black text-white flex items-center justify-center font-black rounded-sm">AC</div>
              <span className="font-heading font-black tracking-tighter text-2xl uppercase text-black">AUTOCARE</span>
            </div>
            <p className="text-black max-w-sm mb-10 leading-relaxed text-sm font-bold">
              The premier destination for luxury multi-brand automotive service. Specializing in high-performance maintenance, specialized alloy repair, and precision alignment.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-black hover:scale-110 transition-all duration-300"><Instagram size={24}/></a>
              <a href="#" className="text-black hover:scale-110 transition-all duration-300"><Twitter size={24}/></a>
              <a href="#" className="text-black hover:scale-110 transition-all duration-300"><Facebook size={24}/></a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-black text-[11px] mb-8 uppercase tracking-[0.4em] text-black">Connect</h4>
            <ul className="space-y-6 text-black text-sm font-bold">
              <li className="flex items-center gap-3"><MapPin size={18} className="text-black" /> 1222 Garage Way</li>
              <li className="flex items-center gap-3"><Phone size={18} className="text-black" /> +1 (212) 555-0123</li>
              <li className="flex items-center gap-3"><Clock size={18} className="text-black" /> Mon - Sat: 9AM - 8PM</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-black text-[11px] mb-8 uppercase tracking-[0.4em] text-black">Newsletter</h4>
            <p className="text-black text-xs mb-6 font-bold">Join our VIP maintenance list for exclusive priority slots.</p>
            <div className="flex group">
              <input type="email" placeholder="Email Address" className="bg-black/5 border border-black/20 px-4 py-3 text-xs w-full focus:outline-none focus:border-black/50 transition-all rounded-l-sm text-black font-bold placeholder:text-black/40" />
              <button className="bg-black text-white px-4 flex items-center justify-center rounded-r-sm hover:bg-zinc-800 transition-all duration-300"><ChevronRight size={18} /></button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-20 border-t border-black/10 flex flex-col md:flex-row justify-between text-[10px] font-black uppercase tracking-[0.3em] text-black mt-20">
          <div>© 2025 AutoCare Premium Garage. Excellence in Motion.</div>
          <div className="flex gap-10 mt-6 md:mt-0">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
