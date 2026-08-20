import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { ArrowUpRight, Sparkles, Layers, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface PortfolioSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onSelectProject }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const featuredProject = PROJECTS_DATA.find((p) => p.featured) || PROJECTS_DATA[0];
  const secondaryProjects = PROJECTS_DATA.filter((p) => p.id !== featuredProject.id);

  return (
    <section id="work" className="relative py-28 sm:py-36 bg-[#070707] overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-[#071B5C]/35 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] bg-[#F4FF5A]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-[#F4FF5A] mb-3">
              <span className="w-6 h-[1px] bg-[#F4FF5A]" />
              <span>03 / CASE ARCHIVES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#F8F8F5] tracking-tight">
              Selected Work.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#A7A9B0] max-w-md">
            Disciplined execution combining high-intent search acquisition, conversion optimization, and brand authority.
          </p>
        </div>

        {/* ASYMMETRIC EDITORIAL PORTFOLIO LAYOUT */}
        <div className="space-y-10 sm:space-y-12">
          
          {/* 1. HERO FEATURED PROJECT (Large Editorial Banner Card) */}
          <div
            id={`project-card-${featuredProject.id}`}
            data-cursor="project"
            onClick={() => onSelectProject(featuredProject)}
            onMouseEnter={() => setHoveredId(featuredProject.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="group relative rounded-3xl overflow-hidden bg-[#111318] border border-white/10 hover:border-[#F4FF5A] transition-all duration-500 cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
          >
            {/* Animated Yellow Border Accent on hover */}
            <div
              className={`absolute inset-0 rounded-3xl border-2 border-[#F4FF5A] pointer-events-none transition-opacity duration-500 z-30 ${
                hoveredId === featuredProject.id ? 'opacity-100' : 'opacity-0'
              }`}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[440px] sm:min-h-[500px]">
              
              {/* Left Details Panel */}
              <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between z-20 bg-gradient-to-r from-[#111318] via-[#111318]/95 to-transparent">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#071B5C] border border-[#F4FF5A]/40 text-[10px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#F4FF5A] mb-5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F4FF5A] animate-pulse" />
                    <span>FEATURED CASE STUDY</span>
                  </div>

                  <div className="text-xs font-mono uppercase tracking-widest text-[#A7A9B0] mb-2">
                    {featuredProject.category}
                  </div>

                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-extrabold text-[#F8F8F5] mb-4 group-hover:text-[#F4FF5A] transition-colors duration-300">
                    {featuredProject.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#A7A9B0] leading-relaxed mb-6">
                    {featuredProject.description}
                  </p>

                  {/* Services Tag Chips */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {featuredProject.services.map((svc, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full bg-[#070707] border border-white/10 text-xs font-mono text-white/80 group-hover:border-[#F4FF5A]/30 transition-colors"
                      >
                        {svc}
                      </span>
                    ))}
                  </div>
                </div>

                {/* View Case Study Trigger */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#F8F8F5] group-hover:text-[#F4FF5A] transition-colors">
                    VIEW CASE STUDY
                  </span>
                  <div className="w-10 h-10 rounded-full bg-[#F4FF5A] text-[#071B5C] flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:translate-x-1 shadow-[0_0_20px_rgba(244,255,90,0.4)]">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Right Image Showcase */}
              <div className="lg:col-span-6 relative overflow-hidden">
                <img
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-[#070707]/30 via-transparent to-[#111318]/90 pointer-events-none" />
              </div>

            </div>
          </div>

          {/* 2. ASYMMETRIC GRID FOR REMAINING PROJECTS (3-Card Layout with Different Visual Weights) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {secondaryProjects.map((project) => {
              const isHovered = hoveredId === project.id;

              return (
                <div
                  key={project.id}
                  id={`project-card-${project.id}`}
                  data-cursor="project"
                  onClick={() => onSelectProject(project)}
                  onMouseEnter={() => setHoveredId(project.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="group relative rounded-2xl overflow-hidden bg-[#111318] border border-white/10 hover:border-[#F4FF5A] transition-all duration-500 cursor-pointer flex flex-col justify-between shadow-[0_15px_35px_rgba(0,0,0,0.6)]"
                >
                  {/* Top Image Box */}
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111318] via-black/20 to-transparent pointer-events-none" />
                    
                    {/* Category pill on image */}
                    <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-[#070707]/80 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase tracking-widest text-[#F4FF5A]">
                      {project.category}
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow">
                    <div>
                      <h4 className="text-xl font-display font-bold text-[#F8F8F5] mb-2 group-hover:text-[#F4FF5A] transition-colors duration-300">
                        {project.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#A7A9B0] leading-relaxed mb-6 line-clamp-2">
                        {project.description}
                      </p>

                      {/* Services chips */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.services.slice(0, 3).map((svc, i) => (
                          <span
                            key={i}
                            className="px-2.5 py-0.5 rounded bg-[#070707] border border-white/10 text-[11px] font-mono text-white/70"
                          >
                            {svc}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer Trigger */}
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F8F8F5] group-hover:text-[#F4FF5A] transition-colors flex items-center gap-2">
                        <span>Read Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                      <div className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-[#F4FF5A] group-hover:text-[#071B5C] text-[#F8F8F5] flex items-center justify-center transition-colors duration-300">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
