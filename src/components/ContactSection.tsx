import React, { useState } from 'react';
import { ContactFormData } from '../types';
import { ArrowRight, Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { DiziScaleLogo } from './DiziScaleLogo';
import { PORTRAIT_IMAGE } from '../data/portfolioData';

interface ContactSectionProps {
  initialService?: string;
  onExploreWork: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialService = '',
  onExploreWork,
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    business: '',
    serviceRequired: initialService || 'SEO & Search Authority',
    budget: '₹50,000 - ₹1,50,000 / month',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate clean submission with local persistence
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

  const servicesOptions = [
    'SEO & Search Authority',
    'Google Ads & High-Intent PPC',
    'Social Media Marketing',
    'Website Design & CRO',
    'Digital Branding & Identity',
    'Complete Digital Strategy & Scale'
  ];

  const budgetOptions = [
    '₹25,000 - ₹50,000 / month',
    '₹50,000 - ₹1,50,000 / month',
    '₹1,50,000 - ₹3,00,000+ / month',
    'Fixed Project Engagement'
  ];

  return (
    <section id="contact" className="relative py-28 sm:py-36 bg-[#070707] overflow-hidden">
      
      {/* Background Watermark Logo & Glows */}
      <div className="absolute -bottom-20 -right-20 pointer-events-none opacity-5">
        <DiziScaleLogo variant="watermark" />
      </div>
      <div className="absolute top-1/3 -left-40 w-[600px] h-[600px] bg-[#071B5C]/40 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-[#F4FF5A]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header Banner */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-[#F4FF5A] mb-4">
            <span className="w-8 h-[1px] bg-[#F4FF5A]" />
            <span>08 / DIRECT ENGAGEMENT</span>
            <span className="w-8 h-[1px] bg-[#F4FF5A]" />
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold text-[#F8F8F5] tracking-tight leading-[1.1] mb-6">
            Ready to Build Something That{' '}
            <span className="text-[#F4FF5A] text-glow-yellow">Matters?</span>
          </h2>

          <p className="text-base sm:text-lg text-[#A7A9B0] max-w-xl mx-auto mb-8">
            "Let's turn your business goals into a clear digital strategy."
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact-form-anchor"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F4FF5A] text-[#071B5C] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#E2EC4B] transition-all shadow-[0_0_25px_rgba(244,255,90,0.35)]"
            >
              <span>Start a Conversation</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={onExploreWork}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#111318] border border-white/15 text-[#F8F8F5] text-xs font-bold uppercase tracking-[0.16em] hover:border-[#F4FF5A] transition-all"
            >
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4 text-[#F4FF5A]" />
            </button>
          </div>
        </div>

        {/* Split Form & Founder Card */}
        <div id="contact-form-anchor" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT: Founder Card & Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Executive Founder Snapshot Box */}
            <div className="p-7 rounded-2xl bg-[#111318] border border-[#071B5C] relative overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.7)]">
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden border border-[#F4FF5A]/40 shrink-0">
                  <img
                    src={PORTRAIT_IMAGE}
                    alt="Aditya Raj Vidyarthi"
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-display font-bold text-[#F8F8F5]">
                    Aditya Raj Vidyarthi
                  </h3>
                  <div className="text-xs font-mono text-[#F4FF5A] uppercase tracking-wider">
                    Founder • Dizi Scale
                  </div>
                  <div className="text-[11px] text-[#A7A9B0] mt-0.5">
                    Direct Founder-Level Strategy & Execution
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10 text-xs text-[#A7A9B0]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#071B5C] border border-[#F4FF5A]/30 flex items-center justify-center text-[#F4FF5A] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-white/50">Direct Email</div>
                    <a
                      href="mailto:adityarajvidyarthi9@gmail.com"
                      className="text-[#F8F8F5] hover:text-[#F4FF5A] transition-colors font-medium"
                    >
                      adityarajvidyarthi9@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#071B5C] border border-[#F4FF5A]/30 flex items-center justify-center text-[#F4FF5A] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-white/50">Location & Delivery</div>
                    <div className="text-[#F8F8F5] font-medium">
                      Varanasi, Uttar Pradesh, India (Serving Global Clients)
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#071B5C] border border-[#F4FF5A]/30 flex items-center justify-center text-[#F4FF5A] shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-white/50">Quick Response</div>
                    <div className="text-[#F8F8F5] font-medium">
                      Response within 12-24 business hours
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Direct Instant Action Box */}
            <div className="p-6 rounded-2xl bg-[#071B5C]/35 border border-[#071B5C] flex flex-col gap-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#F4FF5A] font-bold">
                Prefer Instant Chat?
              </div>
              <p className="text-xs text-[#A7A9B0]">
                Message directly on WhatsApp for immediate strategic inquiries.
              </p>
              <a
                href="https://wa.me/919999999999?text=Hi%20Aditya,%20I'd%20like%20to%20discuss%20a%20digital%20marketing%20strategy%20for%20my%20business."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#111318] border border-[#F4FF5A]/40 text-xs font-mono uppercase tracking-widest text-[#F4FF5A] hover:bg-[#F4FF5A] hover:text-[#071B5C] transition-all font-bold"
              >
                <span>Connect via WhatsApp</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

          {/* RIGHT: Luxury Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-2xl bg-[#111318] border border-white/10 shadow-[0_25px_60px_rgba(0,0,0,0.8)] relative">
              
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-[#F4FF5A] text-[#071B5C] flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(244,255,90,0.6)]">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-[#F8F8F5]">
                    Inquiry Received Successfully
                  </h3>
                  <p className="text-sm text-[#A7A9B0] max-w-md mx-auto">
                    Thank you, <span className="text-[#F4FF5A] font-semibold">{formData.name}</span>. Aditya Raj Vidyarthi will personally review your business profile and respond with initial strategic recommendations shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        phone: '',
                        business: '',
                        serviceRequired: 'SEO & Search Authority',
                        budget: '₹50,000 - ₹1,50,000 / month',
                        message: '',
                      });
                    }}
                    className="mt-6 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F4FF5A] hover:underline"
                  >
                    <span>Send another inquiry</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <h3 className="text-xl font-display font-bold text-[#F8F8F5]">
                      Project Consultation Form
                    </h3>
                    <span className="text-[10px] font-mono text-[#F4FF5A] uppercase tracking-wider">
                      CONFIDENTIAL
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#A7A9B0] mb-2">
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-4 py-3 rounded-xl bg-[#070707] border border-white/10 text-sm text-[#F8F8F5] placeholder:text-white/20 focus:outline-none focus:border-[#F4FF5A] focus:ring-1 focus:ring-[#F4FF5A] transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#A7A9B0] mb-2">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. rahul@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#070707] border border-white/10 text-sm text-[#F8F8F5] placeholder:text-white/20 focus:outline-none focus:border-[#F4FF5A] focus:ring-1 focus:ring-[#F4FF5A] transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#A7A9B0] mb-2">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-[#070707] border border-white/10 text-sm text-[#F8F8F5] placeholder:text-white/20 focus:outline-none focus:border-[#F4FF5A] focus:ring-1 focus:ring-[#F4FF5A] transition-all"
                      />
                    </div>

                    {/* Business / Website */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#A7A9B0] mb-2">
                        Company Name / Website URL
                      </label>
                      <input
                        type="text"
                        value={formData.business}
                        onChange={(e) => setFormData({ ...formData, business: e.target.value })}
                        placeholder="e.g. Acme Corp / acme.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#070707] border border-white/10 text-sm text-[#F8F8F5] placeholder:text-white/20 focus:outline-none focus:border-[#F4FF5A] focus:ring-1 focus:ring-[#F4FF5A] transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Service Required */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#A7A9B0] mb-2">
                        Primary Service Required
                      </label>
                      <select
                        value={formData.serviceRequired}
                        onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#070707] border border-white/10 text-sm text-[#F8F8F5] focus:outline-none focus:border-[#F4FF5A] focus:ring-1 focus:ring-[#F4FF5A] transition-all cursor-pointer"
                      >
                        {servicesOptions.map((svc) => (
                          <option key={svc} value={svc} className="bg-[#111318] text-[#F8F8F5]">
                            {svc}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Budget */}
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#A7A9B0] mb-2">
                        Estimated Budget Bracket
                      </label>
                      <select
                        value={formData.budget}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#070707] border border-white/10 text-sm text-[#F8F8F5] focus:outline-none focus:border-[#F4FF5A] focus:ring-1 focus:ring-[#F4FF5A] transition-all cursor-pointer"
                      >
                        {budgetOptions.map((b) => (
                          <option key={b} value={b} className="bg-[#111318] text-[#F8F8F5]">
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#A7A9B0] mb-2">
                      Project Details & Growth Goals
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share your current challenges, target audience, and key performance objectives..."
                      className="w-full px-4 py-3 rounded-xl bg-[#070707] border border-white/10 text-sm text-[#F8F8F5] placeholder:text-white/20 focus:outline-none focus:border-[#F4FF5A] focus:ring-1 focus:ring-[#F4FF5A] transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl text-xs font-bold tracking-[0.18em] uppercase text-[#071B5C] bg-[#F4FF5A] hover:bg-[#E2EC4B] transition-all duration-300 flex items-center justify-center gap-2.5 shadow-[0_0_30px_rgba(244,255,90,0.35)] hover:shadow-[0_0_45px_rgba(244,255,90,0.6)] cursor-pointer active:scale-[0.99] disabled:opacity-50"
                  >
                    {loading ? (
                      <span>TRANSMITTING INQUIRY...</span>
                    ) : (
                      <>
                        <span>Send Inquiry</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <div className="text-center text-[11px] text-[#A7A9B0]">
                    Strict confidentiality guaranteed. No unsolicited promotional emails.
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
