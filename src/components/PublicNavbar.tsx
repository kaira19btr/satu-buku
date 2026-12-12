import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SatuBukuLogo } from './SatuBukuLogo';

interface PublicNavbarProps {
  currentHash: string;
  onNavigateHash: (hash: string) => void;
}

export function PublicNavbar({ currentHash, onNavigateHash }: PublicNavbarProps) {
  const { isDark, toggleTheme } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navClick = (hash: string, anchorId?: string) => {
    setMobileOpen(false);
    onNavigateHash(hash);
    if (anchorId) {
      window.setTimeout(() => {
        const el = document.getElementById(anchorId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  };

  const isHome = currentHash === '#/' || currentHash === '' || currentHash === '#';
  const isStatus = currentHash.startsWith('#/status');
  const isReferensi = currentHash.startsWith('#/referensi');

  return (
    <header className="sticky top-0 z-30 bg-white/90 dark:bg-[#04142E]/90 backdrop-blur-md border-b border-blue-100 dark:border-blue-900/60">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Futuristic Animated Logo */}
        <SatuBukuLogo
          size="sm"
          showWordmark
          onClick={() => navClick('#/')}
        />

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav aria-label="Navigasi publik" className="hidden md:flex items-center gap-6 h-full">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navClick('#/');
            }}
            className={`h-full inline-flex items-center text-sm font-semibold border-b-2 whitespace-nowrap shrink-0 transition-colors ${
              isHome
                ? 'border-[#FACC15] text-[#1D4ED8] dark:text-[#FACC15]'
                : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-[#FACC15]'
            }`}
          >
            Beranda
          </a>
          <a
            href="#/#konsep"
            onClick={(e) => {
              e.preventDefault();
              navClick('#/', 'konsep');
            }}
            className="h-full inline-flex items-center text-sm font-semibold border-b-2 border-transparent text-slate-600 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-[#FACC15] whitespace-nowrap shrink-0 transition-colors"
          >
            Konsep
          </a>
          <a
            href="#/status"
            onClick={(e) => {
              e.preventDefault();
              navClick('#/status');
            }}
            className={`h-full inline-flex items-center text-sm font-semibold border-b-2 whitespace-nowrap shrink-0 transition-colors ${
              isStatus
                ? 'border-[#FACC15] text-[#1D4ED8] dark:text-[#FACC15]'
                : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-[#FACC15]'
            }`}
          >
            Cek Status Gerai
          </a>
          <a
            href="#/referensi"
            onClick={(e) => {
              e.preventDefault();
              navClick('#/referensi');
            }}
            className={`h-full inline-flex items-center text-sm font-semibold border-b-2 whitespace-nowrap shrink-0 transition-colors ${
              isReferensi
                ? 'border-[#FACC15] text-[#1D4ED8] dark:text-[#FACC15]'
                : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-[#1D4ED8] dark:hover:text-[#FACC15]'
            }`}
          >
            Referensi
          </a>
        </nav>

        {/* Zone 3: Primary Action + Theme */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Ubah mode terang atau gelap"
            className="w-9 h-9 inline-flex items-center justify-center rounded-xl border border-blue-200 dark:border-blue-800 bg-white dark:bg-[#0B2A4A] text-[#0B2A4A] dark:text-[#FACC15] hover:bg-blue-50 dark:hover:bg-blue-900 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="#/masuk"
            onClick={(e) => {
              e.preventDefault();
              navClick('#/masuk');
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-semibold shadow-sm border border-[#FACC15]/40 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
          >
            Masuk Portal Demo
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="md:hidden w-9 h-9 inline-flex items-center justify-center rounded-xl border border-blue-200 dark:border-blue-800 bg-white dark:bg-[#0B2A4A] text-[#0B2A4A] dark:text-slate-200 cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navigasi publik mobile"
          className="md:hidden border-t border-blue-100 dark:border-blue-900 bg-white dark:bg-[#04142E] px-4 py-3 flex flex-col gap-1.5"
        >
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navClick('#/');
            }}
            className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-900/50"
          >
            Beranda
          </a>
          <a
            href="#/#konsep"
            onClick={(e) => {
              e.preventDefault();
              navClick('#/', 'konsep');
            }}
            className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-900/50"
          >
            Konsep
          </a>
          <a
            href="#/status"
            onClick={(e) => {
              e.preventDefault();
              navClick('#/status');
            }}
            className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-900/50"
          >
            Cek Status Gerai
          </a>
          <a
            href="#/referensi"
            onClick={(e) => {
              e.preventDefault();
              navClick('#/referensi');
            }}
            className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-900/50"
          >
            Referensi
          </a>
          <a
            href="#/masuk"
            onClick={(e) => {
              e.preventDefault();
              navClick('#/masuk');
            }}
            className="mt-1 px-4 py-2.5 rounded-xl bg-[#FACC15] text-[#061B3A] text-sm font-bold text-center"
          >
            Masuk Portal Demo
          </a>
        </nav>
      )}
    </header>
  );
}
