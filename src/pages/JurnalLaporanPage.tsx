import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageHeader, StatusChip } from '../components/UiPrimitives';
import { GradientButton } from '../components/ui/gradient-button';

interface JurnalLaporanPageProps {
  geraiId?: string;
}

export const JurnalLaporanPage: React.FC<JurnalLaporanPageProps> = ({ geraiId }) => {
  const { getGeraiById } = useApp();
  const gerai = getGeraiById(geraiId);

  const cicilanDiposting = gerai.status === 'Cocok';

  return (
    <>
      <PageHeader
        eyebrow={`JURNAL & LAPORAN · ${gerai.id}`}
        title={`Jurnal Otomatis Desa ${gerai.desa}`}
      />

      {/* Ringkasan perlakuan akuntansi */}
      <section className="gradient-card rounded-[14px] px-5 py-[18px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[16px] font-bold text-white">
              Perlakuan akuntansi & status posting
            </h2>
            <p className="text-[13.5px] text-[#E2EEFF] mt-1">
              Entri <strong className="text-[#FDE047]">Cicilan Desember</strong> ({gerai.tagihanDisplay}) hanya diposting ke buku kewajiban apabila rekonsiliasi tiga buku berstatus <strong className="text-[#4ADE80]">Cocok</strong>.
            </p>
          </div>

          <GradientButton asChild variant="secondary">
            <a href={`#/gerai/${gerai.id}`}>Kembali ke detail gerai</a>
          </GradientButton>
        </div>

        <div className="flex flex-wrap gap-6 mt-4 pt-4 border-t border-[#38BDF8]/25">
          <div className="flex-[1_1_180px]">
            <div className="text-[12px] text-[#93C5FD]">Status rekonsiliasi gerai</div>
            <div className="mt-1">
              <StatusChip
                status={gerai.status}
                label={
                  gerai.status === 'Cocok' && gerai.terkirimKpaBun
                    ? 'Cocok · terkirim'
                    : gerai.status
                }
              />
            </div>
          </div>
          <div className="flex-[1_1_200px]">
            <div className="text-[12px] text-[#93C5FD]">Status jurnal Cicilan Desember</div>
            <div
              className={`text-[15px] font-bold mt-1 ${
                cicilanDiposting ? 'text-[#4ADE80]' : 'text-[#FDE047]'
              }`}
            >
              {cicilanDiposting ? 'Diposting (Cocok)' : 'Draf, ditahan'}
            </div>
          </div>
          <div className="flex-[1_1_180px]">
            <div className="text-[12px] text-[#93C5FD]">Peringkat bukti operasi</div>
            <div className="text-[15px] font-bold text-white mt-1">
              Peringkat {gerai.peringkatBukti}
            </div>
          </div>
        </div>
      </section>

      {/* Tabel Jurnal Otomatis */}
      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <h2 className="text-[16px] font-bold text-white mb-4">
          Jurnal entri otomatis
        </h2>

        <div className="rounded-[12px] border border-[#38BDF8]/30 overflow-x-auto bg-[#04142E]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#08224A] border-b border-[#38BDF8]/30">
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Tanggal
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Keterangan
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Akun Debit
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Akun Kredit
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Nominal
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {gerai.jurnal.map((row, idx) => {
                const statusBaris = row.isCicilanDesember
                  ? gerai.status
                  : row.statusTetap || 'Cocok';
                const labelBaris = row.isCicilanDesember
                  ? gerai.status === 'Cocok'
                    ? 'Diposting (Cocok)'
                    : 'Draf, ditahan'
                  : statusBaris === 'Cocok'
                  ? 'Diposting'
                  : statusBaris;

                return (
                  <tr
                    key={row.id}
                    className={`border-b border-[#1E40AF]/35 last:border-b-0 ${
                      idx % 2 === 0 ? 'bg-[#051836]' : 'bg-[#072047]'
                    }`}
                  >
                    <td className="px-[14px] py-[13px] text-[13.5px] text-[#BFDBFE] whitespace-nowrap font-mono">
                      {row.tanggal}
                    </td>
                    <td className="px-[14px] py-[13px] text-[13.5px] font-semibold text-white">
                      {row.keterangan}
                    </td>
                    <td className="px-[14px] py-[13px] text-[13.5px] text-[#E2EEFF]">
                      {row.akunDebit}
                    </td>
                    <td className="px-[14px] py-[13px] text-[13.5px] text-[#E2EEFF]">
                      {row.akunKredit}
                    </td>
                    <td className="px-[14px] py-[13px] text-[13.5px] font-semibold text-[#FDE047] whitespace-nowrap tabular-nums font-mono">
                      {row.nominal}
                    </td>
                    <td className="px-[14px] py-[13px] text-[13.5px]">
                      <StatusChip status={statusBaris} label={labelBaris} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Laporan ringkas tiga buku */}
      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <h2 className="text-[16px] font-bold text-white mb-4">
          Laporan rekonsiliasi tiga buku
        </h2>

        <div className="rounded-[12px] border border-[#38BDF8]/30 overflow-x-auto bg-[#04142E]">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-[#08224A] border-b border-[#38BDF8]/30">
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Sumber Buku
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Komponen Pencatatan
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Nilai Tercatat
                </th>
                <th className="px-[14px] py-[13px] text-[12px] font-semibold uppercase tracking-[0.04em] text-[#93C5FD]">
                  Keterangan
                </th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-[#1E40AF]/35 bg-[#051836]">
                <td className="px-[14px] py-[13px] text-[13.5px] font-semibold text-[#7DD3FC]">
                  Buku BAST
                </td>
                <td className="px-[14px] py-[13px] text-[13.5px] text-white">
                  Nilai serah terima aset gerai
                </td>
                <td className="px-[14px] py-[13px] text-[13.5px] font-semibold text-white tabular-nums font-mono">
                  {gerai.nilaiBastDisplay}
                </td>
                <td className="px-[14px] py-[13px] text-[13.5px] text-[#E2EEFF]">
                  Dasar pengakuan aset nomor {gerai.id}
                </td>
              </tr>
              <tr className="border-b border-[#1E40AF]/35 bg-[#072047]">
                <td className="px-[14px] py-[13px] text-[13.5px] font-semibold text-[#7DD3FC]">
                  Buku Desa
                </td>
                <td className="px-[14px] py-[13px] text-[13.5px] text-white">
                  Catatan neraca aset pemerintah desa
                </td>
                <td className="px-[14px] py-[13px] text-[13.5px] font-semibold tabular-nums font-mono">
                  {gerai.selisihLabel ? (
                    <span className="text-[#FCA5A5]">{gerai.nilaiDesaDisplay}</span>
                  ) : (
                    <span className="text-white">{gerai.nilaiDesaDisplay}</span>
                  )}
                </td>
                <td className="px-[14px] py-[13px] text-[13.5px]">
                  {gerai.selisihLabel ? (
                    <span className="text-[#FCA5A5] font-medium inline-flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      {gerai.selisihLabel} terhadap BAST
                    </span>
                  ) : (
                    <span className="text-[#4ADE80]">Selaras dengan nilai BAST</span>
                  )}
                </td>
              </tr>
              <tr className="bg-[#051836]">
                <td className="px-[14px] py-[13px] text-[13.5px] font-semibold text-[#7DD3FC]">
                  Buku Bank / KPA BUN
                </td>
                <td className="px-[14px] py-[13px] text-[13.5px] text-white">
                  Tagihan cicilan bulanan Desember 2026
                </td>
                <td className="px-[14px] py-[13px] text-[13.5px] font-semibold text-[#FDE047] tabular-nums font-mono">
                  {gerai.tagihanDisplay}
                </td>
                <td className="px-[14px] py-[13px] text-[13.5px] text-[#E2EEFF]">
                  {cicilanDiposting
                    ? 'Disetujui untuk pencatatan kewajiban'
                    : 'Ditahan hingga seluruh syarat rekonsiliasi terpenuhi'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
};
