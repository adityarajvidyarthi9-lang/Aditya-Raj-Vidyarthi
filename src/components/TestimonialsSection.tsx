import React, { useState } from 'react';
import { TESTIMONIALS_DATA } from '../data/portfolioData';
import { Quote, Sparkles, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  return (
    <section className="relative py-28 sm:py-36 bg-[#070707] overflow-hidden border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-[#071B5C]/30 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-[#F4FF5A] mb-3">
              <span className="w-6 h-[1px] bg-[#F4FF5A]" />
              <span>07 / PARTNERSHIP REFLECTIONS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#F8F8F5] tracking-tight">
              Client Feedback.
            </h2>
          </div>
          
          {/* Carousel Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full bg-[#111318] border border-white/10 hover:border-[#F4FF5A] hover:bg-[#071B5C] text-[#F8F8F5] transition-all"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full bg-[#111318] border border-white/10 hover:border-[#F4FF5A] hover:bg-[#071B5C] text-[#F8F8F5] transition-all"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3-Card Grid for Desktop + Featured Active Focus */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS_DATA.map((t, idx) => {
            const isActive = idx === currentIndex;

            return (
              <div
                key={t.id}
                onClick={() => setCurrentIndex(idx)}
                className={`group relative rounded-2xl p-8 flex flex-col justify-between cursor-pointer transition-all duration-400 border overflow-hidden ${
                  isActive
                    ? 'bg-[#071B5C] border-[#F4FF5A] -translate-y-2 shadow-[0_25px_50px_rgba(7,27,92,0.8),0_0_30px_rgba(244,255,90,0.25)]'
                    : 'bg-[#111318] border-white/10 hover:border-[#F4FF5A]/60'
                }`}
              >
                <div>
                  {/* Top Quote Icon & Service Pill */}
                  <div className="flex items-center justify-between mb-6">
                    <Quote
                      className={`w-8 h-8 transition-colors duration-400 ${
                        isActive ? 'text-[#F4FF5A]' : 'text-white/20 group-hover:text-[#F4FF5A]'
                      }`}
                    />
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#A7A9B0] bg-[#070707] px-2.5 py-1 rounded-full border border-white/10">
                      {t.serviceCategory}
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-[#F8F8F5] leading-relaxed italic mb-8 font-serif-quote">
                    “{t.quote}”
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <div className="text-xs sm:text-sm font-display font-bold text-[#F8F8F5] group-hover:text-[#F4FF5A] transition-colors">
                      {t.author}
                    </div>
                    <div className="text-[11px] font-mono text-[#A7A9B0] mt-0.5">
                      {t.role} • {t.company}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-[#F4FF5A]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-current" />
                    ))}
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
