import React, { useEffect, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ActiveRoute, Layout } from './components/Layout';
import { BerandaPage } from './pages/BerandaPage';
import { DasborPage } from './pages/DasborPage';
import { DetailGeraiPage } from './pages/DetailGeraiPage';
import { JurnalLaporanPage } from './pages/JurnalLaporanPage';
import { PencocokanPage } from './pages/PencocokanPage';
import { AntreanReviuPage } from './pages/AntreanReviuPage';
import { PortalPublikPage } from './pages/PortalPublikPage';

interface ParsedRoute {
  route: ActiveRoute;
  geraiId?: string;
}

function parseHash(hash: string): ParsedRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned || cleaned === 'beranda') {
    return { route: 'beranda' };
  }

  const parts = cleaned.split('/').filter(Boolean);
  const head = parts[0]?.toLowerCase();

  if (head === 'dasbor') {
    return { route: 'dasbor' };
  }
  if (head === 'gerai') {
    return { route: 'gerai', geraiId: parts[1] };
  }
  if (head === 'jurnal') {
    return { route: 'jurnal', geraiId: parts[1] };
  }
  if (head === 'pencocokan') {
    return { route: 'pencocokan' };
  }
  if (head === 'antrean') {
    return { route: 'antrean' };
  }
  if (head === 'publik') {
    return { route: 'publik' };
  }

  return { route: 'beranda' };
}

const AppRouter: React.FC = () => {
  const { setActiveGeraiId } = useApp();
  const [hash, setHash] = useState<string>(() => window.location.hash || '#/beranda');

  useEffect(() => {
    if (!window.location.hash || window.location.hash === '#/' || window.location.hash === '#') {
      window.location.hash = '#/beranda';
    }

    const onHashChange = () => {
      const next = window.location.hash || '#/beranda';
      setHash(next);
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const parsed = parseHash(hash);

  useEffect(() => {
    if ((parsed.route === 'gerai' || parsed.route === 'jurnal') && parsed.geraiId) {
      setActiveGeraiId(parsed.geraiId);
    }
  }, [parsed.route, parsed.geraiId, setActiveGeraiId]);

  if (parsed.route === 'beranda') {
    return <BerandaPage />;
  }

  const renderScreen = () => {
    switch (parsed.route) {
      case 'gerai':
        return <DetailGeraiPage geraiId={parsed.geraiId} />;
      case 'jurnal':
        return <JurnalLaporanPage geraiId={parsed.geraiId} />;
      case 'pencocokan':
        return <PencocokanPage />;
      case 'antrean':
        return <AntreanReviuPage />;
      case 'publik':
        return <PortalPublikPage />;
      case 'dasbor':
      default:
        return <DasborPage />;
    }
  };

  return <Layout activeRoute={parsed.route}>{renderScreen()}</Layout>;
};

export function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}

export default App;
