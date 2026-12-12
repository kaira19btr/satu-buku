import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageHeader, StatusChip } from '../components/UiPrimitives';
import { GradientButton } from '../components/ui/gradient-button';

export const PencocokanPage: React.FC = () => {
  const { geraiList, kirimRekomendasiKpaBun } = useApp();

  const daftarPencocokan = geraiList.filter((g) => g.dalamPencocokan);
  const jumlahSiapKirim = daftarPencocokan.filter(
    (g) => g.status === 'Cocok' && !g.terkirimKpaBun
  ).length;

  return (
    <>
      <PageHeader
        eyebrow="REKONSILIASI BULANAN · DESEMBER 2026"
        title="Pencocokan & Rekomendasi KPA BUN"
      />

      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-[16px] font-bold text-white">
              Daftar hasil pencocokan tiga buku
            </h2>
            <p className="text-[13px] text-[#BFDBFE] mt-0.5">
              Hanya gerai berstatus Cocok yang dapat direkomendasikan pembayarannya ke KPA BUN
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
              {daftarPencocokan.map((gerai, idx) => (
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
                  <td className="px-[14px] py-[13px] text-[13.5px]">
                    <a
                      href={`#/gerai/${gerai.id}`}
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
      </section>
    </>
  );
};
