import { BookMarked, Calculator, CheckCircle2, FileText } from 'lucide-react';
import { useState } from 'react';
import { IllustrativeBadge } from '../../components/StatusBadge';
import { AnimatedNumber } from '../../components/ui/animated-number';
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
            <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
              Pedoman Pengakuan Aset
            </h1>
            <IllustrativeBadge />
          </div>
          <p className="text-sm text-slate-600 dark:text-blue-200/85 mt-1">
            Pilar 1: menjawab Akar Masalah A1 karena dalam dokumen yang dikaji tidak ditemukan pedoman khusus pengakuan dan pengukuran gerai serta cicilan.
          </p>
        </div>

        <div className="gradient-card-teal rounded-2xl px-4 py-3 shadow-lg">
          <p className="text-[11px] font-semibold text-teal-200">
            % desa mencatat gerai sesuai BAST
          </p>
          <p className="font-mono text-2xl font-bold text-[#4ADE80] mt-0.5">
            <AnimatedNumber value={pctDesaSesuaiBAST} suffix="%" duration={700} />{' '}
            <span className="text-xs font-normal text-blue-200">
              (<AnimatedNumber value={matchingBASTCount} duration={500} />/<AnimatedNumber value={geraiList.length} duration={500} /> gerai)
            </span>
          </p>
        </div>
      </div>

      {/* Usulan Buletin Teknis */}
      <section className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <BookMarked className="w-5 h-5 text-[#FACC15]" aria-hidden="true" />
          <h2 className="text-base font-bold text-[#E2EEFF]">
            Usulan Buletin Teknis KSAP &amp; Pedoman Kemendagri
          </h2>
        </div>
        <p className="text-sm text-blue-100/90 leading-relaxed">
          Dalam dokumen yang dikaji tidak ditemukan pedoman khusus mengenai bagaimana pemilik aset (Pemda/Pemdes) mengakui gedung gerai ketika utang kredit konstruksi berada pada Agrinas dan pembayarannya dipotong melalui Dana Desa. SATU-BUKU mengusulkan keseragaman pengakuan melalui buletin teknis bersama KSAP dan Kemendagri.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl gradient-card-subtle">
            <p className="font-bold text-[#7DD3FC]">
              1. Pengakuan Aset Tetap
            </p>
            <p className="text-blue-100/85 mt-1.5 leading-relaxed">
              Pemilik aset mengakui gedung gerai sebagai aset tetap sebesar biaya perolehan yang tercantum pada Berita Acara Serah Terima (BAST) yang telah direviu.
            </p>
          </div>
          <div className="p-4 rounded-xl gradient-card-subtle">
            <p className="font-bold text-[#7DD3FC]">
              2. Pengungkapan Komitmen
            </p>
            <p className="text-blue-100/85 mt-1.5 leading-relaxed">
              Sisa jadwal cicilan diungkapkan dalam Catatan atas Laporan Keuangan (CaLK) sebagai komitmen, bukan utang langsung pemda/desa, karena utang kredit berada pada Agrinas.
            </p>
          </div>
          <div className="p-4 rounded-xl gradient-card-amber">
            <p className="font-bold text-[#FACC15]">
              3. Pengujian terhadap PSAP
            </p>
            <p className="text-amber-100/90 mt-1.5 leading-relaxed">
              Perlakuan pendapatan transfer dan belanja nonkas atas pemotongan Dana Desa perlu diuji terhadap Standar Akuntansi Pemerintahan (PSAP) oleh KSAP.
            </p>
          </div>
        </div>
      </section>

      {/* Kalkulator Pengakuan Ilustratif */}
      <section className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-5">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="text-base font-bold text-[#E2EEFF] flex items-center gap-2">
            <Calculator className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
            <span>Simulasi Pengukuran Nilai Aset &amp; Komitmen</span>
          </h2>
          <IllustrativeBadge />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="calc-bast" className="text-xs font-semibold text-blue-100">
              Nilai Perolehan pada BAST (Rp)
            </label>
            <input
              id="calc-bast"
              type="number"
              min={500000000}
              step={50000000}
              value={nilaiBAST}
              onChange={(e) => setNilaiBAST(Number(e.target.value) || 0)}
              className="px-3.5 py-2.5 rounded-xl gradient-input text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="calc-tenor" className="text-xs font-semibold text-blue-100">
              Tenor Cicilan Ilustratif (Bulan)
            </label>
            <input
              id="calc-tenor"
              type="number"
              min={12}
              max={120}
              value={tenorBulan}
              onChange={(e) => setTenorBulan(Math.max(1, Number(e.target.value) || 1))}
              className="px-3.5 py-2.5 rounded-xl gradient-input text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="calc-paid" className="text-xs font-semibold text-blue-100">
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
              className="px-3.5 py-2.5 rounded-xl gradient-input text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-xl gradient-card-subtle">
            <p className="text-xs text-[#7DD3FC] flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#4ADE80]" aria-hidden="true" />
              <span>Nilai Aset Tetap (Sipades/Siskeudes)</span>
            </p>
            <p className="font-mono text-lg font-bold text-[#E2EEFF] mt-1.5">
              <AnimatedNumber value={nilaiBAST} formatter={formatRupiah} duration={600} />
            </p>
          </div>

          <div className="p-4 rounded-xl gradient-card-subtle">
            <p className="text-xs text-[#7DD3FC] flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
              <span>
                Pengungkapan Sisa Komitmen (<AnimatedNumber value={sisaBulan} duration={400} className="font-mono text-[#FACC15]" /> bln)
              </span>
            </p>
            <p className="font-mono text-lg font-bold text-[#FACC15] mt-1.5">
              <AnimatedNumber value={estimasiKomitmen} formatter={formatRupiah} duration={600} />
            </p>
          </div>

          <div className="p-4 rounded-xl gradient-card-subtle">
            <p className="text-xs text-[#7DD3FC]">Catatan Standar</p>
            <p className="text-xs font-medium text-blue-100 mt-1.5 leading-relaxed">
              Perlakuan pendapatan transfer dan belanja nonkas atas pemotongan Dana Desa perlu diuji terhadap PSAP.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
