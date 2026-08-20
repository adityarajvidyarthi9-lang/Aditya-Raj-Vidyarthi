import React from 'react';
import { motion } from 'motion/react';
import { DiziScaleLogo } from './DiziScaleLogo';

export const BrandStatement: React.FC = () => {
  return (
    <section className="relative py-24 sm:py-32 bg-[#071B5C]/30 border-y border-[#071B5C] overflow-hidden">
      {/* Background radial yellow glow */}
      <div className="absolute inset-0 bg-radial-yellow-glow opacity-30 pointer-events-none" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[800px] h-48 bg-[#F4FF5A]/5 blur-[90px] pointer-events-none" />

      {/* Decorative animated thin lines */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F4FF5A]/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F4FF5A]/40 to-transparent" />

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        {/* Subtle Brand Watermark Logo */}
        <div className="flex justify-center mb-8">
          <DiziScaleLogo variant="emblem" size="md" />
        </div>

        {/* Large Statement Typography */}
        <motion.blockquote
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-[#F8F8F5] leading-[1.2] mb-8"
        >
          “Attention is valuable.{' '}
          <span className="text-[#F4FF5A] inline-block text-glow-yellow">
            Strategy turns it into growth.
          </span>”
        </motion.blockquote>

        {/* Signature Line */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col items-center justify-center gap-2"
        >
          <div className="w-16 h-[2px] bg-[#F4FF5A] mb-3" />
          <div className="text-base sm:text-lg font-display font-extrabold uppercase tracking-[0.22em] text-[#F8F8F5]">
            ADITYA RAJ VIDYARTHI
          </div>
          <div className="text-xs sm:text-sm font-mono uppercase tracking-[0.25em] text-[#A7A9B0]">
            Digital Marketer • Founder of <span className="text-[#F4FF5A]">Dizi Scale</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
