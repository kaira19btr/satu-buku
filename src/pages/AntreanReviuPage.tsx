import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AiBadge, PageHeader, StatusChip } from '../components/UiPrimitives';
import { GradientButton } from '../components/ui/gradient-button';
import { AnimatedNumber } from '../components/ui/animated-number';

export const AntreanReviuPage: React.FC = () => {
  const { geraiList, tugaskanReviewer } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const daftarAntrean = geraiList
    .filter((g) => g.dalamAntrean)
    .sort((a, b) => b.skorRisiko - a.skorRisiko);

  const adaBelumDitugaskan = daftarAntrean.some(
    (g) => g.reviewer === 'Belum ditugaskan'
  );

  const inspectedGerai = daftarAntrean.find((g) => g.id === selectedId);

  return (
    <>
      <PageHeader
        eyebrow="PEMERIKSAAN TERARAH · SKOR RISIKO AI"
        title="Antrean Reviu APIP / BPKP"
        menuGuide={{
          ringkas:
            'Antrean Reviu memprioritaskan gerai berdasarkan skor indikasi AI simulasi dan selisih pencatatan. Klik baris antrean mana pun untuk melihat rincian komponen skor dan panduan pemeriksaan lapangannya.',
          tujuan:
            'Mengarahkan waktu pemeriksaan APIP/BPKP secara tepat sasaran pada gerai dengan indikasi anomali atau bukti operasi lemah.',
          aturanKunci:
            'Skor AI hanya bersifat penyaringan awal (simulasi), sedangkan penetapan tindak lanjut tetap berada di tangan auditor.',
          caraPakai:
            'Klik baris gerai untuk membuka berkas indikasi lengkap atau klik Tugaskan reviewer untuk menugaskan Auditor BPKP 2.',
        }}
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
              Klik baris gerai di bawah untuk membuka rincian skor risiko AI (simulasi) dan rencana uji petik auditor.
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

        {inspectedGerai && (
          <div
            key={inspectedGerai.id}
            className="mt-4 gradient-card rounded-[12px] p-5 animate-panel-enter"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#38BDF8]/25">
              <div>
                <div className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#FDE047]">
                  Berkas Pemeriksaan · {inspectedGerai.id} (Desa {inspectedGerai.desa})
                </div>
                <div className="text-[16px] font-bold text-white mt-0.5">
                  Rincian Skor Indikasi AI: {inspectedGerai.skorRisiko} / 100
                </div>
              </div>
              <GradientButton asChild variant="variant">
                <a href={`#/gerai/${inspectedGerai.id}`}>
                  <span>Periksa Detail Gerai</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </GradientButton>
            </div>

            <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-3 text-[13px]">
              <div className="rounded-[10px] border border-[#38BDF8]/25 bg-[#04142E]/75 p-3">
                <div className="text-[#93C5FD] text-[11.5px]">Pola Omzet</div>
                <div className="text-[18px] font-bold text-white mt-0.5">
                  <AnimatedNumber value={inspectedGerai.komponenSkor.polaOmzet} />
                </div>
              </div>
              <div className="rounded-[10px] border border-[#38BDF8]/25 bg-[#04142E]/75 p-3">
                <div className="text-[#93C5FD] text-[11.5px]">Bukti Operasi</div>
                <div className="text-[18px] font-bold text-[#FDE047] mt-0.5">
                  <AnimatedNumber value={inspectedGerai.komponenSkor.buktiOperasi} />
                </div>
              </div>
              <div className="rounded-[10px] border border-[#38BDF8]/25 bg-[#04142E]/75 p-3">
                <div className="text-[#93C5FD] text-[11.5px]">Anomali Biaya</div>
                <div className="text-[18px] font-bold text-white mt-0.5">
                  <AnimatedNumber value={inspectedGerai.komponenSkor.anomaliBiaya} />
                </div>
              </div>
              <div className="rounded-[10px] border border-[#38BDF8]/25 bg-[#04142E]/75 p-3">
                <div className="text-[#93C5FD] text-[11.5px]">Riwayat Desa</div>
                <div className="text-[18px] font-bold text-white mt-0.5">
                  <AnimatedNumber value={inspectedGerai.komponenSkor.riwayatDesa} />
                </div>
              </div>
            </div>

            <p className="text-[13px] text-[#E2EEFF] mt-3">
              <strong className="text-[#FDE047]">Fokus Verifikasi Auditor ({inspectedGerai.reviewer}):</strong>{' '}
              {inspectedGerai.alasanAntrean}. Batas waktu penyelesaian reviu: {inspectedGerai.sisaWaktuAntrean}.
            </p>
          </div>
        )}
      </section>
    </>
  );
};
