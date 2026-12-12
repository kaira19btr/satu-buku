import React from 'react';
import {
  BookOpen,
  CheckSquare,
  ClipboardCheck,
  Globe,
  Home,
  LayoutDashboard,
  Store,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SatuBukuLogo } from './SatuBukuLogo';

export type ActiveRoute =
  | 'beranda'
  | 'dasbor'
  | 'gerai'
  | 'jurnal'
  | 'pencocokan'
  | 'antrean'
  | 'publik';

interface LayoutProps {
  activeRoute: ActiveRoute;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ activeRoute, children }) => {
  const { activeGeraiId } = useApp();

  const menuItems: {
    key: ActiveRoute;
    label: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      key: 'beranda',
      label: 'Beranda',
      href: '#/beranda',
      icon: Home,
    },
    {
      key: 'dasbor',
      label: 'Dasbor',
      href: '#/dasbor',
      icon: LayoutDashboard,
    },
    {
      key: 'gerai',
      label: 'Detail Gerai',
      href: `#/gerai/${activeGeraiId}`,
      icon: Store,
    },
    {
      key: 'jurnal',
      label: 'Jurnal & Laporan',
      href: `#/jurnal/${activeGeraiId}`,
      icon: BookOpen,
    },
    {
      key: 'pencocokan',
      label: 'Pencocokan',
      href: '#/pencocokan',
      icon: CheckSquare,
    },
    {
      key: 'antrean',
      label: 'Antrean Reviu',
      href: '#/antrean',
      icon: ClipboardCheck,
    },
    {
      key: 'publik',
      label: 'Portal Publik',
      href: '#/publik',
      icon: Globe,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white text-[#0B1C30]">
      <aside className="relative md:sticky md:top-0 md:h-screen overflow-hidden w-full md:w-[256px] shrink-0 bg-gradient-to-b from-[#030F26] via-[#07204D] to-[#0A2D6B] border-b md:border-b-0 md:border-r border-[#38BDF8]/25 flex flex-col">
        {/* Lapisan efek futuristik biru-emas tanpa warna putih */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 sidebar-futuristic-grid opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -left-12 w-52 h-52 rounded-full bg-[#1D4ED8]/35 blur-3xl animate-sidebar-aurora"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 -right-14 w-48 h-48 rounded-full bg-[#0284C7]/30 blur-3xl animate-sidebar-aurora-alt"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-[#38BDF8]/12 to-transparent sidebar-scan-beam"
        />

        <div className="relative z-10 flex-1 overflow-y-auto dark-sidebar-scroll px-4 py-6 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-6">
            <SatuBukuLogo
              onClick={() => {
                window.location.hash = '#/beranda';
              }}
            />

            <nav aria-label="Menu utama" className="flex flex-row md:flex-col flex-wrap gap-1.5">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeRoute === item.key;

                return (
                  <a
                    key={item.key}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={
                      isActive
                        ? 'sidebar-active-card h-[44px] rounded-[11px] px-3.5 flex items-center gap-3 border border-[#7DD3FC]/45 text-white text-[14px] font-bold transition-transform'
                        : 'h-[44px] rounded-[11px] px-3.5 flex items-center gap-3 text-[#BFDBFE] hover:bg-[#1D4ED8]/35 hover:text-white border border-transparent hover:border-[#38BDF8]/30 text-[14px] font-medium transition-colors'
                    }
                  >
                    <Icon
                      className={`w-[18px] h-[18px] shrink-0 stroke-[1.9] ${
                        isActive ? 'text-[#FDE047]' : 'text-[#7DD3FC]'
                      }`}
                    />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="rounded-[12px] border border-[#FACC15]/30 bg-[#061A3A]/90 px-3.5 py-3 shrink-0">
            <div className="text-[13px] font-bold text-[#FDE047]">
              Peran: Pemerintah Desa
            </div>
            <div className="text-[12px] text-[#BFDBFE] mt-1 leading-snug">
              Desa Sukamaju · Kab. Contoh, Jawa Tengah
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0 bg-white px-5 pt-6 pb-10 md:px-9 md:pt-7 md:pb-12">
        <div key={activeRoute} className="flex flex-col gap-[22px] animate-panel-enter">
          {children}
        </div>
      </main>
    </div>
  );
};
