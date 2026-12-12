import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  Globe,
  ShieldCheck,
  Store,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SatuBukuLogo } from '../components/SatuBukuLogo';
import { GradientButton } from '../components/ui/gradient-button';
import { AnimatedNumber } from '../components/ui/animated-number';
import { ScrollingGridShader } from '../components/ui/grid-shader';
import { AiBadge } from '../components/UiPrimitives';

interface AlurStep {
  id: string;
  nomor: string;
  judul: string;
  ringkas: string;
  peran: string;
  mekanisme: string;
  dampakAkuntansi: string;
  contohKasus: string;
  ctaLabel: string;
  ctaHref: string;
  indikatorKunci: { label: string; nilai: string }[];
  icon: React.ComponentType<{ className?: string }>;
}

const ALUR_STEPS: AlurStep[] = [
  {
    id: 'bast',
    nomor: '01',
    judul: 'Registrasi Aset & Pengakuan BAST',
    ringkas: 'Satu nomor aset mengunci nilai serah terima antara pemberi aset dan pemerintah desa.',
    peran: 'Pemberi Aset & Pemerintah Desa',
    mekanisme:
      'Setiap gerai KDMP memperoleh satu nomor aset tunggal (contoh: KDMP-3301-0042). Nilai pada Berita Acara Serah Terima (BAST) langsung disandingkan dengan catatan neraca aset milik Pemerintah Desa.',
    dampakAkuntansi:
      'Apabila nilai BAST dan catatan neraca desa berbeda (seperti selisih Rp540 jt pada Desa Wonosari), sistem menandai status Tidak cocok dan menahan posting kewajiban.',
    contohKasus: 'KDMP-3301-0103 · Desa Wonosari (BAST Rp2,99 M vs Desa Rp2,45 M)',
    ctaLabel: 'Buka Detail Gerai Wonosari',
    ctaHref: '#/gerai/KDMP-3301-0103',
    indikatorKunci: [
      { label: 'Buku Terhubung', nilai: 'BAST ↔ Neraca Desa' },
      { label: 'Status Saat Selisih', nilai: 'Tidak cocok (Ditahan)' },
      { label: 'Nomor Aset Acuan', nilai: '1 Aset · 1 Identitas' },
    ],
    icon: FileCheck2,
  },
  {
    id: 'bukti',
    nomor: '02',
    judul: 'Verifikasi Bukti Operasi Lapangan',
    ringkas: 'Gerai wajib memenuhi bukti operasi peringkat A atau B sebelum cicilan disetujui.',
    peran: 'Pengelola Gerai & Pemerintah Desa',
    mekanisme:
      'Gerai yang baru melaporkan omzet manual berada pada peringkat bukti C dan otomatis Ditahan selama masa tenggang. Pengelola dapat menghubungkan data transaksi POS/kas atau mengunggah Berita Acara (BA) verval lapangan.',
    dampakAkuntansi:
      'Begitu bukti operasi naik ke peringkat A atau B, status gerai berubah dari Ditahan menjadi Cocok, dan komponen risiko bukti operasi turun 30 poin pada penyaringan AI simulasi.',
    contohKasus: 'KDMP-3301-0042 · Desa Sukamaju (Sisa masa tenggang 41 hari)',
    ctaLabel: 'Lengkapi Bukti Desa Sukamaju',
    ctaHref: '#/gerai/KDMP-3301-0042',
    indikatorKunci: [
      { label: 'Syarat Lolos', nilai: 'Peringkat Bukti A / B' },
      { label: 'Jalur Pemenuhan', nilai: 'POS Kasir / BA Verval' },
      { label: 'Efek Skor Risiko', nilai: '-30 Poin Otomatis' },
    ],
    icon: Store,
  },
  {
    id: 'pencocokan',
    nomor: '03',
    judul: 'Gerbang Pencocokan & Jurnal Otomatis',
    ringkas: 'Jurnal Cicilan Desember hanya diposting bila BAST, desa, dan tagihan bank selaras.',
    peran: 'Sistem Akuntansi SATU-BUKU & APIP/BPKP',
    mekanisme:
      'Sebelum akhir periode, gerbang pencocokan memeriksa keselarasan tiga buku sekaligus. Gerai dengan skor indikasi tinggi (simulasi AI) atau selisih nilai masuk ke Antrean Reviu APIP/BPKP.',
    dampakAkuntansi:
      'Selama berstatus Ditahan atau Tidak cocok, entri Cicilan Desember tersimpan sebagai Draf, ditahan. Saat status menjadi Cocok, jurnal otomatis berubah menjadi Diposting (Cocok).',
    contohKasus: 'Jurnal Otomatis KDMP-3301-0042 · Cicilan Desember Rp46,4 jt',
    ctaLabel: 'Lihat Jurnal & Laporan',
    ctaHref: '#/jurnal/KDMP-3301-0042',
    indikatorKunci: [
      { label: 'Status Sebelum Cocok', nilai: 'Draf, ditahan' },
      { label: 'Status Setelah Cocok', nilai: 'Diposting (Cocok)' },
      { label: 'Reviu Prioritas', nilai: 'Antrean APIP / BPKP' },
    ],
    icon: BookOpen,
  },
  {
    id: 'kpabun',
    nomor: '04',
    judul: 'Rekomendasi KPA BUN & Portal Publik',
    ringkas: 'Dana Desa hanya terpotong setelah rekomendasi Cocok dikirim ke KPA BUN.',
    peran: 'KPA BUN & Warga Desa',
    mekanisme:
      'Hanya daftar gerai berstatus Cocok yang dapat dikirim dalam bundel rekomendasi pembayaran ke KPA BUN. Warga dapat memantau status gerai desanya secara terbuka dan mengirim aduan lapangan.',
    dampakAkuntansi:
      'Pada Portal Publik, kolom Dibayar dari Dana Desa menampilkan Rp0 hingga status gerai Cocok dan rekomendasi resmi dikirim ke KPA BUN (Cocok · terkirim).',
    contohKasus: 'Portal Publik Transparansi Warga · Pencarian Nomor Aset / Desa',
    ctaLabel: 'Buka Portal Publik',
    ctaHref: '#/publik',
    indikatorKunci: [
      { label: 'Sebelum Terkirim', nilai: 'Rp0 dari Dana Desa' },
      { label: 'Sesudah Terkirim', nilai: 'Cocok · terkirim' },
      { label: 'Kanal Warga', nilai: 'Cek Status & Aduan' },
    ],
    icon: Globe,
  },
];

