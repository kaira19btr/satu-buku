import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AiBadge, PageHeader, StatusChip } from '../components/UiPrimitives';
import { GradientButton } from '../components/ui/gradient-button';
import { AnimatedNumber } from '../components/ui/animated-number';

export const DasborPage: React.FC = () => {
  const { geraiList, dasborAggregates } = useApp();

  const geraiUtama = geraiList.filter((g) => g.dalamPencocokan);

  const total = dasborAggregates.terdaftar || 1;
  const pctCocok = Math.round((dasborAggregates.cocok / total) * 100);
  const pctDitahan = Math.round((dasborAggregates.ditahan / total) * 100);
  const pctTidakCocok = Math.max(0, 100 - pctCocok - pctDitahan);

  const gerai0042 = geraiList.find((g) => g.id === 'KDMP-3301-0042');
  const gerai0103 = geraiList.find((g) => g.id === 'KDMP-3301-0103');

  return (
    <>
      <PageHeader
        eyebrow="RINGKASAN KABUPATEN · DESEMBER 2026"
        title="Dasbor Rekonsiliasi KDMP"
      />

      {/* Baris 1: 4 Kartu KPI gradasi biru-emas dengan angka animatif */}
      <section aria-label="Ringkasan KPI" className="flex flex-wrap gap-4">
        <div className="flex-[1_1_180px] gradient-card rounded-[14px] px-5 py-[18px]">
          <div className="text-[12.5px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
            Gerai terdaftar
          </div>
          <div className="text-[32px] font-extrabold text-white leading-tight mt-1.5">
            <AnimatedNumber value={dasborAggregates.terdaftar} />
          </div>
          <div className="text-[12px] text-[#BFDBFE] mt-1">
            Kab. Contoh, Jawa Tengah
          </div>
        </div>

        <div className="flex-[1_1_180px] gradient-card rounded-[14px] px-5 py-[18px]">
          <div className="text-[12.5px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
            Siap direkomendasikan
          </div>
          <div className="text-[32px] font-extrabold text-[#4ADE80] leading-tight mt-1.5">
            <AnimatedNumber value={dasborAggregates.cocok} />
          </div>
          <div className="text-[12px] text-[#BFDBFE] mt-1">
            Status Cocok · tiga buku selaras
          </div>
        </div>

        <div className="flex-[1_1_180px] gradient-card-amber rounded-[14px] px-5 py-[18px]">
          <div className="text-[12.5px] font-semibold uppercase tracking-[0.04em] text-[#FDE047]">
            Ditahan
          </div>
          <div className="text-[32px] font-extrabold text-[#FACC15] leading-tight mt-1.5">
            <AnimatedNumber value={dasborAggregates.ditahan} />
          </div>
          <div className="text-[12px] text-[#FEF3C7]/85 mt-1">
            Menunggu bukti operasi / verval
          </div>
        </div>

        <div className="flex-[1_1_180px] gradient-card-gold rounded-[14px] px-5 py-[18px]">
          <div className="text-[12.5px] font-semibold uppercase tracking-[0.04em] text-[#FDE047]">
            Antrean reviu
          </div>
          <div className="text-[32px] font-extrabold text-white leading-tight mt-1.5">
            <AnimatedNumber value={dasborAggregates.antrean} />
          </div>
          <div className="text-[12px] text-[#E2EEFF]/90 mt-1">
            Skor indikasi ≥ 60 atau selisih nilai
          </div>
        </div>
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

      {/* Baris 3: Ringkasan indikator pemeriksaan AI (simulasi) */}
      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AiBadge />
            <h2 className="text-[16px] font-bold text-white">
              Ringkasan indikator pemeriksaan AI (simulasi)
            </h2>
          </div>
          <span className="text-[12px] text-[#BFDBFE]">
            Hasil simulasi bersifat indikatif sebagai alat bantu penyaringan pemeriksa.
          </span>
        </div>

        <div className="flex flex-wrap gap-3 mt-4">
          <a
            href="#/pencocokan"
            className="flex-[1_1_180px] gradient-card rounded-[12px] px-4 py-3.5 hover:brightness-110 transition-all"
          >
            <div className="text-[26px] font-extrabold text-[#FDE047]">
              <AnimatedNumber value={7} />
            </div>
            <div className="text-[13px] font-medium text-[#E2EEFF] mt-0.5">
              Dokumen tidak konsisten
            </div>
          </a>

          <a
            href="#/antrean"
            className="flex-[1_1_180px] gradient-card rounded-[12px] px-4 py-3.5 hover:brightness-110 transition-all"
          >
            <div className="text-[26px] font-extrabold text-[#7DD3FC]">
              <AnimatedNumber value={3} />
            </div>
            <div className="text-[13px] font-medium text-[#E2EEFF] mt-0.5">
              Omzet angka bulat berulang
            </div>
          </a>

          <a
            href="#/antrean"
            className="flex-[1_1_180px] gradient-card rounded-[12px] px-4 py-3.5 hover:brightness-110 transition-all"
          >
            <div className="text-[26px] font-extrabold text-[#FDE047]">
              <AnimatedNumber value={5} />
            </div>
            <div className="text-[13px] font-medium text-[#E2EEFF] mt-0.5">
              Biaya operasional di atas median
            </div>
          </a>

          <a
            href="#/antrean"
            className="flex-[1_1_180px] gradient-card rounded-[12px] px-4 py-3.5 hover:brightness-110 transition-all"
          >
            <div className="text-[26px] font-extrabold text-[#7DD3FC]">
              <AnimatedNumber value={2} />
            </div>
            <div className="text-[13px] font-medium text-[#E2EEFF] mt-0.5">
              Foto gerai terindikasi mirip
            </div>
          </a>
        </div>
      </section>

      {/* Baris 4: Tabel Daftar Gerai Pemantauan */}
      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-[16px] font-bold text-white">
            Daftar gerai pemantauan
          </h2>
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
              {geraiUtama.map((gerai, idx) => (
                <tr
                  key={gerai.id}
                  className={`border-b border-[#1E40AF]/35 last:border-b-0 ${
                    idx % 2 === 0 ? 'bg-[#051836]' : 'bg-[#072047]'
                  }`}
                >
                  <td className="px-[14px] py-[13px] text-[13.5px] font-semibold font-mono">
                    <a
                      href={`#/gerai/${gerai.id}`}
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
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};
