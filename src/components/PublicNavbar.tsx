import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SatuBukuLogo } from './SatuBukuLogo';
import { GradientButton } from './ui/gradient-button';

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
    <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#04142E]/95 backdrop-blur-md border-b border-slate-200 dark:border-blue-800/60">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Futuristic Animated Logo */}
        <SatuBukuLogo
          size="sm"
          showWordmark
          darkSurface={isDark}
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
                ? 'border-[#1D4ED8] text-[#1D4ED8] dark:border-[#FACC15] dark:text-[#FACC15]'
                : 'border-transparent text-slate-700 hover:text-[#1D4ED8] dark:text-blue-100 dark:hover:text-[#FACC15]'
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
            className="h-full inline-flex items-center text-sm font-semibold border-b-2 border-transparent text-slate-700 hover:text-[#1D4ED8] dark:text-blue-100 dark:hover:text-[#FACC15] whitespace-nowrap shrink-0 transition-colors"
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
                ? 'border-[#1D4ED8] text-[#1D4ED8] dark:border-[#FACC15] dark:text-[#FACC15]'
                : 'border-transparent text-slate-700 hover:text-[#1D4ED8] dark:text-blue-100 dark:hover:text-[#FACC15]'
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
                ? 'border-[#1D4ED8] text-[#1D4ED8] dark:border-[#FACC15] dark:text-[#FACC15]'
                : 'border-transparent text-slate-700 hover:text-[#1D4ED8] dark:text-blue-100 dark:hover:text-[#FACC15]'
            }`}
          >
            Referensi
          </a>
        </nav>

        {/* Zone 3: Primary Action + Theme */}
        <div className="flex items-center gap-2.5 shrink-0">
          <GradientButton
            type="button"
            variant="secondary"
            size="icon"
            onClick={toggleTheme}
            aria-label="Ubah mode terang atau gelap"
          >
            {isDark ? <Sun className="w-4 h-4 text-[#FACC15]" /> : <Moon className="w-4 h-4 text-[#7DD3FC]" />}
          </GradientButton>

          <GradientButton
            asChild
            variant="variant"
            size="sm"
            className="hidden sm:inline-flex"
          >
            <a
              href="#/masuk"
              onClick={(e) => {
                e.preventDefault();
                navClick('#/masuk');
              }}
            >
              Masuk Portal Demo
            </a>
          </GradientButton>

          <GradientButton
            type="button"
            variant="secondary"
            size="icon"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="md:hidden"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </GradientButton>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navigasi publik mobile"
          className="md:hidden border-t border-slate-200 dark:border-blue-800/60 bg-white dark:bg-[#04142E] px-4 py-3 flex flex-col gap-1.5"
        >
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navClick('#/');
            }}
            className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-blue-100 dark:hover:bg-blue-900/50"
          >
            Beranda
          </a>
          <a
            href="#/#konsep"
            onClick={(e) => {
              e.preventDefault();
              navClick('#/', 'konsep');
            }}
            className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-blue-100 dark:hover:bg-blue-900/50"
          >
            Konsep
          </a>
          <a
            href="#/status"
            onClick={(e) => {
              e.preventDefault();
              navClick('#/status');
            }}
            className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-blue-100 dark:hover:bg-blue-900/50"
          >
            Cek Status Gerai
          </a>
          <a
            href="#/referensi"
            onClick={(e) => {
              e.preventDefault();
              navClick('#/referensi');
            }}
            className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-blue-100 dark:hover:bg-blue-900/50"
          >
            Referensi
          </a>
          <GradientButton
            asChild
            variant="variant"
            size="md"
            className="mt-1 w-full"
          >
            <a
              href="#/masuk"
              onClick={(e) => {
                e.preventDefault();
                navClick('#/masuk');
              }}
            >
              Masuk Portal Demo
            </a>
          </GradientButton>
        </nav>
      )}
    </header>
  );
}
