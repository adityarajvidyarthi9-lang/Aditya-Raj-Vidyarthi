import React, { useState } from 'react';
import { X, ArrowRight, CheckCircle2, Calendar, Target, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DiziScaleLogo } from './DiziScaleLogo';
import { PORTRAIT_IMAGE } from '../data/portfolioData';

interface StrategyAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export const StrategyAuditModal: React.FC<StrategyAuditModalProps> = ({
  isOpen,
  onClose,
  initialService = 'Complete Digital Strategy & Scale',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [selectedService, setSelectedService] = useState(initialService);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#070707]/90 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-xl bg-[#111318] border border-[#071B5C] rounded-2xl shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_40px_rgba(7,27,92,0.5)] overflow-hidden z-10 my-auto"
        >
          {/* Header */}
          <div className="p-6 bg-[#070707] border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <DiziScaleLogo variant="emblem" size="sm" />
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#F4FF5A] font-bold block">
                  EXECUTIVE AUDIT
                </span>
                <span className="text-base font-display font-bold text-[#F8F8F5]">
                  Schedule Strategy Consultation
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-white/5 hover:bg-[#F4FF5A] hover:text-[#071B5C] text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#F4FF5A] text-[#071B5C] flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(244,255,90,0.5)]">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-display font-bold text-[#F8F8F5]">
                  Strategy Session Request Logged
                </h3>
                <p className="text-xs sm:text-sm text-[#A7A9B0] max-w-sm mx-auto">
                  Aditya Raj Vidyarthi will review your website & channels and contact you at <span className="text-[#F4FF5A]">{email}</span> within 24 hours.
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 px-6 py-2.5 rounded-full bg-[#071B5C] border border-[#F4FF5A]/40 text-xs font-mono uppercase text-[#F4FF5A] hover:bg-[#F4FF5A] hover:text-[#071B5C] transition-colors"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-[#070707] border border-white/10 mb-4">
                  <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 border border-[#F4FF5A]/40">
                    <img
                      src={PORTRAIT_IMAGE}
                      alt="Aditya Raj Vidyarthi"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="text-xs">
                    <div className="font-display font-bold text-[#F8F8F5]">
                      Direct with Aditya Raj Vidyarthi
                    </div>
                    <div className="text-[#A7A9B0] text-[11px]">
                      30-Min Diagnostic • SEO, Google Ads & Growth Strategy
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A7A9B0] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Vikram Singhania"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#070707] border border-white/10 text-xs text-[#F8F8F5] focus:outline-none focus:border-[#F4FF5A]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A7A9B0] mb-1.5">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vikram@brand.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#070707] border border-white/10 text-xs text-[#F8F8F5] focus:outline-none focus:border-[#F4FF5A]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A7A9B0] mb-1.5">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#070707] border border-white/10 text-xs text-[#F8F8F5] focus:outline-none focus:border-[#F4FF5A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A7A9B0] mb-1.5">
                    Website or Store URL (For Pre-Audit)
                  </label>
                  <input
                    type="text"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://yourcompany.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#070707] border border-white/10 text-xs text-[#F8F8F5] focus:outline-none focus:border-[#F4FF5A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A7A9B0] mb-1.5">
                    Core Focus Area
                  </label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#070707] border border-white/10 text-xs text-[#F8F8F5] focus:outline-none focus:border-[#F4FF5A]"
                  >
                    <option value="SEO & Search Authority">SEO & Search Authority</option>
                    <option value="Google Ads & High-Intent PPC">Google Ads & High-Intent PPC</option>
                    <option value="Social Media Marketing">Social Media Marketing</option>
                    <option value="Website Design & CRO">Website Design & CRO</option>
                    <option value="Complete Digital Strategy & Scale">Complete Digital Strategy & Scale</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-2 py-3.5 rounded-xl bg-[#F4FF5A] text-[#071B5C] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#E2EC4B] transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(244,255,90,0.4)] cursor-pointer"
                >
                  {loading ? (
                    <span>CONFIRMING AUDIT...</span>
                  ) : (
                    <>
                      <span>Confirm Strategy Session</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
