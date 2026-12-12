import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AiBadge, PageHeader, StatusChip } from '../components/UiPrimitives';
import { GradientButton } from '../components/ui/gradient-button';
import { AnimatedNumber } from '../components/ui/animated-number';

interface DetailGeraiPageProps {
  geraiId?: string;
}

export const DetailGeraiPage: React.FC<DetailGeraiPageProps> = ({ geraiId }) => {
  const { geraiList, getGeraiById, hubungkanTransaksi, unggahBaVerval } = useApp();
  const gerai = getGeraiById(geraiId);

  const [selectedBook, setSelectedBook] = useState<'bast' | 'desa' | 'bank' | null>(null);
  const [selectedRiskComp, setSelectedRiskComp] = useState<string | null>(null);
  const [selectedAuditId, setSelectedAuditId] = useState<string | null>(null);

  const statusChipLabel =
    gerai.status === 'Ditahan'
      ? 'Ditahan, menunggu bukti operasi'
      : gerai.status === 'Cocok' && gerai.terkirimKpaBun
      ? 'Cocok · terkirim'
      : gerai.status;

  const bookInfo: Record<
    'bast' | 'desa' | 'bank',
    { title: string; dokumen: string; kondisi: string; aturan: string }
  > = {
    bast: {
      title: `Buku 1 · Buku BAST (${gerai.id})`,
      dokumen: 'Berita Acara Serah Terima (BAST) & Register Aset Tetap Pusat',
      kondisi: `Nilai penyerahan resmi gerai Desa ${gerai.desa} ditetapkan sebesar ${gerai.nilaiBastDisplay}.`,
      aturan:
        'Nilai pada Buku BAST menjadi acuan dasar dan tidak boleh berbeda dengan catatan neraca aset di Pemerintah Desa.',
    },
    desa: {
      title: `Buku 2 · Buku Desa (Desa ${gerai.desa})`,
      dokumen: 'Kartu Inventaris Barang (KIB) & Neraca Aset Pemerintah Desa',
      kondisi: gerai.selisihLabel
        ? `Terdapat selisih pencatatan: Buku Desa mencatat ${gerai.nilaiDesaDisplay}, sedangkan BAST ${gerai.nilaiBastDisplay} (${gerai.selisihLabel}).`
        : `Catatan aset Pemerintah Desa selaras penuh dengan nilai BAST (${gerai.nilaiDesaDisplay}) dengan peringkat bukti ${gerai.peringkatBukti}.`,
      aturan:
        'Bila terdapat selisih nominal atau bukti operasi masih peringkat C, status gerai otomatis ditahan sebelum kewajiban dicairkan.',
    },
    bank: {
      title: `Buku 3 · Buku Bank / KPA BUN (${gerai.id})`,
      dokumen: 'Tagihan Kewajiban Periodik & Rekomendasi Pemotongan KPA BUN',
      kondisi: `Tagihan bulanan Desember 2026 sebesar ${gerai.tagihanDisplay}. Posisi saat ini: ${
        gerai.status === 'Cocok'
          ? gerai.terkirimKpaBun
            ? 'Cocok · terkirim ke KPA BUN'
            : 'Siap direkomendasikan ke KPA BUN'
          : 'Ditunda hingga status menjadi Cocok'
      }.`,
      aturan:
        'Dana Desa sebesar tagihan hanya dipotong setelah ketiga buku berstatus Cocok dan daftar rekomendasi dikirim melalui menu Pencocokan.',
    },
  };

  const riskCompInfo: Record<
    string,
    { label: string; nilai: number; penjelasan: string }
  > = {
    omzet: {
      label: 'Komponen Pola Omzet',
      nilai: gerai.komponenSkor.polaOmzet,
      penjelasan:
        gerai.komponenSkor.polaOmzet > 0
          ? 'Mendeteksi pelaporan omzet angka bulat atau pola berulang yang perlu dicocokkan dengan mutasi kas/POS.'
          : 'Pola pendapatan harian dan bulanan wajar serta tidak menunjukkan anomali angka bulat berulang.',
    },
    bukti: {
      label: 'Komponen Bukti Operasi',
      nilai: gerai.komponenSkor.buktiOperasi,
      penjelasan:
        gerai.komponenSkor.buktiOperasi > 0
          ? 'Gerai masih berada pada peringkat bukti C. Menghubungkan data transaksi atau mengunggah BA verval akan langsung menurunkan skor komponen ini sebesar 30 poin.'
          : 'Bukti operasi telah memenuhi peringkat A atau B melalui integrasi data transaksi dan/atau BA verval.',
    },
    biaya: {
      label: 'Komponen Anomali Biaya',
      nilai: gerai.komponenSkor.anomaliBiaya,
      penjelasan:
        gerai.komponenSkor.anomaliBiaya > 0
          ? 'Rasio beban operasional tercatat di atas median klaster gerai serupa dan memerlukan verifikasi dokumen pengeluaran.'
          : 'Struktur biaya operasional berada dalam rentang normal dibanding median kabupaten.',
    },
    riwayat: {
      label: 'Komponen Riwayat Desa',
      nilai: gerai.komponenSkor.riwayatDesa,
      penjelasan:
        gerai.komponenSkor.riwayatDesa > 0
          ? 'Mempertimbangkan catatan tindak lanjut pemeriksaan atau keterlambatan pelaporan aset desa pada periode sebelumnya.'
          : 'Tidak terdapat catatan temuan terbuka pada riwayat pengelolaan aset desa.',
    },
  };

  const inspectedAudit = gerai.jejakAudit.find((a) => a.id === selectedAuditId);

  return (
    <>
      <PageHeader
        eyebrow={`DETAIL GERAI · ${gerai.id}`}
        title={`Desa ${gerai.desa}`}
        menuGuide={{
          ringkas:
            'Halaman ini mempertemukan Buku BAST, Buku Desa, dan Buku Bank/KPA BUN untuk satu nomor aset tunggal. Klik kartu buku, kartu skor AI, atau baris audit untuk membaca informasi lengkapnya.',
          tujuan:
            'Memverifikasi keselarasan nilai aset dan meningkatkan peringkat bukti operasi dari C menjadi A atau B.',
          aturanKunci:
            'Menghubungkan data transaksi atau mengunggah BA verval pada gerai berstatus Ditahan akan mengubah statusnya menjadi Cocok, menurunkan skor risiko AI -30 poin, dan memposting jurnal Desember.',
          caraPakai:
            'Pilih gerai di bawah, klik kartu buku/skor untuk detail, lalu uji tombol Hubungkan data transaksi atau Unggah BA verval.',
        }}
      />

      {/* Pemilih Gerai Cepat agar mudah eksplorasi semua gerai */}
      <section className="gradient-card-subtle rounded-[14px] px-4 py-3 flex flex-wrap items-center gap-2">
        <span className="text-[12px] font-bold uppercase tracking-[0.05em] text-[#FDE047] mr-1">
          Pilih Gerai:
        </span>
        {geraiList.map((item) => {
          const isCurrent = item.id === gerai.id;
          return (
            <a
              key={item.id}
              href={`#/gerai/${item.id}`}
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

      {/* Baris 1: Tiga kartu buku berdampingan (klik untuk detail animatif) */}
      <section aria-label="Tiga buku gerai" className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => setSelectedBook((v) => (v === 'bast' ? null : 'bast'))}
            className={`flex-[1_1_240px] text-left gradient-card rounded-[14px] px-5 py-[18px] cursor-pointer transition-all hover:brightness-110 ${
              selectedBook === 'bast' ? 'ring-2 ring-[#FACC15]' : ''
            }`}
          >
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
            <div className="mt-3 text-[11.5px] font-semibold text-[#7DD3FC]">
              Klik untuk rincian buku →
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedBook((v) => (v === 'desa' ? null : 'desa'))}
            className={`flex-[1_1_240px] text-left ${
              gerai.selisihLabel ? 'gradient-card-danger' : 'gradient-card'
            } rounded-[14px] px-5 py-[18px] cursor-pointer transition-all hover:brightness-110 ${
              selectedBook === 'desa' ? 'ring-2 ring-[#FACC15]' : ''
            }`}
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
            <div className="mt-3 text-[11.5px] font-semibold text-[#7DD3FC]">
              Klik untuk rincian buku →
            </div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedBook((v) => (v === 'bank' ? null : 'bank'))}
            className={`flex-[1_1_240px] text-left gradient-card-gold rounded-[14px] px-5 py-[18px] cursor-pointer transition-all hover:brightness-110 ${
              selectedBook === 'bank' ? 'ring-2 ring-[#FACC15]' : ''
            }`}
          >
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
            <div className="mt-3 text-[11.5px] font-semibold text-[#FDE047]">
              Klik untuk rincian buku →
            </div>
          </button>
        </div>

        {selectedBook && (
          <div
            key={selectedBook}
            className="gradient-card-subtle rounded-[14px] px-5 py-4 animate-panel-enter"
          >
            <div className="text-[14px] font-bold text-[#FDE047]">
              {bookInfo[selectedBook].title}
            </div>
            <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-3 text-[13px]">
              <div className="rounded-[10px] border border-[#38BDF8]/25 bg-[#04142E]/75 p-3">
                <div className="text-[11.5px] font-semibold text-[#93C5FD]">Dokumen Sumber</div>
                <div className="text-white mt-1">{bookInfo[selectedBook].dokumen}</div>
              </div>
              <div className="rounded-[10px] border border-[#38BDF8]/25 bg-[#04142E]/75 p-3">
                <div className="text-[11.5px] font-semibold text-[#93C5FD]">Hasil Pemeriksaan</div>
                <div className="text-[#E2EEFF] mt-1">{bookInfo[selectedBook].kondisi}</div>
              </div>
              <div className="rounded-[10px] border border-[#38BDF8]/25 bg-[#04142E]/75 p-3">
                <div className="text-[11.5px] font-semibold text-[#93C5FD]">Aturan Pengendalian</div>
                <div className="text-[#E2EEFF] mt-1">{bookInfo[selectedBook].aturan}</div>
              </div>
            </div>
          </div>
        )}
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

      {/* Baris 3: Indikator risiko AI (klik tiap komponen memunculkan penjelasan) */}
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
          {[
            { key: 'omzet', label: 'Pola omzet', val: gerai.komponenSkor.polaOmzet, highlight: false },
            { key: 'bukti', label: 'Bukti operasi', val: gerai.komponenSkor.buktiOperasi, highlight: true },
            { key: 'biaya', label: 'Anomali biaya', val: gerai.komponenSkor.anomaliBiaya, highlight: false },
            { key: 'riwayat', label: 'Riwayat desa', val: gerai.komponenSkor.riwayatDesa, highlight: false },
          ].map((comp) => (
            <button
              key={comp.key}
              type="button"
              onClick={() =>
                setSelectedRiskComp((prev) => (prev === comp.key ? null : comp.key))
              }
              className={`flex-[1_1_150px] text-left gradient-card rounded-[11px] px-3.5 py-3 cursor-pointer transition-all hover:brightness-110 ${
                selectedRiskComp === comp.key ? 'ring-2 ring-[#FACC15]' : ''
              }`}
            >
              <div className="text-[12px] text-[#93C5FD]">{comp.label}</div>
              <div
                className={`text-[20px] font-bold mt-0.5 ${
                  comp.highlight ? 'text-[#FDE047]' : 'text-white'
                }`}
              >
                <AnimatedNumber value={comp.val} />
              </div>
              <div className="text-[11px] text-[#7DD3FC] mt-0.5">Klik rincian →</div>
            </button>
          ))}
        </div>

        {selectedRiskComp && riskCompInfo[selectedRiskComp] && (
          <div
            key={selectedRiskComp}
            className="mt-4 rounded-[11px] border border-[#38BDF8]/35 bg-[#04142E]/80 px-4 py-3 animate-panel-enter"
          >
            <div className="text-[13.5px] font-bold text-[#FDE047]">
              {riskCompInfo[selectedRiskComp].label} ({riskCompInfo[selectedRiskComp].nilai} poin)
            </div>
            <p className="text-[13px] text-[#E2EEFF] mt-1 leading-relaxed">
              {riskCompInfo[selectedRiskComp].penjelasan}
            </p>
          </div>
        )}

        <p className="text-[12.5px] text-[#BFDBFE] mt-3">
          Skor ini dihitung oleh model AI simulasi sebagai indikator bantu penyaringan prioritas, bukan ketetapan pelanggaran atau keputusan akhir pemeriksaan.
        </p>
      </section>

      {/* Baris 4: Jejak audit (klik baris untuk rincian) */}
      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-[16px] font-bold text-white">
            Jejak audit gerai
          </h2>
          <span className="text-[12px] text-[#BFDBFE]">
            Klik baris peristiwa untuk meninjau detail pencatatan audit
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
                  onClick={() =>
                    setSelectedAuditId((prev) => (prev === item.id ? null : item.id))
                  }
                  className={`border-b border-[#1E40AF]/35 last:border-b-0 cursor-pointer transition-colors ${
                    selectedAuditId === item.id
                      ? 'bg-[#10346E]'
                      : idx % 2 === 0
                      ? 'bg-[#051836] hover:bg-[#0B2A5A]'
                      : 'bg-[#072047] hover:bg-[#0B2A5A]'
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

        {inspectedAudit && (
          <div
            key={inspectedAudit.id}
            className="mt-3 rounded-[11px] border border-[#38BDF8]/35 bg-[#04142E]/85 px-4 py-3 animate-panel-enter"
          >
            <div className="text-[13px] font-bold text-[#FDE047]">
              Detail Jejak Audit · {inspectedAudit.tanggal} — {inspectedAudit.peristiwa}
            </div>
            <div className="text-[13px] text-[#E2EEFF] mt-1">
              Otoritas pencatat: <strong className="text-white">{inspectedAudit.pelaku}</strong> · Dampak: {inspectedAudit.keterangan}
            </div>
          </div>
        )}
      </section>
    </>
  );
};
