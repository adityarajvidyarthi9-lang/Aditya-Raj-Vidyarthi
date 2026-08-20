import React from 'react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { Compass, Target, Rocket, Activity, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const ProcessSection: React.FC = () => {
  const getStepIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Compass className="w-5 h-5 text-[#F4FF5A]" />;
      case 1:
        return <Target className="w-5 h-5 text-[#F4FF5A]" />;
      case 2:
        return <Rocket className="w-5 h-5 text-[#F4FF5A]" />;
      case 3:
        return <Activity className="w-5 h-5 text-[#F4FF5A]" />;
      default:
        return <Compass className="w-5 h-5 text-[#F4FF5A]" />;
    }
  };

  return (
    <section id="process" className="relative py-28 sm:py-36 bg-[#070707] overflow-hidden border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#071B5C]/30 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#F4FF5A]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-[#F4FF5A] mb-3">
              <span className="w-6 h-[1px] bg-[#F4FF5A]" />
              <span>04 / METHODOLOGY & BLUEPRINT</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#F8F8F5] tracking-tight">
              My Process.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A7A9B0] max-w-md">
            A battle-tested 4-stage framework that transforms business goals into predictable market visibility and customer acquisition.
          </p>
        </div>

        {/* Process Timeline Grid with Connecting Yellow Line */}
        <div className="relative">
          
          {/* Desktop Horizontal Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 -translate-y-12 left-12 right-12 h-[2px] bg-gradient-to-r from-[#071B5C] via-[#F4FF5A]/60 to-[#071B5C] pointer-events-none z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="group relative rounded-2xl p-7 bg-[#111318] border border-white/10 hover:border-[#F4FF5A] hover:bg-[#071B5C]/35 transition-all duration-400 flex flex-col justify-between shadow-[0_15px_30px_rgba(0,0,0,0.5)]"
              >
                {/* Step Top Header: Number & Marker Badge */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-3xl font-extrabold text-white/20 group-hover:text-[#F4FF5A] transition-colors">
                      {step.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-[#071B5C] border border-[#F4FF5A]/40 flex items-center justify-center shadow-[0_0_15px_rgba(244,255,90,0.2)] group-hover:scale-110 group-hover:bg-[#F4FF5A] group-hover:text-[#071B5C] transition-all">
                      {getStepIcon(idx)}
                    </div>
                  </div>

                  <h3 className="text-xl font-display font-bold text-[#F8F8F5] mb-1 group-hover:text-[#F4FF5A] transition-colors">
                    {step.title}
                  </h3>

                  <div className="text-xs font-mono uppercase tracking-wider text-[#A7A9B0] mb-4">
                    {step.tagline}
                  </div>

                  <p className="text-xs sm:text-sm text-[#A7A9B0] leading-relaxed mb-6 group-hover:text-white/90 transition-colors">
                    {step.description}
                  </p>
                </div>

                {/* Key Action Pill */}
                <div className="pt-4 border-t border-white/10">
                  <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-[#F4FF5A] bg-[#070707] px-3 py-1.5 rounded-full border border-white/10 group-hover:border-[#F4FF5A]/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F4FF5A]" />
                    <span>{step.keyAction}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