const BUKU_DETAILS = [
  {
    id: 'bast',
    label: '1. Buku BAST (Pemberi Aset)',
    ringkas: 'Menetapkan nomor aset tunggal dan nilai penyerahan resmi gerai KDMP.',
    detail:
      'Setiap pembangunan atau penyerahan gerai tercatat dengan satu nomor aset tetap (seperti KDMP-3301-0017 s.d. 0139). Nilai BAST menjadi patokan utama untuk menguji kelengkapan aset di desa.',
    contoh: 'Desa Karanganyar: BAST Rp2,95 M · Bukti A · Cocok',
    href: '#/gerai/KDMP-3301-0017',
    cta: 'Cek Gerai Karanganyar',
  },
  {
    id: 'desa',
    label: '2. Buku Desa (Neraca Pemerintah Desa)',
    ringkas: 'Memastikan aset desa tercatat sama dengan BAST dan dilengkapi bukti operasi A/B.',
    detail:
      'Pemerintah desa wajib mencatat aset penyertaan KDMP sebesar nilai BAST dan melampirkan bukti operasi berupa integrasi POS atau BA verval lapangan. Selisih sekecil apa pun akan ditahan.',
    contoh: 'Desa Wonosari: Catatan Desa Rp2,45 M vs BAST Rp2,99 M (Selisih Rp540 jt)',
    href: '#/gerai/KDMP-3301-0103',
    cta: 'Cek Selisih Wonosari',
  },
  {
    id: 'bank',
    label: '3. Buku Bank / KPA BUN (Kewajiban)',
    ringkas: 'Menahan tagihan cicilan apabila masih ada selisih atau bukti belum memadai.',
    detail:
      'Selama gerai masih berstatus Ditahan atau Tidak cocok, jurnal cicilan berada pada status Draf, ditahan dan tidak boleh direkomendasikan pemotongannya ke KPA BUN.',
    contoh: 'Desa Sukamaju: Tagihan Rp46,4 jt/bln menunggu pembuktian',
    href: '#/pencocokan',
    cta: 'Buka Pencocokan KPA BUN',
  },
];

