import React from 'react';
import { CREDIBILITY_PILLARS } from '../data/portfolioData';
import { CheckCircle, ShieldCheck, Target, TrendingUp, Sparkles, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { DiziScaleLogo } from './DiziScaleLogo';

export const CredibilitySection: React.FC = () => {
  return (
    <section className="relative py-20 bg-[#071B5C]/25 border-y border-[#071B5C]/80 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-radial-yellow-glow opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {CREDIBILITY_PILLARS.map((pillar, idx) => (
            <div
              key={idx}
              className={`flex flex-col justify-between ${idx > 0 ? 'pt-6 sm:pt-0 sm:pl-8' : ''}`}
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#F4FF5A] mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F4FF5A]" />
                  <span>PILLAR 0{idx + 1}</span>
                </div>
                <h3 className="text-xl font-display font-bold text-[#F8F8F5] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#A7A9B0] leading-relaxed">
                  {pillar.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
