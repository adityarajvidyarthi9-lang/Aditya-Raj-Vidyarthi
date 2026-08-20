import React, { useState } from 'react';
import { SERVICES_DATA } from '../data/portfolioData';
import { Search, Target, Share2, Layout, Sparkles, TrendingUp, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeCard, setActiveCard] = useState<string | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search':
        return <Search className="w-6 h-6" />;
      case 'Target':
        return <Target className="w-6 h-6" />;
      case 'Share2':
        return <Share2 className="w-6 h-6" />;
      case 'Layout':
        return <Layout className="w-6 h-6" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <section id="expertise" className="relative py-28 sm:py-36 bg-[#070707] overflow-hidden">
      {/* Subtle ambient lighting */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#071B5C]/40 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#F4FF5A]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-[#F4FF5A] mb-3">
              <span className="w-6 h-[1px] bg-[#F4FF5A]" />
              <span>02 / EXPERTISE & CAPABILITIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#F8F8F5] tracking-tight">
              What I Do.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A7A9B0] max-w-md">
            Six disciplined marketing pillars engineered to capture high-intent demand and scale sustainable revenue.
          </p>
        </div>

        {/* 6 Premium Interactive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES_DATA.map((service) => {
            const isHovered = activeCard === service.id;

            return (
              <div
                key={service.id}
                id={`service-card-${service.id}`}
                onMouseEnter={() => setActiveCard(service.id)}
                onMouseLeave={() => setActiveCard(null)}
                onClick={() => onSelectService(service.title)}
                className={`group relative rounded-2xl p-7 sm:p-8 flex flex-col justify-between cursor-pointer overflow-hidden transition-all duration-400 ease-out border ${
                  isHovered
                    ? 'bg-[#071B5C] border-[#F4FF5A] -translate-y-2 shadow-[0_25px_50px_rgba(7,27,92,0.8),0_0_30px_rgba(244,255,90,0.25)]'
                    : 'bg-[#111318] border-white/10 hover:border-[#F4FF5A]/60 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
                }`}
                style={{
                  transitionDuration: '400ms',
                }}
              >
                {/* Top Glowing Ambient inside Card on Hover */}
                <div
                  className={`absolute top-0 right-0 w-44 h-44 rounded-full bg-[#F4FF5A]/10 blur-3xl pointer-events-none transition-opacity duration-500 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Card Top: Number & Minimal Premium Icon */}
                <div className="flex items-start justify-between mb-8 relative z-10">
                  <span
                    className={`font-mono text-3xl sm:text-4xl font-extrabold tracking-tighter transition-colors duration-400 ${
                      isHovered ? 'text-[#F4FF5A]' : 'text-white/20 group-hover:text-[#F4FF5A]/70'
                    }`}
                  >
                    {service.number}
                  </span>

                  <div
                    className={`p-3 rounded-xl transition-all duration-400 ${
                      isHovered
                        ? 'bg-[#F4FF5A] text-[#071B5C] scale-110 rotate-6 shadow-[0_0_20px_rgba(244,255,90,0.5)]'
                        : 'bg-[#071B5C]/60 text-[#F4FF5A] border border-[#F4FF5A]/30'
                    }`}
                  >
                    {getIcon(service.icon)}
                  </div>
                </div>

                {/* Card Body */}
                <div className="relative z-10 mb-8">
                  <h3 className="text-xl sm:text-2xl font-display font-bold text-[#F8F8F5] mb-2 tracking-tight">
                    {service.title}
                  </h3>
                  
                  <div className="text-xs font-mono uppercase tracking-wider text-[#F4FF5A] mb-3.5 font-semibold">
                    {service.subtitle}
                  </div>

                  <p className="text-sm text-[#A7A9B0] leading-relaxed mb-6 group-hover:text-white/90 transition-colors">
                    {service.description}
                  </p>

                  {/* Deliverables checklist */}
                  <div className="space-y-2 pt-4 border-t border-white/10">
                    {service.deliverables.slice(0, 3).map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-white/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F4FF5A] shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Expanding Yellow Line & Sliding Arrow */}
                <div className="relative z-10 pt-4 mt-auto">
                  {/* Expanding Accent Line */}
                  <div className="w-full h-[2px] bg-white/10 relative overflow-hidden mb-4">
                    <div
                      className={`h-full bg-[#F4FF5A] transition-all duration-500 ease-out ${
                        isHovered ? 'w-full' : 'w-8'
                      }`}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#F8F8F5] font-semibold group-hover:text-[#F4FF5A] transition-colors">
                      Inquire Strategy
                    </span>

                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-400 ${
                        isHovered
                          ? 'bg-[#F4FF5A] text-[#071B5C] translate-x-1 shadow-[0_0_15px_#F4FF5A]'
                          : 'bg-white/5 text-[#F8F8F5] group-hover:bg-white/10'
                      }`}
                    >
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
