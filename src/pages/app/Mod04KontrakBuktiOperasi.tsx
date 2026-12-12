import { FileSignature, Link2, Lock, Store } from 'lucide-react';
import { useEffect, useState } from 'react';
import { IllustrativeBadge, StatusBadge } from '../../components/StatusBadge';
import { AnimatedNumber } from '../../components/ui/animated-number';
import { GradientButton } from '../../components/ui/gradient-button';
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
            <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
              Kontrak &amp; Bukti Operasi
            </h1>
            <IllustrativeBadge />
          </div>
          <p className="text-sm text-slate-600 dark:text-blue-200/85 mt-1">
            Pilar 4: menautkan kontrak pemanfaatan gerai dengan peringkat bukti operasi independen.
          </p>
        </div>
      </div>

      {/* Klausul Baku */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {KLAUSUL_BAKU.map((k) => (
          <div
            key={k.judul}
            className="gradient-card rounded-2xl p-5 shadow-lg"
          >
            <p className="text-xs font-bold text-[#FACC15] flex items-center gap-1.5">
              <FileSignature className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{k.judul}</span>
            </p>
            <p className="text-xs text-blue-100/85 mt-2 leading-relaxed">
              {k.isi}
            </p>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Tabel Gerai & Status Kontrak */}
        <section className="lg:col-span-7 gradient-card rounded-2xl p-5 shadow-lg flex flex-col gap-4">
          <h2 className="text-base font-bold text-[#E2EEFF] flex items-center gap-2">
            <Store className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
            <span>Status Kontrak &amp; Peringkat Bukti Operasi</span>
          </h2>

          <div className="overflow-x-auto gradient-card-subtle rounded-xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#04142E]/85 text-[#FACC15] border-b border-blue-400/25">
                <tr>
                  <th className="px-3.5 py-2.5 font-semibold">Gerai</th>
                  <th className="px-3.5 py-2.5 font-semibold">Kontrak</th>
                  <th className="px-3.5 py-2.5 font-semibold">Omzet Terakhir</th>
                  <th className="px-3.5 py-2.5 font-semibold">Peringkat &amp; Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-400/15">
                {visibleGeraiList.map((g) => {
                  const active = selectedGerai?.id === g.id;
                  return (
                    <tr
                      key={g.id}
                      onClick={() => setSelectedId(g.id)}
                      className={`cursor-pointer transition-colors ${
                        active
                          ? 'bg-blue-800/45'
                          : 'hover:bg-blue-900/35'
                      }`}
                    >
                      <td className="px-3.5 py-3">
                        <div className="font-mono font-bold text-[#FACC15]">
                          {g.nomorAset}
                        </div>
                        <div className="text-[11px] text-blue-200/80">{g.desa}</div>
                      </td>
                      <td className="px-3.5 py-3">
                        {g.kontrak ? (
                          <span className="text-[#4ADE80] font-semibold">Ada kontrak</span>
                        ) : (
                          <span className="text-[#F87171] font-semibold">Belum ada</span>
                        )}
                      </td>
                      <td className="px-3.5 py-3 font-mono text-[#7DD3FC]">
                        {g.omzetBulananTerakhir ? (
                          <AnimatedNumber value={g.omzetBulananTerakhir} formatter={formatRupiah} duration={550} />
                        ) : (
                          '-'
                        )}
                      </td>
                      <td className="px-3.5 py-3">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold px-2 py-0.5 rounded bg-[#04142E] border border-blue-400/30 text-[#FACC15]">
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
        <section className="lg:col-span-5 gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-5">
          {selectedGerai ? (
            <>
              <div className="pb-3 border-b border-blue-400/20">
                <span className="font-mono text-xs font-bold text-[#FACC15]">
                  {selectedGerai.nomorAset}
                </span>
                <h3 className="text-base font-bold text-[#E2EEFF]">
                  {selectedGerai.desa}
                </h3>
                <p className="text-xs text-blue-200/80 mt-1">
                  Sumber bukti saat ini: {selectedGerai.buktiOperasi.sumber}
                </p>
              </div>

              {/* Form Laporan Omzet (khusus Pengelola Koperasi) */}
              <form onSubmit={handleSaveOmzet} className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <label htmlFor="omzet-input" className="text-xs font-bold text-blue-100">
                    Laporan Omzet Bulanan Pengelola (Rp)
                  </label>
                  {!isKoperasi && (
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#7DD3FC]">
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
                  className="px-3.5 py-2 rounded-xl gradient-input text-xs font-mono disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                />
                <GradientButton
                  type="submit"
                  variant="amber"
                  size="md"
                  disabled={!isKoperasi}
                >
                  Simpan Laporan Omzet (Otomatis Peringkat C)
                </GradientButton>
                <p className="text-[11px] text-blue-200/80">
                  Laporan mandiri pengelola koperasi selalu tercatat sebagai Peringkat C dan ditahan sampai ditautkan ke jejak pihak ketiga.
                </p>
              </form>

              {/* Tautkan ke Jejak Pihak Ketiga */}
              <div className="border-t border-blue-400/20 pt-4 flex flex-col gap-3">
                <label htmlFor="third-party-select" className="text-xs font-bold text-blue-100 flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
                  <span>Tautkan ke Jejak Pihak Ketiga</span>
                </label>
                <select
                  id="third-party-select"
                  value={sumberChoice}
                  onChange={(e) =>
                    setSumberChoice(e.target.value as (typeof SUMBER_PIHAK_KETIGA)[number])
                  }
                  className="px-3 py-2.5 rounded-xl gradient-input text-xs focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                >
                  {SUMBER_PIHAK_KETIGA.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
                <GradientButton
                  type="button"
                  variant="teal"
                  size="md"
                  onClick={handleLinkThirdParty}
                >
                  Tautkan ke Jejak Pihak Ketiga (Naikkan ke A / B)
                </GradientButton>
              </div>
            </>
          ) : (
            <p className="text-xs text-blue-200">Tidak ada gerai pada cakupan peran ini.</p>
          )}
        </section>
      </div>
    </div>
  );
}
