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
    <div className="relative h-full w-[288px] bg-gradient-to-b from-[#051324] via-[#09223E] to-[#061D2C] text-[#CBD8E8] border-r border-[#163A5E] flex flex-col overflow-hidden select-none">
      {/* Dua blob blur samar sebagai hiasan */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 w-56 h-56 rounded-full bg-teal-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -right-16 w-60 h-60 rounded-full bg-blue-500/15 blur-3xl"
      />

      {/* Brand Header */}
      <div className="relative z-10 px-4 py-3.5 border-b border-[#163A5E] bg-[#04101E]/60 flex items-center justify-between">
        <SatuBukuLogo size="sm" showWordmark darkSurface />
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(false)}
          aria-label="Tutup sidebar"
          className="lg:hidden p-1.5 rounded-lg text-[#9AB3CC] hover:bg-[#103254] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation Groups */}
      <nav
        aria-label="Navigasi modul aplikasi"
        className="relative z-10 flex-1 overflow-y-auto dark-sidebar-scroll px-3 py-4 space-y-5"
      >
        {/* Grup 1 */}
        <div>
          <div className="px-2.5 mb-2.5">
            <p className="text-[10px] font-bold tracking-wider uppercase text-teal-300">
              ALUR REKONSILIASI SATU-BUKU
            </p>
            <p className="text-[11px] text-[#7D98B5]">Dari Gerai Rampung hingga Pemotongan</p>
          </div>
          <ul className="space-y-1">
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
                    className={`w-full text-left px-3 py-2.5 rounded-xl flex items-start justify-between gap-2 transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-gradient-to-r from-[#133E7C] to-[#174A8B] text-[#E2EEFF] border-[#38BDF8]/40 shadow-sm'
                        : allowed
                          ? 'border-transparent hover:bg-[#0D2C4D] text-[#CBD8E8]'
                          : 'border-transparent opacity-50 hover:bg-[#0A223D] text-[#7D98B5]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`font-mono text-[10px] mt-0.5 shrink-0 ${
                          isActive ? 'text-[#FACC15] font-bold' : 'text-[#7D98B5]'
                        }`}
                      >
                        {mod.id}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold leading-snug truncate">{mod.label}</p>
                        <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                          <span className="text-[10px] text-[#8FA8C4]">{mod.sublabel}</span>
                          <StageBadge label={mod.stageLabel} color={mod.stageColor} variant="dark" />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 mt-0.5">
                      {count > 0 && (
                        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#123A61] text-[#7DD3FC] border border-[#24598A]">
                          {count}
                        </span>
                      )}
                      {!allowed && <Lock className="w-3.5 h-3.5 text-[#7D98B5]" aria-hidden="true" />}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Grup 2 */}
        <div className="pt-2 border-t border-[#143352]">
          <div className="px-2.5 mb-2.5 flex items-start justify-between gap-2">
            <div>
              <p className="text-[10px] font-bold tracking-wider uppercase text-sky-300">
                GOVERNANCE &amp; DATA ENGINE
              </p>
              <p className="text-[11px] text-[#7D98B5]">Fondasi Lintas-Pilar</p>
            </div>
            <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#0E2F52] text-[#7DD3FC] border border-[#1F4E7A] shrink-0">
              Engine
            </span>
          </div>
          <ul className="space-y-1">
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
                    className={`w-full text-left px-3 py-2.5 rounded-xl flex items-start justify-between gap-2 transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-gradient-to-r from-[#133E7C] to-[#174A8B] text-[#E2EEFF] border-[#38BDF8]/40 shadow-sm'
                        : allowed
                          ? 'border-transparent hover:bg-[#0D2C4D] text-[#CBD8E8]'
                          : 'border-transparent opacity-50 hover:bg-[#0A223D] text-[#7D98B5]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span
                        className={`font-mono text-[10px] mt-0.5 shrink-0 ${
                          isActive ? 'text-[#FACC15] font-bold' : 'text-[#7D98B5]'
                        }`}
                      >
                        {mod.id}
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold leading-snug truncate">{mod.label}</p>
                        <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                          <span className="text-[10px] text-[#8FA8C4]">{mod.sublabel}</span>
                          <StageBadge label={mod.stageLabel} color={mod.stageColor} variant="dark" />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0 mt-0.5">
                      {count > 0 && (
                        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#123A61] text-[#7DD3FC] border border-[#24598A]">
                          {count}
                        </span>
                      )}
                      {!allowed && <Lock className="w-3.5 h-3.5 text-[#7D98B5]" aria-hidden="true" />}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Bottom: Simulasi Peran Aktif + Profil + Keluar */}
      <div className="relative z-10 p-3.5 border-t border-[#163A5E] bg-[#04101E]/90 flex flex-col gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7D98B5] mb-1.5">
            Simulasi Peran Aktif
          </p>
          <div className="grid grid-cols-5 gap-1 p-1 rounded-xl bg-[#092038] border border-[#163A5E]">
            {ROLE_TABS.map((r) => {
              const active = currentRole === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => switchRole(r)}
                  title={ROLE_PROFILES[r].label}
                  className={`py-1.5 px-1 rounded-lg text-[10px] font-semibold text-center truncate cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#1D4ED8] text-[#FACC15] shadow-sm'
                      : 'text-[#9AB3CC] hover:bg-[#103254]'
                  }`}
                >
                  {ROLE_PROFILES[r].shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl bg-[#092038] border border-[#163A5E] p-2.5 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#E2EEFF] truncate">
              {maskPersonName(currentProfile.nama, maskNames)}
            </p>
            <p className="text-[10px] text-[#7DD3FC] truncate">{currentProfile.label}</p>
            <p className="text-[10px] text-[#7D98B5] truncate">{currentProfile.instansi}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Keluar ke Beranda Publik"
            aria-label="Keluar"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#103254] hover:bg-[#17426E] border border-[#24598A] text-xs font-medium text-[#E2EEFF] shrink-0 cursor-pointer transition-colors"
          >
            <LogOut className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
            <span>Keluar</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#F8FAFC] dark:bg-slate-950 text-[#0B1C30] dark:text-slate-100">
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
        <header className="sticky top-0 z-30 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div className="px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Buka menu sidebar"
                className="lg:hidden w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center cursor-pointer"
              >
                <Menu className="w-4 h-4" />
              </button>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-bold text-[#0B1C30] dark:text-white truncate">
                  <span className="font-mono text-[#0E9F8E]">Modul {currentMeta.id}</span> ·{' '}
                  {currentMeta.label}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Search Palette Trigger */}
              <button
                type="button"
                onClick={() => setSearchPaletteOpen(true)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs text-slate-500 dark:text-slate-300 hover:border-slate-300 cursor-pointer"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Cari modul / aset…</span>
                <kbd className="hidden md:inline font-mono text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                  Ctrl K
                </kbd>
              </button>

              {/* Mode simulasi (pulsing dot per user spec, no latency claim) */}
              <div className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
                <span>Mode simulasi</span>
              </div>

              {/* Beranda Publik */}
              <button
                type="button"
                onClick={onGoPublicHome}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
              >
                <Home className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Beranda Publik</span>
              </button>

              {/* Jejak Audit */}
              <button
                type="button"
                onClick={() => setAuditModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0B2A4A] dark:bg-blue-600 text-white text-xs font-semibold hover:opacity-95 cursor-pointer whitespace-nowrap"
              >
                <History className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Jejak Audit</span>
              </button>

              {/* Notifikasi */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotifOpen((p) => !p)}
                  aria-label="Notifikasi sistem"
                  aria-expanded={notifOpen}
                  className="relative w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <Bell className="w-4 h-4" />
                  {unreadNotifCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#D64545] text-white font-mono text-[10px] flex items-center justify-center">
                      {unreadNotifCount}
                    </span>
                  )}
                </button>

                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl p-3 z-40">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                      <span className="text-xs font-bold text-[#0B1C30] dark:text-white">
                        Notifikasi Sistem
                      </span>
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        className="text-[11px] font-semibold text-[#0E9F8E] hover:underline cursor-pointer"
                      >
                        Tandai dibaca
                      </button>
                    </div>
                    <ul className="divide-y divide-slate-100 dark:divide-slate-800 max-h-72 overflow-y-auto">
                      {notifikasiList.map((n) => (
                        <li key={n.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setNotifOpen(false);
                              markAllNotificationsRead();
                              handleModuleClick(n.targetModule);
                            }}
                            className="w-full text-left py-2.5 px-1.5 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg cursor-pointer"
                          >
                            <p className="text-xs font-semibold text-[#0B1C30] dark:text-white">
                              {n.judul}
                            </p>
                            <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                              {n.deskripsi}
                            </p>
                            <p className="text-[10px] text-slate-400 mt-1">{n.waktu} · Ilustratif</p>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Theme Toggle */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label="Ubah mode terang atau gelap"
                className="w-9 h-9 rounded-xl border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1360px] w-full mx-auto">{children}</main>

        {/* App Footer */}
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-4 text-xs text-slate-500 dark:text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Prototipe gagasan, bukan sistem resmi pemerintah</span>
          <span>SATU-BUKU KDMP · INESCO ACC OF UMP 2026</span>
        </footer>
      </div>

      {/* Overlays */}
      <SearchPalette onSelectModule={handleModuleClick} />
      <AuditModal />

      {/* Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-[#0B2A4A] text-white text-xs font-semibold shadow-lg border border-white/10"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
