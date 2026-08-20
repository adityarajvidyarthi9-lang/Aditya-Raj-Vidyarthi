import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, TrendingUp, Search, Target, BarChart2, CheckCircle2 } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { PORTRAIT_IMAGE, FOUNDER_EXECUTIVE_DESK } from '../data/portfolioData';
import { DiziScaleLogo } from './DiziScaleLogo';

interface HeroProps {
  onOpenAuditModal: () => void;
  onExploreWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAuditModal, onExploreWork }) => {
  // Mouse position for subtle parallax on portrait cards
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const card1X = useTransform(smoothX, [-300, 300], [-12, 12]);
  const card1Y = useTransform(smoothY, [-300, 300], [-10, 10]);

  const card2X = useTransform(smoothX, [-300, 300], [15, -15]);
  const card2Y = useTransform(smoothY, [-300, 300], [-8, 8]);

  const card3X = useTransform(smoothX, [-300, 300], [-10, 10]);
  const card3Y = useTransform(smoothY, [-300, 300], [12, -12]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-28 pb-16 lg:py-0 flex items-center justify-center overflow-hidden bg-[#070707]"
    >
      {/* Ambient background glows & fine grid */}
      <div className="absolute inset-0 bg-luxury-grid opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 -left-40 w-96 h-96 rounded-full bg-[#071B5C]/60 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/3 -right-40 w-[500px] h-[500px] rounded-full bg-[#071B5C]/40 blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-[#F4FF5A]/5 blur-[120px] pointer-events-none" />

      {/* Decorative fine geometric vector lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <line x1="15%" y1="0" x2="15%" y2="100%" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 8" />
          <line x1="85%" y1="0" x2="85%" y2="100%" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 8" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center min-h-[calc(100vh-8rem)]">
          
          {/* LEFT COLUMN: Authority Messaging & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left order-2 lg:order-1">
            
            {/* Small Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#071B5C]/50 border border-[#F4FF5A]/25 backdrop-blur-md mb-6 w-fit"
            >
              <span className="w-2 h-2 rounded-full bg-[#F4FF5A] animate-pulse shadow-[0_0_8px_#F4FF5A]" />
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.24em] text-[#F8F8F5] font-semibold">
                DIZI SCALE • DIGITAL MARKETING • STRATEGY
              </span>
            </motion.div>

            {/* Large Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-display font-extrabold tracking-tight leading-[1.08] text-[#F8F8F5] mb-6"
            >
              "I Turn Digital Strategy Into{' '}
              <span className="relative inline-block text-[#F4FF5A] text-glow-yellow">
                Business Growth.
                <motion.svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-[#F4FF5A] opacity-80"
                  viewBox="0 0 250 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.2, delay: 0.6 }}
                >
                  <path
                    d="M3 9C60 3 180 3 247 9"
                    stroke="#F4FF5A"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </motion.svg>
              </span>
              "
            </motion.h1>

            {/* Supporting Bio Text */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-base sm:text-lg text-[#A7A9B0] max-w-2xl leading-relaxed mb-8 font-normal"
            >
              I'm <strong className="text-[#F8F8F5] font-semibold">Aditya Raj Vidyarthi</strong>, a Digital Marketer and Founder of <strong className="text-[#F4FF5A] font-semibold">Dizi Scale</strong>. I help businesses build stronger digital presence through SEO, Google Ads, social media marketing, websites and performance-driven digital strategies.
            </motion.p>

            {/* Dual CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10"
            >
              {/* Primary View Work CTA */}
              <button
                id="hero-view-work-cta"
                onClick={onExploreWork}
                data-cursor="project"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-xs font-bold tracking-[0.16em] uppercase text-[#071B5C] bg-[#F4FF5A] hover:bg-[#E2EC4B] transition-all duration-300 shadow-[0_0_25px_rgba(244,255,90,0.35)] hover:shadow-[0_0_40px_rgba(244,255,90,0.6)] hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>

              {/* Secondary Let's Work Together CTA */}
              <button
                id="hero-work-together-cta"
                onClick={onOpenAuditModal}
                data-cursor="cta"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-xs font-bold tracking-[0.16em] uppercase text-[#F8F8F5] bg-[#111318] border border-white/15 hover:border-[#F4FF5A]/80 hover:bg-[#071B5C]/60 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Let's Work Together</span>
                <ArrowRight className="w-4 h-4 text-[#F4FF5A] transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>
            </motion.div>

            {/* Horizontal Core Capabilities Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-y-2 gap-x-4 text-[11px] font-mono uppercase tracking-[0.2em] text-[#A7A9B0]"
            >
              <span className="text-[#F8F8F5] font-semibold hover:text-[#F4FF5A] transition-colors">SEO</span>
              <span className="text-[#F4FF5A]">•</span>
              <span className="text-[#F8F8F5] font-semibold hover:text-[#F4FF5A] transition-colors">GOOGLE ADS</span>
              <span className="text-[#F4FF5A]">•</span>
              <span className="text-[#F8F8F5] font-semibold hover:text-[#F4FF5A] transition-colors">SOCIAL MEDIA</span>
              <span className="text-[#F4FF5A]">•</span>
              <span className="text-[#F8F8F5] font-semibold hover:text-[#F4FF5A] transition-colors">WEB</span>
              <span className="text-[#F4FF5A]">•</span>
              <span className="text-[#F8F8F5] font-semibold hover:text-[#F4FF5A] transition-colors">STRATEGY</span>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Executive Portrait with Cinematic Frame & Parallax Skill Cards */}
          <div className="lg:col-span-5 flex justify-center items-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="relative w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[430px]"
            >
              {/* Outer Subtle Glow Behind Frame */}
              <div className="absolute -inset-2 rounded-2xl bg-gradient-to-b from-[#F4FF5A]/20 via-[#071B5C]/60 to-[#070707] blur-xl opacity-70 pointer-events-none" />

              {/* Portrait Container Frame */}
              <div className="relative rounded-2xl overflow-hidden border border-[#F4FF5A]/30 bg-[#111318] shadow-[0_25px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(7,27,92,0.4)] group">
                
                {/* Subtle Top Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#F4FF5A] to-transparent z-20 opacity-80" />

                {/* Portrait Image with Cinematic Dark Edge Vignette */}
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={FOUNDER_EXECUTIVE_DESK}
                    alt="Aditya Raj Vidyarthi — Founder of Dizi Scale"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="eager"
                  />
                  
                  {/* Luxury Edge Gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-black/20 pointer-events-none opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/30 pointer-events-none" />

                  {/* Corner Brand Mark */}
                  <div className="absolute top-4 right-4 z-20">
                    <DiziScaleLogo variant="emblem" size="sm" />
                  </div>

                  {/* Bottom Portrait Caption Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#070707]/80 backdrop-blur-md border border-white/10 z-20 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-display font-bold text-[#F8F8F5] tracking-wide">
                        Aditya Raj Vidyarthi
                      </div>
                      <div className="text-[10px] font-mono text-[#F4FF5A] tracking-wider uppercase">
                        Founder • Dizi Scale
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-[#071B5C]/80 border border-[#F4FF5A]/30 text-[9px] font-mono text-[#F4FF5A]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F4FF5A] animate-ping" />
                      <span>STRATEGIST</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* FLOATING GLASS SKILL CARDS (Subtle Parallax Motion) */}
              
              {/* Card 1: SEO */}
              <motion.div
                style={{ x: card1X, y: card1Y }}
                className="absolute -top-4 -left-6 sm:-left-8 z-30 p-2.5 sm:p-3 rounded-xl bg-[#111318]/90 backdrop-blur-xl border border-[#F4FF5A]/40 shadow-[0_15px_35px_rgba(0,0,0,0.8)] flex items-center gap-2.5 cursor-default hover:border-[#F4FF5A] transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-[#071B5C] border border-[#F4FF5A]/30 flex items-center justify-center text-[#F4FF5A]">
                  <Search className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#A7A9B0]">Expertise</div>
                  <div className="text-xs font-bold font-display text-[#F8F8F5]">SEO & Authority</div>
                </div>
              </motion.div>

              {/* Card 2: GOOGLE ADS */}
              <motion.div
                style={{ x: card2X, y: card2Y }}
                className="absolute top-1/3 -right-6 sm:-right-8 z-30 p-2.5 sm:p-3 rounded-xl bg-[#111318]/90 backdrop-blur-xl border border-white/15 shadow-[0_15px_35px_rgba(0,0,0,0.8)] flex items-center gap-2.5 cursor-default hover:border-[#F4FF5A] transition-colors group/card"
              >
                <div className="w-8 h-8 rounded-lg bg-[#F4FF5A] flex items-center justify-center text-[#071B5C]">
                  <Target className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#A7A9B0]">High-ROI</div>
                  <div className="text-xs font-bold font-display text-[#F8F8F5]">Google Ads PPC</div>
                </div>
              </motion.div>

              {/* Card 3: SOCIAL MEDIA */}
              <motion.div
                style={{ x: card3X, y: card3Y }}
                className="absolute bottom-20 -left-6 sm:-left-8 z-30 p-2.5 sm:p-3 rounded-xl bg-[#111318]/90 backdrop-blur-xl border border-white/15 shadow-[0_15px_35px_rgba(0,0,0,0.8)] flex items-center gap-2.5 cursor-default hover:border-[#F4FF5A] transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-[#071B5C] border border-[#F4FF5A]/30 flex items-center justify-center text-[#F4FF5A]">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#A7A9B0]">Performance</div>
                  <div className="text-xs font-bold font-display text-[#F8F8F5]">Social Marketing</div>
                </div>
              </motion.div>

              {/* Card 4: ANALYTICS */}
              <motion.div
                style={{ x: card1X, y: card2Y }}
                className="absolute -bottom-5 right-4 z-30 p-2 sm:p-2.5 rounded-xl bg-[#071B5C]/90 backdrop-blur-xl border border-[#F4FF5A]/50 shadow-[0_15px_35px_rgba(0,0,0,0.8)] flex items-center gap-2"
              >
                <BarChart2 className="w-3.5 h-3.5 text-[#F4FF5A]" />
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#F8F8F5] font-bold">
                  Data-Driven ROI
                </span>
              </motion.div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
