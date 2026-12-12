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
        className={`inline-flex items-center gap-1.5 rounded-full font-semibold border border-[#2E9E5B]/40 bg-[#2E9E5B]/15 text-[#1F7A43] dark:text-[#6EE79D] whitespace-nowrap ${padding}`}
      >
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-[#2E9E5B]" aria-hidden="true" />
        <span>Cocok</span>
      </span>
    );
  }

  if (status === 'Ditahan') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full font-semibold border border-[#E0A800]/50 bg-[#E0A800]/15 text-[#8A6500] dark:text-[#FCD34D] whitespace-nowrap ${padding}`}
      >
        <PauseCircle className="w-3.5 h-3.5 shrink-0 text-[#E0A800]" aria-hidden="true" />
        <span>Ditahan</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold border border-[#D64545]/40 bg-[#D64545]/15 text-[#B12A2E] dark:text-[#FCA5A5] whitespace-nowrap ${padding}`}
    >
      <XCircle className="w-3.5 h-3.5 shrink-0 text-[#D64545]" aria-hidden="true" />
      <span>Tidak cocok</span>
    </span>
  );
}

export function IllustrativeBadge({ label = 'Data ilustratif' }: { label?: string }) {
  return (
    <span
      role="status"
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 text-xs font-semibold whitespace-nowrap"
    >
      <Info className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />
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
    slate: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700',
    indigo: 'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
    teal: 'bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800',
    sky: 'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800',
    violet: 'bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800',
    fuchsia: 'bg-fuchsia-50 dark:bg-fuchsia-950/60 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-200 dark:border-fuchsia-800',
    blue: 'bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800',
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
