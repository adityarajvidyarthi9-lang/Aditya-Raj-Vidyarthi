import React from 'react';
import { ProjectItem } from '../types';
import { X, ArrowRight, CheckCircle, ShieldCheck, Sparkles, TrendingUp, Target, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DiziScaleLogo } from './DiziScaleLogo';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onBookConsultation: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
  onBookConsultation,
}) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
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
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-4xl bg-[#111318] border border-[#071B5C] rounded-2xl shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_40px_rgba(7,27,92,0.4)] overflow-hidden z-10 my-auto max-h-[90vh] flex flex-col"
        >
          {/* Top Bar with Brand & Close Button */}
          <div className="p-5 sm:px-8 bg-[#070707] border-b border-white/10 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <DiziScaleLogo variant="emblem" size="sm" />
              <div>
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#F4FF5A] block font-semibold">
                  CASE STUDY ARCHIVE
                </span>
                <span className="text-sm font-display font-bold text-[#F8F8F5]">
                  {project.title}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-[#F4FF5A] hover:text-[#071B5C] text-[#F8F8F5] transition-colors focus:outline-none"
              aria-label="Close Case Study"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scrollable Content Body */}
          <div className="overflow-y-auto p-6 sm:p-8 md:p-10 space-y-10">
            
            {/* Header Showcase */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-8 border-b border-white/10">
              <div className="md:col-span-7">
                <div className="inline-block px-3 py-1 rounded-full bg-[#071B5C] border border-[#F4FF5A]/30 text-[10px] font-mono uppercase tracking-widest text-[#F4FF5A] mb-3">
                  {project.category}
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-[#F8F8F5] mb-3">
                  {project.tagline}
                </h2>
                <p className="text-sm text-[#A7A9B0] leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.services.map((svc, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded bg-[#070707] border border-white/10 text-xs font-mono text-white/80"
                    >
                      {svc}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-5 relative rounded-xl overflow-hidden border border-white/10 aspect-[16/10]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070707] via-transparent to-transparent opacity-70" />
              </div>
            </div>

            {/* Strategic 5-Part Case Study Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* 01 CHALLENGE */}
              <div className="p-6 rounded-xl bg-[#070707] border border-white/10">
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#F4FF5A] font-bold mb-2 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#F4FF5A]" />
                  <span>01 / CHALLENGE</span>
                </div>
                <p className="text-sm text-[#A7A9B0] leading-relaxed">
                  {project.caseStudy.challenge}
                </p>
              </div>

              {/* 02 STRATEGY */}
              <div className="p-6 rounded-xl bg-[#071B5C]/40 border border-[#071B5C]">
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#F4FF5A] font-bold mb-2 flex items-center gap-2">
                  <Target className="w-3.5 h-3.5 text-[#F4FF5A]" />
                  <span>02 / STRATEGY</span>
                </div>
                <p className="text-sm text-[#F8F8F5] leading-relaxed">
                  {project.caseStudy.strategy}
                </p>
              </div>

              {/* 03 EXECUTION */}
              <div className="p-6 rounded-xl bg-[#070707] border border-white/10 md:col-span-2">
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#F4FF5A] font-bold mb-3 flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#F4FF5A]" />
                  <span>03 / EXECUTION</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.caseStudy.execution.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-[#A7A9B0]">
                      <CheckCircle className="w-4 h-4 text-[#F4FF5A] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 04 RESULTS & VERIFIED FOCUS */}
              <div className="p-6 rounded-xl bg-[#111318] border border-[#F4FF5A]/40 shadow-[0_0_20px_rgba(244,255,90,0.1)]">
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#F4FF5A] font-bold mb-2 flex items-center gap-2">
                  <TrendingUp className="w-3.5 h-3.5 text-[#F4FF5A]" />
                  <span>04 / VERIFIED FOCUS & OUTCOMES</span>
                </div>
                <p className="text-sm text-[#F8F8F5] leading-relaxed font-medium">
                  {project.caseStudy.verifiedFocus}
                </p>
              </div>

              {/* 05 STRATEGIC LEARNINGS */}
              <div className="p-6 rounded-xl bg-[#070707] border border-white/10">
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#C9B98A] font-bold mb-2 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#C9B98A]" />
                  <span>05 / STRATEGIC LEARNINGS</span>
                </div>
                <p className="text-sm text-[#A7A9B0] leading-relaxed">
                  {project.caseStudy.learnings}
                </p>
              </div>

            </div>

            {/* Bottom CTA Block */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-[#071B5C] to-[#040F35] border border-[#F4FF5A]/30 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="text-lg font-display font-bold text-[#F8F8F5] mb-1">
                  Want similar strategic clarity for your business?
                </h4>
                <p className="text-xs text-[#A7A9B0]">
                  Let's audit your current digital channels and design a custom growth roadmap.
                </p>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onBookConsultation();
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#F4FF5A] text-[#071B5C] text-xs font-bold uppercase tracking-[0.14em] hover:bg-[#E2EC4B] transition-colors shrink-0 shadow-[0_0_20px_rgba(244,255,90,0.4)]"
              >
                <span>Request Growth Audit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
