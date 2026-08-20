import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [cursorType, setCursorType] = useState<'default' | 'pointer' | 'project' | 'cta' | 'text'>('default');
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on fine pointer / desktop devices
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const projectEl = target.closest('[data-cursor="project"]');
      const ctaEl = target.closest('[data-cursor="cta"]');
      const interactiveEl = target.closest('button, a, input, select, textarea, [role="button"]');
      const textEl = target.closest('p, h1, h2, h3, h4, span, blockquote');

      if (projectEl) {
        setCursorType('project');
        setCursorText('VIEW CASE STUDY');
      } else if (ctaEl) {
        setCursorType('cta');
        setCursorText('CONNECT');
      } else if (interactiveEl) {
        setCursorType('pointer');
        setCursorText('');
      } else if (textEl && !interactiveEl) {
        setCursorType('text');
        setCursorText('');
      } else {
        setCursorType('default');
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleElementHover);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleElementHover);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Primary smooth tracking dot */}
      <motion.div
        className="fixed top-0 left-0 rounded-full flex items-center justify-center pointer-events-none"
        animate={{
          x: position.x - (cursorType === 'project' ? 56 : cursorType === 'cta' ? 40 : cursorType === 'pointer' ? 18 : 6),
          y: position.y - (cursorType === 'project' ? 56 : cursorType === 'cta' ? 40 : cursorType === 'pointer' ? 18 : 6),
          width: cursorType === 'project' ? 112 : cursorType === 'cta' ? 80 : cursorType === 'pointer' ? 36 : 12,
          height: cursorType === 'project' ? 112 : cursorType === 'cta' ? 80 : cursorType === 'pointer' ? 36 : 12,
          backgroundColor:
            cursorType === 'project'
              ? 'rgba(7, 27, 92, 0.92)'
              : cursorType === 'cta'
              ? '#F4FF5A'
              : cursorType === 'pointer'
              ? 'rgba(244, 255, 90, 0.15)'
              : '#F4FF5A',
          borderColor: cursorType === 'project' ? '#F4FF5A' : cursorType === 'pointer' ? '#F4FF5A' : 'transparent',
          borderWidth: cursorType === 'project' || cursorType === 'pointer' ? 1.5 : 0,
        }}
        transition={{
          type: 'spring',
          damping: 28,
          stiffness: 350,
          mass: 0.35,
        }}
        style={{
          boxShadow:
            cursorType === 'project'
              ? '0 0 25px rgba(244, 255, 90, 0.4)'
              : cursorType === 'cta'
              ? '0 0 30px rgba(244, 255, 90, 0.6)'
              : '0 0 12px rgba(244, 255, 90, 0.5)',
        }}
      >
        {cursorText && (
          <span
            className={`font-mono text-[9px] uppercase tracking-[0.18em] font-bold text-center px-2 leading-tight ${
              cursorType === 'cta' ? 'text-[#071B5C]' : 'text-[#F4FF5A]'
            }`}
          >
            {cursorText}
          </span>
        )}
      </motion.div>
    </div>
  );
};
