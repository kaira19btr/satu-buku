import React from 'react';
import { StatusRekonsiliasi } from '../types';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ eyebrow, title }) => {
  return (
    <header className="flex flex-wrap items-start justify-between gap-3 pb-1 border-b border-[#E3E6F0]">
      <div>
        <div className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#A8861A]">
          {eyebrow}
        </div>
        <h1 className="text-[26px] font-extrabold text-[#061B3A] leading-tight mt-1">
          {title}
        </h1>
      </div>
      <span className="inline-flex items-center rounded-full bg-[#061B3A] border border-[#38BDF8]/40 px-3.5 py-1.5 text-[12px] font-semibold text-[#FDE047] shrink-0">
        Prototipe · data contoh
      </span>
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
