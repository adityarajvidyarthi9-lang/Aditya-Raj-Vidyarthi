import React, { useState } from 'react';
import { TOOLS_DATA } from '../data/portfolioData';
import { Target, BarChart3, Search, Share2, Globe, Layout, Palette, LineChart, Link, Bot, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const ToolsSection: React.FC = () => {
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);

  const getToolIcon = (iconName: string) => {
    switch (iconName) {
      case 'Target':
        return <Target className="w-7 h-7" />;
      case 'BarChart3':
        return <BarChart3 className="w-7 h-7" />;
      case 'Search':
        return <Search className="w-7 h-7" />;
      case 'Share2':
        return <Share2 className="w-7 h-7" />;
      case 'Globe':
        return <Globe className="w-7 h-7" />;
      case 'Layout':
        return <Layout className="w-7 h-7" />;
      case 'Palette':
        return <Palette className="w-7 h-7" />;
      case 'LineChart':
        return <LineChart className="w-7 h-7" />;
      case 'Link':
        return <Link className="w-7 h-7" />;
      case 'Bot':
        return <Bot className="w-7 h-7" />;
      case 'Sparkles':
        return <Sparkles className="w-7 h-7" />;
      default:
        return <Sparkles className="w-7 h-7" />;
    }
  };

  return (
    <section className="relative py-24 sm:py-32 bg-[#070707] overflow-hidden border-t border-white/5">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#071B5C]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 text-center">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-[#F4FF5A] mb-3">
            <span className="w-6 h-[1px] bg-[#F4FF5A]" />
            <span>05 / STACK & TOOLING</span>
            <span className="w-6 h-[1px] bg-[#F4FF5A]" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-[#F8F8F5] tracking-tight mb-4">
            Tools & Technology.
          </h2>
          <p className="text-sm text-[#A7A9B0]">
            Enterprise-grade platforms and intelligence suites utilized for precision targeting, tracking, and campaign optimization.
          </p>
        </div>

        {/* Monochrome to Dizi Yellow Interactive Tool Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
          {TOOLS_DATA.map((tool) => {
            const isHovered = hoveredTool === tool.name;

            return (
              <motion.div
                key={tool.name}
                id={`tool-item-${tool.name.toLowerCase().replace(/\s+/g, '-')}`}
                onMouseEnter={() => setHoveredTool(tool.name)}
                onMouseLeave={() => setHoveredTool(null)}
                className={`group relative p-6 rounded-2xl flex flex-col items-center justify-center gap-4 cursor-default transition-all duration-300 border ${
                  isHovered
                    ? 'bg-[#071B5C]/80 border-[#F4FF5A] -translate-y-1.5 shadow-[0_15px_30px_rgba(7,27,92,0.6),0_0_20px_rgba(244,255,90,0.3)] scale-[1.03]'
                    : 'bg-[#111318] border-white/10 hover:border-white/20'
                }`}
              >
                {/* Badge if present */}
                {tool.badge && (
                  <span
                    className={`absolute top-2.5 right-2.5 text-[8px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full transition-colors ${
                      isHovered
                        ? 'bg-[#F4FF5A] text-[#071B5C] font-bold'
                        : 'bg-white/5 text-white/50 border border-white/5'
                    }`}
                  >
                    {tool.badge}
                  </span>
                )}

                {/* Icon (Monochrome gray/white in normal, Dizi yellow on hover) */}
                <div
                  className={`transition-all duration-300 ${
                    isHovered
                      ? 'text-[#F4FF5A] scale-110 drop-shadow-[0_0_10px_rgba(244,255,90,0.6)]'
                      : 'text-[#A7A9B0] group-hover:text-white'
                  }`}
                >
                  {getToolIcon(tool.iconName)}
                </div>

                {/* Tool Name & Category */}
                <div className="text-center">
                  <div
                    className={`text-xs sm:text-sm font-display font-bold transition-colors ${
                      isHovered ? 'text-[#F8F8F5]' : 'text-white/80'
                    }`}
                  >
                    {tool.name}
                  </div>
                  <div className="text-[10px] font-mono text-[#A7A9B0] uppercase tracking-wider mt-0.5">
                    {tool.category}
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
