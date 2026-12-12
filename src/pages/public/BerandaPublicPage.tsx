import {
  ArrowRight,
  Building2,
  ChevronDown,
  ChevronUp,
  Info,
  Landmark,
  Lock,
  LockOpen,
  ReceiptText,
  Store,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SatuBukuLogo } from '../../components/SatuBukuLogo';
import { ENAM_LANGKAH_MEKANISME, LIMA_AKAR, LIMA_PILAR } from '../../data/seed';

const GROWTH_DATA = [
  { tahap: '16 Mei 2026', gerai: 9294 },
  { tahap: '19 Jul 2026', gerai: 16868 },
  { tahap: '4 Agu 2026', gerai: 19222 },
  { tahap: '23 Nov 2026', gerai: 30725 },
];

const KEBERATAN_ITEMS = [
  {
    q: '1. Apakah aturan ini menunda pembayaran ke bank?',
    a: 'PMK 15/2026 sudah memberi masa tenggang 6–12 bulan sehingga pencocokan selesai sebelum cicilan pertama.',
  },
  {
    q: '2. Bagaimana dengan gerai yang sudah dipotong?',
    a: 'Dilakukan pencocokan retrospektif tanpa menghentikan pembayaran, dan hasilnya dipakai untuk reviu.',
  },
  {
    q: '3. Bagaimana mengantisipasi risiko perilaku?',
    a: 'Tekanan target dapat mendorong laporan dipoles dan konflik kepentingan; laporan pengelola diperlakukan sebagai klaim dan status rekonsiliasi diumumkan di tingkat desa.',
  },
];

