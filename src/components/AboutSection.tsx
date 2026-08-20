import React from 'react';
import { ArrowRight, CheckCircle, ShieldCheck, Award, Sparkles, Target, Compass, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { PORTRAIT_IMAGE, OFFICE_WIDE_IMAGE } from '../data/portfolioData';
import { DiziScaleLogo } from './DiziScaleLogo';

interface AboutSectionProps {
  onExploreJourney: () => void;
  onOpenAuditModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onExploreJourney, onOpenAuditModal }) => {
  const expertiseList = [
    { title: 'SEO (Search Engine Optimization)', desc: 'Organic ranking architecture & technical health' },
    { title: 'Google Ads & High-Intent PPC', desc: 'Targeted search, shopping & performance max funnels' },
    { title: 'Social Media Marketing', desc: 'Meta ad scaling, retargeting & audience engagement' },
    { title: 'Website Design & CRO', desc: 'Fast, responsive, conversion-engineered digital platforms' },
    { title: 'Digital Branding', desc: 'Cohesive visual identity & executive market positioning' },
    { title: 'Analytics & Attribution', desc: 'GA4, Search Console, conversion modeling & ROI insights' },
    { title: 'Digital Strategy & Consulting', desc: 'Holistic growth roadmaps tailored to commercial goals' },
  ];

  return (
    <section id="about" className="relative py-28 sm:py-36 bg-[#070707] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-[#071B5C]/35 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#F4FF5A]/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-[#F4FF5A] mb-3">
            <span className="w-6 h-[1px] bg-[#F4FF5A]" />
            <span>01 / ABOUT THE FOUNDER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#F8F8F5] tracking-tight">
            Behind the Strategy.
          </h2>
        </div>

        {/* Split-Screen Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT SIDE: Portrait with Vertical Typography Label */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#071B5C] bg-[#111318] shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
              
              {/* Vertical Label */}
              <div className="absolute left-4 top-8 bottom-8 z-20 flex items-center pointer-events-none">
                <span className="font-mono text-[9px] uppercase tracking-[0.35em] text-[#F4FF5A] rotate-180 [writing-mode:vertical-lr] font-semibold opacity-90 drop-shadow">
                  ADITYA RAJ VIDYARTHI — FOUNDER
                </span>
              </div>

              {/* Portrait Visual */}
              <div className="relative aspect-[4/5] w-full overflow-hidden pl-8">
                <img
                  src={PORTRAIT_IMAGE}
                  alt="Aditya Raj Vidyarthi — Digital Marketing Consultant"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                
                {/* Editorial Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-transparent opacity-90 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#070707]/60 via-transparent to-transparent pointer-events-none" />

                {/* Bottom Badge */}
                <div className="absolute bottom-5 left-12 right-5 p-3 rounded-xl bg-[#070707]/85 backdrop-blur-md border border-[#F4FF5A]/25 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <DiziScaleLogo variant="emblem" size="sm" />
                    <div>
                      <div className="text-xs font-display font-bold text-[#F8F8F5]">Dizi Scale</div>
                      <div className="text-[9px] font-mono text-[#A7A9B0] uppercase tracking-wider">Varanasi, India • Global</div>
                    </div>
                  </div>
                  <div className="text-[10px] font-mono font-bold text-[#F4FF5A] px-2 py-0.5 rounded bg-[#071B5C] border border-[#F4FF5A]/30">
                    EXECUTIVE
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle decorative quote box underneath */}
            <div className="mt-4 p-4 rounded-xl bg-[#111318]/70 border border-white/10 flex items-center gap-3">
              <Compass className="w-5 h-5 text-[#F4FF5A] shrink-0" />
              <p className="text-xs text-[#A7A9B0] leading-relaxed">
                Headquartered in <strong className="text-[#F8F8F5]">Varanasi</strong>, architecting scalable digital growth for brands regionally and internationally.
              </p>
            </div>
          </div>

          {/* RIGHT SIDE: Professional Introduction & Philosophy */}
          <div className="lg:col-span-7 flex flex-col">
            
            {/* Primary Intro Statement */}
            <p className="text-xl sm:text-2xl font-display font-medium text-[#F8F8F5] leading-snug mb-6">
              "I’m <span className="text-[#F4FF5A] font-bold">Aditya Raj Vidyarthi</span>, a digital marketer focused on helping businesses build meaningful and measurable digital presence."
            </p>

            {/* Expanded Narrative */}
            <p className="text-base text-[#A7A9B0] leading-relaxed mb-8">
              Through <strong className="text-[#F8F8F5]">Dizi Scale</strong>, I bridge the critical gap between abstract creative marketing and hard business revenue. Whether launching high-intent Google Ads campaigns, orchestrating technical SEO architectures, or developing high-conversion digital platforms, my methodology is grounded in commercial intent and data transparency.
            </p>

            {/* Core Competencies Grid */}
            <div className="mb-8">
              <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#F8F8F5] mb-4 pb-2 border-b border-white/10">
                Core Marketing Disciplines
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {expertiseList.map((item, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg bg-[#111318] border border-white/5 hover:border-[#F4FF5A]/50 transition-colors group/item"
                  >
                    <div className="flex items-start gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#F4FF5A] mt-1.5 shrink-0 group-hover/item:scale-125 transition-transform" />
                      <div>
                        <div className="text-xs font-display font-bold text-[#F8F8F5] group-hover/item:text-[#F4FF5A] transition-colors">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-[#A7A9B0] leading-tight mt-0.5">
                          {item.desc}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Personal Philosophy Box */}
            <div className="relative p-6 sm:p-7 rounded-2xl bg-[#071B5C]/35 border border-[#071B5C] shadow-[0_10px_30px_rgba(7,27,92,0.3)] mb-8">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#F4FF5A] mb-2 font-semibold flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Marketing Philosophy</span>
              </div>
              <p className="text-base sm:text-lg font-serif-quote italic text-[#F8F8F5] leading-relaxed">
                “Marketing isn't simply about being seen. It's about being seen by the right people, at the right moment, with the right message.”
              </p>
            </div>

            {/* CTA Button */}
            <div>
              <button
                id="about-explore-journey-btn"
                onClick={onExploreJourney}
                data-cursor="cta"
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full text-xs font-bold tracking-[0.16em] uppercase text-[#071B5C] bg-[#F4FF5A] hover:bg-[#E2EC4B] transition-all duration-300 shadow-[0_0_20px_rgba(244,255,90,0.3)] hover:scale-[1.02]"
              >
                <span>Explore My Journey & Process</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
