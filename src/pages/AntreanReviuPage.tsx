import React from 'react';
import { useApp } from '../context/AppContext';
import { AiBadge, PageHeader, StatusChip } from '../components/UiPrimitives';
import { GradientButton } from '../components/ui/gradient-button';
import { AnimatedNumber } from '../components/ui/animated-number';

export const AntreanReviuPage: React.FC = () => {
  const { geraiList, tugaskanReviewer } = useApp();

  const daftarAntrean = geraiList
    .filter((g) => g.dalamAntrean)
    .sort((a, b) => b.skorRisiko - a.skorRisiko);

  const adaBelumDitugaskan = daftarAntrean.some(
    (g) => g.reviewer === 'Belum ditugaskan'
  );

  return (
    <>
      <PageHeader
        eyebrow="PEMERIKSAAN TERARAH · SKOR RISIKO AI"
        title="Antrean Reviu APIP / BPKP"
      />

      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-[16px] font-bold text-white">
                Daftar prioritas pemeriksaan
              </h2>
              <AiBadge />
            </div>
            <p className="text-[13px] text-[#BFDBFE] mt-1">
              Skor dan alasan dihasilkan oleh simulasi AI untuk membantu penyaringan antrean. Penetapan hasil pemeriksaan tetap dilakukan oleh pemeriksa APIP/BPKP.
            </p>
          </div>

          <GradientButton
            type="button"
            disabled={!adaBelumDitugaskan}
            variant={adaBelumDitugaskan ? 'variant' : 'emerald'}
            onClick={tugaskanReviewer}
          >
            {adaBelumDitugaskan ? 'Tugaskan reviewer' : 'Semua reviewer ditugaskan'}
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
                  Skor risiko
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Alasan indikasi (AI simulasi)
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Reviewer
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Sisa waktu
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {daftarAntrean.map((gerai, idx) => (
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
                  <td className="px-[14px] py-[13px] text-[14px] font-extrabold">
                    <span
                      className={
                        gerai.skorRisiko >= 70
                          ? 'text-[#FCA5A5]'
                          : gerai.skorRisiko >= 60
                          ? 'text-[#FDE047]'
                          : 'text-[#7DD3FC]'
                      }
                    >
                      <AnimatedNumber value={gerai.skorRisiko} />
                    </span>
                  </td>
                  <td className="px-[14px] py-[13px] text-[13.5px] text-[#E2EEFF]">
                    {gerai.alasanAntrean}
                  </td>
                  <td className="px-[14px] py-[13px] text-[13.5px]">
                    <span
                      className={
                        gerai.reviewer === 'Belum ditugaskan'
                          ? 'font-semibold text-[#FDE047]'
                          : 'text-[#4ADE80] font-semibold'
                      }
                    >
                      {gerai.reviewer}
                    </span>
                  </td>
                  <td className="px-[14px] py-[13px] text-[13.5px] text-[#BFDBFE] whitespace-nowrap">
                    {gerai.sisaWaktuAntrean}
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
