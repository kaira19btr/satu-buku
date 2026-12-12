import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AiBadge, PageHeader, StatusChip } from '../components/UiPrimitives';
import { GradientButton } from '../components/ui/gradient-button';
import { AnimatedNumber } from '../components/ui/animated-number';

interface DetailGeraiPageProps {
  geraiId?: string;
}

export const DetailGeraiPage: React.FC<DetailGeraiPageProps> = ({ geraiId }) => {
  const { getGeraiById, hubungkanTransaksi, unggahBaVerval } = useApp();
  const gerai = getGeraiById(geraiId);

  const statusChipLabel =
    gerai.status === 'Ditahan'
      ? 'Ditahan, menunggu bukti operasi'
      : gerai.status === 'Cocok' && gerai.terkirimKpaBun
      ? 'Cocok · terkirim'
      : gerai.status;

  return (
    <>
      <PageHeader
        eyebrow={`DETAIL GERAI · ${gerai.id}`}
        title={`Desa ${gerai.desa}`}
      />

      {/* Baris 1: Tiga kartu buku berdampingan dalam satu baris */}
      <section aria-label="Tiga buku gerai" className="flex flex-wrap gap-4">
        <div className="flex-[1_1_240px] gradient-card rounded-[14px] px-5 py-[18px]">
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#FDE047]">
            Buku 1 · Pemberi Aset
          </div>
          <h2 className="text-[16px] font-bold text-white mt-1">
            Buku BAST
          </h2>
          <div className="mt-3 flex flex-col gap-2 text-[13.5px]">
            <div className="flex justify-between gap-2">
              <span className="text-[#93C5FD]">Nilai aset BAST</span>
              <strong className="text-white tabular-nums font-mono">{gerai.nilaiBastDisplay}</strong>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#93C5FD]">Nomor aset</span>
              <span className="text-[#E2EEFF] font-semibold font-mono">{gerai.id}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#93C5FD]">Status BAST</span>
              <span className="text-[#4ADE80] font-semibold">Teregistrasi</span>
            </div>
          </div>
        </div>

        <div
          className={`flex-[1_1_240px] ${
            gerai.selisihLabel ? 'gradient-card-danger' : 'gradient-card'
          } rounded-[14px] px-5 py-[18px]`}
        >
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#FDE047]">
            Buku 2 · Pemerintah Desa
          </div>
          <h2 className="text-[16px] font-bold text-white mt-1">
            Buku Desa
          </h2>
          <div className="mt-3 flex flex-col gap-2 text-[13.5px]">
            <div className="flex justify-between gap-2">
              <span className="text-[#93C5FD]">Catatan desa</span>
              {gerai.selisihLabel ? (
                <strong className="text-[#FCA5A5] tabular-nums font-mono">
                  {gerai.nilaiDesaDisplay}
                </strong>
              ) : (
                <strong className="text-white tabular-nums font-mono">
                  {gerai.nilaiDesaDisplay}
                </strong>
              )}
            </div>
            {gerai.selisihLabel && (
              <div className="text-[12.5px] font-medium text-[#FCA5A5] flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>{gerai.selisihLabel} terhadap nilai BAST</span>
              </div>
            )}
            <div className="flex justify-between gap-2">
              <span className="text-[#93C5FD]">Pos neraca</span>
              <span className="text-[#E2EEFF]">Aset Tetap KDMP</span>
            </div>
            <div className="flex justify-between items-center gap-2">
              <span className="text-[#93C5FD]">Status buku</span>
              <StatusChip status={gerai.status} label={statusChipLabel} />
            </div>
          </div>
        </div>

        <div className="flex-[1_1_240px] gradient-card-gold rounded-[14px] px-5 py-[18px]">
          <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#FDE047]">
            Buku 3 · Kewajiban & Bank
          </div>
          <h2 className="text-[16px] font-bold text-white mt-1">
            Buku Bank / KPA BUN
          </h2>
          <div className="mt-3 flex flex-col gap-2 text-[13.5px]">
            <div className="flex justify-between gap-2">
              <span className="text-[#93C5FD]">Tagihan / bulan</span>
              <strong className="text-[#FDE047] tabular-nums font-mono">
                {gerai.tagihanDisplay}
              </strong>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#93C5FD]">Posisi kewajiban</span>
              <span className="text-white font-medium">
                {gerai.status === 'Cocok'
                  ? gerai.terkirimKpaBun
                    ? 'Cocok · terkirim'
                    : 'Siap direkomendasikan'
                  : 'Ditunda pencairan'}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[#93C5FD]">Penyalur</span>
              <span className="text-[#E2EEFF]">KPA BUN (simulasi)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Baris 2: Bukti operasi & tindakan dengan GradientButton */}
      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[16px] font-bold text-white">
              Bukti operasi & verifikasi lapangan
            </h2>
            <p className="text-[13px] text-[#BFDBFE] mt-0.5">
              Pemenuhan bukti operasi peringkat A atau B membuka status ditahan menjadi Cocok
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <GradientButton
              type="button"
              disabled={gerai.transaksiTerhubung}
              variant={gerai.transaksiTerhubung ? 'emerald' : 'default'}
              onClick={() => hubungkanTransaksi(gerai.id)}
            >
              {gerai.transaksiTerhubung ? 'Terhubung' : 'Hubungkan data transaksi'}
            </GradientButton>

            <GradientButton
              type="button"
              disabled={gerai.baVervalTerunggah}
              variant={gerai.baVervalTerunggah ? 'emerald' : 'variant'}
              onClick={() => unggahBaVerval(gerai.id)}
            >
              {gerai.baVervalTerunggah ? 'BA verval terunggah' : 'Unggah BA verval'}
            </GradientButton>

            <GradientButton asChild variant="secondary">
              <a href={`#/jurnal/${gerai.id}`}>Lihat jurnal</a>
            </GradientButton>

            {gerai.dalamAntrean && (
              <GradientButton asChild variant="secondary">
                <a href="#/antrean">Lihat di antrean reviu</a>
              </GradientButton>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-6 mt-4 pt-4 border-t border-[#38BDF8]/25">
          <div className="flex-[1_1_160px]">
            <div className="text-[12px] text-[#93C5FD]">Peringkat bukti operasi</div>
            <div className="text-[18px] font-extrabold text-[#FDE047] mt-0.5">
              Peringkat {gerai.peringkatBukti}
            </div>
          </div>
          <div className="flex-[1_1_180px]">
            <div className="text-[12px] text-[#93C5FD]">Sisa masa tenggang</div>
            <div className="text-[15px] font-semibold text-white mt-0.5">
              {gerai.sisaMasaTenggang || 'Tidak dalam masa tenggang'}
            </div>
          </div>
          <div className="flex-[1_1_220px]">
            <div className="text-[12px] text-[#93C5FD]">Pendapatan November 2026</div>
            <div className="text-[15px] font-semibold text-white mt-0.5">
              {gerai.pendapatanNov} · {gerai.sumberPendapatan}
            </div>
          </div>
        </div>
      </section>

      {/* Baris 3: Indikator risiko AI (simulasi) */}
      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <AiBadge />
            <h2 className="text-[16px] font-bold text-white">
              Indikator risiko pemeriksaan AI (simulasi)
            </h2>
          </div>
          <span className="inline-flex items-center rounded-full bg-[#04142E] border border-[#FACC15]/50 px-3.5 py-1 text-[13px] font-bold text-[#FDE047]">
            Skor indikasi: <AnimatedNumber value={gerai.skorRisiko} className="mx-1" /> / 100
          </span>
        </div>

        <div className="flex flex-wrap gap-4 mt-4">
          <div className="flex-[1_1_150px] gradient-card rounded-[11px] px-3.5 py-3">
            <div className="text-[12px] text-[#93C5FD]">Pola omzet</div>
            <div className="text-[20px] font-bold text-white mt-0.5">
              <AnimatedNumber value={gerai.komponenSkor.polaOmzet} />
            </div>
          </div>
          <div className="flex-[1_1_150px] gradient-card rounded-[11px] px-3.5 py-3">
            <div className="text-[12px] text-[#93C5FD]">Bukti operasi</div>
            <div className="text-[20px] font-bold text-[#FDE047] mt-0.5">
              <AnimatedNumber value={gerai.komponenSkor.buktiOperasi} />
            </div>
          </div>
          <div className="flex-[1_1_150px] gradient-card rounded-[11px] px-3.5 py-3">
            <div className="text-[12px] text-[#93C5FD]">Anomali biaya</div>
            <div className="text-[20px] font-bold text-white mt-0.5">
              <AnimatedNumber value={gerai.komponenSkor.anomaliBiaya} />
            </div>
          </div>
          <div className="flex-[1_1_150px] gradient-card rounded-[11px] px-3.5 py-3">
            <div className="text-[12px] text-[#93C5FD]">Riwayat desa</div>
            <div className="text-[20px] font-bold text-white mt-0.5">
              <AnimatedNumber value={gerai.komponenSkor.riwayatDesa} />
            </div>
          </div>
        </div>

        <p className="text-[12.5px] text-[#BFDBFE] mt-3">
          Skor ini dihitung oleh model AI simulasi sebagai indikator bantu penyaringan prioritas, bukan ketetapan pelanggaran atau keputusan akhir pemeriksaan.
        </p>
      </section>

      {/* Baris 4: Jejak audit */}
      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <h2 className="text-[16px] font-bold text-white mb-4">
          Jejak audit gerai
        </h2>

        <div className="rounded-[12px] border border-[#38BDF8]/30 overflow-x-auto bg-[#04142E]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#08224A] border-b border-[#38BDF8]/30">
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Tanggal
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Peristiwa
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Pelaku / Sumber
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Keterangan
                </th>
              </tr>
            </thead>
            <tbody>
              {gerai.jejakAudit.map((item, idx) => (
                <tr
                  key={item.id}
                  className={`border-b border-[#1E40AF]/35 last:border-b-0 ${
                    idx % 2 === 0 ? 'bg-[#051836]' : 'bg-[#072047]'
                  }`}
                >
                  <td className="px-[14px] py-[13px] text-[13.5px] text-[#BFDBFE] whitespace-nowrap font-mono">
                    {item.tanggal}
                  </td>
                  <td className="px-[14px] py-[13px] text-[13.5px] font-semibold text-[#FDE047]">
                    {item.peristiwa}
                  </td>
                  <td className="px-[14px] py-[13px] text-[13.5px] text-[#E2EEFF]">
                    {item.pelaku}
                  </td>
                  <td className="px-[14px] py-[13px] text-[13.5px] text-white">
                    {item.keterangan}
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
