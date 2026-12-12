import { ArrowRight, FileCheck2, History, Search, ShieldAlert, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { MODULES_META, canAccessModule, getRequiredRoleHint } from '../data/seed';
import { ModuleId } from '../types';

interface SearchResult {
  id: string;
  kategori: 'Modul' | 'Gerai' | 'Pengaduan' | 'Pintasan';
  judul: string;
  subjudul: string;
  action: () => void;
}

export function SearchPalette({
  onSelectModule,
}: {
  onSelectModule: (id: ModuleId) => void;
}) {
  const {
    searchPaletteOpen,
    setSearchPaletteOpen,
    setAuditModalOpen,
    visibleGeraiList,
    pengaduanList,
    currentRole,
    showToast,
  } = useApp();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchPaletteOpen(!searchPaletteOpen);
      } else if (e.key === 'Escape' && searchPaletteOpen) {
        setSearchPaletteOpen(false);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, [searchPaletteOpen, setSearchPaletteOpen]);

  useEffect(() => {
    if (searchPaletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [searchPaletteOpen]);

  const navigateGuarded = (moduleId: ModuleId) => {
    if (!canAccessModule(currentRole, moduleId)) {
      showToast(getRequiredRoleHint(moduleId));
      setSearchPaletteOpen(false);
      return;
    }
    onSelectModule(moduleId);
    setSearchPaletteOpen(false);
  };

  const results: SearchResult[] = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        {
          id: 'quick-audit',
          kategori: 'Pintasan',
          judul: 'Jejak Audit',
          subjudul: 'Buka catatan append-only berantai hash & verifikasi integritas',
          action: () => {
            setSearchPaletteOpen(false);
            setAuditModalOpen(true);
          },
        },
        {
          id: 'quick-hitl',
          kategori: 'Pintasan',
          judul: 'Antrean Persetujuan (Modul 09)',
          subjudul: 'Tinjau draf rekomendasi pemotongan yang menunggu keputusan KPA BUN',
          action: () => navigateGuarded('09'),
        },
        {
          id: 'quick-reviu',
          kategori: 'Pintasan',
          judul: 'Antrean Reviu Skor Risiko (Modul 05)',
          subjudul: 'Pantau gerai berisiko tinggi dan jalankan reviu BPKP/APIP',
          action: () => navigateGuarded('05'),
        },
      ];
    }

    const list: SearchResult[] = [];

    MODULES_META.forEach((m) => {
      if (
        m.id.includes(q) ||
        m.label.toLowerCase().includes(q) ||
        m.sublabel.toLowerCase().includes(q)
      ) {
        list.push({
          id: `mod-${m.id}`,
          kategori: 'Modul',
          judul: `Modul ${m.id} · ${m.label}`,
          subjudul: `${m.sublabel} · ${m.stageLabel}`,
          action: () => navigateGuarded(m.id),
        });
      }
    });

    visibleGeraiList.forEach((g) => {
      if (
        g.nomorAset.toLowerCase().includes(q) ||
        g.desa.toLowerCase().includes(q) ||
        g.kabupaten.toLowerCase().includes(q)
      ) {
        list.push({
          id: `gerai-${g.id}`,
          kategori: 'Gerai',
          judul: `${g.nomorAset} — ${g.desa}`,
          subjudul: `${g.kabupaten} · Buka di Modul 02 Rekonsiliasi`,
          action: () => navigateGuarded('02'),
        });
      }
    });

    pengaduanList.forEach((p) => {
      if (
        p.nomorAset.toLowerCase().includes(q) ||
        p.desa.toLowerCase().includes(q) ||
        p.jenis.toLowerCase().includes(q)
      ) {
        list.push({
          id: `adu-${p.id}`,
          kategori: 'Pengaduan',
          judul: `${p.jenis} (${p.nomorAset})`,
          subjudul: `${p.desa} · Status: ${p.status}`,
          action: () => navigateGuarded('08'),
        });
      }
    });

    return list.slice(0, 12);
  }, [query, visibleGeraiList, pengaduanList, currentRole]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [results.length]);

  if (!searchPaletteOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) =>
        results.length ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      results[selectedIndex].action();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        onClick={() => setSearchPaletteOpen(false)}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Palet pencarian cepat"
        onKeyDown={handleKeyDown}
        className="relative z-50 w-full max-w-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari modul, nomor aset (KDMP-...), desa, atau pengaduan..."
            className="flex-1 bg-transparent text-sm text-[#0B1C30] dark:text-white focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchPaletteOpen(false)}
            aria-label="Tutup palet pencarian"
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-2 max-h-80 overflow-y-auto">
          <p className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            {query.trim() ? `Hasil Pencarian (${results.length})` : 'Rekomendasi Pencarian Cepat'}
          </p>

          {results.length === 0 ? (
            <p className="px-3 py-6 text-center text-xs text-slate-500">
              Tidak ditemukan hasil untuk &quot;{query}&quot;.
            </p>
          ) : (
            <ul className="flex flex-col gap-0.5">
              {results.map((item, idx) => {
                const active = idx === selectedIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={item.action}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                        active
                          ? 'bg-blue-50 dark:bg-slate-800 text-[#0B2A4A] dark:text-white'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="shrink-0 text-slate-400">
                          {item.id === 'quick-audit' ? (
                            <History className="w-4 h-4" />
                          ) : item.id === 'quick-hitl' ? (
                            <FileCheck2 className="w-4 h-4" />
                          ) : (
                            <ShieldAlert className="w-4 h-4" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate">{item.judul}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            {item.subjudul}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                          {item.kategori}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="px-4 py-2 border-t border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-950/60 flex items-center justify-between text-[11px] text-slate-500">
          <span>Gunakan ↑ ↓ untuk memilih · Enter untuk membuka</span>
          <span>ESC untuk menutup</span>
        </div>
      </div>
    </div>
  );
}
