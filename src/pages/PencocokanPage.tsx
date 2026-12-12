import React, { useState } from 'react';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageHeader, StatusChip } from '../components/UiPrimitives';
import { GradientButton } from '../components/ui/gradient-button';
import { StatusRekonsiliasi } from '../types';

export const PencocokanPage: React.FC = () => {
  const { geraiList, kirimRekomendasiKpaBun } = useApp();
  const [filterStatus, setFilterStatus] = useState<'Semua' | StatusRekonsiliasi>('Semua');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const semuaPencocokan = geraiList.filter((g) => g.dalamPencocokan);
  const daftarTampil =
    filterStatus === 'Semua'
      ? semuaPencocokan
      : semuaPencocokan.filter((g) => g.status === filterStatus);

  const jumlahSiapKirim = semuaPencocokan.filter(
    (g) => g.status === 'Cocok' && !g.terkirimKpaBun
  ).length;

  const inspectedGerai = semuaPencocokan.find((g) => g.id === selectedId);

  return (
    <>
      <PageHeader
        eyebrow="REKONSILIASI BULANAN · DESEMBER 2026"
        title="Pencocokan & Rekomendasi KPA BUN"
        menuGuide={{
          ringkas:
            'Menu Pencocokan berperan sebagai gerbang akhir sebelum rekomendasi pembayaran dikirim ke KPA BUN. Klik filter status atau baris gerai untuk melihat analisis pencocokan tiap unit.',
          tujuan:
            'Memastikan hanya gerai yang berstatus Cocok yang dapat masuk ke dalam bundel rekomendasi pemotongan Dana Desa.',
          aturanKunci:
            'Gerai berstatus Ditahan atau Tidak cocok tidak pernah diikutsertakan dalam pengiriman ke KPA BUN sampai seluruh bukti & selisih diselesaikan.',
          caraPakai:
            'Saring status di atas tabel, klik baris gerai untuk membuka berkas ringkasnya, atau klik Kirim rekomendasi ke KPA BUN.',
        }}
      />

      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-[16px] font-bold text-white">
              Daftar hasil pencocokan tiga buku
            </h2>
            <p className="text-[13px] text-[#BFDBFE] mt-0.5">
              Klik filter status atau klik baris gerai untuk melihat rincian hasil pencocokan tiga buku
            </p>
          </div>

          <GradientButton
            type="button"
            disabled={jumlahSiapKirim === 0}
            variant={jumlahSiapKirim === 0 ? 'emerald' : 'variant'}
            onClick={kirimRekomendasiKpaBun}
          >
            {jumlahSiapKirim > 0
              ? `Kirim ${jumlahSiapKirim} rekomendasi ke KPA BUN`
              : 'Terkirim ke KPA BUN'}
          </GradientButton>
        </div>

        {/* Tab filter status interaktif */}
        <div className="flex flex-wrap gap-2 mb-4">
          {(['Semua', 'Cocok', 'Ditahan', 'Tidak cocok'] as const).map((tab) => {
            const count =
              tab === 'Semua'
                ? semuaPencocokan.length
                : semuaPencocokan.filter((g) => g.status === tab).length;
            const active = filterStatus === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilterStatus(tab)}
                className={`rounded-[10px] px-3.5 py-2 text-[12.5px] font-semibold transition-all cursor-pointer border ${
                  active
                    ? 'bg-[#C9A227] text-[#04142E] border-[#FDE047] font-bold'
                    : 'bg-[#04142E]/80 text-[#BFDBFE] border-[#38BDF8]/30 hover:border-[#FACC15]/70 hover:text-white'
                }`}
              >
                {tab} ({count})
              </button>
            );
          })}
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
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {daftarTampil.map((gerai, idx) => (
                <tr
                  key={gerai.id}
                  onClick={() =>
                    setSelectedId((prev) => (prev === gerai.id ? null : gerai.id))
                  }
                  className={`border-b border-[#1E40AF]/35 last:border-b-0 cursor-pointer transition-colors ${
                    selectedId === gerai.id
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
                  <td className="px-[14px] py-[13px] text-[13.5px]">
                    <a
                      href={`#/gerai/${gerai.id}`}
                      onClick={(e) => e.stopPropagation()}
                      className="font-semibold text-[#FDE047] hover:underline"
                    >
                      Lihat detail
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {inspectedGerai && (
          <div
            key={inspectedGerai.id}
            className="mt-4 gradient-card rounded-[12px] p-5 animate-panel-enter"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#38BDF8]/25">
              <div>
                <div className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#FDE047]">
                  Hasil Analisis Pencocokan · {inspectedGerai.id}
                </div>
                <div className="text-[17px] font-bold text-white mt-0.5">
                  Gerai Desa {inspectedGerai.desa}
                </div>
              </div>
              <StatusChip
                status={inspectedGerai.status}
                label={
                  inspectedGerai.status === 'Cocok' && inspectedGerai.terkirimKpaBun
                    ? 'Cocok · terkirim'
                    : inspectedGerai.status
                }
              />
            </div>

            <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3 text-[13px]">
              <div className="rounded-[10px] border border-[#38BDF8]/25 bg-[#04142E]/75 p-3">
                <div className="text-[#93C5FD] text-[11.5px] font-semibold">Keselarasan BAST vs Desa</div>
                <div className="text-white mt-1 font-medium">
                  {inspectedGerai.selisihLabel
                    ? `Tidak selaras (${inspectedGerai.selisihLabel})`
                    : `Selaras (${inspectedGerai.nilaiBastDisplay})`}
                </div>
              </div>
              <div className="rounded-[10px] border border-[#38BDF8]/25 bg-[#04142E]/75 p-3">
                <div className="text-[#93C5FD] text-[11.5px] font-semibold">Bukti Operasi & Sumber</div>
                <div className="text-white mt-1 font-medium">
                  Peringkat {inspectedGerai.peringkatBukti} · {inspectedGerai.sumberPendapatan}
                </div>
              </div>
              <div className="rounded-[10px] border border-[#38BDF8]/25 bg-[#04142E]/75 p-3">
                <div className="text-[#93C5FD] text-[11.5px] font-semibold">Kelayakan KPA BUN</div>
                <div className="text-[#FDE047] mt-1 font-semibold">
                  {inspectedGerai.status === 'Cocok'
                    ? inspectedGerai.terkirimKpaBun
                      ? 'Sudah terkirim ke KPA BUN'
                      : 'Lolos gerbang · siap dikirim'
                    : 'Ditahan · belum layak kirim'}
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2.5">
              <GradientButton asChild variant="variant">
                <a href={`#/gerai/${inspectedGerai.id}`}>
                  <span>Buka Detail Gerai</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </GradientButton>
              <GradientButton asChild variant="secondary">
                <a href={`#/jurnal/${inspectedGerai.id}`}>Lihat Jurnal & Laporan</a>
              </GradientButton>
            </div>
          </div>
        )}
      </section>
    </>
  );
};