export const BerandaPage: React.FC = () => {
  const { dasborAggregates } = useApp();
  const [activeStepId, setActiveStepId] = useState<string>(ALUR_STEPS[0].id);
  const [activeBukuId, setActiveBukuId] = useState<string>('bast');
  const [activeHeroKpi, setActiveHeroKpi] = useState<string | null>(null);

  const selectedStep =
    ALUR_STEPS.find((s) => s.id === activeStepId) || ALUR_STEPS[0];
  const selectedBuku =
    BUKU_DETAILS.find((b) => b.id === activeBukuId) || BUKU_DETAILS[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const heroKpiDetails: Record<
    string,
    { title: string; desc: string; actionLabel: string; href: string }
  > = {
    terdaftar: {
      title: '128 Gerai Terdaftar di Kab. Contoh',
      desc: 'Seluruh gerai telah memiliki nomor aset BAST unik dan dipantau keselarasan neraca desa serta bukti operasinya setiap bulan.',
      actionLabel: 'Lihat Daftar Gerai di Dasbor',
      href: '#/dasbor',
    },
    cocok: {
      title: `${dasborAggregates.cocok} Gerai Siap Direkomendasikan (Cocok)`,
      desc: 'Nilai BAST, catatan desa, dan tagihan bank telah selaras serta memiliki peringkat bukti operasi A atau B. Tagihan dapat dikirim ke KPA BUN.',
      actionLabel: 'Kirim Rekomendasi di Pencocokan',
      href: '#/pencocokan',
    },
    ditahan: {
      title: `${dasborAggregates.ditahan} Gerai Ditahan Sementara`,
      desc: 'Gerai berstatus Ditahan karena masih menggunakan bukti operasi peringkat C. Lengkapi data transaksi POS atau unggah BA verval untuk membuka tahanan.',
      actionLabel: 'Buka Gerai Sukamaju (Ditahan)',
      href: '#/gerai/KDMP-3301-0042',
    },
    antrean: {
      title: `${dasborAggregates.antrean} Gerai Masuk Antrean Reviu`,
      desc: 'Disaring berdasarkan selisih aset (seperti Desa Wonosari Rp540 jt) atau skor risiko AI simulasi ≥ 60 agar APIP/BPKP fokus memeriksa kasus berisiko.',
      actionLabel: 'Buka Antrean Reviu',
      href: '#/antrean',
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1C30]">
      {/* Top Bar: 3 zona bersih */}
      <header className="sticky top-0 z-30 bg-[#04142E]/95 backdrop-blur-md border-b border-[#38BDF8]/25">
        <div className="max-w-[1280px] mx-auto px-5 md:px-9 h-[72px] flex items-center justify-between gap-8">
          <SatuBukuLogo
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />

          <nav
            aria-label="Navigasi beranda"
            className="hidden md:flex items-center gap-6 text-[13.5px] font-semibold text-[#BFDBFE]"
          >
            <button
              type="button"
              onClick={() => scrollToSection('ringkasan-alur')}
              className="hover:text-[#FDE047] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ringkasan Alur
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('tiga-buku')}
              className="hover:text-[#FDE047] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Tiga Buku
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('simulasi-ai')}
              className="hover:text-[#FDE047] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Indikator AI
            </button>
            <a
              href="#/publik"
              className="hover:text-[#FDE047] transition-colors whitespace-nowrap shrink-0"
            >
              Portal Publik
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <GradientButton asChild variant="variant">
              <a href="#/dasbor">Masuk ke Dasbor</a>
            </GradientButton>
          </div>
        </div>
      </header>

      {/* Hero Section dengan Three.js ScrollingGridShader */}
      <section className="relative overflow-hidden bg-[#04142E] border-b border-[#38BDF8]/30">
        <ScrollingGridShader className="opacity-85" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#04142E]/70 via-[#04142E]/65 to-[#04142E]/95"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-9 py-14 md:py-20">
          <div className="max-w-3xl">
            <div className="text-[12.5px] font-bold uppercase tracking-[0.08em] text-[#FDE047]">
              Prototipe Rekonsiliasi Aset–Kewajiban · Satu Aset, Tiga Buku
            </div>
            <h1 className="mt-3 text-[34px] md:text-[52px] font-extrabold text-white leading-[1.12] tracking-tight text-balance">
              Rekonsiliasi Digital{' '}
              <span className="text-[#FDE047]">SATU-BUKU KDMP</span> Sebelum Dana Desa Terpotong
            </h1>
            <p className="mt-4 text-[16px] md:text-[17.5px] text-[#E2EEFF] leading-relaxed max-w-2xl">
              Menyelaraskan catatan BAST pemberi aset, neraca aset Pemerintah Desa, dan tagihan kewajiban Bank/KPA BUN dalam satu gerbang verifikasi yang akuntabel.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <GradientButton asChild variant="variant" className="min-h-[48px] px-7">
                <a href="#/dasbor">
                  <span>Buka Dasbor Rekonsiliasi</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </GradientButton>
              <GradientButton asChild variant="secondary" className="min-h-[48px] px-6">
                <a href="#/publik">Cek Portal Publik</a>
              </GradientButton>
            </div>
          </div>

          {/* 4 Kartu Ringkasan KPI Live (Klik untuk informasi komprehensif animatif) */}
          <div className="mt-10 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() =>
                setActiveHeroKpi((prev) => (prev === 'terdaftar' ? null : 'terdaftar'))
              }
              className={`flex-[1_1_190px] text-left gradient-card rounded-[14px] px-5 py-4 cursor-pointer transition-all hover:brightness-110 ${
                activeHeroKpi === 'terdaftar' ? 'ring-2 ring-[#FACC15]' : ''
              }`}
            >
              <div className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#93C5FD]">
                Gerai Terdaftar
              </div>
              <div className="text-[30px] font-extrabold text-white mt-1">
                <AnimatedNumber value={dasborAggregates.terdaftar} />
              </div>
              <div className="text-[12px] text-[#FDE047] mt-0.5 font-medium">
                Klik untuk rincian →
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveHeroKpi((prev) => (prev === 'cocok' ? null : 'cocok'))
              }
              className={`flex-[1_1_190px] text-left gradient-card rounded-[14px] px-5 py-4 cursor-pointer transition-all hover:brightness-110 ${
                activeHeroKpi === 'cocok' ? 'ring-2 ring-[#4ADE80]' : ''
              }`}
            >
              <div className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#93C5FD]">
                Siap Direkomendasikan
              </div>
              <div className="text-[30px] font-extrabold text-[#4ADE80] mt-1">
                <AnimatedNumber value={dasborAggregates.cocok} />
              </div>
              <div className="text-[12px] text-[#FDE047] mt-0.5 font-medium">
                Klik untuk rincian →
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveHeroKpi((prev) => (prev === 'ditahan' ? null : 'ditahan'))
              }
              className={`flex-[1_1_190px] text-left gradient-card-amber rounded-[14px] px-5 py-4 cursor-pointer transition-all hover:brightness-110 ${
                activeHeroKpi === 'ditahan' ? 'ring-2 ring-[#FACC15]' : ''
              }`}
            >
              <div className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#FDE047]">
                Ditahan Sementara
              </div>
              <div className="text-[30px] font-extrabold text-[#FACC15] mt-1">
                <AnimatedNumber value={dasborAggregates.ditahan} />
              </div>
              <div className="text-[12px] text-[#FEF3C7] mt-0.5 font-medium">
                Klik untuk rincian →
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveHeroKpi((prev) => (prev === 'antrean' ? null : 'antrean'))
              }
              className={`flex-[1_1_190px] text-left gradient-card-gold rounded-[14px] px-5 py-4 cursor-pointer transition-all hover:brightness-110 ${
                activeHeroKpi === 'antrean' ? 'ring-2 ring-[#FACC15]' : ''
              }`}
            >
              <div className="text-[12px] font-semibold uppercase tracking-[0.05em] text-[#FDE047]">
                Antrean Reviu
              </div>
              <div className="text-[30px] font-extrabold text-white mt-1">
                <AnimatedNumber value={dasborAggregates.antrean} />
              </div>
              <div className="text-[12px] text-[#FDE047] mt-0.5 font-medium">
                Klik untuk rincian →
              </div>
            </button>
          </div>

          {activeHeroKpi && heroKpiDetails[activeHeroKpi] && (
            <div
              key={activeHeroKpi}
              className="mt-4 gradient-card-subtle rounded-[14px] px-5 py-4 flex flex-wrap items-center justify-between gap-4 animate-panel-enter"
            >
              <div className="max-w-2xl">
                <div className="text-[15px] font-bold text-[#FDE047]">
                  {heroKpiDetails[activeHeroKpi].title}
                </div>
                <p className="text-[13.5px] text-[#E2EEFF] mt-1 leading-relaxed">
                  {heroKpiDetails[activeHeroKpi].desc}
                </p>
              </div>
              <GradientButton asChild variant="variant">
                <a href={heroKpiDetails[activeHeroKpi].href}>
                  <span>{heroKpiDetails[activeHeroKpi].actionLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </GradientButton>
            </div>
          )}
        </div>
      </section>

      {/* Ringkasan Alur Interaktif */}
      <section
        id="ringkasan-alur"
        className="max-w-[1280px] w-full mx-auto px-5 md:px-9 py-12 md:py-16"
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#A8861A]">
              Mekanisme Gerbang Cocok
            </div>
            <h2 className="text-[26px] md:text-[32px] font-extrabold text-[#061B3A] mt-1">
              Ringkasan Alur Rekonsiliasi Interaktif
            </h2>
            <p className="text-[14.5px] text-[#3A4160] mt-1.5 max-w-2xl">
              Klik salah satu tahap di bawah untuk melihat mekanisme pengendalian, dampak jurnal otomatis, dan tautan langsung ke simulasi layarnya.
            </p>
          </div>
          <span className="inline-flex items-center rounded-full bg-[#061B3A] border border-[#38BDF8]/40 px-3.5 py-1.5 text-[12px] font-semibold text-[#FDE047]">
            Prototipe · data contoh
          </span>
        </div>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ALUR_STEPS.map((step) => {
            const Icon = step.icon;
            const isSelected = step.id === activeStepId;

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStepId(step.id)}
                aria-pressed={isSelected}
                className={`text-left rounded-[14px] p-5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                  isSelected
                    ? 'gradient-card-gold ring-2 ring-[#FACC15] -translate-y-0.5'
                    : 'gradient-card-subtle hover:brightness-110'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[13px] font-extrabold text-[#FDE047]">
                    {step.nomor}
                  </span>
                  <Icon
                    className={`w-5 h-5 ${
                      isSelected ? 'text-[#FDE047]' : 'text-[#7DD3FC]'
                    }`}
                  />
                </div>
                <h3 className="mt-3 text-[16px] font-bold text-white leading-snug">
                  {step.judul}
                </h3>
                <p className="mt-2 text-[13px] text-[#BFDBFE] leading-relaxed">
                  {step.ringkas}
                </p>
                <div className="mt-4 text-[12px] font-bold text-[#FDE047] inline-flex items-center gap-1.5">
                  <span>{isSelected ? 'Sedang ditampilkan' : 'Lihat detail tahap'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>

        <div
          key={selectedStep.id}
          className="mt-5 gradient-card rounded-[16px] p-6 md:p-7 animate-panel-enter"
        >
          <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#38BDF8]/25">
            <div>
              <div className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#FDE047]">
                Tahap {selectedStep.nomor} · {selectedStep.peran}
              </div>
              <h3 className="text-[22px] font-extrabold text-white mt-1">
                {selectedStep.judul}
              </h3>
            </div>

            <GradientButton asChild variant="variant">
              <a href={selectedStep.ctaHref}>
                <span>{selectedStep.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </GradientButton>
          </div>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 flex flex-col gap-4">
              <div>
                <div className="text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#7DD3FC]">
                  Cara Kerja Sistem
                </div>
                <p className="mt-1.5 text-[14.5px] text-[#E2EEFF] leading-relaxed">
                  {selectedStep.mekanisme}
                </p>
              </div>

              <div>
                <div className="text-[12.5px] font-bold uppercase tracking-[0.04em] text-[#7DD3FC]">
                  Dampak Pengendalian & Akuntansi
                </div>
                <p className="mt-1.5 text-[14.5px] text-[#E2EEFF] leading-relaxed">
                  {selectedStep.dampakAkuntansi}
                </p>
              </div>

              <div className="rounded-[11px] border border-[#FACC15]/35 bg-[#04142E]/75 px-4 py-3 text-[13.5px] text-[#FDE047]">
                <strong className="font-bold">Contoh di Prototipe:</strong>{' '}
                <span className="text-white">{selectedStep.contohKasus}</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {selectedStep.indikatorKunci.map((indikator) => (
                <div
                  key={indikator.label}
                  className="rounded-[12px] border border-[#38BDF8]/30 bg-[#04142E]/80 px-4 py-3"
                >
                  <div className="text-[12px] text-[#93C5FD]">{indikator.label}</div>
                  <div className="text-[15px] font-bold text-white mt-0.5">
                    {indikator.nilai}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Arsitektur Tiga Buku Interaktif & Simulasi Indikator AI */}
      <section
        id="tiga-buku"
        className="max-w-[1280px] w-full mx-auto px-5 md:px-9 pb-14 flex flex-col gap-6"
      >
        <div className="flex flex-wrap gap-5">
          <div className="flex-[1.2_1_360px] gradient-card-subtle rounded-[16px] p-6">
            <div className="flex items-center gap-2 text-[#FDE047] text-[12px] font-bold uppercase tracking-[0.06em]">
              <ShieldCheck className="w-4 h-4" />
              <span>Rekonsiliasi Tripartit · Klik Tiap Buku</span>
            </div>
            <h2 className="text-[20px] font-extrabold text-white mt-1.5">
              Tiga Buku dalam Satu Gerbang Cocok
            </h2>
            <div className="mt-4 flex flex-col gap-3 text-[13.5px]">
              {BUKU_DETAILS.map((buku) => {
                const isSelected = buku.id === activeBukuId;
                return (
                  <button
                    key={buku.id}
                    type="button"
                    onClick={() => setActiveBukuId(buku.id)}
                    className={`w-full text-left rounded-[11px] border p-3.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#FACC15] bg-[#0B2A4A]'
                        : 'border-[#38BDF8]/25 bg-[#04142E]/70 hover:border-[#7DD3FC]/60'
                    }`}
                  >
                    <div className="font-bold text-[#FDE047]">{buku.label}</div>
                    <div className="text-[#E2EEFF] mt-0.5">{buku.ringkas}</div>
                  </button>
                );
              })}
            </div>

            <div
              key={selectedBuku.id}
              className="mt-4 rounded-[12px] border border-[#38BDF8]/35 bg-[#04142E]/85 p-4 animate-panel-enter"
            >
              <div className="text-[13px] font-bold text-[#7DD3FC]">
                Penjelasan {selectedBuku.label}
              </div>
              <p className="text-[13px] text-[#E2EEFF] mt-1 leading-relaxed">
                {selectedBuku.detail}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[#38BDF8]/20">
                <span className="text-[12px] font-medium text-[#FDE047]">
                  {selectedBuku.contoh}
                </span>
                <GradientButton asChild variant="secondary">
                  <a href={selectedBuku.href}>{selectedBuku.cta}</a>
                </GradientButton>
              </div>
            </div>
          </div>

          <div
            id="simulasi-ai"
            className="flex-[1_1_320px] gradient-card-gold rounded-[16px] p-6 flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center gap-2">
                <AiBadge />
                <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#FDE047]">
                  Penyaringan Indikatif
                </span>
              </div>
              <h2 className="text-[20px] font-extrabold text-white mt-2">
                Antrean Reviu Berbasis Skor Risiko AI (Simulasi)
              </h2>
              <p className="text-[13.5px] text-[#E2EEFF] mt-2 leading-relaxed">
                Sistem menghitung skor indikasi dari pola omzet bulat, peringkat bukti operasi, anomali biaya di atas median, dan riwayat desa. Hasil AI bersifat simulasi indikatif untuk membantu prioritas pemeriksa APIP/BPKP.
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                <div className="flex-[1_1_130px] rounded-[11px] border border-[#38BDF8]/30 bg-[#04142E]/75 px-3.5 py-3">
                  <div className="text-[12px] text-[#93C5FD]">Gerai Antrean</div>
                  <div className="text-[22px] font-extrabold text-[#FDE047] mt-0.5">
                    <AnimatedNumber value={dasborAggregates.antrean} />
                  </div>
                </div>
                <div className="flex-[1_1_130px] rounded-[11px] border border-[#38BDF8]/30 bg-[#04142E]/75 px-3.5 py-3">
                  <div className="text-[12px] text-[#93C5FD]">Tagihan Siap</div>
                  <div className="text-[22px] font-extrabold text-[#4ADE80] mt-0.5">
                    <AnimatedNumber value={dasborAggregates.tagihanSiap} />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <GradientButton asChild variant="variant">
                <a href="#/antrean">
                  <ClipboardCheck className="w-4 h-4" />
                  <span>Buka Antrean Reviu</span>
                </a>
              </GradientButton>
              <GradientButton asChild variant="secondary">
                <a href="#/pencocokan">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Lihat Pencocokan</span>
                </a>
              </GradientButton>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Bersih */}
      <footer className="mt-auto bg-[#04142E] border-t border-[#38BDF8]/25 text-[#BFDBFE]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-9 py-7 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-[8px] bg-[#C9A227] flex items-center justify-center text-[#04142E] font-extrabold text-[13px]">
              SB
            </div>
            <div>
              <div className="text-[14px] font-bold text-white">SATU-BUKU KDMP</div>
              <div className="text-[12px] text-[#93C5FD]">
                Prototipe rekonsiliasi tiga buku · data contoh
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[13px] font-medium">
            <a href="#/dasbor" className="hover:text-[#FDE047]">
              Dasbor
            </a>
            <a href="#/gerai/KDMP-3301-0042" className="hover:text-[#FDE047]">
              Detail Gerai
            </a>
            <a href="#/jurnal/KDMP-3301-0042" className="hover:text-[#FDE047]">
              Jurnal & Laporan
            </a>
            <a href="#/pencocokan" className="hover:text-[#FDE047]">
              Pencocokan
            </a>
            <a href="#/antrean" className="hover:text-[#FDE047]">
              Antrean Reviu
            </a>
            <a href="#/publik" className="hover:text-[#FDE047]">
              Portal Publik
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
