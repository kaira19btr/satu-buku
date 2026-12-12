import { CheckCircle2, ClipboardCheck, UploadCloud } from 'lucide-react';
import { useState } from 'react';
import { IllustrativeBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { formatRupiah } from '../../lib/scoring';

export function Mod06InputVerifikasi() {
  const { antreanUnggah, tambahAntreanUnggah, sinkronkanAntreanUnggah, showToast } = useApp();

  const [nomorAset, setNomorAset] = useState('KDMP-JTG-0012');
  const [desa, setDesa] = useState('Desa Kedungbanteng (Ilustratif)');
  const [kabupaten, setKabupaten] = useState('Kabupaten Banyumas (Ilustratif)');
  const [nilaiBAST, setNilaiBAST] = useState(2820000000);
  const [biayaPerM2, setBiayaPerM2] = useState(4280000);
  const [sumberBuktiOperasi, setSumberBuktiOperasi] = useState(
    'Transaksi POS/QRIS terverifikasi bank'
  );
  const [peringkatOperasi, setPeringkatOperasi] = useState<'A' | 'B' | 'C'>('A');
  const [catatan, setCatatan] = useState('Fisik rampung dan listrik aktif saat peninjauan.');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomorAset.trim() || !desa.trim()) return;
    tambahAntreanUnggah({
      nomorAset: nomorAset.trim(),
      desa: desa.trim(),
      kabupaten,
      nilaiBAST: Number(nilaiBAST) || 2800000000,
      biayaPerM2: Number(biayaPerM2) || 4200000,
      sumberBuktiOperasi: sumberBuktiOperasi.trim(),
      peringkatOperasi,
      catatan: catatan.trim(),
    });
    showToast(`${nomorAset} masuk ke antrean unggah`);
    const nextNum = Math.floor(13 + Math.random() * 80);
    setNomorAset(`KDMP-JTG-00${nextNum}`);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-white">
            Input Verifikasi Gerai
          </h1>
          <IllustrativeBadge />
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          Pilar 3: input hasil peninjauan lapangan oleh verifikator daerah ke antrean unggah sebelum disinkronkan ke data utama.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Input */}
        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-base font-bold text-[#0B1C30] dark:text-white flex items-center gap-2">
            <ClipboardCheck className="w-4 h-4 text-[#0E9F8E]" aria-hidden="true" />
            <span>Formulir Verifikasi Lapangan</span>
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="v-nomor" className="text-xs font-semibold">
                  Nomor Aset
                </label>
                <input
                  id="v-nomor"
                  type="text"
                  value={nomorAset}
                  onChange={(e) => setNomorAset(e.target.value)}
                  required
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs font-mono"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="v-kab" className="text-xs font-semibold">
                  Kabupaten
                </label>
                <select
                  id="v-kab"
                  value={kabupaten}
                  onChange={(e) => setKabupaten(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs"
                >
                  <option value="Kabupaten Banyumas (Ilustratif)">Kab. Banyumas</option>
                  <option value="Kabupaten Kebumen (Ilustratif)">Kab. Kebumen</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="v-desa" className="text-xs font-semibold">
                Nama Desa
              </label>
              <input
                id="v-desa"
                type="text"
                value={desa}
                onChange={(e) => setDesa(e.target.value)}
                required
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="v-bast" className="text-xs font-semibold">
                  Nilai BAST (Rp)
                </label>
                <input
                  id="v-bast"
                  type="number"
                  min={500000000}
                  step={10000000}
                  value={nilaiBAST}
                  onChange={(e) => setNilaiBAST(Number(e.target.value))}
                  required
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs font-mono"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="v-biaya" className="text-xs font-semibold">
                  Biaya per m² (Rp)
                </label>
                <input
                  id="v-biaya"
                  type="number"
                  min={1000000}
                  step={50000}
                  value={biayaPerM2}
                  onChange={(e) => setBiayaPerM2(Number(e.target.value))}
                  required
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2 flex flex-col gap-1">
                <label htmlFor="v-sumber" className="text-xs font-semibold">
                  Sumber Bukti Operasi
                </label>
                <input
                  id="v-sumber"
                  type="text"
                  value={sumberBuktiOperasi}
                  onChange={(e) => setSumberBuktiOperasi(e.target.value)}
                  required
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="v-rank" className="text-xs font-semibold">
                  Peringkat
                </label>
                <select
                  id="v-rank"
                  value={peringkatOperasi}
                  onChange={(e) => setPeringkatOperasi(e.target.value as 'A' | 'B' | 'C')}
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs font-mono"
                >
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="v-catatan" className="text-xs font-semibold">
                Catatan Lapangan
              </label>
              <textarea
                id="v-catatan"
                rows={2}
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B2A4A] dark:bg-blue-600 text-white text-xs font-semibold hover:opacity-95 cursor-pointer"
            >
              <UploadCloud className="w-4 h-4" aria-hidden="true" />
              <span>Masukkan ke Antrean Unggah</span>
            </button>
          </form>
        </section>

        {/* Antrean Unggah */}
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#0B1C30] dark:text-white">
              Antrean Unggah ({antreanUnggah.length})
            </h2>
            <span className="text-xs text-slate-500">
              Menunggu sinkronisasi:{' '}
              <strong className="font-mono">
                {antreanUnggah.filter((a) => a.status === 'Menunggu sinkronisasi').length}
              </strong>
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {antreanUnggah.map((item) => {
              const waiting = item.status === 'Menunggu sinkronisasi';
              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 p-4 flex flex-col gap-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#0B2A4A] dark:text-blue-300">
                        {item.nomorAset}
                      </span>
                      <span className="text-xs font-semibold text-[#0B1C30] dark:text-white">
                        {item.desa}
                      </span>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                        waiting
                          ? 'bg-[#E0A800]/15 text-[#8A6500] border-[#E0A800]/40 dark:text-amber-300'
                          : 'bg-[#2E9E5B]/15 text-[#1F7A43] border-[#2E9E5B]/40 dark:text-emerald-300'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div className="text-xs text-slate-600 dark:text-slate-300 flex flex-wrap gap-x-4 gap-y-1">
                    <span>
                      BAST: <strong className="font-mono">{formatRupiah(item.nilaiBAST)}</strong>
                    </span>
                    <span>
                      Biaya/m²: <strong className="font-mono">{formatRupiah(item.biayaPerM2)}</strong>
                    </span>
                    <span>
                      Peringkat: <strong className="font-mono">{item.peringkatOperasi}</strong>
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {item.sumberBuktiOperasi} · {item.catatan}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 dark:border-slate-700/70">
                    <span className="text-[11px] text-slate-400">{item.waktuInput}</span>
                    {waiting ? (
                      <button
                        type="button"
                        onClick={() => sinkronkanAntreanUnggah(item.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0E9F8E] text-white text-xs font-semibold hover:opacity-95 cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Sinkronkan</span>
                      </button>
                    ) : (
                      <span className="text-xs font-semibold text-[#2E9E5B]">
                        Sudah masuk data utama
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
