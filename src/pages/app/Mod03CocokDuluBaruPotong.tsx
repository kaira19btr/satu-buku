import {
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Clock,
  FileCheck2,
  HelpCircle,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { IllustrativeBadge, StatusBadge } from '../../components/StatusBadge';
import { AnimatedNumber } from '../../components/ui/animated-number';
import { GradientButton } from '../../components/ui/gradient-button';
import { useApp } from '../../context/AppContext';
import {
  computeSelisihPersen,
  computeStatus,
  formatRupiah,
  getMissingProofs,
  maskPersonName,
} from '../../lib/scoring';
import { DraftRekomendasi, PeringkatBukti } from '../../types';

export function Mod03CocokDuluBaruPotong() {
  const {
    visibleGeraiList,
    currentRole,
    toleransiSelisih,
    setToleransiSelisih,
    toggleBuktiGerai,
    ubahPeringkatOperasi,
    susunDrafRekomendasi,
    maskNames,
  } = useApp();

  const [selectedId, setSelectedId] = useState<string>(visibleGeraiList[0]?.id ?? '');
  const [whyOpen, setWhyOpen] = useState(false);
  const [createdDraft, setCreatedDraft] = useState<DraftRekomendasi | null>(null);

  useEffect(() => {
    if (!visibleGeraiList.some((g) => g.id === selectedId)) {
      setSelectedId(visibleGeraiList[0]?.id ?? '');
    }
  }, [visibleGeraiList, selectedId]);

  const gerai = visibleGeraiList.find((g) => g.id === selectedId) ?? visibleGeraiList[0] ?? null;

  if (!gerai) {
    return (
      <div className="gradient-card rounded-2xl p-8 text-center text-sm text-blue-200">
        Tidak ada gerai tersedia untuk peran ini.
      </div>
    );
  }

  const status = computeStatus(gerai);
  const selisihPersen = computeSelisihPersen(gerai);
  const missingProofs = getMissingProofs(gerai);
  const nilaiBelumSeragam = selisihPersen > toleransiSelisih;
  const remainingGrace = Math.max(0, gerai.masaTenggangBulan - gerai.bulanBerjalan);
  const graceProgress = Math.min(
    100,
    Math.round((gerai.bulanBerjalan / gerai.masaTenggangBulan) * 100)
  );

  const canDraft =
    status === 'Cocok' && !nilaiBelumSeragam && currentRole === 'pusat';

  const handleSusunDraf = () => {
    const res = susunDrafRekomendasi(gerai.id);
    if (res) {
      setCreatedDraft(res);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
              Gerbang &quot;Cocok Dulu, Baru Potong&quot;
            </h1>
            <IllustrativeBadge />
          </div>
          <p className="text-sm text-slate-600 dark:text-blue-200/85 mt-1">
            Pilar 2: pencocokan empat bukti dan peringkat operasi sebelum KPA BUN dapat merekomendasikan pemotongan Dana Desa.
          </p>
        </div>

        {/* Selector Gerai */}
        <div className="flex flex-col gap-1 min-w-[260px]">
          <label htmlFor="mod03-gerai-select" className="text-xs font-semibold text-slate-700 dark:text-blue-100">
            Pilih Gerai Uji
          </label>
          <select
            id="mod03-gerai-select"
            value={gerai.id}
            onChange={(e) => setSelectedId(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl gradient-input text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
          >
            {visibleGeraiList.map((g) => (
              <option key={g.id} value={g.id}>
                {g.nomorAset} — {g.desa} ({computeStatus(g)})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Kiri: 4 Toggle Bukti + Asumsi Simulasi */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <section className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-4">
            <h2 className="text-base font-bold text-[#E2EEFF]">
              Empat Bukti Prasyarat Otorisasi
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Bukti 1: BAST */}
              <div className="p-4 rounded-xl gradient-card-subtle flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#E2EEFF]">
                    1. Berita Acara Serah Terima (BAST)
                  </p>
                  <p className="text-[11px] text-[#7DD3FC] mt-0.5 font-mono">
                    {gerai.bast ? (
                      <AnimatedNumber value={gerai.nilaiBAST} formatter={formatRupiah} duration={550} />
                    ) : (
                      'Dokumen BAST kosong'
                    )}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <GradientButton
                    type="button"
                    size="xs"
                    variant={gerai.bast ? 'emerald' : 'secondary'}
                    onClick={() => toggleBuktiGerai(gerai.id, 'bast', true)}
                    className="flex-1"
                  >
                    Ada
                  </GradientButton>
                  <GradientButton
                    type="button"
                    size="xs"
                    variant={!gerai.bast ? 'danger' : 'secondary'}
                    onClick={() => toggleBuktiGerai(gerai.id, 'bast', false)}
                    className="flex-1"
                  >
                    Belum
                  </GradientButton>
                </div>
              </div>

              {/* Bukti 2: Tagihan */}
              <div className="p-4 rounded-xl gradient-card-subtle flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#E2EEFF]">
                    2. Tagihan / Jadwal Bank &amp; Agrinas
                  </p>
                  <p className="text-[11px] text-[#7DD3FC] mt-0.5 font-mono">
                    {gerai.tagihan ? (
                      <AnimatedNumber value={gerai.nilaiTagihanBank} formatter={formatRupiah} duration={550} />
                    ) : (
                      'Belum ada tagihan'
                    )}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <GradientButton
                    type="button"
                    size="xs"
                    variant={gerai.tagihan ? 'emerald' : 'secondary'}
                    onClick={() => toggleBuktiGerai(gerai.id, 'tagihan', true)}
                    className="flex-1"
                  >
                    Ada
                  </GradientButton>
                  <GradientButton
                    type="button"
                    size="xs"
                    variant={!gerai.tagihan ? 'danger' : 'secondary'}
                    onClick={() => toggleBuktiGerai(gerai.id, 'tagihan', false)}
                    className="flex-1"
                  >
                    Belum
                  </GradientButton>
                </div>
              </div>

              {/* Bukti 3: Catatan Aset */}
              <div className="p-4 rounded-xl gradient-card-subtle flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#E2EEFF]">
                    3. Catatan Aset Pemilik (Siskeudes/Sipades)
                  </p>
                  <p className="text-[11px] text-[#7DD3FC] mt-0.5 font-mono">
                    {gerai.catatanAset && gerai.nilaiCatatanDesa !== null ? (
                      <AnimatedNumber value={gerai.nilaiCatatanDesa} formatter={formatRupiah} duration={550} />
                    ) : (
                      'Belum dicatat desa'
                    )}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <GradientButton
                    type="button"
                    size="xs"
                    variant={gerai.catatanAset ? 'emerald' : 'secondary'}
                    onClick={() => toggleBuktiGerai(gerai.id, 'catatanAset', true)}
                    className="flex-1"
                  >
                    Ada
                  </GradientButton>
                  <GradientButton
                    type="button"
                    size="xs"
                    variant={!gerai.catatanAset ? 'danger' : 'secondary'}
                    onClick={() => toggleBuktiGerai(gerai.id, 'catatanAset', false)}
                    className="flex-1"
                  >
                    Belum
                  </GradientButton>
                </div>
              </div>

              {/* Bukti 4: Bukti Operasi */}
              <div className="p-4 rounded-xl gradient-card-subtle flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#E2EEFF]">
                    4. Bukti Operasi Gerai
                  </p>
                  <p className="text-[11px] text-blue-200/80 mt-0.5">
                    {gerai.buktiOperasi.sumber}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <GradientButton
                    type="button"
                    size="xs"
                    variant={gerai.buktiOperasi.ada ? 'emerald' : 'secondary'}
                    onClick={() => toggleBuktiGerai(gerai.id, 'buktiOperasi', true, 'A')}
                    className="flex-1"
                  >
                    Ada
                  </GradientButton>
                  <GradientButton
                    type="button"
                    size="xs"
                    variant={!gerai.buktiOperasi.ada ? 'danger' : 'secondary'}
                    onClick={() => toggleBuktiGerai(gerai.id, 'buktiOperasi', false)}
                    className="flex-1"
                  >
                    Belum
                  </GradientButton>
                </div>
              </div>
            </div>

            {/* Peringkat Bukti Operasi A/B/C */}
            {gerai.buktiOperasi.ada && (
              <div className="p-4 rounded-xl gradient-card-subtle flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-bold text-[#E2EEFF]">
                    Peringkat Bukti Operasi
                  </span>
                  <span
                    title="A: Pembayaran digital POS/QRIS atau pasokan BUMN. B: Dokumen serah kunci & verifikasi pihak ketiga. C: Klaim omzet/foto dari pengelola saja."
                    className="inline-flex items-center gap-1 text-[11px] text-[#7DD3FC] cursor-help"
                  >
                    <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Keterangan peringkat A / B / C</span>
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {(['A', 'B', 'C'] as Exclude<PeringkatBukti, null>[]).map((rank) => {
                    const active = gerai.buktiOperasi.peringkat === rank;
                    return (
                      <GradientButton
                        key={rank}
                        type="button"
                        size="sm"
                        variant={active ? (rank === 'C' ? 'amber' : 'default') : 'secondary'}
                        onClick={() => ubahPeringkatOperasi(gerai.id, rank)}
                      >
                        Peringkat {rank}
                      </GradientButton>
                    );
                  })}
                </div>

                <div className="text-[11px] text-blue-100/85 space-y-1">
                  <p>
                    <span className="font-bold text-[#4ADE80]">A:</span> jejak pembayaran digital / pasokan barang BUMN (lolos otomatis).
                  </p>
                  <p>
                    <span className="font-bold text-[#7DD3FC]">B:</span> dokumen serah kunci &amp; verifikasi pihak ketiga (lolos otomatis).
                  </p>
                  <p>
                    <span className="font-bold text-[#FACC15]">C:</span> laporan pengelola saja → status <span className="font-semibold text-[#FDE047]">Ditahan</span> untuk verifikasi.
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* Panel Asumsi Simulasi */}
          <section className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h2 className="text-sm font-bold text-[#E2EEFF]">
                Asumsi Simulasi
              </h2>
              <IllustrativeBadge label="Asumsi prototipe, bukan bagian naskah" />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <label
                  htmlFor="toleransi-slider"
                  className="text-xs font-semibold text-blue-100"
                >
                  Toleransi selisih nilai antar-buku:{' '}
                  <AnimatedNumber value={toleransiSelisih} decimals={1} suffix="%" duration={350} className="font-mono font-bold text-[#FACC15]" />
                </label>
                <p className="text-[11px] text-blue-200/80">
                  Selisih gerai ini:{' '}
                  <AnimatedNumber value={selisihPersen} decimals={2} suffix="%" duration={450} className="font-mono font-bold text-[#7DD3FC]" />. Selisih di atas toleransi menahan penyusunan draf rekomendasi.
                </p>
              </div>
              <input
                id="toleransi-slider"
                type="range"
                min={0}
                max={10}
                step={0.5}
                value={toleransiSelisih}
                onChange={(e) => setToleransiSelisih(Number(e.target.value))}
                className="w-full sm:w-44 accent-[#FACC15]"
              />
            </div>
          </section>
        </div>

        {/* Kanan: Hasil Keputusan Real-Time + Masa Tenggang + Susun Draf */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <section className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#E2EEFF]">
                Hasil Keputusan Real-Time
              </h2>
              <StatusBadge status={status} />
            </div>

            <div
              className={`p-4 rounded-xl ${
                status === 'Cocok'
                  ? 'gradient-card-teal'
                  : status === 'Ditahan'
                    ? 'gradient-card-amber'
                    : 'gradient-card-danger'
              }`}
            >
              <p className="text-xs font-bold uppercase tracking-wider text-blue-100/85">
                Keputusan Gerbang
              </p>
              <p className="text-xl font-bold text-[#E2EEFF] mt-1">
                {status === 'Cocok'
                  ? 'COCOK — Memenuhi Syarat Empat Bukti'
                  : status === 'Ditahan'
                    ? 'DITAHAN — Perlu Verifikasi Bukti Operasi'
                    : 'TIDAK COCOK — Pemotongan Dicegah'}
              </p>
              {missingProofs.length > 0 && (
                <ul className="mt-2.5 space-y-1 text-xs text-blue-100 list-disc pl-4">
                  {missingProofs.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              )}
            </div>

            {nilaiBelumSeragam && (
              <div className="p-3.5 rounded-xl gradient-card-amber text-xs flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#FACC15]" aria-hidden="true" />
                <span>
                  Peringatan: <strong>nilai belum seragam</strong> (
                  <AnimatedNumber value={selisihPersen} decimals={2} suffix="%" duration={400} className="font-mono" /> &gt; toleransi{' '}
                  <AnimatedNumber value={toleransiSelisih} decimals={1} suffix="%" duration={350} className="font-mono" />). Selesaikan rekonsiliasi di Modul 02 sebelum menyusun draf rekomendasi.
                </span>
              </div>
            )}

            {/* Sisa Masa Tenggang */}
            <div className="p-4 rounded-xl gradient-card-subtle flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#E2EEFF] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
                  <span>Sisa masa tenggang (PMK 15/2026)</span>
                </span>
                <span className="font-mono font-bold text-[#7DD3FC]">
                  <AnimatedNumber value={remainingGrace} duration={400} /> dari{' '}
                  <AnimatedNumber value={gerai.masaTenggangBulan} duration={400} /> bulan
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#04142E] overflow-hidden border border-blue-400/20">
                <div
                  className="h-full bg-gradient-to-r from-[#38BDF8] to-[#FACC15] rounded-full transition-all"
                  style={{ width: `${graceProgress}%` }}
                />
              </div>
              <p className="text-[11px] text-blue-200/80 leading-relaxed">
                Selama masa tenggang rekomendasi ditahan dan gerai berperingkat C masuk antrean reviu.
              </p>
            </div>

            {/* Tombol Susun Draf */}
            <div className="flex flex-col gap-2">
              <GradientButton
                type="button"
                variant="variant"
                size="md"
                disabled={!canDraft}
                onClick={handleSusunDraf}
                className="w-full py-3"
              >
                {currentRole !== 'pusat' ? (
                  <Lock className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                )}
                <span>Susun Draf Rekomendasi Pemotongan</span>
              </GradientButton>
              {currentRole !== 'pusat' && (
                <p className="text-[11px] text-blue-200/75 text-center">
                  Tombol ini hanya aktif untuk peran Administrator Pusat (KPA BUN).
                </p>
              )}
            </div>

            {/* Collapsible Mengapa begitu? */}
            <div className="border-t border-blue-400/20 pt-3">
              <button
                type="button"
                onClick={() => setWhyOpen((p) => !p)}
                aria-expanded={whyOpen}
                className="w-full flex items-center justify-between text-xs font-bold text-[#FACC15] cursor-pointer"
              >
                <span>Mengapa begitu?</span>
                {whyOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {whyOpen && (
                <p className="text-xs text-blue-100/85 leading-relaxed mt-2">
                  Pembayaran cicilan di PMK 15/2026 memberi masa tenggang 6–12 bulan, namun tanpa syarat gerai terbukti berfungsi, pemotongan Dana Desa berisiko dipicu hanya oleh serah terima bangunan. Aturan &quot;cocok dulu, baru potong&quot; memastikan empat bukti lengkap dan operasi terkonfirmasi pihak ketiga (A/B) sebelum KPA BUN menerbitkan rekomendasi.
                </p>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Modal Draf Terdaftar */}
      {createdDraft && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setCreatedDraft(null)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="draft-modal-title"
            className="relative z-50 w-full max-w-md gradient-card rounded-2xl p-6 shadow-2xl flex flex-col gap-4"
          >
            <div className="flex items-center gap-2.5 text-[#4ADE80]">
              <ShieldCheck className="w-6 h-6 shrink-0" aria-hidden="true" />
              <h3 id="draft-modal-title" className="text-base font-bold text-[#E2EEFF]">
                Draf Terdaftar di Antrean Persetujuan
              </h3>
            </div>
            <div className="rounded-xl gradient-card-subtle p-4 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-blue-200/80">Nomor Berkas</span>
                <span className="font-mono font-bold text-[#FACC15]">
                  {createdDraft.nomorBerkas}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200/80">Nomor Aset</span>
                <span className="font-mono font-semibold text-[#E2EEFF]">{createdDraft.nomorAset}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200/80">Estimasi Cicilan (Ilustratif)</span>
                <span className="font-mono font-semibold text-[#7DD3FC]">
                  <AnimatedNumber value={createdDraft.nilaiCicilanIlustratif} formatter={formatRupiah} duration={550} />
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200/80">Pengusul</span>
                <span className="font-semibold text-[#E2EEFF]">
                  {maskPersonName(createdDraft.pengusul, maskNames)}
                </span>
              </div>
            </div>
            <p className="text-xs text-blue-100/85">
              Draf disusun sistem dan kini menunggu persetujuan KPA BUN pada Modul 09.
            </p>
            <div className="flex justify-end">
              <GradientButton
                type="button"
                variant="default"
                size="sm"
                onClick={() => setCreatedDraft(null)}
              >
                Tutup
              </GradientButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
