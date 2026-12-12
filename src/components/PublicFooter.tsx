export function PublicFooter() {
  return (
    <footer className="bg-white dark:bg-[#04142E] text-slate-600 dark:text-blue-100 border-t border-slate-200 dark:border-blue-900/80 py-7 mt-auto">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <p className="text-xs text-slate-600 dark:text-blue-200">
          Dibuat untuk <span className="text-[#1D4ED8] dark:text-[#FACC15] font-semibold">INESCO ACC OF UMP 2026</span>, HMPS Akuntansi S1 FEB UMP
        </p>
        <p className="text-xs font-medium text-slate-600 dark:text-blue-200">
          Prototipe gagasan, bukan sistem resmi pemerintah
        </p>
      </div>
    </footer>
  );
}