export function BerandaPublicPage({
  onNavigateHash,
}: {
  onNavigateHash: (hash: string) => void;
}) {
  const [diagramMode, setDiagramMode] = useState<'sebelum' | 'sesudah'>('sebelum');
  const [activePilar, setActivePilar] = useState(0);
  const [openAcc, setOpenAcc] = useState<number | null>(0);
  const [heroBurstCount, setHeroBurstCount] = useState(0);

  const selectedPilar = LIMA_PILAR[activePilar];

  return (
    <div className="flex flex-col">
      {/* a. Hero Biru & Kuning Futuristik */}
      <section className="relative overflow-hidden py-14 md:py-20 bg-gradient-to-br from-[#04142E] via-[#0B2A4A] to-[#164291] text-white border-b border-blue-900">
        {/* Futuristic Blueprint Grid & Blue-Gold Atmospheric Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(250, 204, 21, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(96, 165, 250, 0.18) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FACC15]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-[#38BDF8]/20 blur-3xl"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Clean Metadata Text Kicker */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#FACC15]">
              <span>INESCO ACC OF UMP 2026</span>
              <span aria-hidden="true">·</span>
              <span className="text-blue-200">Ethics, Governance &amp; Integrity</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white text-balance leading-[1.1]">
              Satu Aset,{' '}
              <span className="text-[#FACC15]">Tiga Buku.</span>
            </h1>

            <p className="text-base sm:text-lg text-blue-100 max-w-prose leading-relaxed">
              Rekonsiliasi digital berintegritas atas aset–kewajiban Koperasi Desa/Kelurahan Merah Putih dengan aturan{' '}
              <strong className="text-[#FACC15] font-semibold">cocok dulu, baru potong</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#/masuk"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHash('#/masuk');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FACC15] hover:bg-[#FDE047] text-[#061B3A] text-sm font-bold shadow-lg shadow-yellow-500/20 transition-colors whitespace-nowrap"
              >
                <span>Masuk Portal Demo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('konsep');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-blue-400/40 bg-white/10 hover:bg-white/15 text-white text-sm font-semibold backdrop-blur-xs cursor-pointer transition-colors whitespace-nowrap"
              >
                <span>Pahami Konsepnya</span>
              </button>
            </div>

            <p className="text-xs text-blue-200/80">
              Prototipe gagasan, bukan sistem resmi pemerintah.
            </p>
          </div>

          {/* Kanan: Interactive Futuristic Emblem & Tri-Buku Core Visual */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[440px] rounded-2xl bg-[#061B3A]/85 border border-blue-400/30 p-6 shadow-2xl backdrop-blur-md flex flex-col items-center gap-5">
              <div className="text-center">
                <p className="text-xs font-semibold text-[#FACC15]">
                  Kunci Rekonsiliasi Tunggal
                </p>
                <p className="text-xs text-blue-200 mt-0.5">
                  Klik logo futuristik untuk memicu animasi penyelarasan tiga buku
                </p>
              </div>

              {/* Super Interactive Futuristic Logo */}
              <div className="py-2 flex flex-col items-center gap-2">
                <SatuBukuLogo
                  size="xl"
                  darkSurface
                  onClick={() => setHeroBurstCount((c) => c + 1)}
                />
                {heroBurstCount > 0 && (
                  <p className="text-xs font-semibold text-[#FACC15] transition-opacity">
                    Tiga buku tersinkron pada satu nomor aset (klik #{heroBurstCount})
                  </p>
                )}
              </div>

              {/* Three Connected Ledger Nodes */}
              <div className="grid grid-cols-3 gap-2.5 w-full">
                <div
                  className={`rounded-xl p-3 border text-center transition-colors ${
                    heroBurstCount > 0
                      ? 'bg-[#1D4ED8]/35 border-[#FACC15]/70'
                      : 'bg-white/5 border-blue-400/20'
                  }`}
                >
                  <Landmark className="w-4 h-4 text-[#FACC15] mx-auto mb-1" aria-hidden="true" />
                  <p className="text-[11px] font-bold text-white">Buku 1</p>
                  <p className="text-[10px] text-blue-200">Agrinas &amp; Bank</p>
                </div>

                <div
                  className={`rounded-xl p-3 border text-center transition-colors ${
                    heroBurstCount > 0
                      ? 'bg-[#1D4ED8]/35 border-[#FACC15]/70'
                      : 'bg-white/5 border-blue-400/20'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-[#FACC15] mx-auto mb-1" aria-hidden="true" />
                  <p className="text-[11px] font-bold text-white">Buku 2</p>
                  <p className="text-[10px] text-blue-200">Pemilik Aset</p>
                </div>

                <div
                  className={`rounded-xl p-3 border text-center transition-colors ${
                    heroBurstCount > 0
                      ? 'bg-[#1D4ED8]/35 border-[#FACC15]/70'
                      : 'bg-white/5 border-blue-400/20'
                  }`}
                >
                  <Store className="w-4 h-4 text-[#FACC15] mx-auto mb-1" aria-hidden="true" />
                  <p className="text-[11px] font-bold text-white">Buku 3</p>
                  <p className="text-[10px] text-blue-200">Koperasi Desa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* b. Tiga Kartu Angka Resmi */}
      <section className="py-12 bg-[#F4F8FF] dark:bg-slate-950">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <article className="bg-white dark:bg-slate-900 border border-blue-200/80 dark:border-blue-900 rounded-2xl p-6 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-3xl font-bold text-[#1D4ED8] dark:text-[#FACC15] tabular-nums">
                  30.725
                </span>
                <span className="w-10 h-10 rounded-xl bg-[#FACC15]/20 flex items-center justify-center">
                  <Store className="w-5 h-5 text-[#B45309] dark:text-[#FACC15]" aria-hidden="true" />
                </span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                gerai rampung dibangun (23 Nov 2026)
              </p>
            </article>

            <article className="bg-white dark:bg-slate-900 border border-blue-200/80 dark:border-blue-900 rounded-2xl p-6 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-3xl font-bold text-[#1D4ED8] dark:text-[#FACC15] tabular-nums">
                  2.589
                </span>
                <span className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/60 flex items-center justify-center">
                  <ReceiptText className="w-5 h-5 text-[#1D4ED8] dark:text-blue-300" aria-hidden="true" />
                </span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                tercatat bertransaksi (8,43%)
              </p>
            </article>

            <article className="bg-white dark:bg-slate-900 border border-blue-200/80 dark:border-blue-900 rounded-2xl p-6 shadow-sm flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-3xl font-bold text-[#1D4ED8] dark:text-[#FACC15] tabular-nums">
                  58,03%
                </span>
                <span className="w-10 h-10 rounded-xl bg-[#FACC15]/20 flex items-center justify-center">
                  <Landmark className="w-5 h-5 text-[#B45309] dark:text-[#FACC15]" aria-hidden="true" />
                </span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                pagu Dana Desa 2026 untuk dukungan KDMP (Rp34,57 triliun)
              </p>
            </article>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-400 flex items-start sm:items-center gap-1.5">
            <Info className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0 text-[#1D4ED8] dark:text-[#FACC15]" aria-hidden="true" />
            <span>
              Catatan: status operasi Mei (1.061 diresmikan) dan November (2.589 bertransaksi) berbeda definisi, tidak dibandingkan sebagai tren.
            </span>
          </p>
        </div>
      </section>

      {/* c. Mengapa penting */}
      <section className="py-12 bg-white dark:bg-slate-900 border-y border-blue-100 dark:border-blue-900/60">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 bg-[#F4F8FF] dark:bg-slate-800/50 border border-blue-200 dark:border-blue-900 rounded-2xl p-6 shadow-sm">
            <h2 className="text-sm font-bold text-[#0B2A4A] dark:text-white mb-4">
              Perkembangan Gerai Rampung Dibangun (2026)
            </h2>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={GROWTH_DATA} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#CBD5E1" vertical={false} />
                  <XAxis dataKey="tahap" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip
                    formatter={(val) => [
                      `${Number(val ?? 0).toLocaleString('id-ID')} gerai`,
                      'Gerai rampung',
                    ]}
                  />
                  <Bar dataKey="gerai" radius={[8, 8, 0, 0]}>
                    {GROWTH_DATA.map((_, idx) => (
                      <Cell key={idx} fill={idx === 3 ? '#F59E0B' : '#1D4ED8'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D4ED8] dark:text-[#FACC15]">
              Urgensi Pengendalian
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1C30] dark:text-white">
              Mengapa penting
            </h2>
            <p className="text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              Gerai baru rampung wajar belum bertransaksi, dan pemerintah membingkai kendalanya sebagai pasokan barang subsidi dari BUMN. Namun pembayaran cicilan belum disyaratkan pada gerai yang terbukti berfungsi. Celah itu yang dapat ditutup akuntansi.
            </p>
          </div>
        </div>
      </section>

      {/* d. Diagram Satu gerai hidup di tiga buku */}
      <section className="py-12 bg-[#F4F8FF] dark:bg-slate-950">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#0B1C30] dark:text-white">
                Satu gerai hidup di tiga buku
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Bandingkan kondisi tanpa kunci rekonsiliasi dengan kondisi setelah aturan SATU-BUKU diterapkan.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Toggle diagram tiga buku"
              className="inline-flex p-1 rounded-xl bg-blue-100/80 dark:bg-slate-800 border border-blue-200 dark:border-blue-800"
            >
              <button
                type="button"
                role="tab"
                aria-selected={diagramMode === 'sebelum'}
                onClick={() => setDiagramMode('sebelum')}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold cursor-pointer transition-colors ${
                  diagramMode === 'sebelum'
                    ? 'bg-[#0B2A4A] text-[#FACC15] shadow-sm'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                Sebelum
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={diagramMode === 'sesudah'}
                onClick={() => setDiagramMode('sesudah')}
                className={`px-4 py-1.5 rounded-lg text-sm font-semibold cursor-pointer transition-colors ${
                  diagramMode === 'sesudah'
                    ? 'bg-[#0B2A4A] text-[#FACC15] shadow-sm'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                Sesudah
              </button>
            </div>
          </div>

          {diagramMode === 'sebelum' ? (
            <div className="bg-white dark:bg-slate-900 border border-blue-200/80 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col items-center gap-6">
              <div className="px-6 py-4 rounded-2xl border-2 border-[#D64545]/50 bg-[#D64545]/10 text-center">
                <p className="font-semibold text-[#0B1C30] dark:text-white">
                  1 gerai, plafon kredit Rp3 miliar
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B12A2E] dark:text-red-300 mt-1">
                  <LockOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>tanpa kunci rekonsiliasi</span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                <article className="rounded-2xl border border-[#D64545]/40 bg-[#F8FAFC] dark:bg-slate-800/50 p-5">
                  <span className="text-xs font-semibold text-[#B12A2E] dark:text-red-300">Buku 1</span>
                  <h3 className="font-bold text-[#0B1C30] dark:text-white mt-1">Agrinas &amp; bank</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Utang kredit dicatat dan ditagih berdasarkan dokumen serah terima.
                  </p>
                </article>
                <article className="rounded-2xl border border-[#D64545]/40 bg-[#F8FAFC] dark:bg-slate-800/50 p-5">
                  <span className="text-xs font-semibold text-[#B12A2E] dark:text-red-300">Buku 2</span>
                  <h3 className="font-bold text-[#0B1C30] dark:text-white mt-1">Pemilik aset</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Nilai perolehan belum jelas dasar pengakuannya di buku desa/daerah.
                  </p>
                </article>
                <article className="rounded-2xl border border-[#D64545]/40 bg-[#F8FAFC] dark:bg-slate-800/50 p-5">
                  <span className="text-xs font-semibold text-[#B12A2E] dark:text-red-300">Buku 3</span>
                  <h3 className="font-bold text-[#0B1C30] dark:text-white mt-1">Koperasi</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Gedung digunakan tanpa dasar pencatatan dan kontrak pemanfaatan yang baku.
                  </p>
                </article>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-[#1D4ED8]/40 rounded-2xl p-6 shadow-sm flex flex-col items-center gap-6">
              <div className="px-6 py-4 rounded-2xl border-2 border-[#FACC15] bg-[#0B2A4A] text-white text-center shadow-md">
                <div className="inline-flex items-center gap-2 font-bold text-[#FACC15]">
                  <Lock className="w-4 h-4" aria-hidden="true" />
                  <span>Satu nomor aset</span>
                </div>
                <p className="text-xs text-blue-100 mt-1">
                  Menautkan ketiga buku · Aturan &quot;Cocok dulu, baru potong&quot;
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                <article className="rounded-2xl border border-blue-200 dark:border-blue-800 bg-[#F4F8FF] dark:bg-slate-800/50 p-5">
                  <span className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FACC15]">
                    Tersinkron · Buku 1
                  </span>
                  <h3 className="font-bold text-[#0B1C30] dark:text-white mt-1">Agrinas &amp; bank</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    KPA BUN merekomendasikan pemotongan hanya bila empat bukti berstatus Cocok.
                  </p>
                </article>
                <article className="rounded-2xl border border-blue-200 dark:border-blue-800 bg-[#F4F8FF] dark:bg-slate-800/50 p-5">
                  <span className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FACC15]">
                    Tersinkron · Buku 2
                  </span>
                  <h3 className="font-bold text-[#0B1C30] dark:text-white mt-1">Pemilik aset</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Aset tetap dicatat sebesar biaya perolehan pada BAST di Sipades/Siskeudes.
                  </p>
                </article>
                <article className="rounded-2xl border border-blue-200 dark:border-blue-800 bg-[#F4F8FF] dark:bg-slate-800/50 p-5">
                  <span className="text-xs font-semibold text-[#1D4ED8] dark:text-[#FACC15]">
                    Tersinkron · Buku 3
                  </span>
                  <h3 className="font-bold text-[#0B1C30] dark:text-white mt-1">Koperasi</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
                    Kontrak pemanfaatan ditandatangani dan laporan operasi ditautkan ke jejak pihak ketiga.
                  </p>
                </article>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* e. Konsep (#konsep) */}
      <section id="konsep" className="scroll-mt-20 py-14 bg-white dark:bg-slate-900 border-t border-blue-100 dark:border-blue-900/60">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-12">
          {/* Lima Akar Masalah */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-[#0B1C30] dark:text-white">
                  Lima akar masalah
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Diagnosis akuntansi atas tata kelola pencatatan dan otorisasi gerai KDMP.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 border border-[#FACC15]/60 text-amber-900 dark:text-amber-200 text-xs">
                <Info className="w-4 h-4 shrink-0 text-[#B45309] dark:text-[#FACC15]" aria-hidden="true" />
                <span>77 dari 364 kasus korupsi sektor desa (ICW 2024) · Ombudsman meninjau 14 gerai di enam daerah.</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {LIMA_AKAR.map((akar) => (
                <article
                  key={akar.id}
                  className="bg-[#F4F8FF] dark:bg-slate-800/50 border border-blue-200 dark:border-blue-900 rounded-2xl p-4 flex flex-col gap-2"
                >
                  <span className="font-mono text-xs font-bold text-[#1D4ED8] dark:text-[#FACC15]">
                    {akar.id} · Akar Masalah
                  </span>
                  <h3 className="font-bold text-sm text-[#0B1C30] dark:text-white">{akar.judul}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{akar.deskripsi}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Lima Pilar sebagai Tab */}
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-[#0B1C30] dark:text-white">Lima pilar SATU-BUKU</h2>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div role="tablist" aria-label="Lima pilar" className="lg:col-span-4 flex flex-col gap-2">
                {LIMA_PILAR.map((pilar, idx) => (
                  <button
                    key={pilar.id}
                    type="button"
                    role="tab"
                    aria-selected={activePilar === idx}
                    onClick={() => setActivePilar(idx)}
                    className={`text-left px-4 py-3 rounded-xl border text-sm font-semibold cursor-pointer transition-colors ${
                      activePilar === idx
                        ? 'bg-[#0B2A4A] text-[#FACC15] border-[#FACC15] shadow-sm'
                        : 'bg-[#F4F8FF] dark:bg-slate-800/50 text-slate-700 dark:text-slate-200 border-blue-200 dark:border-slate-700 hover:bg-blue-100/70 dark:hover:bg-slate-800'
                    }`}
                  >
                    {pilar.judul}
                  </button>
                ))}
              </div>

              <div className="lg:col-span-8 bg-[#F4F8FF] dark:bg-slate-800/50 border border-blue-200 dark:border-blue-900 rounded-2xl p-6 flex flex-col gap-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#0B1C30] dark:text-white">
                    {selectedPilar.judul}
                  </h3>
                  <span className="font-mono text-xs font-bold text-[#1D4ED8] dark:text-[#FACC15]">
                    Menjawab {selectedPilar.akar}
                  </span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedPilar.uraian}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-blue-200 dark:border-slate-700 text-xs">
                  <div>
                    <p className="text-slate-500 dark:text-slate-400 font-semibold">Sistem terkait</p>
                    <p className="text-[#0B1C30] dark:text-slate-100 mt-0.5">{selectedPilar.sistem}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400 font-semibold">Indikator</p>
                    <p className="text-[#0B1C30] dark:text-slate-100 mt-0.5">{selectedPilar.indikator}</p>
                  </div>
                  <div>
                    <p className="text-slate-500 dark:text-slate-400 font-semibold">Penanggung jawab</p>
                    <p className="text-[#0B1C30] dark:text-slate-100 mt-0.5">{selectedPilar.pj}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stepper 6 Langkah Mekanisme */}
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-[#0B1C30] dark:text-white">
              Enam langkah mekanisme
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ENAM_LANGKAH_MEKANISME.map((step) => (
                <article
                  key={step.langkah}
                  className="bg-[#F4F8FF] dark:bg-slate-800/50 border border-blue-200 dark:border-blue-900 rounded-2xl p-5 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#1D4ED8] dark:text-[#FACC15]">
                      Langkah {step.langkah}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      {step.aktor}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-[#0B1C30] dark:text-white">{step.judul}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.ringkas}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Bukan Hal Baru vs Yang Baru */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <article className="bg-[#F4F8FF] dark:bg-slate-800/50 border border-blue-200 dark:border-slate-700 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-[#0B1C30] dark:text-white">Bukan hal baru</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                Pencocokan dokumen lazim dalam pengendalian pembayaran di sektor publik maupun komersial.
              </p>
            </article>
            <article className="bg-[#0B2A4A] text-white border-2 border-[#FACC15] rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-[#FACC15]">Yang baru</h3>
              <p className="text-sm text-blue-100 mt-2 leading-relaxed">
                Aturan keputusan yang mengikat empat sistem yang sudah ada pada transfer Dana Desa ditambah peringkat bukti operasi dari sumber independen.
              </p>
            </article>
          </div>

          {/* 3 Accordion Keberatan */}
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-bold text-[#0B1C30] dark:text-white">
              Pertanyaan &amp; keberatan utama
            </h2>
            {KEBERATAN_ITEMS.map((item, idx) => {
              const open = openAcc === idx;
              return (
                <div
                  key={item.q}
                  className="bg-[#F4F8FF] dark:bg-slate-800/50 border border-blue-200 dark:border-blue-900 rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenAcc(open ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#0B1C30] dark:text-white">
                      {item.q}
                    </span>
                    {open ? (
                      <ChevronUp className="w-4 h-4 shrink-0 text-[#1D4ED8] dark:text-[#FACC15]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0 text-slate-500" />
                    )}
                  </button>
                  {open && (
                    <div className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* f. Dampak bagi warga desa + Pita CTA */}
      <section className="py-12 bg-[#F4F8FF] dark:bg-slate-950 border-t border-blue-100 dark:border-blue-900/60">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-8">
          <article className="bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-900 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-[#1D4ED8] dark:text-[#FACC15]">
                <Users className="w-5 h-5" aria-hidden="true" />
                <h2 className="text-lg font-bold text-[#0B1C30] dark:text-white">
                  Dampak bagi warga desa
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Aturan ini berpotensi mencegah pemotongan Dana Desa sebelum gerai berfungsi, berpotensi menjaga likuiditas belanja prioritas desa, dan berpotensi memperkuat pengawasan partisipatif warga melalui pengumuman status rekonsiliasi di tingkat desa.
              </p>
            </div>
            <a
              href="#/status"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHash('#/status');
              }}
              className="px-4 py-2.5 rounded-xl border border-blue-300 dark:border-blue-700 text-sm font-semibold text-[#1D4ED8] dark:text-[#FACC15] hover:bg-blue-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              Cek Status Gerai
            </a>
          </article>

          <div className="rounded-2xl bg-gradient-to-r from-[#04142E] via-[#0B2A4A] to-[#1D4ED8] text-white p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#FACC15]/40 shadow-lg">
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl sm:text-3xl font-bold">
                Cocok dulu, <span className="text-[#FACC15]">baru potong.</span>
              </h2>
              <p className="text-sm text-blue-100">
                Uji simulasi antarperan, rekonsiliasi tiga buku, dan jejak audit berantai hash secara langsung.
              </p>
            </div>
            <a
              href="#/masuk"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHash('#/masuk');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FACC15] hover:bg-[#FDE047] text-[#061B3A] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <span>Masuk Portal Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
