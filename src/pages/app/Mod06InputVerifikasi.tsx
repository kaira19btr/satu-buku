import { CheckCircle2, ClipboardCheck, UploadCloud } from 'lucide-react';
import { useState } from 'react';
import { IllustrativeBadge } from '../../components/StatusBadge';
import { AnimatedNumber } from '../../components/ui/animated-number';
import { GradientButton } from '../../components/ui/gradient-button';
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

  const waitingCount = antreanUnggah.filter(
    (a) => a.status === 'Menunggu sinkronisasi'
  ).length;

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
          <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
            Input Verifikasi Gerai
          </h1>
          <IllustrativeBadge />
        </div>
        <p className="text-sm text-slate-600 dark:text-blue-200/85 mt-1">
          Pilar 3: input hasil peninjauan lapangan oleh verifikator daerah ke antrean unggah sebelum disinkronkan ke data utama.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Input */}
        <section className="lg:col-span-5 gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-4">
          <h2 className="text-base font-bold text-[#E2EEFF] flex items-center gap-2">
            <ClipboardCheck className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
            <span>Formulir Verifikasi Lapangan</span>
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="v-nomor" className="text-xs font-semibold text-blue-100">
                  Nomor Aset
                </label>
                <input
                  id="v-nomor"
                  type="text"
                  value={nomorAset}
                  onChange={(e) => setNomorAset(e.target.value)}
                  required
                  className="px-3 py-2 rounded-xl gradient-input text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="v-kab" className="text-xs font-semibold text-blue-100">
                  Kabupaten
                </label>
                <select
                  id="v-kab"
                  value={kabupaten}
                  onChange={(e) => setKabupaten(e.target.value)}
                  className="px-3 py-2 rounded-xl gradient-input text-xs focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                >
                  <option value="Kabupaten Banyumas (Ilustratif)">Kab. Banyumas</option>
                  <option value="Kabupaten Kebumen (Ilustratif)">Kab. Kebumen</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="v-desa" className="text-xs font-semibold text-blue-100">
                Nama Desa
              </label>
              <input
                id="v-desa"
                type="text"
                value={desa}
                onChange={(e) => setDesa(e.target.value)}
                required
                className="px-3 py-2 rounded-xl gradient-input text-xs focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label htmlFor="v-bast" className="text-xs font-semibold text-blue-100">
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
                  className="px-3 py-2 rounded-xl gradient-input text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="v-biaya" className="text-xs font-semibold text-blue-100">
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
                  className="px-3 py-2 rounded-xl gradient-input text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2 flex flex-col gap-1">
                <label htmlFor="v-sumber" className="text-xs font-semibold text-blue-100">
                  Sumber Bukti Operasi
                </label>
                <input
                  id="v-sumber"
                  type="text"
                  value={sumberBuktiOperasi}
                  onChange={(e) => setSumberBuktiOperasi(e.target.value)}
                  required
                  className="px-3 py-2 rounded-xl gradient-input text-xs focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label htmlFor="v-rank" className="text-xs font-semibold text-blue-100">
                  Peringkat
                </label>
                <select
                  id="v-rank"
                  value={peringkatOperasi}
                  onChange={(e) => setPeringkatOperasi(e.target.value as 'A' | 'B' | 'C')}
                  className="px-3 py-2 rounded-xl gradient-input text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                >
                  <option value="A">A</option>
                  <option value="B">B</option>
                  <option value="C">C</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="v-catatan" className="text-xs font-semibold text-blue-100">
                Catatan Lapangan
              </label>
              <textarea
                id="v-catatan"
                rows={2}
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                className="px-3 py-2 rounded-xl gradient-input text-xs focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              />
            </div>

            <GradientButton type="submit" variant="default" size="md">
              <UploadCloud className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
              <span>Masukkan ke Antrean Unggah</span>
            </GradientButton>
          </form>
        </section>

        {/* Antrean Unggah */}
        <section className="lg:col-span-7 gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#E2EEFF]">
              Antrean Unggah (<AnimatedNumber value={antreanUnggah.length} duration={400} className="font-mono text-[#FACC15]" />)
            </h2>
            <span className="text-xs text-blue-200/80">
              Menunggu sinkronisasi:{' '}
              <strong className="font-mono text-[#FACC15]">
                <AnimatedNumber value={waitingCount} duration={400} />
              </strong>
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {antreanUnggah.map((item) => {
              const waiting = item.status === 'Menunggu sinkronisasi';
              return (
                <article
                  key={item.id}
                  className="rounded-xl gradient-card-subtle p-4 flex flex-col gap-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#FACC15]">
                        {item.nomorAset}
                      </span>
                      <span className="text-xs font-semibold text-[#E2EEFF]">
                        {item.desa}
                      </span>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                        waiting
                          ? 'bg-[#E0A800]/20 text-[#FDE047] border-[#E0A800]/50'
                          : 'bg-[#2E9E5B]/20 text-[#6EE79D] border-[#2E9E5B]/50'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div className="text-xs text-blue-100/90 flex flex-wrap gap-x-4 gap-y-1">
                    <span>
                      BAST:{' '}
                      <strong className="font-mono text-[#7DD3FC]">
                        <AnimatedNumber value={item.nilaiBAST} formatter={formatRupiah} duration={550} />
                      </strong>
                    </span>
                    <span>
                      Biaya/m²:{' '}
                      <strong className="font-mono text-[#7DD3FC]">
                        <AnimatedNumber value={item.biayaPerM2} formatter={formatRupiah} duration={550} />
                      </strong>
                    </span>
                    <span>
                      Peringkat: <strong className="font-mono text-[#FACC15]">{item.peringkatOperasi}</strong>
                    </span>
                  </div>

                  <p className="text-[11px] text-blue-200/80">
                    {item.sumberBuktiOperasi} · {item.catatan}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-blue-400/20">
                    <span className="text-[11px] text-blue-200/65">{item.waktuInput}</span>
                    {waiting ? (
                      <GradientButton
                        type="button"
                        variant="teal"
                        size="xs"
                        onClick={() => sinkronkanAntreanUnggah(item.id)}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Sinkronkan</span>
                      </GradientButton>
                    ) : (
                      <span className="text-xs font-semibold text-[#4ADE80]">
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
