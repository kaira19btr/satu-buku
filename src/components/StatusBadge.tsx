import { CheckCircle2, Info, PauseCircle, XCircle } from 'lucide-react';
import { DecisionStatus, StageColor } from '../types';

export function StatusBadge({
  status,
  size = 'md',
}: {
  status: DecisionStatus;
  size?: 'sm' | 'md';
}) {
  const padding = size === 'sm' ? 'px-2.5 py-0.5 text-xs' : 'px-3 py-1 text-xs';

  if (status === 'Cocok') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full font-semibold border border-[#2E9E5B]/55 bg-[#2E9E5B]/20 text-[#6EE79D] whitespace-nowrap ${padding}`}
      >
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-[#4ADE80]" aria-hidden="true" />
        <span>Cocok</span>
      </span>
    );
  }

  if (status === 'Ditahan') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full font-semibold border border-[#E0A800]/60 bg-[#E0A800]/20 text-[#FDE047] whitespace-nowrap ${padding}`}
      >
        <PauseCircle className="w-3.5 h-3.5 shrink-0 text-[#FACC15]" aria-hidden="true" />
        <span>Ditahan</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold border border-[#D64545]/55 bg-[#D64545]/20 text-[#FCA5A5] whitespace-nowrap ${padding}`}
    >
      <XCircle className="w-3.5 h-3.5 shrink-0 text-[#F87171]" aria-hidden="true" />
      <span>Tidak cocok</span>
    </span>
  );
}

export function IllustrativeBadge({ label = 'Data ilustratif' }: { label?: string }) {
  return (
    <span
      role="status"
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-[#0B2A4A] to-[#1E3A8A] border border-[#FACC15]/70 text-[#FDE047] text-xs font-semibold whitespace-nowrap shadow-xs"
    >
      <Info className="w-3.5 h-3.5 text-[#FACC15] shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

export function StageBadge({
  label,
  color,
  variant = 'dark',
}: {
  label: string;
  color: StageColor;
  variant?: 'dark' | 'light';
}) {
  const darkClasses: Record<StageColor, string> = {
    slate: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
    indigo: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    teal: 'bg-teal-500/20 text-teal-300 border-teal-500/30',
    sky: 'bg-sky-500/20 text-sky-300 border-sky-500/30',
    violet: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
    fuchsia: 'bg-fuchsia-500/20 text-fuchsia-300 border-fuchsia-500/30',
    blue: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  };

  const lightClasses: Record<StageColor, string> = {
    slate: 'bg-slate-500/25 text-slate-200 border-slate-400/40',
    indigo: 'bg-indigo-500/25 text-indigo-200 border-indigo-400/40',
    teal: 'bg-teal-500/25 text-teal-200 border-teal-400/40',
    sky: 'bg-sky-500/25 text-sky-200 border-sky-400/40',
    violet: 'bg-violet-500/25 text-violet-200 border-violet-400/40',
    fuchsia: 'bg-fuchsia-500/25 text-fuchsia-200 border-fuchsia-400/40',
    blue: 'bg-blue-500/25 text-blue-200 border-blue-400/40',
  };

  const cls = variant === 'dark' ? darkClasses[color] : lightClasses[color];

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold border whitespace-nowrap ${cls}`}
    >
      {label}
    </span>
  );
}
