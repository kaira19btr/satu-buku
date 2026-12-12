import { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import { PublicFooter } from './components/PublicFooter';
import { PublicNavbar } from './components/PublicNavbar';
import { AppProvider, useApp } from './context/AppContext';
import { MODULES_META, canAccessModule, getRequiredRoleHint } from './data/seed';
import { Mod00RingkasanAlur } from './pages/app/Mod00RingkasanAlur';
import { Mod01PedomanPengakuan } from './pages/app/Mod01PedomanPengakuan';
import { Mod02RekonsiliasiTigaBuku } from './pages/app/Mod02RekonsiliasiTigaBuku';
import { Mod03CocokDuluBaruPotong } from './pages/app/Mod03CocokDuluBaruPotong';
import { Mod04KontrakBuktiOperasi } from './pages/app/Mod04KontrakBuktiOperasi';
import { Mod05AntreanReviu } from './pages/app/Mod05AntreanReviu';
import { Mod06InputVerifikasi } from './pages/app/Mod06InputVerifikasi';
import { Mod07Monev } from './pages/app/Mod07Monev';
import { Mod08Pengaduan } from './pages/app/Mod08Pengaduan';
import { Mod09AntreanPersetujuan } from './pages/app/Mod09AntreanPersetujuan';
import { Mod10PeranPenanggungJawab } from './pages/app/Mod10PeranPenanggungJawab';
import { Mod11PrivasiTataKelola } from './pages/app/Mod11PrivasiTataKelola';
import { BerandaPublicPage } from './pages/public/BerandaPublicPage';
import { CekStatusPublicPage } from './pages/public/CekStatusPublicPage';
import { MasukPage } from './pages/public/MasukPage';
import { ReferensiPublicPage } from './pages/public/ReferensiPublicPage';
import { ModuleId } from './types';

function normalizeHash(raw: string): string {
  if (!raw || raw === '#' || raw === '#/') return '#/';
  return raw;
}

function parseAppModuleId(hash: string): ModuleId | null {
  if (!hash.startsWith('#/app')) return null;
  const part = hash.replace(/^#\/app\/?/, '').split(/[?#]/)[0];
  const matched = MODULES_META.find((m) => m.id === part);
  return matched ? matched.id : '00';
}

function AppRouter() {
  const {
    isAuthenticated,
    currentRole,
    activeModule,
    setActiveModule,
    showToast,
  } = useApp();

  const [currentHash, setCurrentHash] = useState<string>(() => {
    const raw = normalizeHash(window.location.hash);
    if (raw.startsWith('#/status') || raw.startsWith('#/referensi')) {
      return raw;
    }
    if (raw !== '#/') {
      window.history.replaceState(null, '', '#/');
    }
    return '#/';
  });

  const navigateHash = (targetHash: string) => {
    const normalized = normalizeHash(targetHash);
    if (window.location.hash !== normalized) {
      window.location.hash = normalized;
    }
    setCurrentHash(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onHashChange = () => {
      setCurrentHash(normalizeHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const appModuleFromHash = parseAppModuleId(currentHash);

  // Guard: #/app/* requires authentication & role permission
  useEffect(() => {
    if (appModuleFromHash) {
      if (!isAuthenticated) {
        navigateHash('#/');
        return;
      }
      if (!canAccessModule(currentRole, appModuleFromHash)) {
        showToast(getRequiredRoleHint(appModuleFromHash));
        setActiveModule('00');
        navigateHash('#/app/00');
        return;
      }
      if (activeModule !== appModuleFromHash) {
        setActiveModule(appModuleFromHash);
      }
    }
  }, [
    appModuleFromHash,
    isAuthenticated,
    currentRole,
    activeModule,
    setActiveModule,
    showToast,
  ]);

  const handleSelectModule = (id: ModuleId) => {
    setActiveModule(id);
    navigateHash(`#/app/${id}`);
  };

  // Render Dashboard Shell when inside #/app/* and authenticated
  if (appModuleFromHash && isAuthenticated) {
    const safeMod: ModuleId = canAccessModule(currentRole, appModuleFromHash)
      ? appModuleFromHash
      : '00';

    const renderModule = () => {
      switch (safeMod) {
        case '00':
          return <Mod00RingkasanAlur onSelectModule={handleSelectModule} />;
        case '01':
          return <Mod01PedomanPengakuan />;
        case '02':
          return <Mod02RekonsiliasiTigaBuku />;
        case '03':
          return <Mod03CocokDuluBaruPotong />;
        case '04':
          return <Mod04KontrakBuktiOperasi />;
        case '05':
          return <Mod05AntreanReviu />;
        case '06':
          return <Mod06InputVerifikasi />;
        case '07':
          return <Mod07Monev />;
        case '08':
          return <Mod08Pengaduan />;
        case '09':
          return <Mod09AntreanPersetujuan />;
        case '10':
          return <Mod10PeranPenanggungJawab />;
        case '11':
          return <Mod11PrivasiTataKelola />;
        default:
          return <Mod00RingkasanAlur onSelectModule={handleSelectModule} />;
      }
    };

    return (
      <AppShell
        activeModule={safeMod}
        onSelectModule={handleSelectModule}
        onGoPublicHome={() => navigateHash('#/')}
      >
        {renderModule()}
      </AppShell>
    );
  }

  // Public Portal Routes
  const renderPublicPage = () => {
    if (currentHash.startsWith('#/status')) {
      return <CekStatusPublicPage />;
    }
    if (currentHash.startsWith('#/referensi')) {
      return <ReferensiPublicPage />;
    }
    if (currentHash.startsWith('#/masuk')) {
      return <MasukPage onEnteredApp={() => handleSelectModule('00')} />;
    }
    return <BerandaPublicPage onNavigateHash={navigateHash} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#020B1A] text-[#0B1C30] dark:text-[#E2EEFF]">
      <PublicNavbar currentHash={currentHash} onNavigateHash={navigateHash} />
      <main className="flex-1 flex flex-col">{renderPublicPage()}</main>
      <PublicFooter />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
