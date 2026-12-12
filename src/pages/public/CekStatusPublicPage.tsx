import { CheckCircle2, Search, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { IllustrativeBadge, StatusBadge } from '../../components/StatusBadge';
import { AnimatedNumber } from '../../components/ui/animated-number';
import { GradientButton } from '../../components/ui/gradient-button';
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
    <div className="py-10 bg-white dark:bg-[#04142E] flex-1">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <IllustrativeBadge />
            <span className="text-xs font-mono font-semibold text-[#1D4ED8] dark:text-[#7DD3FC]">
              Menampilkan <AnimatedNumber value={filtered.length} duration={400} /> dari{' '}
              <AnimatedNumber value={geraiList.length} duration={500} /> gerai
            </span>
          </div>
          <h1 className="text-3xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
            Cek Status Gerai
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-blue-100/90 max-w-2xl">
            Status rekonsiliasi gerai diumumkan di tingkat desa agar warga dapat ikut mengawasi.
          </p>
        </div>

        {/* Kolom Pencarian & Filter */}
        <div className="gradient-card rounded-2xl p-4 shadow-lg flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-[#7DD3FC] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              aria-label="Cari nomor aset atau nama desa"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nomor aset (mis. KDMP-JTG-0001) atau nama desa..."
              className="w-full pl-10 pr-4 py-2 rounded-xl gradient-input text-sm focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
            />
          </div>

          <select
            aria-label="Filter status rekonsiliasi"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'ALL' | DecisionStatus)}
            className="px-3.5 py-2 rounded-xl gradient-input text-sm focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
          >
            <option value="ALL">Semua status</option>
            <option value="Cocok">Cocok</option>
            <option value="Ditahan">Ditahan</option>
            <option value="Tidak cocok">Tidak cocok</option>
          </select>
        </div>

        {/* Kartu per Gerai (tanpa data pribadi pengurus/pelapor & tanpa nilai cicilan) */}
        {filtered.length === 0 ? (
          <div className="gradient-card rounded-2xl p-10 text-center">
            <p className="text-sm text-blue-100 mb-3">
              Tidak ditemukan gerai yang sesuai dengan pencarian Anda.
            </p>
            <GradientButton
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => {
                setQuery('');
                setStatusFilter('ALL');
              }}
            >
              Tampilkan Semua Gerai
            </GradientButton>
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
                  className="gradient-card rounded-2xl p-5 shadow-lg flex flex-col gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs font-semibold text-[#FACC15]">
                        {g.nomorAset}
                      </span>
                      <h2 className="text-base font-bold text-[#E2EEFF] mt-0.5">
                        {g.desa}
                      </h2>
                      <p className="text-xs text-blue-200/80">{g.kabupaten}</p>
                    </div>
                    <StatusBadge status={status} />
                  </div>

                  <div className="gradient-card-subtle rounded-xl p-3.5 flex flex-col gap-2">
                    <p className="text-xs font-semibold text-[#7DD3FC]">
                      Checklist empat bukti
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {checklist.map((item) => (
                        <li key={item.label} className="flex items-center gap-1.5">
                          {item.ok ? (
                            <CheckCircle2 className="w-4 h-4 text-[#4ADE80] shrink-0" aria-hidden="true" />
                          ) : (
                            <XCircle className="w-4 h-4 text-[#F87171] shrink-0" aria-hidden="true" />
                          )}
                          <span className="text-blue-100">{item.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between text-xs text-blue-200/75 pt-1 border-t border-blue-400/20">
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
