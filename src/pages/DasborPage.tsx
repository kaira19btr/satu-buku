import React, { useState } from 'react';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AiBadge, PageHeader, StatusChip } from '../components/UiPrimitives';
import { GradientButton } from '../components/ui/gradient-button';
import { AnimatedNumber } from '../components/ui/animated-number';

export const DasborPage: React.FC = () => {
  const { geraiList, dasborAggregates } = useApp();
  const [selectedKpi, setSelectedKpi] = useState<string | null>(null);
  const [selectedAiTile, setSelectedAiTile] = useState<string | null>(null);
  const [selectedGeraiId, setSelectedGeraiId] = useState<string | null>(null);

  const geraiUtama = geraiList.filter((g) => g.dalamPencocokan);

  const total = dasborAggregates.terdaftar || 1;
  const pctCocok = Math.round((dasborAggregates.cocok / total) * 100);
  const pctDitahan = Math.round((dasborAggregates.ditahan / total) * 100);
  const pctTidakCocok = Math.max(0, 100 - pctCocok - pctDitahan);

  const gerai0042 = geraiList.find((g) => g.id === 'KDMP-3301-0042');
  const gerai0103 = geraiList.find((g) => g.id === 'KDMP-3301-0103');
  const inspectedGerai = geraiList.find((g) => g.id === selectedGeraiId);

  const kpiInfo: Record<
    string,
    { judul: string; rincian: string; tindakLanjut: string; href: string; cta: string }
  > = {
    terdaftar: {
      judul: 'Total 128 Gerai Terdaftar (Kab. Contoh, Jawa Tengah)',
      rincian:
        'Mencakup seluruh gerai KDMP yang telah memperoleh nomor aset BAST tunggal. Setiap gerai dipantau keselarasan tiga bukunya sebelum penarikan cicilan Dana Desa.',
      tindakLanjut: 'Pantau status keselarasan tiap gerai pada tabel pemantauan atau buka halaman Pencocokan.',
      href: '#/pencocokan',
      cta: 'Buka Daftar Pencocokan',
    },
    cocok: {
      judul: `${dasborAggregates.cocok} Gerai Berstatus Cocok (Siap Direkomendasikan)`,
      rincian:
        'Gerai berstatus Cocok telah memiliki nilai BAST yang sama dengan neraca desa, tagihan bank terverifikasi, serta peringkat bukti operasi A atau B.',
      tindakLanjut: 'Kirim daftar gerai Cocok yang belum terkirim ke KPA BUN melalui menu Pencocokan.',
      href: '#/pencocokan',
      cta: 'Kirim Rekomendasi KPA BUN',
    },
    ditahan: {
      judul: `${dasborAggregates.ditahan} Gerai Berstatus Ditahan`,
      rincian:
        'Pembayaran ditahan sementara karena bukti operasi masih pada peringkat C (laporan manual) dan belum terhubung ke data transaksi POS atau BA verval.',
      tindakLanjut: 'Lengkapi bukti transaksi/BA verval pada gerai Sukamaju (KDMP-3301-0042) untuk membuka status Cocok.',
      href: '#/gerai/KDMP-3301-0042',
      cta: 'Buka Detail Gerai Sukamaju',
    },
    antrean: {
      judul: `${dasborAggregates.antrean} Gerai di Antrean Reviu Prioritas`,
      rincian:
        'Memuat gerai dengan skor indikasi AI simulasi ≥ 60 atau memiliki selisih nilai pencatatan antara BAST dan Buku Desa (contoh: Desa Wonosari selisih Rp540 jt).',
      tindakLanjut: 'Tugaskan pemeriksa APIP/BPKP pada antrean yang belum memiliki reviewer.',
      href: '#/antrean',
      cta: 'Buka Antrean Reviu',
    },
  };

  const aiTiles = [
    {
      id: 'inkonsisten',
      angka: 7,
      judul: 'Dokumen tidak konsisten',
      detail:
        'Simulasi AI mendeteksi 7 berkas dengan ketidaksesuaian nilai nominal atau tanggal antar-dokumen BAST, neraca desa, dan tagihan bank.',
      contoh: 'Contoh: KDMP-3301-0103 Desa Wonosari (Selisih Rp540 jt)',
      href: '#/pencocokan',
      cta: 'Periksa di Pencocokan',
    },
    {
      id: 'omzet',
      angka: 3,
      judul: 'Omzet angka bulat berulang',
      detail:
        'Terdapat 3 gerai yang melaporkan pendapatan bulanan berupa angka bulat identik selama 3 bulan berturut-turut tanpa lampiran POS.',
      contoh: 'Contoh: KDMP-3301-0042 Desa Sukamaju (+17 poin skor indikasi)',
      href: '#/antrean',
      cta: 'Lihat di Antrean Reviu',
    },
    {
      id: 'biaya',
      angka: 5,
      judul: 'Biaya operasional di atas median',
      detail:
        'Sebanyak 5 gerai mencatat rasio beban operasional melampaui median klaster kabupaten sehingga memerlukan konfirmasi bukti pengeluaran.',
      contoh: 'Contoh: KDMP-3301-0103 Desa Wonosari (+42% di atas median)',
      href: '#/antrean',
      cta: 'Lihat di Antrean Reviu',
    },
    {
      id: 'foto',
      angka: 2,
      judul: 'Foto gerai terindikasi mirip',
      detail:
        'Pemindaian visual simulasi menandai 2 unggahan foto verifikasi gerai yang sangat mirip dengan foto gerai lain dan perlu verval ulang.',
      contoh: 'Contoh: KDMP-3301-0066 Desa Banyuurip (APIP Kab. 2)',
      href: '#/antrean',
      cta: 'Lihat di Antrean Reviu',
    },
  ];

  const selectedAiDetail = aiTiles.find((t) => t.id === selectedAiTile);

  return (
    <>
      <PageHeader
        eyebrow="RINGKASAN KABUPATEN · DESEMBER 2026"
        title="Dasbor Rekonsiliasi KDMP"
        menuGuide={{
          ringkas:
            'Dasbor ini menyajikan kondisi rekonsiliasi tiga buku di tingkat kabupaten secara menyeluruh. Klik kartu KPI, kotak indikator AI, atau baris tabel untuk membaca informasi detailnya.',
          tujuan:
            'Memastikan hanya gerai yang selaras antara BAST, neraca desa, dan bukti operasi A/B yang direkomendasikan pembayarannya.',
          aturanKunci:
            'Status Ditahan dan Tidak cocok otomatis menghentikan rekomendasi KPA BUN hingga bukti dilengkapi atau selisih diselesaikan.',
          caraPakai:
            'Klik salah satu kartu KPI, indikator AI, atau baris gerai di bawah untuk membuka panel penjelasan lengkap dan tautan aksinya.',
        }}
      />

      {/* Baris 1: 4 Kartu KPI (klik untuk detail animatif) */}
      <section aria-label="Ringkasan KPI" className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => setSelectedKpi((v) => (v === 'terdaftar' ? null : 'terdaftar'))}
            className={`flex-[1_1_180px] text-left gradient-card rounded-[14px] px-5 py-[18px] cursor-pointer transition-all hover:brightness-110 ${
              selectedKpi === 'terdaftar' ? 'ring-2 ring-[#FACC15]' : ''
            }`}
          >
            <div className="text-[12.5px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
              Gerai terdaftar
            </div>
            <div className="text-[32px] font-extrabold text-white leading-tight mt-1.5">
              <AnimatedNumber value={dasborAggregates.terdaftar} />
            </div>
            <div className="text-[12px] text-[#BFDBFE] mt-1">
              Kab. Contoh · klik untuk rincian
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedKpi((v) => (v === 'cocok' ? null : 'cocok'))}
            className={`flex-[1_1_180px] text-left gradient-card rounded-[14px] px-5 py-[18px] cursor-pointer transition-all hover:brightness-110 ${
              selectedKpi === 'cocok' ? 'ring-2 ring-[#4ADE80]' : ''
            }`}
          >
            <div className="text-[12.5px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
              Siap direkomendasikan
            </div>
            <div className="text-[32px] font-extrabold text-[#4ADE80] leading-tight mt-1.5">
              <AnimatedNumber value={dasborAggregates.cocok} />
            </div>
            <div className="text-[12px] text-[#BFDBFE] mt-1">
              Status Cocok · klik untuk rincian
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedKpi((v) => (v === 'ditahan' ? null : 'ditahan'))}
            className={`flex-[1_1_180px] text-left gradient-card-amber rounded-[14px] px-5 py-[18px] cursor-pointer transition-all hover:brightness-110 ${
              selectedKpi === 'ditahan' ? 'ring-2 ring-[#FACC15]' : ''
            }`}
          >
            <div className="text-[12.5px] font-semibold uppercase tracking-[0.04em] text-[#FDE047]">
              Ditahan
            </div>
            <div className="text-[32px] font-extrabold text-[#FACC15] leading-tight mt-1.5">
              <AnimatedNumber value={dasborAggregates.ditahan} />
            </div>
            <div className="text-[12px] text-[#FEF3C7]/85 mt-1">
              Menunggu bukti · klik untuk rincian
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedKpi((v) => (v === 'antrean' ? null : 'antrean'))}
            className={`flex-[1_1_180px] text-left gradient-card-gold rounded-[14px] px-5 py-[18px] cursor-pointer transition-all hover:brightness-110 ${
              selectedKpi === 'antrean' ? 'ring-2 ring-[#FACC15]' : ''
            }`}
          >
            <div className="text-[12.5px] font-semibold uppercase tracking-[0.04em] text-[#FDE047]">
              Antrean reviu
            </div>
            <div className="text-[32px] font-extrabold text-white leading-tight mt-1.5">
              <AnimatedNumber value={dasborAggregates.antrean} />
            </div>
            <div className="text-[12px] text-[#E2EEFF]/90 mt-1">
              Skor ≥ 60 / selisih · klik rincian
            </div>
          </button>
        </div>

        {selectedKpi && kpiInfo[selectedKpi] && (
          <div
            key={selectedKpi}
            className="gradient-card-subtle rounded-[14px] px-5 py-4 flex flex-wrap items-center justify-between gap-4 animate-panel-enter"
          >
            <div className="max-w-3xl">
              <div className="text-[15px] font-bold text-[#FDE047]">
                {kpiInfo[selectedKpi].judul}
              </div>
              <p className="text-[13.5px] text-[#E2EEFF] mt-1 leading-relaxed">
                {kpiInfo[selectedKpi].rincian}
              </p>
              <p className="text-[12.5px] text-[#93C5FD] mt-1">
                <strong>Tindak lanjut:</strong> {kpiInfo[selectedKpi].tindakLanjut}
              </p>
            </div>
            <GradientButton asChild variant="variant">
              <a href={kpiInfo[selectedKpi].href}>
                <span>{kpiInfo[selectedKpi].cta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </GradientButton>
          </div>
        )}
      </section>

      {/* Baris 2: Status pencocokan & Perlu tindakan Anda */}
      <section className="flex flex-wrap gap-[22px]">
        <div className="flex-[1.25_1_360px] gradient-card-subtle rounded-[14px] px-5 py-[18px] flex flex-col justify-between gap-4">
          <div>
            <h2 className="text-[16px] font-bold text-white">
              Status pencocokan
            </h2>
            <p className="text-[13px] text-[#BFDBFE] mt-0.5">
              Sebaran keselarasan BAST, neraca desa, dan tagihan bank periode Desember 2026
            </p>
          </div>

          <div>
            <div
              className="h-3.5 w-full rounded-full overflow-hidden flex bg-[#030F26] border border-[#38BDF8]/30"
              role="img"
              aria-label={`Cocok ${dasborAggregates.cocok}, Ditahan ${dasborAggregates.ditahan}, Tidak cocok ${dasborAggregates.tidakCocok}`}
            >
              <div
                className="bg-[#38BDF8] h-full transition-all duration-500"
                style={{ width: `${(dasborAggregates.cocok / total) * 100}%` }}
              />
              <div
                className="bg-[#FACC15] h-full transition-all duration-500"
                style={{ width: `${(dasborAggregates.ditahan / total) * 100}%` }}
              />
              <div
                className="bg-[#EF4444] h-full transition-all duration-500"
                style={{ width: `${(dasborAggregates.tidakCocok / total) * 100}%` }}
              />
            </div>

            <div className="flex flex-wrap gap-x-5 gap-y-2 mt-3 text-[13px] text-[#E2EEFF]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#38BDF8] inline-block" />
                <span>
                  Cocok: <strong className="text-white"><AnimatedNumber value={dasborAggregates.cocok} /></strong> ({pctCocok}%)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FACC15] inline-block" />
                <span>
                  Ditahan: <strong className="text-[#FDE047]"><AnimatedNumber value={dasborAggregates.ditahan} /></strong> ({pctDitahan}%)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444] inline-block" />
                <span>
                  Tidak cocok: <strong className="text-[#FCA5A5]"><AnimatedNumber value={dasborAggregates.tidakCocok} /></strong> ({pctTidakCocok}%)
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-3 border-t border-[#38BDF8]/25">
            <div className="flex-[1_1_120px]">
              <div className="text-[12px] text-[#93C5FD]">Cocok otomatis</div>
              <div className="text-[16px] font-bold text-white mt-0.5 tabular-nums font-mono">
                {dasborAggregates.persenCocokOtomatis}
              </div>
            </div>
            <div className="flex-[1_1_130px]">
              <div className="text-[12px] text-[#93C5FD]">Nilai terverifikasi</div>
              <div className="text-[16px] font-bold text-[#FDE047] mt-0.5 tabular-nums font-mono">
                {dasborAggregates.nilaiTerverifikasi}
              </div>
            </div>
            <div className="flex-[1_1_120px]">
              <div className="text-[12px] text-[#93C5FD]">Kepatuhan BA</div>
              <div className="text-[16px] font-bold text-white mt-0.5 tabular-nums font-mono">
                {dasborAggregates.kepatuhanBa}
              </div>
            </div>
            <div className="flex-[1_1_120px]">
              <div className="text-[12px] text-[#93C5FD]">Tagihan siap</div>
              <div className="text-[16px] font-bold text-[#4ADE80] mt-0.5">
                <AnimatedNumber value={dasborAggregates.tagihanSiap} suffix=" tagihan siap" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex-[1_1_320px] gradient-card-subtle rounded-[14px] px-5 py-[18px] flex flex-col gap-3">
          <div>
            <h2 className="text-[16px] font-bold text-white">
              Perlu tindakan Anda
            </h2>
            <p className="text-[13px] text-[#BFDBFE] mt-0.5">
              Tindak lanjut prioritas untuk pembukaan tahanan cicilan
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <a
              href="#/gerai/KDMP-3301-0042"
              className="block rounded-[11px] border border-[#38BDF8]/30 bg-[#04142E]/75 px-3.5 py-3 hover:border-[#FACC15]/70 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-bold text-[#7DD3FC]">
                  KDMP-3301-0042 · Desa Sukamaju
                </span>
                <StatusChip
                  status={gerai0042?.status || 'Ditahan'}
                  label={
                    gerai0042?.status === 'Cocok'
                      ? gerai0042.terkirimKpaBun
                        ? 'Cocok · terkirim'
                        : 'Cocok'
                      : 'Ditahan'
                  }
                />
              </div>
              <div className="text-[12.5px] text-[#E2EEFF] mt-1">
                {gerai0042?.status === 'Cocok'
                  ? 'Bukti operasi telah dilengkapi dan siap direkomendasikan.'
                  : 'Ditahan, menunggu bukti operasi (sisa masa tenggang 41 hari).'}
              </div>
            </a>

            <a
              href="#/gerai/KDMP-3301-0103"
              className="block rounded-[11px] border border-[#F87171]/40 bg-[#2C0B14]/75 px-3.5 py-3 hover:border-[#FACC15]/70 transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-bold text-white">
                  KDMP-3301-0103 · Desa Wonosari
                </span>
                <StatusChip status={gerai0103?.status || 'Tidak cocok'} />
              </div>
              <div className="text-[12.5px] text-[#FCA5A5] mt-1 flex items-center gap-1.5 font-medium">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>Catatan desa Rp2,45 M berselisih Rp540 jt dari BAST.</span>
              </div>
            </a>

            <a
              href="#/pencocokan"
              className="block rounded-[11px] border border-[#FACC15]/40 bg-[#04142E]/75 px-3.5 py-3 hover:border-[#FACC15] transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[13.5px] font-bold text-[#FDE047]">
                  Rekomendasi pembayaran KPA BUN
                </span>
                <span className="inline-flex items-center rounded-full bg-[#1D4ED8]/70 border border-[#7DD3FC]/40 px-[10px] py-[4px] text-[12px] font-semibold text-white">
                  <AnimatedNumber value={dasborAggregates.tagihanSiap} suffix=" tagihan siap" />
                </span>
              </div>
              <div className="text-[12.5px] text-[#E2EEFF] mt-1">
                Kirim daftar gerai berstatus Cocok untuk pemrosesan kewajiban.
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Baris 3: Ringkasan indikator pemeriksaan AI (klik tiap kotak memunculkan penjelasan komprehensif) */}
      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AiBadge />
            <h2 className="text-[16px] font-bold text-white">
              Ringkasan indikator pemeriksaan AI (simulasi)
            </h2>
          </div>
          <span className="text-[12px] text-[#BFDBFE]">
            Klik tiap indikator untuk melihat mekanisme penyaringan dan gerai terkait.
          </span>
        </div>

        <div className="flex flex-wrap gap-3 mt-4">
          {aiTiles.map((tile) => {
            const isSelected = selectedAiTile === tile.id;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() =>
                  setSelectedAiTile((prev) => (prev === tile.id ? null : tile.id))
                }
                className={`flex-[1_1_180px] text-left gradient-card rounded-[12px] px-4 py-3.5 cursor-pointer transition-all hover:brightness-110 ${
                  isSelected ? 'ring-2 ring-[#FACC15]' : ''
                }`}
              >
                <div className="text-[26px] font-extrabold text-[#FDE047]">
                  <AnimatedNumber value={tile.angka} />
                </div>
                <div className="text-[13px] font-medium text-[#E2EEFF] mt-0.5">
                  {tile.judul}
                </div>
              </button>
            );
          })}
        </div>

        {selectedAiDetail && (
          <div
            key={selectedAiDetail.id}
            className="mt-4 rounded-[12px] border border-[#38BDF8]/35 bg-[#04142E]/85 px-4 py-4 flex flex-wrap items-center justify-between gap-4 animate-panel-enter"
          >
            <div className="max-w-2xl">
              <div className="text-[14px] font-bold text-[#FDE047]">
                {selectedAiDetail.angka} Indikasi · {selectedAiDetail.judul}
              </div>
              <p className="text-[13px] text-[#E2EEFF] mt-1 leading-relaxed">
                {selectedAiDetail.detail}
              </p>
              <div className="text-[12.5px] font-medium text-[#7DD3FC] mt-1">
                {selectedAiDetail.contoh}
              </div>
            </div>
            <GradientButton asChild variant="variant">
              <a href={selectedAiDetail.href}>
                <span>{selectedAiDetail.cta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </GradientButton>
          </div>
        )}
      </section>

      {/* Baris 4: Tabel Daftar Gerai Pemantauan (klik baris untuk ringkasan cepat animatif) */}
      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-[16px] font-bold text-white">
              Daftar gerai pemantauan
            </h2>
            <p className="text-[12.5px] text-[#BFDBFE] mt-0.5">
              Klik baris gerai untuk meninjau ringkasan tiga buku atau klik nomor aset untuk masuk ke detail gerai
            </p>
          </div>
          <GradientButton asChild variant="variant">
            <a href="#/pencocokan">Lihat semua pencocokan</a>
          </GradientButton>
        </div>

        <div className="rounded-[12px] border border-[#38BDF8]/30 overflow-x-auto bg-[#04142E]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#08224A] border-b border-[#38BDF8]/30">
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Nomor aset
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Desa
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Nilai BAST
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Catatan desa
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Tagihan / bln
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Peringkat bukti
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {geraiUtama.map((gerai, idx) => {
                const isInspected = selectedGeraiId === gerai.id;
                return (
                  <tr
                    key={gerai.id}
                    onClick={() =>
                      setSelectedGeraiId((prev) => (prev === gerai.id ? null : gerai.id))
                    }
                    className={`border-b border-[#1E40AF]/35 last:border-b-0 cursor-pointer transition-colors ${
                      isInspected
                        ? 'bg-[#10346E]'
                        : idx % 2 === 0
                        ? 'bg-[#051836] hover:bg-[#0B2A5A]'
                        : 'bg-[#072047] hover:bg-[#0B2A5A]'
                    }`}
                  >
                    <td className="px-[14px] py-[13px] text-[13.5px] font-semibold font-mono">
                      <a
                        href={`#/gerai/${gerai.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="text-[#7DD3FC] hover:text-[#FDE047] hover:underline"
                      >
                        {gerai.id}
                      </a>
                    </td>
                    <td className="px-[14px] py-[13px] text-[13.5px] text-white font-medium">
                      {gerai.desa}
                    </td>
                    <td className="px-[14px] py-[13px] text-[13.5px] text-[#E2EEFF] tabular-nums font-mono">
                      {gerai.nilaiBastDisplay}
                    </td>
                    <td className="px-[14px] py-[13px] text-[13.5px]">
                      {gerai.selisihLabel ? (
                        <div className="flex flex-col">
                          <span className="font-semibold text-[#FCA5A5] tabular-nums font-mono">
                            {gerai.nilaiDesaDisplay}
                          </span>
                          <span className="text-[12px] font-medium text-[#FCA5A5] inline-flex items-center gap-1 mt-0.5">
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                            {gerai.selisihLabel}
                          </span>
                        </div>
                      ) : (
                        <span className="text-[#E2EEFF] tabular-nums font-mono">
                          {gerai.nilaiDesaDisplay}
                        </span>
                      )}
                    </td>
                    <td className="px-[14px] py-[13px] text-[13.5px] text-[#FDE047] font-semibold tabular-nums font-mono">
                      {gerai.tagihanDisplay}
                    </td>
                    <td className="px-[14px] py-[13px] text-[13.5px] font-bold text-white">
                      {gerai.peringkatBukti}
                    </td>
                    <td className="px-[14px] py-[13px] text-[13.5px]">
                      <StatusChip
                        status={gerai.status}
                        label={
                          gerai.status === 'Cocok' && gerai.terkirimKpaBun
                            ? 'Cocok · terkirim'
                            : gerai.status
                        }
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {inspectedGerai && (
          <div
            key={inspectedGerai.id}
            className="mt-4 gradient-card rounded-[12px] px-4 py-4 flex flex-wrap items-center justify-between gap-4 animate-panel-enter"
          >
            <div>
              <div className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#FDE047]">
                Pratinjau Cepat · {inspectedGerai.id} (Desa {inspectedGerai.desa})
              </div>
              <div className="text-[13.5px] text-[#E2EEFF] mt-1">
                Pendapatan Nov 2026: <strong className="text-white">{inspectedGerai.pendapatanNov}</strong> ({inspectedGerai.sumberPendapatan}) · Skor AI simulasi:{' '}
                <strong className="text-[#FDE047]">{inspectedGerai.skorRisiko}/100</strong>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <GradientButton asChild variant="variant">
                <a href={`#/gerai/${inspectedGerai.id}`}>Buka Detail Gerai</a>
              </GradientButton>
              <GradientButton asChild variant="secondary">
                <a href={`#/jurnal/${inspectedGerai.id}`}>Lihat Jurnal</a>
              </GradientButton>
            </div>
          </div>
        )}
      </section>
    </>
  );
};
