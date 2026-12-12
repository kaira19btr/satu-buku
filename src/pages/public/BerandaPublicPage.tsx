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
import { AnimatedNumber } from '../../components/ui/animated-number';
import { GradientButton } from '../../components/ui/gradient-button';
import { ScrollingGridShader } from '../../components/ui/grid-shader';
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
      {/* a. Hero Biru & Kuning Futuristik dengan ScrollingGridShader */}
      <section className="relative overflow-hidden py-14 md:py-20 bg-[#04142E] text-[#E2EEFF] border-b border-blue-900">
        <ScrollingGridShader
          className="pointer-events-none absolute inset-0"
          speed={0.09}
          scale={11.5}
          baseColor="#04142E"
          lineColor="#2563EB"
          accentColor="#FACC15"
        />
        {/* Readability gradient veil without backdrop-blur */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#04142E]/88 via-[#071D40]/65 to-[#04142E]/50"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#FACC15]">
              <span>INESCO ACC OF UMP 2026</span>
              <span aria-hidden="true">·</span>
              <span className="text-blue-200">Ethics, Governance &amp; Integrity</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-[#E2EEFF] text-balance leading-[1.1]">
              Satu Aset,{' '}
              <span className="text-[#FACC15]">Tiga Buku.</span>
            </h1>

            <p className="text-base sm:text-lg text-blue-100 max-w-prose leading-relaxed">
              Rekonsiliasi digital berintegritas atas aset–kewajiban Koperasi Desa/Kelurahan Merah Putih dengan aturan{' '}
              <strong className="text-[#FACC15] font-semibold">cocok dulu, baru potong</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <GradientButton asChild variant="variant" size="default">
                <a
                  href="#/masuk"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHash('#/masuk');
                  }}
                >
                  <span>Masuk Portal Demo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </GradientButton>
              <GradientButton
                type="button"
                variant="default"
                size="default"
                onClick={() => {
                  const el = document.getElementById('konsep');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Pahami Konsepnya</span>
              </GradientButton>
            </div>

            <p className="text-xs text-blue-200/80">
              Prototipe gagasan, bukan sistem resmi pemerintah.
            </p>
          </div>

          {/* Kanan: Interactive Futuristic Emblem & Tri-Buku Core Visual */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[440px] rounded-2xl gradient-card-gold p-6 shadow-2xl flex flex-col items-center gap-5">
              <div className="text-center">
                <p className="text-xs font-semibold text-[#FACC15]">
                  Kunci Rekonsiliasi Tunggal
                </p>
                <p className="text-xs text-blue-200 mt-0.5">
                  Klik logo futuristik untuk memicu animasi penyelarasan tiga buku
                </p>
              </div>

              <div className="py-2 flex flex-col items-center gap-2">
                <SatuBukuLogo
                  size="xl"
                  darkSurface
                  onClick={() => setHeroBurstCount((c) => c + 1)}
                />
                {heroBurstCount > 0 && (
                  <p className="text-xs font-semibold text-[#FACC15] transition-opacity">
                    Tiga buku tersinkron pada satu nomor aset (klik #<AnimatedNumber value={heroBurstCount} duration={300} />)
                  </p>
                )}
              </div>

              {/* Three Connected Ledger Nodes */}
              <div className="grid grid-cols-3 gap-2.5 w-full">
                <div
                  className={`rounded-xl p-3 text-center transition-colors ${
                    heroBurstCount > 0
                      ? 'gradient-card-gold'
                      : 'gradient-card-subtle'
                  }`}
                >
                  <Landmark className="w-4 h-4 text-[#FACC15] mx-auto mb-1" aria-hidden="true" />
                  <p className="text-[11px] font-bold text-[#E2EEFF]">Buku 1</p>
                  <p className="text-[10px] text-blue-200">Agrinas &amp; Bank</p>
                </div>

                <div
                  className={`rounded-xl p-3 text-center transition-colors ${
                    heroBurstCount > 0
                      ? 'gradient-card-gold'
                      : 'gradient-card-subtle'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-[#FACC15] mx-auto mb-1" aria-hidden="true" />
                  <p className="text-[11px] font-bold text-[#E2EEFF]">Buku 2</p>
                  <p className="text-[10px] text-blue-200">Pemilik Aset</p>
                </div>

                <div
                  className={`rounded-xl p-3 text-center transition-colors ${
                    heroBurstCount > 0
                      ? 'gradient-card-gold'
                      : 'gradient-card-subtle'
                  }`}
                >
                  <Store className="w-4 h-4 text-[#FACC15] mx-auto mb-1" aria-hidden="true" />
                  <p className="text-[11px] font-bold text-[#E2EEFF]">Buku 3</p>
                  <p className="text-[10px] text-blue-200">Koperasi Desa</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* b. Tiga Kartu Angka Resmi */}
      <section className="py-12 bg-white dark:bg-[#04142E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <article className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-2 transition-transform duration-200 hover:-translate-y-0.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-3xl font-bold text-[#FACC15]">
                  <AnimatedNumber value={30725} duration={1100} />
                </span>
                <span className="w-10 h-10 rounded-xl bg-[#FACC15]/15 border border-[#FACC15]/35 flex items-center justify-center">
                  <Store className="w-5 h-5 text-[#FACC15]" aria-hidden="true" />
                </span>
              </div>
              <p className="text-sm text-blue-100">
                gerai rampung dibangun (23 Nov 2026)
              </p>
            </article>

            <article className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-2 transition-transform duration-200 hover:-translate-y-0.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-3xl font-bold text-[#7DD3FC]">
                  <AnimatedNumber value={2589} duration={1050} />
                </span>
                <span className="w-10 h-10 rounded-xl bg-sky-400/15 border border-sky-400/35 flex items-center justify-center">
                  <ReceiptText className="w-5 h-5 text-[#7DD3FC]" aria-hidden="true" />
                </span>
              </div>
              <p className="text-sm text-blue-100">
                tercatat bertransaksi (<AnimatedNumber value={8.43} decimals={2} suffix="%" duration={1000} className="font-mono font-semibold text-[#FACC15]" />)
              </p>
            </article>

            <article className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-2 transition-transform duration-200 hover:-translate-y-0.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-3xl font-bold text-[#FACC15]">
                  <AnimatedNumber value={58.03} decimals={2} suffix="%" duration={1150} />
                </span>
                <span className="w-10 h-10 rounded-xl bg-[#FACC15]/15 border border-[#FACC15]/35 flex items-center justify-center">
                  <Landmark className="w-5 h-5 text-[#FACC15]" aria-hidden="true" />
                </span>
              </div>
              <p className="text-sm text-blue-100">
                pagu Dana Desa 2026 untuk dukungan KDMP (<AnimatedNumber value={34.57} decimals={2} prefix="Rp" suffix=" triliun" duration={1150} className="font-mono font-semibold text-[#7DD3FC]" />)
              </p>
            </article>
          </div>

          <p className="text-xs text-slate-600 dark:text-blue-200/80 flex items-start sm:items-center gap-1.5">
            <Info className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0 text-[#1D4ED8] dark:text-[#FACC15]" aria-hidden="true" />
            <span>
              Catatan: status operasi Mei (<AnimatedNumber value={1061} duration={800} className="font-mono" /> diresmikan) dan November (<AnimatedNumber value={2589} duration={800} className="font-mono" /> bertransaksi) berbeda definisi, tidak dibandingkan sebagai tren.
            </span>
          </p>
        </div>
      </section>

      {/* c. Mengapa penting */}
      <section className="py-12 bg-white dark:bg-[#04142E] border-y border-slate-200 dark:border-blue-900/60">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 gradient-card rounded-2xl p-6 shadow-lg">
            <h2 className="text-sm font-bold text-[#E2EEFF] mb-4">
              Perkembangan Gerai Rampung Dibangun (2026)
            </h2>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={GROWTH_DATA} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(56, 189, 248, 0.16)" vertical={false} />
                  <XAxis dataKey="tahap" tick={{ fontSize: 12, fill: '#93C5FD' }} axisLine={{ stroke: '#1E4976' }} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#93C5FD' }} axisLine={{ stroke: '#1E4976' }} tickLine={false} />
                  <Tooltip
                    formatter={(val) => [
                      `${Number(val ?? 0).toLocaleString('id-ID')} gerai`,
                      'Gerai rampung',
                    ]}
                    contentStyle={{
                      backgroundColor: '#04142E',
                      borderColor: '#1E4976',
                      borderRadius: '12px',
                      color: '#E2EEFF',
                      fontSize: '12px',
                    }}
                    itemStyle={{ color: '#FACC15' }}
                  />
                  <Bar dataKey="gerai" radius={[8, 8, 0, 0]}>
                    {GROWTH_DATA.map((_, idx) => (
                      <Cell key={idx} fill={idx === 3 ? '#FACC15' : '#38BDF8'} />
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
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
              Mengapa penting
            </h2>
            <p className="text-base text-slate-600 dark:text-blue-100 leading-relaxed">
              Gerai baru rampung wajar belum bertransaksi, dan pemerintah membingkai kendalanya sebagai pasokan barang subsidi dari BUMN. Namun pembayaran cicilan belum disyaratkan pada gerai yang terbukti berfungsi. Celah itu yang dapat ditutup akuntansi.
            </p>
          </div>
        </div>
      </section>

      {/* d. Diagram Satu gerai hidup di tiga buku */}
      <section className="py-12 bg-white dark:bg-[#04142E]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
                Satu gerai hidup di tiga buku
              </h2>
              <p className="text-sm text-slate-600 dark:text-blue-200/85">
                Bandingkan kondisi tanpa kunci rekonsiliasi dengan kondisi setelah aturan SATU-BUKU diterapkan.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Toggle diagram tiga buku"
              className="inline-flex items-center gap-2 p-1.5 rounded-2xl gradient-card-subtle"
            >
              <GradientButton
                type="button"
                role="tab"
                size="sm"
                variant={diagramMode === 'sebelum' ? 'variant' : 'secondary'}
                aria-selected={diagramMode === 'sebelum'}
                onClick={() => setDiagramMode('sebelum')}
              >
                Sebelum
              </GradientButton>
              <GradientButton
                type="button"
                role="tab"
                size="sm"
                variant={diagramMode === 'sesudah' ? 'variant' : 'secondary'}
                aria-selected={diagramMode === 'sesudah'}
                onClick={() => setDiagramMode('sesudah')}
              >
                Sesudah
              </GradientButton>
            </div>
          </div>

          {diagramMode === 'sebelum' ? (
            <div className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col items-center gap-6">
              <div className="px-6 py-4 rounded-2xl gradient-card-danger text-center">
                <p className="font-semibold text-[#FEE2E2]">
                  <AnimatedNumber value={1} duration={400} /> gerai, plafon kredit Rp<AnimatedNumber value={3} duration={600} /> miliar
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-300 mt-1">
                  <LockOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>tanpa kunci rekonsiliasi</span>
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                <article className="rounded-2xl gradient-card-danger p-5">
                  <span className="text-xs font-semibold text-red-300">Buku 1</span>
                  <h3 className="font-bold text-[#E2EEFF] mt-1">Agrinas &amp; bank</h3>
                  <p className="text-sm text-blue-100/90 mt-1">
                    Utang kredit dicatat dan ditagih berdasarkan dokumen serah terima.
                  </p>
                </article>
                <article className="rounded-2xl gradient-card-danger p-5">
                  <span className="text-xs font-semibold text-red-300">Buku 2</span>
                  <h3 className="font-bold text-[#E2EEFF] mt-1">Pemilik aset</h3>
                  <p className="text-sm text-blue-100/90 mt-1">
                    Nilai perolehan belum jelas dasar pengakuannya di buku desa/daerah.
                  </p>
                </article>
                <article className="rounded-2xl gradient-card-danger p-5">
                  <span className="text-xs font-semibold text-red-300">Buku 3</span>
                  <h3 className="font-bold text-[#E2EEFF] mt-1">Koperasi</h3>
                  <p className="text-sm text-blue-100/90 mt-1">
                    Gedung digunakan tanpa dasar pencatatan dan kontrak pemanfaatan yang baku.
                  </p>
                </article>
              </div>
            </div>
          ) : (
            <div className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col items-center gap-6">
              <div className="px-6 py-4 rounded-2xl gradient-card-gold text-center shadow-md">
                <div className="inline-flex items-center gap-2 font-bold text-[#FACC15]">
                  <Lock className="w-4 h-4" aria-hidden="true" />
                  <span>Satu nomor aset</span>
                </div>
                <p className="text-xs text-blue-100 mt-1">
                  Menautkan ketiga buku · Aturan &quot;Cocok dulu, baru potong&quot;
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                <article className="rounded-2xl gradient-card-subtle p-5">
                  <span className="text-xs font-semibold text-[#FACC15]">
                    Tersinkron · Buku 1
                  </span>
                  <h3 className="font-bold text-[#E2EEFF] mt-1">Agrinas &amp; bank</h3>
                  <p className="text-sm text-blue-100/90 mt-1">
                    KPA BUN merekomendasikan pemotongan hanya bila empat bukti berstatus Cocok.
                  </p>
                </article>
                <article className="rounded-2xl gradient-card-subtle p-5">
                  <span className="text-xs font-semibold text-[#FACC15]">
                    Tersinkron · Buku 2
                  </span>
                  <h3 className="font-bold text-[#E2EEFF] mt-1">Pemilik aset</h3>
                  <p className="text-sm text-blue-100/90 mt-1">
                    Aset tetap dicatat sebesar biaya perolehan pada BAST di Sipades/Siskeudes.
                  </p>
                </article>
                <article className="rounded-2xl gradient-card-subtle p-5">
                  <span className="text-xs font-semibold text-[#FACC15]">
                    Tersinkron · Buku 3
                  </span>
                  <h3 className="font-bold text-[#E2EEFF] mt-1">Koperasi</h3>
                  <p className="text-sm text-blue-100/90 mt-1">
                    Kontrak pemanfaatan ditandatangani dan laporan operasi ditautkan ke jejak pihak ketiga.
                  </p>
                </article>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* e. Konsep (#konsep) */}
      <section id="konsep" className="scroll-mt-20 py-14 bg-white dark:bg-[#04142E] border-t border-slate-200 dark:border-blue-900/60">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-12">
          {/* Lima Akar Masalah */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
                  Lima akar masalah
                </h2>
                <p className="text-sm text-slate-600 dark:text-blue-200/85">
                  Diagnosis akuntansi atas tata kelola pencatatan dan otorisasi gerai KDMP.
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl gradient-card-amber text-xs">
                <Info className="w-4 h-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
                <span>
                  <AnimatedNumber value={77} duration={800} className="font-mono font-bold text-[#FACC15]" /> dari{' '}
                  <AnimatedNumber value={364} duration={900} className="font-mono font-bold text-[#FACC15]" /> kasus korupsi sektor desa (ICW 2024) · Ombudsman meninjau{' '}
                  <AnimatedNumber value={14} duration={700} className="font-mono font-bold text-[#FACC15]" /> gerai di enam daerah.
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {LIMA_AKAR.map((akar) => (
                <article
                  key={akar.id}
                  className="gradient-card rounded-2xl p-4 flex flex-col gap-2"
                >
                  <span className="font-mono text-xs font-bold text-[#FACC15]">
                    {akar.id} · Akar Masalah
                  </span>
                  <h3 className="font-bold text-sm text-[#E2EEFF]">{akar.judul}</h3>
                  <p className="text-xs text-blue-100/85 leading-relaxed">{akar.deskripsi}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Lima Pilar sebagai Tab */}
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">Lima pilar SATU-BUKU</h2>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div role="tablist" aria-label="Lima pilar" className="lg:col-span-4 flex flex-col gap-2">
                {LIMA_PILAR.map((pilar, idx) => (
                  <GradientButton
                    key={pilar.id}
                    type="button"
                    role="tab"
                    size="md"
                    variant={activePilar === idx ? 'variant' : 'secondary'}
                    aria-selected={activePilar === idx}
                    onClick={() => setActivePilar(idx)}
                    className="w-full justify-start text-left whitespace-normal py-3"
                  >
                    {pilar.judul}
                  </GradientButton>
                ))}
              </div>

              <div className="lg:col-span-8 gradient-card rounded-2xl p-6 flex flex-col gap-4 shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-[#E2EEFF]">
                    {selectedPilar.judul}
                  </h3>
                  <span className="font-mono text-xs font-bold text-[#FACC15]">
                    Menjawab {selectedPilar.akar}
                  </span>
                </div>
                <p className="text-sm text-blue-100 leading-relaxed">
                  {selectedPilar.uraian}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-blue-400/25 text-xs">
                  <div>
                    <p className="text-[#7DD3FC] font-semibold">Sistem terkait</p>
                    <p className="text-[#E2EEFF] mt-0.5">{selectedPilar.sistem}</p>
                  </div>
                  <div>
                    <p className="text-[#7DD3FC] font-semibold">Indikator</p>
                    <p className="text-[#E2EEFF] mt-0.5">{selectedPilar.indikator}</p>
                  </div>
                  <div>
                    <p className="text-[#7DD3FC] font-semibold">Penanggung jawab</p>
                    <p className="text-[#E2EEFF] mt-0.5">{selectedPilar.pj}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stepper 6 Langkah Mekanisme */}
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
              Enam langkah mekanisme
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {ENAM_LANGKAH_MEKANISME.map((step) => (
                <article
                  key={step.langkah}
                  className="gradient-card rounded-2xl p-5 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#FACC15]">
                      Langkah <AnimatedNumber value={step.langkah} duration={500} />
                    </span>
                    <span className="text-[11px] font-medium text-sky-300">
                      {step.aktor}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-[#E2EEFF]">{step.judul}</h3>
                  <p className="text-xs text-blue-100/85 leading-relaxed">
                    {step.ringkas}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Bukan Hal Baru vs Yang Baru */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <article className="gradient-card rounded-2xl p-6">
              <h3 className="text-lg font-bold text-[#E2EEFF]">Bukan hal baru</h3>
              <p className="text-sm text-blue-100/90 mt-2 leading-relaxed">
                Pencocokan dokumen lazim dalam pengendalian pembayaran di sektor publik maupun komersial.
              </p>
            </article>
            <article className="gradient-card-gold rounded-2xl p-6 shadow-md">
              <h3 className="text-lg font-bold text-[#FACC15]">Yang baru</h3>
              <p className="text-sm text-blue-100 mt-2 leading-relaxed">
                Aturan keputusan yang mengikat empat sistem yang sudah ada pada transfer Dana Desa ditambah peringkat bukti operasi dari sumber independen.
              </p>
            </article>
          </div>

          {/* 3 Accordion Keberatan */}
          <div className="flex flex-col gap-3">
            <h2 className="text-2xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
              Pertanyaan &amp; keberatan utama
            </h2>
            {KEBERATAN_ITEMS.map((item, idx) => {
              const open = openAcc === idx;
              return (
                <div
                  key={item.q}
                  className="gradient-card rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenAcc(open ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#E2EEFF]">
                      {item.q}
                    </span>
                    {open ? (
                      <ChevronUp className="w-4 h-4 shrink-0 text-[#FACC15]" />
                    ) : (
                      <ChevronDown className="w-4 h-4 shrink-0 text-sky-300" />
                    )}
                  </button>
                  {open && (
                    <div className="px-5 pb-4 text-sm text-blue-100/90 leading-relaxed">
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
      <section className="py-12 bg-white dark:bg-[#04142E] border-t border-slate-200 dark:border-blue-900/60">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-8">
          <article className="gradient-card-teal rounded-2xl p-6 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-[#FACC15]">
                <Users className="w-5 h-5" aria-hidden="true" />
                <h2 className="text-lg font-bold text-[#E2EEFF]">
                  Dampak bagi warga desa
                </h2>
              </div>
              <p className="text-sm text-blue-100 leading-relaxed">
                Aturan ini berpotensi mencegah pemotongan Dana Desa sebelum gerai berfungsi, berpotensi menjaga likuiditas belanja prioritas desa, dan berpotensi memperkuat pengawasan partisipatif warga melalui pengumuman status rekonsiliasi di tingkat desa.
              </p>
            </div>
            <GradientButton asChild variant="default" size="md" className="shrink-0">
              <a
                href="#/status"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHash('#/status');
                }}
              >
                Cek Status Gerai
              </a>
            </GradientButton>
          </article>

          <div className="rounded-2xl gradient-card-gold p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg">
            <div className="flex flex-col gap-1">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#E2EEFF]">
                Cocok dulu, <span className="text-[#FACC15]">baru potong.</span>
              </h2>
              <p className="text-sm text-blue-100">
                Uji simulasi antarperan, rekonsiliasi tiga buku, dan jejak audit berantai hash secara langsung.
              </p>
            </div>
            <GradientButton asChild variant="variant" size="default" className="shrink-0">
              <a
                href="#/masuk"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHash('#/masuk');
                }}
              >
                <span>Masuk Portal Demo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </GradientButton>
          </div>
        </div>
      </section>
    </div>
  );
}
