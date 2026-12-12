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
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center text-sm text-slate-500">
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
            <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-white">
              Gerbang &quot;Cocok Dulu, Baru Potong&quot;
            </h1>
            <IllustrativeBadge />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Pilar 2: pencocokan empat bukti dan peringkat operasi sebelum KPA BUN dapat merekomendasikan pemotongan Dana Desa.
          </p>
        </div>

        {/* Selector Gerai */}
        <div className="flex flex-col gap-1 min-w-[260px]">
          <label htmlFor="mod03-gerai-select" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            Pilih Gerai Uji
          </label>
          <select
            id="mod03-gerai-select"
            value={gerai.id}
            onChange={(e) => setSelectedId(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0E9F8E]"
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
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
            <h2 className="text-base font-bold text-[#0B1C30] dark:text-white">
              Empat Bukti Prasyarat Otorisasi
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Bukti 1: BAST */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#0B1C30] dark:text-white">
                    1. Berita Acara Serah Terima (BAST)
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                    {gerai.bast ? formatRupiah(gerai.nilaiBAST) : 'Dokumen BAST kosong'}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleBuktiGerai(gerai.id, 'bast', true)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      gerai.bast
                        ? 'bg-[#2E9E5B] text-white border-[#2E9E5B]'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Ada
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBuktiGerai(gerai.id, 'bast', false)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      !gerai.bast
                        ? 'bg-[#D64545] text-white border-[#D64545]'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Belum
                  </button>
                </div>
              </div>

              {/* Bukti 2: Tagihan */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#0B1C30] dark:text-white">
                    2. Tagihan / Jadwal Bank &amp; Agrinas
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                    {gerai.tagihan ? formatRupiah(gerai.nilaiTagihanBank) : 'Belum ada tagihan'}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleBuktiGerai(gerai.id, 'tagihan', true)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      gerai.tagihan
                        ? 'bg-[#2E9E5B] text-white border-[#2E9E5B]'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Ada
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBuktiGerai(gerai.id, 'tagihan', false)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      !gerai.tagihan
                        ? 'bg-[#D64545] text-white border-[#D64545]'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Belum
                  </button>
                </div>
              </div>

              {/* Bukti 3: Catatan Aset */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#0B1C30] dark:text-white">
                    3. Catatan Aset Pemilik (Siskeudes/Sipades)
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-mono">
                    {gerai.catatanAset ? formatRupiah(gerai.nilaiCatatanDesa) : 'Belum dicatat desa'}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleBuktiGerai(gerai.id, 'catatanAset', true)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      gerai.catatanAset
                        ? 'bg-[#2E9E5B] text-white border-[#2E9E5B]'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Ada
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBuktiGerai(gerai.id, 'catatanAset', false)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      !gerai.catatanAset
                        ? 'bg-[#D64545] text-white border-[#D64545]'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Belum
                  </button>
                </div>
              </div>

              {/* Bukti 4: Bukti Operasi */}
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-[#0B1C30] dark:text-white">
                    4. Bukti Operasi Gerai
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {gerai.buktiOperasi.sumber}
                  </p>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => toggleBuktiGerai(gerai.id, 'buktiOperasi', true, 'A')}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      gerai.buktiOperasi.ada
                        ? 'bg-[#2E9E5B] text-white border-[#2E9E5B]'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Ada
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleBuktiGerai(gerai.id, 'buktiOperasi', false)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                      !gerai.buktiOperasi.ada
                        ? 'bg-[#D64545] text-white border-[#D64545]'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    Belum
                  </button>
                </div>
              </div>
            </div>

            {/* Peringkat Bukti Operasi A/B/C */}
            {gerai.buktiOperasi.ada && (
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-bold text-[#0B1C30] dark:text-white">
                    Peringkat Bukti Operasi
                  </span>
                  <span
                    title="A: Pembayaran digital POS/QRIS atau pasokan BUMN. B: Dokumen serah kunci & verifikasi pihak ketiga. C: Klaim omzet/foto dari pengelola saja."
                    className="inline-flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400 cursor-help"
                  >
                    <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Keterangan peringkat A / B / C</span>
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {(['A', 'B', 'C'] as Exclude<PeringkatBukti, null>[]).map((rank) => {
                    const active = gerai.buktiOperasi.peringkat === rank;
                    return (
                      <button
                        key={rank}
                        type="button"
                        onClick={() => ubahPeringkatOperasi(gerai.id, rank)}
                        className={`py-2 px-3 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                          active
                            ? rank === 'C'
                              ? 'bg-[#E0A800] text-white border-[#E0A800]'
                              : 'bg-[#0B2A4A] dark:bg-blue-600 text-white border-[#0B2A4A]'
                            : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        Peringkat {rank}
                      </button>
                    );
                  })}
                </div>

                <div className="text-[11px] text-slate-600 dark:text-slate-300 space-y-1">
                  <p>
                    <span className="font-bold">A:</span> jejak pembayaran digital / pasokan barang BUMN (lolos otomatis).
                  </p>
                  <p>
                    <span className="font-bold">B:</span> dokumen serah kunci &amp; verifikasi pihak ketiga (lolos otomatis).
                  </p>
                  <p>
                    <span className="font-bold">C:</span> laporan pengelola saja → status <span className="font-semibold">Ditahan</span> untuk verifikasi.
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* Panel Asumsi Simulasi */}
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <h2 className="text-sm font-bold text-[#0B1C30] dark:text-white">
                Asumsi Simulasi
              </h2>
              <IllustrativeBadge label="Asumsi prototipe, bukan bagian naskah" />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <label
                  htmlFor="toleransi-slider"
                  className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Toleransi selisih nilai antar-buku: <span className="font-mono font-bold">{toleransiSelisih}%</span>
                </label>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Selisih gerai ini: <span className="font-mono font-bold">{selisihPersen}%</span>. Selisih di atas toleransi menahan penyusunan draf rekomendasi.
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
                className="w-full sm:w-44 accent-[#0E9F8E]"
              />
            </div>
          </section>
        </div>

        {/* Kanan: Hasil Keputusan Real-Time + Masa Tenggang + Susun Draf */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#0B1C30] dark:text-white">
                Hasil Keputusan Real-Time
              </h2>
              <StatusBadge status={status} />
            </div>

            <div
              className={`p-4 rounded-xl border ${
                status === 'Cocok'
                  ? 'bg-[#2E9E5B]/10 border-[#2E9E5B]/30'
                  : status === 'Ditahan'
                    ? 'bg-[#E0A800]/10 border-[#E0A800]/40'
                    : 'bg-[#D64545]/10 border-[#D64545]/30'
              }`}
            >
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Keputusan Gerbang
              </p>
              <p className="text-xl font-bold text-[#0B1C30] dark:text-white mt-1">
                {status === 'Cocok'
                  ? 'COCOK — Memenuhi Syarat Empat Bukti'
                  : status === 'Ditahan'
                    ? 'DITAHAN — Perlu Verifikasi Bukti Operasi'
                    : 'TIDAK COCOK — Pemotongan Dicegah'}
              </p>
              {missingProofs.length > 0 && (
                <ul className="mt-2.5 space-y-1 text-xs text-slate-700 dark:text-slate-200 list-disc pl-4">
                  {missingProofs.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              )}
            </div>

            {nilaiBelumSeragam && (
              <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Peringatan: <strong>nilai belum seragam</strong> ({selisihPersen}% &gt; toleransi {toleransiSelisih}%). Selesaikan rekonsiliasi di Modul 02 sebelum menyusun draf rekomendasi.
                </span>
              </div>
            )}

            {/* Sisa Masa Tenggang */}
            <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0B1C30] dark:text-white flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#0E9F8E]" aria-hidden="true" />
                  <span>Sisa masa tenggang (PMK 15/2026)</span>
                </span>
                <span className="font-mono font-bold text-[#0B2A4A] dark:text-blue-300">
                  {remainingGrace} dari {gerai.masaTenggangBulan} bulan
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full bg-[#0E9F8E] rounded-full transition-all"
                  style={{ width: `${graceProgress}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                Selama masa tenggang rekomendasi ditahan dan gerai berperingkat C masuk antrean reviu.
              </p>
            </div>

            {/* Tombol Susun Draf */}
            <div className="flex flex-col gap-2">
              <button
                type="button"
                disabled={!canDraft}
                onClick={handleSusunDraf}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0B2A4A] dark:bg-blue-600 text-white text-xs font-semibold hover:opacity-95 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                {currentRole !== 'pusat' ? (
                  <Lock className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <FileCheck2 className="w-4 h-4" aria-hidden="true" />
                )}
                <span>Susun Draf Rekomendasi Pemotongan</span>
              </button>
              {currentRole !== 'pusat' && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
                  Tombol ini hanya aktif untuk peran Administrator Pusat (KPA BUN).
                </p>
              )}
            </div>

            {/* Collapsible Mengapa begitu? */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-3">
              <button
                type="button"
                onClick={() => setWhyOpen((p) => !p)}
                aria-expanded={whyOpen}
                className="w-full flex items-center justify-between text-xs font-bold text-[#0B2A4A] dark:text-blue-300 cursor-pointer"
              >
                <span>Mengapa begitu?</span>
                {whyOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {whyOpen && (
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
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
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setCreatedDraft(null)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="draft-modal-title"
            className="relative z-50 w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-xl flex flex-col gap-4"
          >
            <div className="flex items-center gap-2.5 text-[#2E9E5B]">
              <ShieldCheck className="w-6 h-6 shrink-0" aria-hidden="true" />
              <h3 id="draft-modal-title" className="text-base font-bold text-[#0B1C30] dark:text-white">
                Draf Terdaftar di Antrean Persetujuan
              </h3>
            </div>
            <div className="rounded-xl bg-[#F8FAFC] dark:bg-slate-800 p-4 border border-slate-200 dark:border-slate-700 text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Nomor Berkas</span>
                <span className="font-mono font-bold text-[#0B2A4A] dark:text-blue-300">
                  {createdDraft.nomorBerkas}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Nomor Aset</span>
                <span className="font-mono font-semibold">{createdDraft.nomorAset}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Estimasi Cicilan (Ilustratif)</span>
                <span className="font-mono font-semibold">
                  {formatRupiah(createdDraft.nilaiCicilanIlustratif)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Pengusul</span>
                <span className="font-semibold">
                  {maskPersonName(createdDraft.pengusul, maskNames)}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Draf disusun sistem dan kini menunggu persetujuan KPA BUN pada Modul 09.
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setCreatedDraft(null)}
                className="px-4 py-2 rounded-xl bg-[#0B2A4A] dark:bg-blue-600 text-white text-xs font-semibold cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
