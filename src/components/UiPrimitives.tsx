import React, { useState } from 'react';
import { ChevronDown, Info } from 'lucide-react';
import { StatusRekonsiliasi } from '../types';

export interface MenuGuideInfo {
  ringkas: string;
  tujuan: string;
  aturanKunci: string;
  caraPakai: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  menuGuide?: MenuGuideInfo;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  menuGuide,
}) => {
  const [showGuide, setShowGuide] = useState(false);

  return (
    <header className="flex flex-col gap-3 pb-3 border-b border-[#E3E6F0]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#A8861A]">
            {eyebrow}
          </div>
          <h1 className="text-[26px] font-extrabold text-[#061B3A] leading-tight mt-1">
            {title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {menuGuide && (
            <button
              type="button"
              onClick={() => setShowGuide((v) => !v)}
              aria-expanded={showGuide}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all cursor-pointer border ${
                showGuide
                  ? 'bg-[#1D4ED8] text-white border-[#38BDF8]'
                  : 'bg-[#EEF4FF] text-[#061B3A] border-[#93C5FD] hover:bg-[#DBEAFE]'
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              <span>Panduan Menu</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  showGuide ? 'rotate-180' : ''
                }`}
              />
            </button>
          )}

          <span className="inline-flex items-center rounded-full bg-[#061B3A] border border-[#38BDF8]/40 px-3.5 py-1.5 text-[12px] font-semibold text-[#FDE047] shrink-0">
            Prototipe · data contoh
          </span>
        </div>
      </div>

      {menuGuide && showGuide && (
        <div className="gradient-card rounded-[14px] px-5 py-4 animate-panel-enter">
          <div className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#FDE047]">
            Informasi Komprehensif Menu
          </div>
          <p className="text-[13.5px] text-white font-medium mt-1 leading-relaxed">
            {menuGuide.ringkas}
          </p>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-[10px] border border-[#38BDF8]/30 bg-[#04142E]/75 px-3.5 py-2.5">
              <div className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#7DD3FC]">
                Tujuan Pengawasan
              </div>
              <div className="text-[12.5px] text-[#E2EEFF] mt-1 leading-relaxed">
                {menuGuide.tujuan}
              </div>
            </div>
            <div className="rounded-[10px] border border-[#38BDF8]/30 bg-[#04142E]/75 px-3.5 py-2.5">
              <div className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#FDE047]">
                Aturan Kunci
              </div>
              <div className="text-[12.5px] text-[#E2EEFF] mt-1 leading-relaxed">
                {menuGuide.aturanKunci}
              </div>
            </div>
            <div className="rounded-[10px] border border-[#38BDF8]/30 bg-[#04142E]/75 px-3.5 py-2.5">
              <div className="text-[11.5px] font-bold uppercase tracking-[0.04em] text-[#4ADE80]">
                Aksi Interaktif
              </div>
              <div className="text-[12.5px] text-[#E2EEFF] mt-1 leading-relaxed">
                {menuGuide.caraPakai}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

interface StatusChipProps {
  status: StatusRekonsiliasi;
  label?: string;
}

export const StatusChip: React.FC<StatusChipProps> = ({ status, label }) => {
  const display = label || status;

  let classes = 'bg-[#052E16]/95 text-[#4ADE80] border border-[#4ADE80]/45';
  if (status === 'Ditahan') {
    classes = 'bg-[#451A03]/95 text-[#FDE047] border border-[#FACC15]/50';
  } else if (status === 'Tidak cocok') {
    classes = 'bg-[#450A0A]/95 text-[#FCA5A5] border border-[#F87171]/50';
  }

  return (
    <span
      className={`inline-flex items-center rounded-full px-[10px] py-[4px] text-[12px] font-semibold whitespace-nowrap ${classes}`}
    >
      {display}
    </span>
  );
};

export const AiBadge: React.FC = () => {
  return (
    <span className="inline-flex items-center rounded-full bg-[#04142E] border border-[#FACC15]/55 px-2.5 py-0.5 text-[11px] font-bold tracking-[0.04em] text-[#FDE047]">
      AI
    </span>
  );
};
