import React from 'react';
import { DiziScaleLogo } from './DiziScaleLogo';
import { ArrowUp, Linkedin, Instagram, Facebook, Twitter, Globe, Mail } from 'lucide-react';

interface FooterProps {
  onOpenAuditModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAuditModal }) => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Expertise', href: '#expertise' },
    { name: 'Work', href: '#work' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="relative bg-[#070707] border-t border-[#071B5C] pt-20 pb-12 overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#071B5C]/25 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-5">
            <DiziScaleLogo variant="full" size="lg" withTagline={true} />
            
            <p className="text-sm text-[#A7A9B0] max-w-sm leading-relaxed">
              High-ROI digital marketing consultancy and growth architecture by Aditya Raj Vidyarthi. Helping businesses dominate search visibility, paid customer acquisition, and modern web presence.
            </p>

            <div className="text-xs font-mono text-[#F4FF5A]">
              Varanasi, Uttar Pradesh, India • Global Client Delivery
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-4">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#F8F8F5] font-semibold">
              Navigation
            </div>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-[#A7A9B0] hover:text-[#F4FF5A] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Channels & Contact */}
          <div className="md:col-span-4 space-y-4">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#F8F8F5] font-semibold">
              Connect With Founder
            </div>
            
            <p className="text-xs text-[#A7A9B0] leading-relaxed">
              Follow Aditya Raj Vidyarthi across professional networks for daily strategic insights on performance marketing and search engine algorithms.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl bg-[#111318] border border-white/10 hover:border-[#F4FF5A] hover:bg-[#071B5C] text-[#F8F8F5] hover:text-[#F4FF5A] flex items-center justify-center transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-[#111318] border border-white/10 hover:border-[#F4FF5A] hover:bg-[#071B5C] text-[#F8F8F5] hover:text-[#F4FF5A] flex items-center justify-center transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-xl bg-[#111318] border border-white/10 hover:border-[#F4FF5A] hover:bg-[#071B5C] text-[#F8F8F5] hover:text-[#F4FF5A] flex items-center justify-center transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-10 h-10 rounded-xl bg-[#111318] border border-white/10 hover:border-[#F4FF5A] hover:bg-[#071B5C] text-[#F8F8F5] hover:text-[#F4FF5A] flex items-center justify-center transition-all"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenAuditModal}
                className="text-xs font-mono uppercase tracking-wider text-[#F4FF5A] hover:underline flex items-center gap-1.5"
              >
                <span>Request Founder Strategic Consultation →</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A7A9B0]">
          <div className="font-mono">
            © 2026 <span className="text-[#F8F8F5] font-semibold">Dizi Scale</span>. All Rights Reserved. Founded by Aditya Raj Vidyarthi.
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-[#F8F8F5] transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-[#F8F8F5] transition-colors cursor-pointer">
              Terms & Conditions
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/5 hover:bg-[#F4FF5A] hover:text-[#071B5C] transition-colors text-white"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
