import React, { useState } from 'react';

interface SatuBukuLogoProps {
  onClick?: () => void;
}

export const SatuBukuLogo: React.FC<SatuBukuLogoProps> = ({ onClick }) => {
  const [burstKey, setBurstKey] = useState(0);

  const handleClick = () => {
    setBurstKey((k) => k + 1);
    onClick?.();
  };

  const sparkAngles = [0, 45, 90, 135, 180, 225, 270, 315];

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="SATU-BUKU KDMP Logo"
      className="group relative flex items-center gap-3 px-1 py-1 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FACC15]/70 rounded-[12px]"
    >
      <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
        {burstKey > 0 && (
          <React.Fragment key={burstKey}>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#FACC15] animate-logo-shockwave"
            />
            {sparkAngles.map((angle) => (
              <span
                key={angle}
                aria-hidden="true"
                style={{ '--spark-angle': `${angle}deg` } as React.CSSProperties}
                className="pointer-events-none absolute left-1/2 top-1/2 w-1.5 h-1.5 rounded-full bg-[#FACC15] shadow-[0_0_8px_#38BDF8] animate-logo-spark"
              />
            ))}
          </React.Fragment>
        )}

        <div
          key={`emblem-${burstKey}`}
          className={`relative w-11 h-11 flex items-center justify-center ${
            burstKey > 0 ? 'animate-logo-click' : ''
          }`}
        >
          <svg
            viewBox="0 0 48 48"
            className="w-11 h-11 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="sbRingGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#FACC15" />
              </linearGradient>
              <linearGradient id="sbCoreBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1D4ED8" />
                <stop offset="55%" stopColor="#0284C7" />
                <stop offset="100%" stopColor="#04142E" />
              </linearGradient>
            </defs>

            <circle
              cx="24"
              cy="24"
              r="21"
              fill="none"
              stroke="url(#sbRingGold)"
              strokeWidth="1.5"
              strokeDasharray="10 6 4 6"
              className="animate-logo-orbit"
            />
            <circle
              cx="24"
              cy="24"
              r="17.5"
              fill="none"
              stroke="#38BDF8"
              strokeOpacity="0.6"
              strokeWidth="1.2"
              strokeDasharray="6 8"
              className="animate-logo-orbit-reverse"
            />
            <rect
              x="10"
              y="10"
              width="28"
              height="28"
              rx="8"
              fill="url(#sbCoreBlue)"
              stroke="#FACC15"
              strokeWidth="1.4"
              className="animate-logo-core"
            />
            <text
              x="24"
              y="28.5"
              textAnchor="middle"
              fill="#FDE047"
              fontSize="12.5"
              fontWeight="800"
              letterSpacing="-0.03em"
            >
              SB
            </text>
          </svg>
        </div>
      </div>

      <div className="flex flex-col">
        <span className="text-[15.5px] font-extrabold tracking-tight text-white group-hover:text-[#FDE047] transition-colors leading-tight">
          SATU-BUKU
        </span>
        <span className="text-[11.5px] font-semibold text-[#FACC15] leading-tight mt-0.5">
          Rekonsiliasi KDMP
        </span>
      </div>
    </button>
  );
};
