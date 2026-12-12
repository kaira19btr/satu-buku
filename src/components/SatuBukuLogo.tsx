import React, { useId, useState } from 'react';

interface SatuBukuLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  interactiveHint?: boolean;
  darkSurface?: boolean;
}

const SIZE_MAP = {
  sm: 36,
  md: 46,
  lg: 72,
  xl: 112,
};

const SPARK_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export function SatuBukuLogo({
  size = 'sm',
  showWordmark = false,
  onClick,
  className = '',
  interactiveHint = false,
  darkSurface = false,
}: SatuBukuLogoProps) {
  const uid = useId().replace(/:/g, '');
  const [burstKey, setBurstKey] = useState(0);
  const [isBursting, setIsBursting] = useState(false);

  const px = SIZE_MAP[size];

  const handlePress = (e: React.MouseEvent<HTMLButtonElement>) => {
    setBurstKey((k) => k + 1);
    setIsBursting(true);
    window.setTimeout(() => {
      setIsBursting(false);
    }, 700);
    if (onClick) onClick(e);
  };

  return (
    <button
      type="button"
      onClick={handlePress}
      aria-label="Logo animatif SATU-BUKU KDMP — klik untuk animasi"
      className={`group relative inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FACC15] rounded-xl cursor-pointer select-none ${className}`}
    >
      {/* Emblem Container */}
      <span
        className="relative inline-flex items-center justify-center shrink-0"
        style={{ width: px, height: px }}
      >
        {/* Ambient Glow Behind Emblem */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#1D4ED8]/35 via-[#38BDF8]/25 to-[#FACC15]/40 blur-md transition-transform duration-300 group-hover:scale-125"
        />

        {/* Click Shockwaves & Kinetic Particles */}
        {isBursting && (
          <span key={burstKey} aria-hidden="true" className="pointer-events-none absolute inset-0">
            <span className="absolute inset-0 rounded-full border-2 border-[#FACC15] animate-logo-shockwave" />
            <span
              className="absolute inset-1 rounded-full border-2 border-[#38BDF8] animate-logo-shockwave"
              style={{ animationDelay: '90ms' }}
            />
            {SPARK_ANGLES.map((angle, i) => (
              <span
                key={angle}
                className="absolute left-1/2 top-1/2 w-1.5 h-3 rounded-full animate-logo-spark"
                style={
                  {
                    '--spark-angle': `${angle}deg`,
                    background: i % 2 === 0 ? '#FACC15' : '#38BDF8',
                  } as React.CSSProperties
                }
              />
            ))}
          </span>
        )}

        {/* Futuristic SVG Emblem */}
        <svg
          key={`svg-${burstKey}`}
          width={px}
          height={px}
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`relative z-10 drop-shadow-[0_4px_14px_rgba(37,99,235,0.45)] transition-transform duration-200 group-hover:scale-105 ${
            isBursting ? 'animate-logo-click' : ''
          }`}
        >
          <defs>
            <linearGradient id={`blueGrad-${uid}`} x1="10" y1="8" x2="90" y2="92" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0B2A4A" />
              <stop offset="52%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
            <linearGradient id={`goldGrad-${uid}`} x1="25" y1="20" x2="78" y2="82" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient id={`wingGrad-${uid}`} x1="0" y1="50" x2="100" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="50%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>

          {/* Outer Orbiting Tech Ring */}
          <g className="animate-logo-orbit">
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke={`url(#goldGrad-${uid})`}
              strokeWidth="2"
              strokeDasharray="16 8 4 8"
              strokeLinecap="round"
              opacity="0.9"
            />
            <circle cx="50" cy="5" r="2.8" fill="#FACC15" />
            <circle cx="50" cy="95" r="2.4" fill="#38BDF8" />
          </g>

          {/* Counter-Orbiting Inner Precision Ring */}
          <g className="animate-logo-orbit-reverse">
            <circle
              cx="50"
              cy="50"
              r="37"
              stroke="#60A5FA"
              strokeWidth="1.4"
              strokeDasharray="6 10"
              opacity="0.7"
            />
          </g>

          {/* Hexagonal Futuristic Core Shield */}
          <path
            d="M50 14L81 32V68L50 86L19 68V32L50 14Z"
            fill={`url(#blueGrad-${uid})`}
            stroke={`url(#goldGrad-${uid})`}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Three Interlocking Ledger Blades ("Tiga Buku") */}
          <path
            d="M31 40L50 29L69 40"
            stroke="#93C5FD"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M29 52L50 63L71 52"
            stroke={`url(#wingGrad-${uid})`}
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M33 63L50 73L67 63"
            stroke="#FACC15"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Central Golden Lock / Unity Prism ("Satu Nomor Aset") */}
          <g className="animate-logo-core">
            <polygon
              points="50,34 62,45 50,56 38,45"
              fill={`url(#goldGrad-${uid})`}
              stroke="#FEF08A"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <circle cx="50" cy="45" r="3.4" fill="#061B3A" />
          </g>
        </svg>
      </span>

      {/* Optional Wordmark */}
      {showWordmark && (
        <span className="flex flex-col items-start text-left leading-tight">
          <span
            className={`font-bold tracking-tight whitespace-nowrap ${
              size === 'sm' ? 'text-base' : 'text-lg'
            } ${darkSurface ? 'text-[#E2EEFF]' : 'text-[#0B2A4A] dark:text-[#E2EEFF]'}`}
          >
            SATU-BUKU{' '}
            <span className={darkSurface ? 'text-[#FACC15]' : 'text-[#1D4ED8] dark:text-[#FACC15]'}>
              KDMP
            </span>
          </span>
          {interactiveHint && (
            <span className="text-[11px] font-medium text-[#FACC15]">
              Klik logo untuk animasi
            </span>
          )}
        </span>
      )}
    </button>
  );
}
