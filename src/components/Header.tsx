import React, { useState, useEffect } from 'react';
import { DiziScaleLogo } from './DiziScaleLogo';
import { ArrowRight, Menu, X, Phone, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onOpenAuditModal: () => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ onOpenAuditModal, activeSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Expertise', href: '#expertise', id: 'expertise' },
    { name: 'Work', href: '#work', id: 'work' },
    { name: 'Process', href: '#process', id: 'process' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header
        id="main-navigation-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3.5 bg-[#070707]/85 backdrop-blur-md border-b border-[#071B5C]/80 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 focus:outline-none"
            aria-label="Dizi Scale Home"
          >
            <DiziScaleLogo variant="full" size="md" withTagline={!isScrolled} />
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative py-1 text-sm font-medium tracking-wide transition-colors ${
                    isActive ? 'text-[#F8F8F5]' : 'text-[#A7A9B0] hover:text-[#F8F8F5]'
                  }`}
                >
                  <span>{link.name}</span>
                  {/* Subtle active / hover yellow underline animation */}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#F4FF5A] shadow-[0_0_8px_#F4FF5A]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right CTA Button */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              id="header-talk-cta-btn"
              onClick={onOpenAuditModal}
              data-cursor="cta"
              className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-full text-xs font-bold tracking-[0.14em] uppercase text-[#071B5C] bg-[#F4FF5A] hover:bg-[#E2EC4B] transition-all duration-300 shadow-[0_0_20px_rgba(244,255,90,0.35)] hover:shadow-[0_0_30px_rgba(244,255,90,0.6)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Let's Talk</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-[#F8F8F5] hover:text-[#F4FF5A] hover:bg-white/5 transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#070707]/98 backdrop-blur-2xl md:hidden pt-28 px-6 pb-12 flex flex-col justify-between border-b border-[#071B5C]"
          >
            <div className="flex flex-col gap-6">
              <div className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#A7A9B0] pb-3 border-b border-white/10">
                Navigation
              </div>
              <div className="flex flex-col gap-5">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`text-2xl font-display font-semibold transition-colors flex items-center justify-between ${
                      activeSection === link.id ? 'text-[#F4FF5A]' : 'text-[#F8F8F5] hover:text-[#F4FF5A]'
                    }`}
                  >
                    <span>{link.name}</span>
                    <span className="text-xs font-mono text-[#A7A9B0]">0{idx + 1}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-8 border-t border-white/10">
              <button
                id="mobile-menu-talk-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuditModal();
                }}
                className="w-full py-4 rounded-full text-xs font-bold tracking-[0.18em] uppercase text-[#071B5C] bg-[#F4FF5A] flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(244,255,90,0.4)]"
              >
                <span>Book Strategy Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-between text-xs text-[#A7A9B0] pt-2">
                <span>Varanasi, India • Global Client Delivery</span>
                <span className="text-[#F4FF5A] font-semibold">Founder @ Dizi Scale</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
