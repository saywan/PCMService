import React from 'react';
import officialLogoImg from '../assets/images/daralehsan_official_logo_1786739585669.jpg';

interface DarAlEhsanLogoProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  variant?: 'image' | 'vector' | 'hybrid';
  showShadow?: boolean;
}

export const DarAlEhsanLogo: React.FC<DarAlEhsanLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'hybrid',
  showShadow = true
}) => {
  const sizeClasses = {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20 sm:w-24 sm:h-24',
    '2xl': 'w-28 h-28 sm:w-36 sm:h-36'
  };

  const currentSizeClass = sizeClasses[size];

  if (variant === 'image') {
    return (
      <div 
        className={`relative inline-flex items-center justify-center rounded-2xl bg-white dark:bg-white p-1 select-none overflow-hidden transition-transform duration-300 hover:scale-105 ${
          showShadow ? 'shadow-[0_8px_20px_-4px_rgba(220,38,38,0.25)] border border-red-100 dark:border-red-900/30' : ''
        } ${currentSizeClass} ${className}`}
      >
        <img
          src={officialLogoImg}
          alt="مؤسسه خیریه دارالاحسان سنندج"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain filter drop-shadow-xs"
        />
      </div>
    );
  }

  // Exact geometric vector representation of the 8-pointed star official logo of Dar al-Ehsan Sanandaj
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none transition-all duration-300 group ${
        showShadow ? 'filter drop-shadow-[0_6px_14px_rgba(220,20,60,0.35)]' : ''
      } ${currentSizeClass} ${className}`}
      title="مؤسسه خیریه دارالاحسان سنندج"
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full transform transition-transform duration-300 group-hover:scale-105"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Gradients for 3D embossed richness */}
          <linearGradient id="deRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ef144a" />
            <stop offset="50%" stopColor="#d60036" />
            <stop offset="100%" stopColor="#9e0024" />
          </linearGradient>

          <linearGradient id="deGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="50%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>

          <filter id="deGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000" floodOpacity="0.25" />
          </filter>

          <filter id="deInnerShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#d60036" floodOpacity="0.3" />
          </filter>
        </defs>

        {/* Outer 8-Pointed Star (Rub el Hizb) - Red Border Frame */}
        <path
          d="M 100,5 
             L 125,40 L 170,30 L 160,75 L 195,100 L 160,125 L 170,170 L 125,160 L 100,195 
             L 75,160 L 30,170 L 40,125 L 5,100 L 40,75 L 30,30 L 75,40 Z"
          fill="url(#deRedGrad)"
          stroke="#7f001c"
          strokeWidth="1.5"
          filter="url(#deGlow)"
        />

        {/* Inner 8-Pointed Star - Pure White Fill Area */}
        <path
          d="M 100,22 
             L 120,50 L 152,42 L 144,74 L 172,100 L 144,126 L 152,158 L 120,150 L 100,178 
             L 80,150 L 48,158 L 56,126 L 28,100 L 56,74 L 48,42 L 80,50 Z"
          fill="#ffffff"
          stroke="#e2e8f0"
          strokeWidth="0.5"
        />

        {/* Inner Subtle Ring */}
        <circle cx="100" cy="100" r="62" fill="none" stroke="#f1f5f9" strokeWidth="1" />

        {/* Quranic Ayah Calligraphy Curved Top Arc */}
        <path
          id="ayahPath"
          d="M 68,78 A 38,38 0 0,1 132,78"
          fill="none"
          stroke="transparent"
        />
        <text className="select-none font-serif text-[7px] font-bold fill-[#1e293b] tracking-tight">
          <textPath href="#ayahPath" startOffset="50%" textAnchor="middle">
            وَيُطْعِمُونَ الطَّعَامَ عَلَىٰ حُبِّهِ مِسْكِينًا وَيَتِيمًا
          </textPath>
        </text>

        {/* Golden Upward Crescent */}
        <path
          d="M 50,88 C 50,132 150,132 150,88 C 138,120 62,120 50,88 Z"
          fill="url(#deGoldGrad)"
          stroke="#b45309"
          strokeWidth="0.75"
          filter="url(#deGlow)"
        />

        {/* Radiant Red Sunburst (16 Points) inside the Crescent */}
        <g transform="translate(100, 88)" filter="url(#deInnerShadow)">
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 360) / 16;
            return (
              <polygon
                key={i}
                points="0,-22 4,-14 0,-10 -4,-14"
                fill="url(#deRedGrad)"
                transform={`rotate(${angle})`}
              />
            );
          })}
          <circle cx="0" cy="0" r="11" fill="#ffffff" stroke="#d60036" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="7" fill="url(#deRedGrad)" />
          <circle cx="0" cy="0" r="3" fill="#ffffff" />
        </g>

        {/* Official Typography 'دارالاحسان' at the bottom */}
        <g transform="translate(100, 142)">
          {/* Embossed Text Shadow */}
          <text
            x="0"
            y="2"
            textAnchor="middle"
            fontFamily="'Vazirmatn', 'Tahoma', 'Arial', sans-serif"
            fontWeight="900"
            fontSize="19"
            letterSpacing="-0.5"
            fill="rgba(0,0,0,0.15)"
          >
            دارالاحسان
          </text>
          {/* Main Crisp Text */}
          <text
            x="0"
            y="0"
            textAnchor="middle"
            fontFamily="'Vazirmatn', 'Tahoma', 'Arial', sans-serif"
            fontWeight="900"
            fontSize="19"
            letterSpacing="-0.5"
            fill="#0f172a"
          >
            دارالاحسان
          </text>
        </g>
      </svg>
    </div>
  );
};
