import {
  Bell,
  History,
  Home,
  Lock,
  LogOut,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  MODULES_META,
  ROLE_PROFILES,
  canAccessModule,
  getRequiredRoleHint,
} from '../data/seed';
import { maskPersonName } from '../lib/scoring';
import { ModuleId, UserRole } from '../types';
import { AuditModal } from './AuditModal';
import { SatuBukuLogo } from './SatuBukuLogo';
import { SearchPalette } from './SearchPalette';
import { StageBadge } from './StatusBadge';
import { GradientButton } from './ui/gradient-button';

const ROLE_TABS: UserRole[] = [
  'pusat',
  'pemilik_aset',
  'verifikator',
  'pengawas',
  'pengelola_koperasi',
];

export function AppShell({
  activeModule,
  onSelectModule,
  onGoPublicHome,
  children,
}: {
  activeModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
  onGoPublicHome: () => void;
  children: React.ReactNode;
}) {
  const {
    currentRole,
    currentProfile,
    switchRole,
    logout,
    isDark,
    toggleTheme,
    maskNames,
    antreanUnggah,
    pengaduanList,
    draftList,
    notifikasiList,
    markAllNotificationsRead,
    setAuditModalOpen,
    setSearchPaletteOpen,
    toastMessage,
    showToast,
  } = useApp();

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const currentMeta = MODULES_META.find((m) => m.id === activeModule) ?? MODULES_META[0];
  const group1Modules = MODULES_META.filter((m) => m.group === 1);
  const group2Modules = MODULES_META.filter((m) => m.group === 2);

  const pendingUploadCount = antreanUnggah.filter(
    (a) => a.status === 'Menunggu sinkronisasi'
  ).length;
  const newPengaduanCount = pengaduanList.filter((p) => p.status === 'Baru').length;
  const pendingDraftCount = draftList.filter(
    (d) => d.status === 'Menunggu Persetujuan'
  ).length;
  const unreadNotifCount = notifikasiList.filter((n) => !n.dibaca).length;

  const getCountBadge = (id: ModuleId): number => {
    if (id === '06') return pendingUploadCount;
    if (id === '08') return newPengaduanCount;
    if (id === '09') return pendingDraftCount;
    return 0;
  };

  const handleModuleClick = (id: ModuleId) => {
    if (!canAccessModule(currentRole, id)) {
      showToast(getRequiredRoleHint(id));
      return;
    }
    setMobileSidebarOpen(false);
    onSelectModule(id);
  };

  const handleLogout = () => {
    logout();
    onGoPublicHome();
  };

  const sidebarContent = (
    <div className="relative h-full w-[288px] bg-gradient-to-b from-[#041842] via-[#0B337A] to-[#061D4D] text-[#DCEBFF] border-r border-[#38BDF8]/35 flex flex-col overflow-hidden select-none shadow-[4px_0_28px_rgba(13,45,94,0.38)]">
      {/* Futuristic Animated Cyber-Grid Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 sidebar-futuristic-grid opacity-75"
      />

      {/* Animated Energy Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 -left-14 w-64 h-64 rounded-full bg-[#2563EB]/40 blur-3xl animate-sidebar-aurora"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-20 w-56 h-56 rounded-full bg-[#06B6D4]/25 blur-3xl animate-sidebar-aurora-alt"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-10 w-60 h-60 rounded-full bg-[#1D4ED8]/35 blur-3xl animate-sidebar-aurora"
      />

      {/* Vertical Right-Edge Laser Scan Beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[2px] h-28 bg-gradient-to-b from-transparent via-[#38BDF8] to-[#FACC15] sidebar-scan-beam"
      />

      {/* Brand Header */}
      <div className="relative z-10 px-4 py-3.5 border-b border-[#38BDF8]/30 bg-gradient-to-r from-[#041438]/90 via-[#0A2B6B]/85 to-[#062052]/90 flex items-center justify-between">
        <SatuBukuLogo size="sm" showWordmark darkSurface />
        <GradientButton
          type="button"
          variant="sidebar"
          size="icon"
          onClick={() => setMobileSidebarOpen(false)}
          aria-label="Tutup sidebar"
          className="lg:hidden w-8 h-8 text-[#93C5FD]"
        >
          <X className="w-4 h-4" />
        </GradientButton>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#38BDF8]/80 to-[#FACC15]/70"
        />
      </div>

      {/* Navigation Groups */}
      <nav
        aria-label="Navigasi modul aplikasi"
        className="relative z-10 flex-1 overflow-y-auto dark-sidebar-scroll px-3 py-4 space-y-5"
      >
        {/* Grup 1 */}
        <div>
          <div className="px-2.5 mb-2.5">
            <p className="text-[10px] font-bold tracking-wider uppercase text-[#FACC15] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8] animate-pulse" aria-hidden="true" />
              <span>ALUR REKONSILIASI SATU-BUKU</span>
            </p>
            <p className="text-[11px] text-[#93C5FD]/85 mt-0.5">Dari Gerai Rampung hingga Pemotongan</p>
          </div>
          <ul className="space-y-1.5">
            {group1Modules.map((mod) => {
              const allowed = canAccessModule(currentRole, mod.id);
              const isActive = activeModule === mod.id;
              const count = getCountBadge(mod.id);
              const hint = getRequiredRoleHint(mod.id);

              return (
                <li key={mod.id}>
                  <button
                    type="button"
                    onClick={() => handleModuleClick(mod.id)}
                    title={!allowed ? hint : undefined}
                    className={`group w-full text-left px-3 py-2.5 rounded-xl flex items-start justify-between gap-2 transition-all duration-200 cursor-pointer border ${
                      isActive
                        ? 'sidebar-active-card text-[#E2EEFF] border-[#38BDF8]/70'
                        : allowed
                          ? 'border-transparent bg-[#062154]/45 hover:bg-gradient-to-r hover:from-[#123D8A]/90 hover:to-[#0C4E86]/80 hover:border-[#38BDF8]/45 hover:translate-x-0.5 text-[#DCEBFF]'
                          : 'border-transparent opacity-50 hover:bg-[#082252]/60 text-[#93C5FD]'
                    }`}
                  >
                    <div className="relative z-10 flex items-start gap-2.5 min-w-0">
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="w-1 self-stretch rounded-full bg-gradient-to-b from-[#FACC15] via-[#38BDF8] to-[#FACC15] shadow-[0_0_8px_rgba(250,204,21,0.8)] shrink-0"
                        />
                      )}
                      <span
                        className={`font-mono text-[10px] mt-0.5 shrink-0 px-1.5 py-0.5 rounded ${
                          isActive
                            ? 'bg-[#041438]/75 text-[#FACC15] font-bold border border-[#FACC15]/50'
                            : 'text-[#7DD3FC] group-hover:text-[#FACC15]'
                        }`}
                      >
                        {mod.id}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold leading-snug truncate">{mod.label}</p>
                        <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                          <span className={`text-[10px] ${isActive ? 'text-[#BAE6FD]' : 'text-[#93C5FD]/85'}`}>
                            {mod.sublabel}
                          </span>
                          <StageBadge label={mod.stageLabel} color={mod.stageColor} variant="dark" />
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 flex items-center gap-1 shrink-0 mt-0.5">
                      {count > 0 && (
                        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-gradient-to-r from-[#0E4A8A] to-[#0284C7] text-[#FEF08A] border border-[#38BDF8]/55 shadow-[0_0_8px_rgba(56,189,248,0.35)]">
                          {count}
                        </span>
                      )}
                      {!allowed && <Lock className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Grup 2 */}
        <div className="pt-3 border-t border-[#38BDF8]/25">
          <div className="px-2.5 mb-2.5 flex items-start justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold tracking-wider uppercase text-[#7DD3FC] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FACC15] shadow-[0_0_8px_#FACC15] animate-pulse" aria-hidden="true" />
                <span>GOVERNANCE &amp; DATA ENGINE</span>
              </p>
              <p className="text-[11px] text-[#93C5FD]/85 mt-0.5">Fondasi Lintas-Pilar</p>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-gradient-to-r from-[#134296] to-[#0284C7] text-[#FEF08A] border border-[#38BDF8]/50 shrink-0 shadow-[0_0_10px_rgba(56,189,248,0.28)]">
              Engine
            </span>
          </div>
          <ul className="space-y-1.5">
            {group2Modules.map((mod) => {
              const allowed = canAccessModule(currentRole, mod.id);
              const isActive = activeModule === mod.id;
              const count = getCountBadge(mod.id);
              const hint = getRequiredRoleHint(mod.id);

              return (
                <li key={mod.id}>
                  <button
                    type="button"
                    onClick={() => handleModuleClick(mod.id)}
                    title={!allowed ? hint : undefined}
                    className={`group w-full text-left px-3 py-2.5 rounded-xl flex items-start justify-between gap-2 transition-all duration-200 cursor-pointer border ${
                      isActive
                        ? 'sidebar-active-card text-[#E2EEFF] border-[#38BDF8]/70'
                        : allowed
                          ? 'border-transparent bg-[#062154]/45 hover:bg-gradient-to-r hover:from-[#123D8A]/90 hover:to-[#0C4E86]/80 hover:border-[#38BDF8]/45 hover:translate-x-0.5 text-[#DCEBFF]'
                          : 'border-transparent opacity-50 hover:bg-[#082252]/60 text-[#93C5FD]'
                    }`}
                  >
                    <div className="relative z-10 flex items-start gap-2.5 min-w-0">
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="w-1 self-stretch rounded-full bg-gradient-to-b from-[#FACC15] via-[#38BDF8] to-[#FACC15] shadow-[0_0_8px_rgba(250,204,21,0.8)] shrink-0"
                        />
                      )}
                      <span
                        className={`font-mono text-[10px] mt-0.5 shrink-0 px-1.5 py-0.5 rounded ${
                          isActive
                            ? 'bg-[#041438]/75 text-[#FACC15] font-bold border border-[#FACC15]/50'
                            : 'text-[#7DD3FC] group-hover:text-[#FACC15]'
                        }`}
                      >
                        {mod.id}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold leading-snug truncate">{mod.label}</p>
                        <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                          <span className={`text-[10px] ${isActive ? 'text-[#BAE6FD]' : 'text-[#93C5FD]/85'}`}>
                            {mod.sublabel}
                          </span>
                          <StageBadge label={mod.stageLabel} color={mod.stageColor} variant="dark" />
                        </div>
                      </div>
                    </div>

                    <div className="relative z-10 flex items-center gap-1 shrink-0 mt-0.5">
                      {count > 0 && (
                        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-gradient-to-r from-[#0E4A8A] to-[#0284C7] text-[#FEF08A] border border-[#38BDF8]/55 shadow-[0_0_8px_rgba(56,189,248,0.35)]">
                          {count}
                        </span>
                      )}
                      {!allowed && <Lock className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Bottom: Simulasi Peran Aktif + Profil + Keluar */}
      <div className="relative z-10 p-3.5 border-t border-[#38BDF8]/30 bg-gradient-to-b from-[#061E4F]/95 to-[#041336] flex flex-col gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7DD3FC] mb-1.5">
            Simulasi Peran Aktif
          </p>
          <div className="grid grid-cols-5 gap-1 p-1 rounded-xl bg-[#051840]/90 border border-[#38BDF8]/30">
            {ROLE_TABS.map((r) => {
              const active = currentRole === r;
              return (
                <GradientButton
                  key={r}
                  type="button"
                  size="xs"
                  variant={active ? 'default' : 'sidebar'}
                  onClick={() => switchRole(r)}
                  title={ROLE_PROFILES[r].label}
                  className={`py-1.5 px-1 rounded-lg text-[10px] font-semibold justify-center truncate ${
                    active ? 'text-[#FACC15]' : 'text-[#93C5FD]'
                  }`}
                >
                  {ROLE_PROFILES[r].shortLabel}
                </GradientButton>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl bg-gradient-to-br from-[#0B2D6E] to-[#061A42] border border-[#38BDF8]/35 p-2.5 flex items-center justify-between gap-2 shadow-inner">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#E2EEFF] truncate">
              {maskPersonName(currentProfile.nama, maskNames)}
            </p>
            <p className="text-[10px] text-[#FACC15] font-medium truncate">{currentProfile.label}</p>
            <p className="text-[10px] text-[#93C5FD] truncate">{currentProfile.instansi}</p>
          </div>
          <GradientButton
            type="button"
            variant="sidebar"
            size="xs"
            onClick={handleLogout}
            title="Keluar ke Beranda Publik"
            aria-label="Keluar"
            className="shrink-0 text-[#E2EEFF]"
          >
            <LogOut className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
            <span>Keluar</span>
          </GradientButton>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-white dark:bg-[#020A17] text-[#0B1C30] dark:text-[#E2EEFF]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[288px] shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-50 h-full">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Backdrop-blur Topbar */}
        <header className="sticky top-0 z-30 bg-white/95 dark:bg-[#04142E]/92 backdrop-blur-md border-b border-slate-200 dark:border-blue-800/60">
          <div className="px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <GradientButton
                type="button"
                variant="secondary"
                size="icon"
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Buka menu sidebar"
                className="lg:hidden"
              >
                <Menu className="w-4 h-4" />
              </GradientButton>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-[#0B1C30] dark:text-[#E2EEFF] truncate">
                  <span className="font-mono text-[#1D4ED8] dark:text-[#FACC15]">Modul {currentMeta.id}</span> ·{' '}
                  {currentMeta.label}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Search Palette Trigger */}
              <GradientButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setSearchPaletteOpen(true)}
                className="py-1.5 px-3 font-medium"
              >
                <Search className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                <span className="hidden sm:inline">Cari modul / aset…</span>
                <kbd className="hidden md:inline font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#04142E]/85 border border-blue-400/35 text-[#FACC15]">
                  Ctrl K
                </kbd>
              </GradientButton>

              {/* Mode simulasi */}
              <div className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl gradient-card-teal text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                <span>Mode simulasi</span>
              </div>

              {/* Beranda Publik */}
              <GradientButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={onGoPublicHome}
                className="hidden sm:inline-flex py-1.5 px-3"
              >
                <Home className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
                <span>Beranda Publik</span>
              </GradientButton>

              {/* Jejak Audit */}
              <GradientButton
                type="button"
                variant="default"
                size="sm"
                onClick={() => setAuditModalOpen(true)}
                className="py-1.5 px-3"
              >
                <History className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
                <span className="hidden sm:inline">Jejak Audit</span>
              </GradientButton>

              {/* Notifikasi */}
              <div className="relative">
                <GradientButton
                  type="button"
                  variant="secondary"
                  size="icon"
                  onClick={() => setNotifOpen((p) => !p)}
                  aria-label="Notifikasi sistem"
                  aria-expanded={notifOpen}
                >
                  <Bell className="w-4 h-4 text-[#7DD3FC]" />
                  {unreadNotifCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D64545] text-[#FEF2F2] font-mono text-[10px] flex items-center justify-center">
                      {unreadNotifCount}
                    </span>
                  )}
                </GradientButton>

                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 gradient-card rounded-2xl shadow-2xl p-3 z-40">
                    <div className="flex items-center justify-between pb-2 border-b border-blue-400/20">
                      <span className="text-xs font-bold text-[#E2EEFF]">
                        Notifikasi Sistem
                      </span>
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="text-[11px] font-semibold text-[#FACC15] hover:underline cursor-pointer"
                      >
                        Tandai dibaca
                      </button>
                    </div>
                    <ul className="divide-y divide-blue-400/15 max-h-72 overflow-y-auto">
                      {notifikasiList.map((n) => (
                        <li key={n.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setNotifOpen(false);
                              markAllNotificationsRead();
                              handleModuleClick(n.targetModule);
                            }}
                            className="w-full text-left py-2.5 px-2 hover:bg-blue-900/40 rounded-lg cursor-pointer transition-colors"
                          >
                            <p className="text-xs font-semibold text-[#E2EEFF]">
                              {n.judul}
                            </p>
                            <p className="text-[11px] text-blue-100/85 mt-0.5">
                              {n.deskripsi}
                            </p>
                            <p className="text-[10px] text-sky-300/75 mt-1">{n.waktu} · Ilustratif</p>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Theme Toggle */}
              <GradientButton
                type="button"
                variant="secondary"
                size="icon"
                onClick={toggleTheme}
                aria-label="Ubah mode terang atau gelap"
              >
                {isDark ? <Sun className="w-4 h-4 text-[#FACC15]" /> : <Moon className="w-4 h-4 text-[#7DD3FC]" />}
              </GradientButton>
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1360px] w-full mx-auto">{children}</main>

        {/* App Footer */}
        <footer className="border-t border-slate-200 dark:border-blue-800/60 bg-white dark:bg-[#04142E] px-6 py-4 text-xs text-slate-600 dark:text-blue-200/85 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Prototipe gagasan, bukan sistem resmi pemerintah</span>
          <span className="text-[#0B2A4A] dark:text-[#FACC15] font-semibold">SATU-BUKU KDMP · INESCO ACC OF UMP 2026</span>
        </footer>
      </div>

      {/* Overlays */}
      <SearchPalette onSelectModule={handleModuleClick} />
      <AuditModal />

      {/* Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl gradient-card-gold text-[#FEF08A] text-xs font-semibold shadow-2xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
