import { CheckCircle2, Search, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { IllustrativeBadge, StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { computeStatus } from '../../lib/scoring';
import { DecisionStatus } from '../../types';

export function CekStatusPublicPage() {
  const { geraiList } = useApp();
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | DecisionStatus>('ALL');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return geraiList.filter((g) => {
      const st = computeStatus(g);
      const matchSt = statusFilter === 'ALL' || st === statusFilter;
      const matchQ =
        !q ||
        g.nomorAset.toLowerCase().includes(q) ||
        g.desa.toLowerCase().includes(q) ||
        g.kabupaten.toLowerCase().includes(q);
      return matchSt && matchQ;
    });
  }, [geraiList, query, statusFilter]);

  return (
    <div className="py-10 bg-[#F8FAFC] dark:bg-slate-950 flex-1">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <IllustrativeBadge />
          <h1 className="text-3xl font-bold text-[#0B1C30] dark:text-white">
            Cek Status Gerai
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
            Status rekonsiliasi gerai diumumkan di tingkat desa agar warga dapat ikut mengawasi.
          </p>
        </div>

        {/* Kolom Pencarian & Filter */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              aria-label="Cari nomor aset atau nama desa"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nomor aset (mis. KDMP-JTG-0001) atau nama desa..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-sm focus-visible:outline-2 focus-visible:outline-teal-600"
            />
          </div>

          <select
            aria-label="Filter status rekonsiliasi"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'ALL' | DecisionStatus)}
            className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-sm"
          >
            <option value="ALL">Semua status</option>
            <option value="Cocok">Cocok</option>
            <option value="Ditahan">Ditahan</option>
            <option value="Tidak cocok">Tidak cocok</option>
          </select>
        </div>

        {/* Kartu per Gerai (tanpa data pribadi pengurus/pelapor & tanpa nilai cicilan) */}
        {filtered.length === 0 ? (
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-10 text-center">
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">
              Tidak ditemukan gerai yang sesuai dengan pencarian Anda.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setStatusFilter('ALL');
              }}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold cursor-pointer"
            >
              Tampilkan Semua Gerai
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((g) => {
              const status = computeStatus(g);
              const checklist = [
                { label: 'BAST', ok: g.bast },
                { label: 'Tagihan Bank & Agrinas', ok: g.tagihan },
                { label: 'Catatan Aset Pemilik', ok: g.catatanAset },
                {
                  label: g.buktiOperasi.ada
                    ? `Bukti Operasi (Peringkat ${g.buktiOperasi.peringkat ?? 'C'})`
                    : 'Bukti Operasi',
                  ok:
                    g.buktiOperasi.ada &&
                    (g.buktiOperasi.peringkat === 'A' || g.buktiOperasi.peringkat === 'B'),
                },
              ];

              return (
                <article
                  key={g.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs font-semibold text-[#0B2A4A] dark:text-blue-300">
                        {g.nomorAset}
                      </span>
                      <h2 className="text-base font-bold text-[#0B1C30] dark:text-white mt-0.5">
                        {g.desa}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{g.kabupaten}</p>
                    </div>
                    <StatusBadge status={status} />
                  </div>

                  <div className="bg-[#F8FAFC] dark:bg-slate-800/50 rounded-xl p-3.5 border border-slate-200/80 dark:border-slate-700 flex flex-col gap-2">
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Checklist empat bukti
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {checklist.map((item) => (
                        <li key={item.label} className="flex items-center gap-1.5">
                          {item.ok ? (
                            <CheckCircle2 className="w-4 h-4 text-[#2E9E5B] shrink-0" aria-hidden="true" />
                          ) : (
                            <XCircle className="w-4 h-4 text-[#D64545] shrink-0" aria-hidden="true" />
                          )}
                          <span className="text-slate-700 dark:text-slate-200">{item.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-100 dark:border-slate-800">
                    <span>Diperbarui (ilustratif): {g.tanggalPembaruan}</span>
                    <span>Tanpa data pribadi &amp; nilai cicilan</span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
