import { FileSignature, Link2, Lock, Store } from 'lucide-react';
import { useEffect, useState } from 'react';
import { IllustrativeBadge, StatusBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { computeStatus, formatRupiah } from '../../lib/scoring';

const KLAUSUL_BAKU = [
  {
    judul: '1. Pemeliharaan Gedung & Peralatan',
    isi: 'Koperasi berkewajiban merawat fisik gerai agar tetap laik fungsi operasional selama masa pemanfaatan.',
  },
  {
    judul: '2. Penyetoran Kontribusi Desa',
    isi: 'Skema bagi hasil / kontribusi pendapatan desa disetor secara berkala sesuai perjanjian pemanfaatan aset.',
  },
  {
    judul: '3. Pelaporan Omzet Bulanan',
    isi: 'Koperasi wajib melaporkan omzet bulanan; laporan mandiri baru berperingkat C hingga tertaut ke jejak pihak ketiga.',
  },
];

const SUMBER_PIHAK_KETIGA = [
  'Pembayaran digital (Peringkat A)',
  'Pasokan BUMN (Peringkat A)',
  'Dokumen pihak ketiga terverifikasi (Peringkat B)',
] as const;

export function Mod04KontrakBuktiOperasi() {
  const {
    visibleGeraiList,
    currentRole,
    simpanLaporanOmzet,
    tautkanJejakPihakKetiga,
    showToast,
  } = useApp();

  const [selectedId, setSelectedId] = useState(visibleGeraiList[0]?.id ?? '');
  const [omzetInput, setOmzetInput] = useState(25000000);
  const [sumberChoice, setSumberChoice] = useState<(typeof SUMBER_PIHAK_KETIGA)[number]>(
    'Pembayaran digital (Peringkat A)'
  );

  useEffect(() => {
    if (!visibleGeraiList.some((g) => g.id === selectedId)) {
      setSelectedId(visibleGeraiList[0]?.id ?? '');
    }
  }, [visibleGeraiList, selectedId]);

  const selectedGerai =
    visibleGeraiList.find((g) => g.id === selectedId) ?? visibleGeraiList[0] ?? null;

  const isKoperasi = currentRole === 'pengelola_koperasi';

  const handleSaveOmzet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGerai || !isKoperasi) return;
    simpanLaporanOmzet(selectedGerai.id, Number(omzetInput) || 0);
    showToast('Laporan omzet tersimpan (Peringkat C — menunggu tautan pihak ketiga)');
  };

  const handleLinkThirdParty = () => {
    if (!selectedGerai) return;
    tautkanJejakPihakKetiga(selectedGerai.id, sumberChoice);
    showToast(`Jejak pihak ketiga ditautkan ke ${selectedGerai.nomorAset}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-white">
              Kontrak &amp; Bukti Operasi
            </h1>
            <IllustrativeBadge />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Pilar 4: menautkan kontrak pemanfaatan gerai dengan peringkat bukti operasi independen.
          </p>
        </div>
      </div>

      {/* Klausul Baku */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {KLAUSUL_BAKU.map((k) => (
          <div
            key={k.judul}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm"
          >
            <p className="text-xs font-bold text-violet-700 dark:text-violet-300 flex items-center gap-1.5">
              <FileSignature className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{k.judul}</span>
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              {k.isi}
            </p>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Tabel Gerai & Status Kontrak */}
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col gap-4">
          <h2 className="text-base font-bold text-[#0B1C30] dark:text-white flex items-center gap-2">
            <Store className="w-4 h-4 text-[#0E9F8E]" aria-hidden="true" />
            <span>Status Kontrak &amp; Peringkat Bukti Operasi</span>
          </h2>

          <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                <tr>
                  <th className="px-3.5 py-2.5 font-semibold">Gerai</th>
                  <th className="px-3.5 py-2.5 font-semibold">Kontrak</th>
                  <th className="px-3.5 py-2.5 font-semibold">Omzet Terakhir</th>
                  <th className="px-3.5 py-2.5 font-semibold">Peringkat &amp; Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {visibleGeraiList.map((g) => {
                  const active = selectedGerai?.id === g.id;
                  return (
                    <tr
                      key={g.id}
                      onClick={() => setSelectedId(g.id)}
                      className={`cursor-pointer transition-colors ${
                        active
                          ? 'bg-violet-50/50 dark:bg-violet-950/30'
                          : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      <td className="px-3.5 py-3">
                        <div className="font-mono font-bold text-[#0B2A4A] dark:text-blue-300">
                          {g.nomorAset}
                        </div>
                        <div className="text-[11px] text-slate-500">{g.desa}</div>
                      </td>
                      <td className="px-3.5 py-3">
                        {g.kontrak ? (
                          <span className="text-[#2E9E5B] font-semibold">Ada kontrak</span>
                        ) : (
                          <span className="text-[#D64545] font-semibold">Belum ada</span>
                        )}
                      </td>
                      <td className="px-3.5 py-3 font-mono">
                        {g.omzetBulananTerakhir ? formatRupiah(g.omzetBulananTerakhir) : '-'}
                      </td>
                      <td className="px-3.5 py-3">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                            {g.buktiOperasi.peringkat ?? '-'}
                          </span>
                          <StatusBadge status={computeStatus(g)} size="sm" />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Form Laporan Omzet & Tautan Pihak Ketiga */}
        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
          {selectedGerai ? (
            <>
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="font-mono text-xs font-bold text-[#0B2A4A] dark:text-blue-300">
                  {selectedGerai.nomorAset}
                </span>
                <h3 className="text-base font-bold text-[#0B1C30] dark:text-white">
                  {selectedGerai.desa}
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Sumber bukti saat ini: {selectedGerai.buktiOperasi.sumber}
                </p>
              </div>

              {/* Form Laporan Omzet (khusus Pengelola Koperasi) */}
              <form onSubmit={handleSaveOmzet} className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <label htmlFor="omzet-input" className="text-xs font-bold">
                    Laporan Omzet Bulanan Pengelola (Rp)
                  </label>
                  {!isKoperasi && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                      <Lock className="w-3 h-3" aria-hidden="true" />
                      <span>Khusus Pengelola Koperasi</span>
                    </span>
                  )}
                </div>
                <input
                  id="omzet-input"
                  type="number"
                  min={0}
                  step={500000}
                  disabled={!isKoperasi}
                  value={omzetInput}
                  onChange={(e) => setOmzetInput(Number(e.target.value))}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs font-mono disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={!isKoperasi}
                  className="px-4 py-2 rounded-xl bg-[#E0A800] text-white text-xs font-semibold hover:opacity-95 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Simpan Laporan Omzet (Otomatis Peringkat C)
                </button>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Laporan mandiri pengelola koperasi selalu tercatat sebagai Peringkat C dan ditahan sampai ditautkan ke jejak pihak ketiga.
                </p>
              </form>

              {/* Tautkan ke Jejak Pihak Ketiga */}
              <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex flex-col gap-3">
                <label htmlFor="third-party-select" className="text-xs font-bold flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5 text-[#0E9F8E]" aria-hidden="true" />
                  <span>Tautkan ke Jejak Pihak Ketiga</span>
                </label>
                <select
                  id="third-party-select"
                  value={sumberChoice}
                  onChange={(e) =>
                    setSumberChoice(e.target.value as (typeof SUMBER_PIHAK_KETIGA)[number])
                  }
                  className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs"
                >
                  {SUMBER_PIHAK_KETIGA.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleLinkThirdParty}
                  className="px-4 py-2.5 rounded-xl bg-[#0E9F8E] text-white text-xs font-semibold hover:opacity-95 cursor-pointer"
                >
                  Tautkan ke Jejak Pihak Ketiga (Naikkan ke A / B)
                </button>
              </div>
            </>
          ) : (
            <p className="text-xs text-slate-500">Tidak ada gerai pada cakupan peran ini.</p>
          )}
        </section>
      </div>
    </div>
  );
}
