import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageHeader, StatusChip } from '../components/UiPrimitives';
import { GradientButton } from '../components/ui/gradient-button';

interface JurnalLaporanPageProps {
  geraiId?: string;
}

export const JurnalLaporanPage: React.FC<JurnalLaporanPageProps> = ({ geraiId }) => {
  const { geraiList, getGeraiById } = useApp();
  const gerai = getGeraiById(geraiId);
  const [selectedJurnalId, setSelectedJurnalId] = useState<string | null>(null);
  const [selectedBookRow, setSelectedBookRow] = useState<'bast' | 'desa' | 'bank' | null>(null);

  const cicilanDiposting = gerai.status === 'Cocok';
  const inspectedJurnal = gerai.jurnal.find((j) => j.id === selectedJurnalId);

  const bookRowInfo: Record<
    'bast' | 'desa' | 'bank',
    { judul: string; penjelasan: string }
  > = {
    bast: {
      judul: 'Rekonsiliasi Buku BAST (Pemberi Aset)',
      penjelasan: `Nilai aset tetap gerai ${gerai.id} sebesar ${gerai.nilaiBastDisplay} menjadi acuan pengakuan awal aset dan ekuitas penyertaan pada tanggal 15 Okt 2026.`,
    },
    desa: {
      judul: 'Rekonsiliasi Buku Desa (Neraca Pemerintah Desa)',
      penjelasan: gerai.selisihLabel
        ? `Ditemukan perbedaan pencatatan: Buku Desa mencatat ${gerai.nilaiDesaDisplay}, sehingga berselisih ${gerai.selisihLabel} dari BAST. Jurnal cicilan tetap ditahan sampai koreksi neraca desa selesai.`
        : `Catatan neraca Pemerintah Desa (${gerai.nilaiDesaDisplay}) telah selaras dengan BAST. Kelayakan posting cicilan bergantung pada pemenuhan bukti operasi peringkat A/B.`,
    },
    bank: {
      judul: 'Rekonsiliasi Buku Bank / KPA BUN',
      penjelasan: cicilanDiposting
        ? `Tagihan Desember ${gerai.tagihanDisplay} berstatus Diposting (Cocok) dan siap diteruskan sebagai dasar kewajiban kepada KPA BUN.`
        : `Tagihan Desember ${gerai.tagihanDisplay} berstatus Draf, ditahan. Pemotongan Dana Desa tidak diproses sebelum seluruh syarat rekonsiliasi terpenuhi.`,
    },
  };

  return (
    <>
      <PageHeader
        eyebrow={`JURNAL & LAPORAN · ${gerai.id}`}
        title={`Jurnal Otomatis Desa ${gerai.desa}`}
        menuGuide={{
          ringkas:
            'Menu ini menampilkan jurnal entri otomatis dan laporan perbandingan tiga buku untuk gerai terpilih. Klik setiap baris jurnal atau baris laporan untuk memahami perlakuan akuntansinya.',
          tujuan:
            'Menjamin tidak ada beban kewajiban dan pemotongan Dana Desa yang diposting sebelum status rekonsiliasi gerai dinyatakan Cocok.',
          aturanKunci:
            'Entri Cicilan Desember otomatis berubah dari Draf, ditahan menjadi Diposting (Cocok) segera setelah bukti operasi gerai dilengkapi pada Detail Gerai.',
          caraPakai:
            'Pilih gerai di bawah, lalu klik baris jurnal atau baris laporan tiga buku untuk membuka penjelasan perlakuan akuntansi secara animatif.',
        }}
      />

      {/* Pemilih Gerai Cepat */}
      <section className="gradient-card-subtle rounded-[14px] px-4 py-3 flex flex-wrap items-center gap-2">
        <span className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#FDE047] mr-1">
          Pilih Gerai:
        </span>
        {geraiList.map((item) => {
          const isCurrent = item.id === gerai.id;
          return (
            <a
              key={item.id}
              href={`#/jurnal/${item.id}`}
              className={`rounded-[9px] px-3 py-1.5 text-[12.5px] font-semibold transition-all border ${
                isCurrent
                  ? 'bg-[#C9A227] text-[#04142E] border-[#FDE047] font-bold'
                  : 'bg-[#04142E]/80 text-[#BFDBFE] border-[#38BDF8]/30 hover:border-[#FACC15]/70 hover:text-white'
              }`}
            >
              {item.id.slice(-4)} · {item.desa}
            </a>
          );
        })}
      </section>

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

      {/* Tabel Jurnal Otomatis (klik baris untuk penjelasan akuntansi) */}
      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-[16px] font-bold text-white">
            Jurnal entri otomatis
          </h2>
          <span className="text-[12px] text-[#BFDBFE]">
            Klik baris jurnal untuk melihat dasar pengakuan & dampaknya pada laporan
          </span>
        </div>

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
                    onClick={() =>
                      setSelectedJurnalId((prev) => (prev === row.id ? null : row.id))
                    }
                    className={`border-b border-[#1E40AF]/35 last:border-b-0 cursor-pointer transition-colors ${
                      selectedJurnalId === row.id
                        ? 'bg-[#10346E]'
                        : idx % 2 === 0
                        ? 'bg-[#051836] hover:bg-[#0B2A5A]'
                        : 'bg-[#072047] hover:bg-[#0B2A5A]'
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

        {inspectedJurnal && (
          <div
            key={inspectedJurnal.id}
            className="mt-4 gradient-card rounded-[12px] px-4 py-4 animate-panel-enter"
          >
            <div className="text-[13.5px] font-bold text-[#FDE047]">
              Rincian Perlakuan Akuntansi · {inspectedJurnal.keterangan} ({inspectedJurnal.nominal})
            </div>
            <p className="text-[13px] text-[#E2EEFF] mt-1.5 leading-relaxed">
              {inspectedJurnal.isCicilanDesember
                ? cicilanDiposting
                  ? `Entri ini telah memenuhi gerbang Cocok (BAST, neraca desa, dan bukti operasi peringkat ${gerai.peringkatBukti} selaras) sehingga otomatis diposting ke akun ${inspectedJurnal.akunKredit}.`
                  : `Entri ini ditahan sebagai Draf, ditahan karena status gerai masih ${gerai.status}. Pengakuan kewajiban pada ${inspectedJurnal.akunKredit} tidak akan diteruskan ke KPA BUN sampai gerai berstatus Cocok.`
                : `Jurnal historis tanggal ${inspectedJurnal.tanggal} mencatat pasangan akun ${inspectedJurnal.akunDebit} terhadap ${inspectedJurnal.akunKredit} sebagai bagian dari jejak pencatatan aset–kewajiban berkesinambungan.`}
            </p>
          </div>
        )}
      </section>

      {/* Laporan ringkas tiga buku (klik baris untuk rincian) */}
      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-[16px] font-bold text-white">
            Laporan rekonsiliasi tiga buku
          </h2>
          <span className="text-[12px] text-[#BFDBFE]">
            Klik tiap buku untuk melihat catatan verifikasi
          </span>
        </div>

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
              <tr
                onClick={() => setSelectedBookRow((v) => (v === 'bast' ? null : 'bast'))}
                className={`border-b border-[#1E40AF]/35 cursor-pointer transition-colors ${
                  selectedBookRow === 'bast' ? 'bg-[#10346E]' : 'bg-[#051836] hover:bg-[#0B2A5A]'
                }`}
              >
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
              <tr
                onClick={() => setSelectedBookRow((v) => (v === 'desa' ? null : 'desa'))}
                className={`border-b border-[#1E40AF]/35 cursor-pointer transition-colors ${
                  selectedBookRow === 'desa' ? 'bg-[#10346E]' : 'bg-[#072047] hover:bg-[#0B2A5A]'
                }`}
              >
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
              <tr
                onClick={() => setSelectedBookRow((v) => (v === 'bank' ? null : 'bank'))}
                className={`cursor-pointer transition-colors ${
                  selectedBookRow === 'bank' ? 'bg-[#10346E]' : 'bg-[#051836] hover:bg-[#0B2A5A]'
                }`}
              >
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

        {selectedBookRow && (
          <div
            key={selectedBookRow}
            className="mt-3 rounded-[11px] border border-[#38BDF8]/35 bg-[#04142E]/85 px-4 py-3 animate-panel-enter"
          >
            <div className="text-[13px] font-bold text-[#FDE047]">
              {bookRowInfo[selectedBookRow].judul}
            </div>
            <p className="text-[13px] text-[#E2EEFF] mt-1 leading-relaxed">
              {bookRowInfo[selectedBookRow].penjelasan}
            </p>
          </div>
        )}
      </section>
    </>
  );
};
