export function PublicFooter() {
  return (
    <footer className="bg-[#04142E] text-blue-100 border-t border-blue-900/80 py-7 mt-auto">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <p className="text-xs text-blue-200">
          Dibuat untuk <span className="text-[#FACC15] font-semibold">INESCO ACC OF UMP 2026</span>, HMPS Akuntansi S1 FEB UMP
        </p>
        <p className="text-xs font-medium text-blue-200">
          Prototipe gagasan, bukan sistem resmi pemerintah
        </p>
      </div>
    </footer>
  );
}
