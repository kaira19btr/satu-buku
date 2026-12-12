import { BookMarked, Calculator, CheckCircle2, FileText } from 'lucide-react';
import { useState } from 'react';
import { IllustrativeBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { formatRupiah } from '../../lib/scoring';

export function Mod01PedomanPengakuan() {
  const { geraiList } = useApp();
  const [nilaiBAST, setNilaiBAST] = useState(2800000000);
  const [tenorBulan, setTenorBulan] = useState(72);
  const [sudahBayarBulan, setSudahBayarBulan] = useState(0);

  const sisaBulan = Math.max(0, tenorBulan - sudahBayarBulan);
  const estimasiKomitmen = Math.round((nilaiBAST / Math.max(1, tenorBulan)) * sisaBulan);

  const matchingBASTCount = geraiList.filter(
    (g) => g.bast && g.catatanAset && g.nilaiCatatanDesa === g.nilaiBAST
  ).length;
  const pctDesaSesuaiBAST =
    geraiList.length > 0 ? Math.round((matchingBASTCount / geraiList.length) * 100) : 0;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-white">
              Pedoman Pengakuan Aset
            </h1>
            <IllustrativeBadge />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Pilar 1: menjawab Akar Masalah A1 karena dalam dokumen yang dikaji tidak ditemukan pedoman khusus pengakuan dan pengukuran gerai serta cicilan.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-4 py-3 shadow-sm">
          <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            % desa mencatat gerai sesuai BAST
          </p>
          <p className="font-mono text-2xl font-bold text-[#0E9F8E] mt-0.5">
            {pctDesaSesuaiBAST}%{' '}
            <span className="text-xs font-normal text-slate-500">
              ({matchingBASTCount}/{geraiList.length} gerai)
            </span>
          </p>
        </div>
      </div>

      {/* Usulan Buletin Teknis */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <BookMarked className="w-5 h-5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#0B1C30] dark:text-white">
            Usulan Buletin Teknis KSAP &amp; Pedoman Kemendagri
          </h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Dalam dokumen yang dikaji tidak ditemukan pedoman khusus mengenai bagaimana pemilik aset (Pemda/Pemdes) mengakui gedung gerai ketika utang kredit konstruksi berada pada Agrinas dan pembayarannya dipotong melalui Dana Desa. SATU-BUKU mengusulkan keseragaman pengakuan melalui buletin teknis bersama KSAP dan Kemendagri.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/20">
            <p className="font-bold text-indigo-900 dark:text-indigo-200">
              1. Pengakuan Aset Tetap
            </p>
            <p className="text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Pemilik aset mengakui gedung gerai sebagai aset tetap sebesar biaya perolehan yang tercantum pada Berita Acara Serah Terima (BAST) yang telah direviu.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/40 dark:bg-indigo-950/20">
            <p className="font-bold text-indigo-900 dark:text-indigo-200">
              2. Pengungkapan Komitmen
            </p>
            <p className="text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Sisa jadwal cicilan diungkapkan dalam Catatan atas Laporan Keuangan (CaLK) sebagai komitmen, bukan utang langsung pemda/desa, karena utang kredit berada pada Agrinas.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20">
            <p className="font-bold text-amber-900 dark:text-amber-200">
              3. Pengujian terhadap PSAP
            </p>
            <p className="text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              Perlakuan pendapatan transfer dan belanja nonkas atas pemotongan Dana Desa perlu diuji terhadap Standar Akuntansi Pemerintahan (PSAP) oleh KSAP.
            </p>
          </div>
        </div>
      </section>

      {/* Kalkulator Pengakuan Ilustratif */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="text-base font-bold text-[#0B1C30] dark:text-white flex items-center gap-2">
            <Calculator className="w-4 h-4 text-[#0E9F8E]" aria-hidden="true" />
            <span>Simulasi Pengukuran Nilai Aset &amp; Komitmen</span>
          </h2>
          <IllustrativeBadge />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="calc-bast" className="text-xs font-semibold">
              Nilai Perolehan pada BAST (Rp)
            </label>
            <input
              id="calc-bast"
              type="number"
              min={500000000}
              step={50000000}
              value={nilaiBAST}
              onChange={(e) => setNilaiBAST(Number(e.target.value) || 0)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs font-mono"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="calc-tenor" className="text-xs font-semibold">
              Tenor Cicilan Ilustratif (Bulan)
            </label>
            <input
              id="calc-tenor"
              type="number"
              min={12}
              max={120}
              value={tenorBulan}
              onChange={(e) => setTenorBulan(Math.max(1, Number(e.target.value) || 1))}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs font-mono"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="calc-paid" className="text-xs font-semibold">
              Cicilan Sudah Dipotong (Bulan)
            </label>
            <input
              id="calc-paid"
              type="number"
              min={0}
              max={tenorBulan}
              value={sudahBayarBulan}
              onChange={(e) =>
                setSudahBayarBulan(Math.min(tenorBulan, Math.max(0, Number(e.target.value) || 0)))
              }
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs font-mono"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#2E9E5B]" aria-hidden="true" />
              <span>Nilai Aset Tetap (Sipades/Siskeudes)</span>
            </p>
            <p className="font-mono text-lg font-bold text-[#0B1C30] dark:text-white mt-1.5">
              {formatRupiah(nilaiBAST)}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-indigo-500" aria-hidden="true" />
              <span>Pengungkapan Sisa Komitmen ({sisaBulan} bln)</span>
            </p>
            <p className="font-mono text-lg font-bold text-indigo-700 dark:text-indigo-300 mt-1.5">
              {formatRupiah(estimasiKomitmen)}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 dark:text-slate-400">Catatan Standar</p>
            <p className="text-xs font-medium text-slate-700 dark:text-slate-200 mt-1.5 leading-relaxed">
              Perlakuan pendapatan transfer dan belanja nonkas atas pemotongan Dana Desa perlu diuji terhadap PSAP.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
