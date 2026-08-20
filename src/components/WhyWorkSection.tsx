import React, { useState } from 'react';
import { WHY_WORK_DATA } from '../data/portfolioData';
import { Compass, BarChart2, Sparkles, TrendingUp, Cpu, ShieldCheck, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const WhyWorkSection: React.FC = () => {
  const [activeBox, setActiveBox] = useState<string | null>(null);

  const getValueIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass':
        return <Compass className="w-6 h-6" />;
      case 'BarChart2':
        return <BarChart2 className="w-6 h-6" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'TrendingUp':
        return <TrendingUp className="w-6 h-6" />;
      case 'Cpu':
        return <Cpu className="w-6 h-6" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6" />;
      default:
        return <ShieldCheck className="w-6 h-6" />;
    }
  };

  return (
    <section className="relative py-28 sm:py-36 bg-[#070707] overflow-hidden border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#071B5C]/35 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#F4FF5A]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-[#F4FF5A] mb-3">
              <span className="w-6 h-[1px] bg-[#F4FF5A]" />
              <span>06 / VALUE PROPOSITION</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#F8F8F5] tracking-tight">
              Why Work With Me?
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A7A9B0] max-w-md">
            Direct founder-led partnership built on high accountability, commercial rigor, and sustainable digital scale.
          </p>
        </div>

        {/* 6 Interactive Value Boxes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {WHY_WORK_DATA.map((prop, idx) => {
            const isHovered = activeBox === prop.title;

            return (
              <div
                key={prop.title}
                id={`why-box-${idx}`}
                onMouseEnter={() => setActiveBox(prop.title)}
                onMouseLeave={() => setActiveBox(null)}
                className={`group relative rounded-2xl p-8 flex flex-col justify-between cursor-default transition-all duration-400 border overflow-hidden ${
                  isHovered
                    ? 'bg-[#071B5C] border-[#F4FF5A] -translate-y-2 shadow-[0_25px_50px_rgba(7,27,92,0.8),0_0_25px_rgba(244,255,90,0.2)]'
                    : 'bg-[#111318] border-white/10 hover:border-white/20'
                }`}
              >
                {/* Accent Top Ambient glow on hover */}
                <div
                  className={`absolute top-0 right-0 w-36 h-36 rounded-full bg-[#F4FF5A]/10 blur-2xl pointer-events-none transition-opacity duration-500 ${
                    isHovered ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                <div>
                  {/* Top Icon and Index */}
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`p-3.5 rounded-xl transition-all duration-400 ${
                        isHovered
                          ? 'bg-[#F4FF5A] text-[#071B5C] scale-110 shadow-[0_0_20px_rgba(244,255,90,0.5)]'
                          : 'bg-[#071B5C]/60 text-[#F4FF5A] border border-[#F4FF5A]/30'
                      }`}
                    >
                      {getValueIcon(prop.icon)}
                    </div>
                    <span
                      className={`font-mono text-xs uppercase tracking-widest transition-colors ${
                        isHovered ? 'text-[#F4FF5A]' : 'text-white/30'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-[#F8F8F5] mb-3 group-hover:text-[#F8F8F5] transition-colors">
                    {prop.title}
                  </h3>

                  <p className="text-sm text-[#A7A9B0] leading-relaxed group-hover:text-white/90 transition-colors">
                    {prop.description}
                  </p>
                </div>

                {/* Bottom yellow accent line */}
                <div className="w-full h-[2px] bg-white/10 relative overflow-hidden mt-8">
                  <div
                    className={`h-full bg-[#F4FF5A] transition-all duration-500 ${
                      isHovered ? 'w-full' : 'w-6'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
