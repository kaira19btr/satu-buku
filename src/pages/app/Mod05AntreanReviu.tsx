import {
  AlertTriangle,
  CheckCircle2,
  Plus,
  RotateCcw,
  ShieldAlert,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { IllustrativeBadge, StatusBadge } from '../../components/StatusBadge';
import { AnimatedNumber } from '../../components/ui/animated-number';
import { GradientButton } from '../../components/ui/gradient-button';
import { useApp } from '../../context/AppContext';
import {
  computeSkorRisiko,
  computeStatus,
  formatRupiah,
  getMissingProofs,
} from '../../lib/scoring';
import { PeringkatBukti } from '../../types';

export function Mod05AntreanReviu() {
  const {
    visibleGeraiList,
    desaMap,
    currentRole,
    ubahStatusReviu,
    tambahGeraiContoh,
    resetDataDemo,
  } = useApp();

  const [filterStatus, setFilterStatus] = useState<'ALL' | 'Cocok' | 'Ditahan' | 'Tidak cocok'>('ALL');
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string>(visibleGeraiList[0]?.id ?? '');
  const [addModalOpen, setAddModalOpen] = useState(false);

  // 4 Slider states for "Tambah gerai contoh"
  const [sampleDesa, setSampleDesa] = useState('Desa Sumampir (Ilustratif)');
  const [sampleBiayaPct, setSampleBiayaPct] = useState(35);
  const [sampleBuktiChoice, setSampleBuktiChoice] = useState<'none' | 'C' | 'B' | 'A'>('C');
  const [sampleSelisihPct, setSampleSelisihPct] = useState(8);
  const [sampleTemuan, setSampleTemuan] = useState(2);

  const enriched = useMemo(() => {
    return visibleGeraiList
      .map((g) => {
        const desaInfo = desaMap[g.desa];
        const riwayat = desaInfo?.riwayatTemuanDesa ?? 0;
        const status = computeStatus(g);
        const risk = computeSkorRisiko(g, riwayat);
        const reasons: string[] = [];
        if (risk.biaya >= 12) reasons.push('Biaya/m² di atas median wilayah');
        if (risk.buktiOperasi > 0)
          reasons.push(
            !g.buktiOperasi.ada
              ? 'Belum ada bukti operasi'
              : 'Bukti operasi baru peringkat C'
          );
        if (risk.selisih >= 5) reasons.push(`Selisih nilai ${risk.selisihPersen}%`);
        if (risk.riwayat > 0) reasons.push(`Riwayat temuan desa (${riwayat})`);
        if (reasons.length === 0) reasons.push('Profil risiko rendah');

        return {
          gerai: g,
          riwayat,
          status,
          risk,
          reasons,
          isPrioritas: risk.total >= 60,
        };
      })
      .sort((a, b) => b.risk.total - a.risk.total);
  }, [visibleGeraiList, desaMap]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return enriched.filter((item) => {
      const matchStatus = filterStatus === 'ALL' || item.status === filterStatus;
      const matchSearch =
        !q ||
        item.gerai.nomorAset.toLowerCase().includes(q) ||
        item.gerai.desa.toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [enriched, filterStatus, search]);

  const selectedItem =
    enriched.find((i) => i.gerai.id === selectedId) ?? filtered[0] ?? enriched[0] ?? null;

  const prioritasCount = enriched.filter((i) => i.isPrioritas).length;
  const berjalanCount = enriched.filter((i) => i.gerai.statusReviu === 'berjalan').length;
  const selesaiCount = enriched.filter((i) => i.gerai.statusReviu === 'selesai').length;

  const handleAddSample = (e: React.FormEvent) => {
    e.preventDefault();
    const median = 4200000;
    const biayaPerM2 = Math.round(median * (1 + sampleBiayaPct / 100));
    const nilaiBAST = 2800000000;
    const nilaiTagihanBank = Math.round(nilaiBAST * (1 + sampleSelisihPct / 100));
    const peringkat: PeringkatBukti =
      sampleBuktiChoice === 'none' ? null : sampleBuktiChoice;
    const nomorAset = `KDMP-SMP-${String(visibleGeraiList.length + 11).padStart(4, '0')}`;

    tambahGeraiContoh({
      nomorAset,
      desa: sampleDesa.trim() || 'Desa Contoh (Ilustratif)',
      kabupaten: 'Kabupaten Banyumas (Ilustratif)',
      biayaPerM2,
      medianWilayahPerM2: median,
      buktiAda: sampleBuktiChoice !== 'none',
      peringkat,
      nilaiBAST,
      nilaiTagihanBank,
      nilaiCatatanDesa: nilaiBAST,
      riwayatTemuan: sampleTemuan,
    });
    setAddModalOpen(false);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
              Antrean Reviu Skor Risiko
            </h1>
            <IllustrativeBadge />
          </div>
          <p className="text-sm text-slate-600 dark:text-blue-200/85 mt-1">
            Pilar 5: mengurutkan gerai agar BPKP, APIP, dan Ombudsman meninjau penyimpangan paling awal sebelum pemotongan berjalan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <GradientButton
            type="button"
            variant="default"
            size="md"
            onClick={() => setAddModalOpen(true)}
          >
            <Plus className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
            <span>Tambah gerai contoh</span>
          </GradientButton>
          <GradientButton
            type="button"
            variant="secondary"
            size="md"
            onClick={resetDataDemo}
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#7DD3FC]" aria-hidden="true" />
            <span>Reset data</span>
          </GradientButton>
        </div>
      </div>

      {/* 4 Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="gradient-card rounded-2xl p-4 shadow-lg">
          <p className="text-xs text-[#7DD3FC]">Total Di Antrean</p>
          <p className="font-mono text-2xl font-bold text-[#E2EEFF] mt-1">
            <AnimatedNumber value={enriched.length} duration={550} />
          </p>
        </div>
        <div className="gradient-card rounded-2xl p-4 shadow-lg">
          <p className="text-xs text-red-300">Prioritas (Skor ≥ 60)</p>
          <p className="font-mono text-2xl font-bold text-[#F87171] mt-1">
            <AnimatedNumber value={prioritasCount} duration={550} />
          </p>
        </div>
        <div className="gradient-card rounded-2xl p-4 shadow-lg">
          <p className="text-xs text-[#FDE047]">Reviu Berjalan</p>
          <p className="font-mono text-2xl font-bold text-[#FACC15] mt-1">
            <AnimatedNumber value={berjalanCount} duration={550} />
          </p>
        </div>
        <div className="gradient-card rounded-2xl p-4 shadow-lg">
          <p className="text-xs text-emerald-300">Reviu Selesai</p>
          <p className="font-mono text-2xl font-bold text-[#4ADE80] mt-1">
            <AnimatedNumber value={selesaiCount} duration={550} />
          </p>
        </div>
      </div>

      {/* Table + Detail Drawer */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <section className="xl:col-span-8 gradient-card rounded-2xl p-5 shadow-lg flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {(['ALL', 'Cocok', 'Ditahan', 'Tidak cocok'] as const).map((st) => (
                <GradientButton
                  key={st}
                  type="button"
                  size="xs"
                  variant={filterStatus === st ? 'default' : 'secondary'}
                  onClick={() => setFilterStatus(st)}
                >
                  {st === 'ALL' ? 'Semua' : st}
                </GradientButton>
              ))}
            </div>

            <input
              type="search"
              aria-label="Cari nomor aset atau desa di antrean reviu"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari aset / desa..."
              className="px-3 py-1.5 rounded-xl gradient-input text-xs w-52 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
            />
          </div>

          <div className="overflow-x-auto gradient-card-subtle rounded-xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#04142E]/85 text-[#FACC15] border-b border-blue-400/25">
                <tr>
                  <th className="px-3.5 py-2.5 font-semibold">Nomor Aset &amp; Desa</th>
                  <th className="px-3.5 py-2.5 font-semibold">Status</th>
                  <th className="px-3.5 py-2.5 font-semibold">Skor Risiko</th>
                  <th className="px-3.5 py-2.5 font-semibold">Alasan Utama</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-400/15">
                {filtered.map((item) => {
                  const active = selectedItem?.gerai.id === item.gerai.id;
                  return (
                    <tr
                      key={item.gerai.id}
                      onClick={() => setSelectedId(item.gerai.id)}
                      className={`cursor-pointer transition-colors ${
                        active
                          ? 'bg-blue-800/45'
                          : 'hover:bg-blue-900/35'
                      }`}
                    >
                      <td className="px-3.5 py-3">
                        <div className="font-mono font-bold text-[#FACC15]">
                          {item.gerai.nomorAset}
                        </div>
                        <div className="text-[11px] text-blue-100/85">
                          {item.gerai.desa}
                        </div>
                      </td>
                      <td className="px-3.5 py-3">
                        <StatusBadge status={item.status} size="sm" />
                      </td>
                      <td className="px-3.5 py-3">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold w-7 text-[#E2EEFF]">
                            <AnimatedNumber value={item.risk.total} duration={500} />
                          </span>
                          <div className="w-16 h-2 rounded-full bg-[#04142E] border border-blue-400/20 overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                item.isPrioritas ? 'bg-[#D64545]' : 'bg-[#0E9F8E]'
                              }`}
                              style={{ width: `${item.risk.total}%` }}
                            />
                          </div>
                          {item.isPrioritas && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#D64545]/25 border border-[#F87171]/40 text-red-200 text-[10px] font-bold">
                              <ShieldAlert className="w-3 h-3" aria-hidden="true" />
                              Prioritas
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-3.5 py-3 text-blue-100/85">
                        {item.reasons[0]}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Detail Drawer */}
        <aside className="xl:col-span-4 gradient-card rounded-2xl p-5 shadow-lg flex flex-col gap-4">
          {selectedItem ? (
            <>
              <div className="flex items-start justify-between gap-2 pb-3 border-b border-blue-400/20">
                <div>
                  <span className="font-mono text-xs font-bold text-[#FACC15]">
                    {selectedItem.gerai.nomorAset}
                  </span>
                  <h2 className="text-base font-bold text-[#E2EEFF]">
                    {selectedItem.gerai.desa}
                  </h2>
                  <p className="text-[11px] text-blue-200/80">
                    Status reviu:{' '}
                    <span className="font-semibold uppercase text-[#7DD3FC]">
                      {selectedItem.gerai.statusReviu}
                    </span>{' '}
                    · <AnimatedNumber value={selectedItem.gerai.hariDiAntrean} duration={400} className="font-mono" /> hari di antrean
                  </p>
                </div>
                <StatusBadge status={selectedItem.status} size="sm" />
              </div>

              {/* Stacked 4-Component Score Bar */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-blue-100">Rincian Skor Risiko</span>
                  <span className="font-mono text-base font-bold text-[#FACC15]">
                    <AnimatedNumber value={selectedItem.risk.total} duration={500} /> / 100
                  </span>
                </div>

                <div className="w-full h-3 rounded-full bg-[#04142E] border border-blue-400/20 overflow-hidden flex">
                  <div
                    title={`Biaya: ${selectedItem.risk.biaya}/30`}
                    className="bg-sky-400 h-full transition-all"
                    style={{ width: `${selectedItem.risk.biaya}%` }}
                  />
                  <div
                    title={`Bukti Operasi: ${selectedItem.risk.buktiOperasi}/30`}
                    className="bg-amber-400 h-full transition-all"
                    style={{ width: `${selectedItem.risk.buktiOperasi}%` }}
                  />
                  <div
                    title={`Selisih Nilai: ${selectedItem.risk.selisih}/25`}
                    className="bg-rose-500 h-full transition-all"
                    style={{ width: `${selectedItem.risk.selisih}%` }}
                  />
                  <div
                    title={`Riwayat Temuan: ${selectedItem.risk.riwayat}/15`}
                    className="bg-indigo-400 h-full transition-all"
                    style={{ width: `${selectedItem.risk.riwayat}%` }}
                  />
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                  <div className="flex justify-between p-2 rounded-lg gradient-card-subtle">
                    <span className="text-blue-100">Biaya/m² (maks 30)</span>
                    <AnimatedNumber value={selectedItem.risk.biaya} duration={400} className="font-mono font-bold text-[#7DD3FC]" />
                  </div>
                  <div className="flex justify-between p-2 rounded-lg gradient-card-subtle">
                    <span className="text-blue-100">Bukti Operasi (maks 30)</span>
                    <AnimatedNumber value={selectedItem.risk.buktiOperasi} duration={400} className="font-mono font-bold text-[#FACC15]" />
                  </div>
                  <div className="flex justify-between p-2 rounded-lg gradient-card-subtle">
                    <span className="text-blue-100">Selisih Nilai (maks 25)</span>
                    <AnimatedNumber value={selectedItem.risk.selisih} duration={400} className="font-mono font-bold text-rose-300" />
                  </div>
                  <div className="flex justify-between p-2 rounded-lg gradient-card-subtle">
                    <span className="text-blue-100">Riwayat Desa (maks 15)</span>
                    <AnimatedNumber value={selectedItem.risk.riwayat} duration={400} className="font-mono font-bold text-indigo-300" />
                  </div>
                </div>
              </div>

              {/* Alasan & Daftar 4 Bukti */}
              <div className="text-xs space-y-2 border-t border-blue-400/20 pt-3">
                <p className="font-bold text-[#E2EEFF]">Faktor Pemicu:</p>
                <ul className="list-disc pl-4 space-y-1 text-blue-100/85">
                  {selectedItem.reasons.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                  {getMissingProofs(selectedItem.gerai).map((m) => (
                    <li key={m} className="text-red-300">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Aksi Pengawas */}
              <div className="border-t border-blue-400/20 pt-3 flex flex-col gap-2">
                <div className="grid grid-cols-2 gap-2">
                  <GradientButton
                    type="button"
                    variant="amber"
                    size="sm"
                    disabled={currentRole !== 'pengawas' || selectedItem.gerai.statusReviu === 'berjalan'}
                    onClick={() => ubahStatusReviu(selectedItem.gerai.id, 'berjalan')}
                  >
                    Mulai Reviu
                  </GradientButton>
                  <GradientButton
                    type="button"
                    variant="emerald"
                    size="sm"
                    disabled={currentRole !== 'pengawas' || selectedItem.gerai.statusReviu === 'selesai'}
                    onClick={() => ubahStatusReviu(selectedItem.gerai.id, 'selesai')}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tandai Selesai</span>
                  </GradientButton>
                </div>
                {currentRole !== 'pengawas' && (
                  <p className="text-[11px] text-blue-200/75">
                    Aksi reviu hanya tersedia untuk peran Pengawas (BPKP/APIP).
                  </p>
                )}
              </div>
            </>
          ) : (
            <p className="text-xs text-blue-200">Pilih gerai dari tabel untuk melihat detail.</p>
          )}
        </aside>
      </div>

      {/* Cara Hitung Skor (Ilustratif) */}
      <section className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="text-base font-bold text-[#E2EEFF]">
            Cara Hitung Skor (Ilustratif)
          </h2>
          <IllustrativeBadge label="Asumsi prototipe, bukan bagian naskah" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-xl gradient-card-subtle">
            <p className="font-bold text-[#7DD3FC]">1. Biaya/m² (maks 30)</p>
            <p className="font-mono text-[11px] text-blue-100/85 mt-1">
              min(30, round(|biaya − median| / median × 100 × 0,6))
            </p>
          </div>
          <div className="p-3.5 rounded-xl gradient-card-subtle">
            <p className="font-bold text-[#FACC15]">2. Bukti Operasi (maks 30)</p>
            <p className="font-mono text-[11px] text-blue-100/85 mt-1">
              30 bila kosong atau peringkat C; selain itu 0
            </p>
          </div>
          <div className="p-3.5 rounded-xl gradient-card-subtle">
            <p className="font-bold text-rose-300">3. Selisih Nilai (maks 25)</p>
            <p className="font-mono text-[11px] text-blue-100/85 mt-1">min(25, round(selisihPersen × 2,5))</p>
          </div>
          <div className="p-3.5 rounded-xl gradient-card-subtle">
            <p className="font-bold text-indigo-300">4. Riwayat Desa (maks 15)</p>
            <p className="font-mono text-[11px] text-blue-100/85 mt-1">min(15, riwayatTemuanDesa × 5)</p>
          </div>
        </div>

        <p className="text-xs text-blue-200/85 flex items-start gap-2 pt-1">
          <AlertTriangle className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Bobot ilustratif, dikalibrasi dengan hasil reviu tahun pertama. Skor bukan vonis, melainkan urutan kerja BPKP, APIP, dan Ombudsman.
          </span>
        </p>
      </section>

      {/* Modal Tambah Gerai Contoh */}
      {addModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setAddModalOpen(false)}
            aria-hidden="true"
          />
          <form
            onSubmit={handleAddSample}
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-sample-title"
            className="relative z-50 w-full max-w-lg gradient-card rounded-2xl p-6 shadow-2xl flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h3 id="add-sample-title" className="text-base font-bold text-[#E2EEFF]">
                Tambah Gerai Contoh (Simulasi Skor)
              </h3>
              <GradientButton
                type="button"
                variant="secondary"
                size="icon"
                onClick={() => setAddModalOpen(false)}
                aria-label="Tutup modal tambah gerai contoh"
                className="w-8 h-8"
              >
                <X className="w-4 h-4" />
              </GradientButton>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="sample-desa" className="text-xs font-semibold text-blue-100">
                Nama Desa (Ilustratif)
              </label>
              <input
                id="sample-desa"
                type="text"
                value={sampleDesa}
                onChange={(e) => setSampleDesa(e.target.value)}
                required
                className="px-3 py-2 rounded-xl gradient-input text-xs focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="slider-biaya" className="text-xs font-semibold text-blue-100 flex justify-between">
                <span>1. Selisih Biaya/m² dari Median ({formatRupiah(4200000)}/m²)</span>
                <span className="font-mono text-[#FACC15]">+{sampleBiayaPct}%</span>
              </label>
              <input
                id="slider-biaya"
                type="range"
                min={0}
                max={60}
                value={sampleBiayaPct}
                onChange={(e) => setSampleBiayaPct(Number(e.target.value))}
                className="accent-[#FACC15]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="select-bukti" className="text-xs font-semibold text-blue-100">
                2. Peringkat Bukti Operasi
              </label>
              <select
                id="select-bukti"
                value={sampleBuktiChoice}
                onChange={(e) =>
                  setSampleBuktiChoice(e.target.value as 'none' | 'C' | 'B' | 'A')
                }
                className="px-3 py-2 rounded-xl gradient-input text-xs focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              >
                <option value="none">Kosong / Belum ada bukti (Skor +30)</option>
                <option value="C">Peringkat C — Laporan pengelola saja (Skor +30)</option>
                <option value="B">Peringkat B — Verifikasi pihak ketiga (Skor 0)</option>
                <option value="A">Peringkat A — Pembayaran digital / BUMN (Skor 0)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="slider-selisih" className="text-xs font-semibold text-blue-100 flex justify-between">
                <span>3. Selisih Nilai BAST vs Tagihan Bank</span>
                <span className="font-mono text-[#7DD3FC]">{sampleSelisihPct}%</span>
              </label>
              <input
                id="slider-selisih"
                type="range"
                min={0}
                max={15}
                value={sampleSelisihPct}
                onChange={(e) => setSampleSelisihPct(Number(e.target.value))}
                className="accent-[#38BDF8]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="slider-temuan" className="text-xs font-semibold text-blue-100 flex justify-between">
                <span>4. Riwayat Temuan Desa (0–3)</span>
                <span className="font-mono text-[#FACC15]">{sampleTemuan} temuan</span>
              </label>
              <input
                id="slider-temuan"
                type="range"
                min={0}
                max={3}
                step={1}
                value={sampleTemuan}
                onChange={(e) => setSampleTemuan(Number(e.target.value))}
                className="accent-[#FACC15]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <GradientButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setAddModalOpen(false)}
              >
                Batal
              </GradientButton>
              <GradientButton type="submit" variant="default" size="sm">
                Tambahkan ke Antrean
              </GradientButton>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
