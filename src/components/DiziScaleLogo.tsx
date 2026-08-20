import React from 'react';

interface DiziScaleLogoProps {
  variant?: 'full' | 'emblem' | 'compact' | 'footer' | 'watermark';
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  className?: string;
  withTagline?: boolean;
}

export const DiziScaleLogo: React.FC<DiziScaleLogoProps> = ({
  variant = 'full',
  size = 'md',
  className = '',
  withTagline = false,
}) => {
  const getEmblemDimensions = () => {
    switch (size) {
      case 'sm':
        return 'w-7 h-7';
      case 'md':
        return 'w-9 h-9';
      case 'lg':
        return 'w-12 h-12';
      case 'xl':
        return 'w-16 h-16';
      case 'hero':
        return 'w-24 h-24';
      default:
        return 'w-9 h-9';
    }
  };

  const getTextSize = () => {
    switch (size) {
      case 'sm':
        return 'text-sm tracking-wider';
      case 'md':
        return 'text-base tracking-[0.18em]';
      case 'lg':
        return 'text-xl tracking-[0.2em]';
      case 'xl':
        return 'text-2xl tracking-[0.22em]';
      default:
        return 'text-base tracking-[0.18em]';
    }
  };

  // The official stylized Dizi Scale emblem:
  // Bright yellow circle (#F4FF5A) with Dark Navy (#071B5C) digital animal-inspired icon with upward growth arrow
  const Emblem = (
    <div
      className={`relative rounded-full bg-[#F4FF5A] flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(244,255,90,0.35)] transition-transform duration-300 group-hover:scale-105 ${getEmblemDimensions()}`}
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[74%] h-[74%]"
      >
        {/* Navy stylized animal / eagle-fin digital head with upward trajectory */}
        <path
          d="M20 72C24 55 36 38 52 28L68 18L64 34L82 24L72 44C82 50 82 66 70 72C58 78 34 82 20 72Z"
          fill="#071B5C"
        />
        {/* Dynamic upward arrow cutout symbolizing Scale / Growth */}
        <path
          d="M42 66L58 38L64 48L74 32"
          stroke="#F4FF5A"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M60 32H74V46"
          stroke="#F4FF5A"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Eye/Digital focal point */}
        <circle cx="56" cy="38" r="3.5" fill="#F4FF5A" />
      </svg>
      {/* Subtle outer ring */}
      <div className="absolute inset-0 rounded-full border border-white/20 pointer-events-none" />
    </div>
  );

  if (variant === 'emblem') {
    return <div className={`inline-flex items-center ${className}`}>{Emblem}</div>;
  }

  if (variant === 'watermark') {
    return (
      <div className={`pointer-events-none select-none opacity-5 ${className}`}>
        <div className="w-96 h-96 rounded-full bg-[#F4FF5A] flex items-center justify-center p-12">
          <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
            <path
              d="M20 72C24 55 36 38 52 28L68 18L64 34L82 24L72 44C82 50 82 66 70 72C58 78 34 82 20 72Z"
              fill="#071B5C"
            />
            <path
              d="M42 66L58 38L64 48L74 32"
              stroke="#F4FF5A"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path d="M60 32H74V46" stroke="#F4FF5A" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className={`group inline-flex items-center gap-3.5 cursor-pointer ${className}`}>
      {Emblem}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 font-display font-extrabold uppercase leading-none">
          <span className="text-[#F8F8F5] transition-colors group-hover:text-white">DIZI</span>
          <span className="text-[#F4FF5A] transition-colors drop-shadow-[0_0_12px_rgba(244,255,90,0.4)]">
            SCALE
          </span>
        </div>
        {withTagline && (
          <span className="text-[9px] uppercase tracking-[0.28em] text-[#A7A9B0] font-mono mt-1 font-medium group-hover:text-[#F8F8F5] transition-colors">
            Digital Marketing • Growth
          </span>
        )}
      </div>
    </div>
  );
};
