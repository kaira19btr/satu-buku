import { CheckCircle2, HeartHandshake, Megaphone, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { IllustrativeBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { maskPersonName } from '../../lib/scoring';
import { PengaduanItem } from '../../types';

const JENIS_PENGADUAN: PengaduanItem['jenis'][] = [
  'Gerai tidak beroperasi',
  'Laporan operasi dipoles',
  'Konflik kepentingan',
  'Selisih nilai',
];

export function Mod08Pengaduan() {
  const {
    geraiList,
    pengaduanList,
    currentRole,
    currentProfile,
    maskNames,
    kirimPengaduan,
    verifikasiPengaduan,
    showToast,
  } = useApp();

  const [jenis, setJenis] = useState<PengaduanItem['jenis']>('Gerai tidak beroperasi');
  const [nomorAset, setNomorAset] = useState<string>(geraiList[0]?.nomorAset ?? 'KDMP-KBM-0008');
  const [anonim, setAnonim] = useState(true);
  const [pelapor, setPelapor] = useState(currentProfile.nama);
  const [uraian, setUraian] = useState('');

  const canVerify = currentRole === 'pusat' || currentRole === 'pengawas';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uraian.trim()) return;
    const matched = geraiList.find((g) => g.nomorAset === nomorAset);
    kirimPengaduan({
      jenis,
      nomorAset,
      desa: matched?.desa ?? 'Desa Ilustratif',
      pelapor: anonim ? 'Anonim' : pelapor.trim() || currentProfile.nama,
      anonim,
      uraian: uraian.trim(),
    });
    setUraian('');
    showToast('Pengaduan tercatat di daftar laporan & jejak audit');
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-white">
              Pengaduan &amp; Whistleblowing
            </h1>
            <span className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200 text-xs font-semibold">
              Perluasan prototipe (di luar naskah esai)
            </span>
            <IllustrativeBadge />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Kanal laporan warga, perangkat desa, atau pengelola terkait ketidaksesuaian fisik maupun potensi pemolesan laporan operasi.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Pengaduan */}
        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <h2 className="text-base font-bold text-[#0B1C30] dark:text-white flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-[#0E9F8E]" aria-hidden="true" />
            <span>Kirim Laporan Pengaduan</span>
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="adu-jenis" className="text-xs font-semibold">
                Jenis Pengaduan
              </label>
              <select
                id="adu-jenis"
                value={jenis}
                onChange={(e) => setJenis(e.target.value as PengaduanItem['jenis'])}
                className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-[#0E9F8E]"
              >
                {JENIS_PENGADUAN.map((j) => (
                  <option key={j} value={j}>
                    {j}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="adu-aset" className="text-xs font-semibold">
                Nomor Aset Terkait
              </label>
              <select
                id="adu-aset"
                value={nomorAset}
                onChange={(e) => setNomorAset(e.target.value)}
                className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#0E9F8E]"
              >
                {geraiList.map((g) => (
                  <option key={g.id} value={g.nomorAset}>
                    {g.nomorAset} — {g.desa}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <input
                id="adu-anonim"
                type="checkbox"
                checked={anonim}
                onChange={(e) => setAnonim(e.target.checked)}
                className="rounded border-slate-300 text-[#0E9F8E] focus:ring-[#0E9F8E]"
              />
              <label htmlFor="adu-anonim" className="text-xs font-medium">
                Kirim sebagai pelapor anonim
              </label>
            </div>

            {!anonim && (
              <div className="flex flex-col gap-1.5">
                <label htmlFor="adu-pelapor" className="text-xs font-semibold">
                  Nama Pelapor
                </label>
                <input
                  id="adu-pelapor"
                  type="text"
                  value={pelapor}
                  onChange={(e) => setPelapor(e.target.value)}
                  required
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs"
                />
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="adu-uraian" className="text-xs font-semibold">
                Uraian Fakta Lapangan
              </label>
              <textarea
                id="adu-uraian"
                rows={4}
                value={uraian}
                onChange={(e) => setUraian(e.target.value)}
                placeholder="Jelaskan kondisi gerai atau ketidaksesuaian yang ditemukan..."
                required
                className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-[#0E9F8E]"
              />
            </div>

            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-[#0B2A4A] dark:bg-blue-600 text-white text-xs font-semibold hover:opacity-95 cursor-pointer"
            >
              Kirim Pengaduan
            </button>
          </form>

          {/* Dampak bagi warga desa */}
          <div className="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/30 p-4 flex items-start gap-2.5 text-xs">
            <HeartHandshake className="w-4 h-4 text-[#0E9F8E] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-[#0B1C30] dark:text-white">Dampak bagi warga desa</p>
              <p className="text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                Pelibatan warga berpotensi mencegah pemotongan Dana Desa atas gerai yang belum berfungsi sehingga belanja layanan publik desa tetap terjaga.
              </p>
            </div>
          </div>
        </section>

        {/* Daftar Pengaduan Real-time */}
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#0B1C30] dark:text-white">
              Daftar Pengaduan ({pengaduanList.length})
            </h2>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              Verifikasi memicu +1 riwayat temuan desa di skor risiko
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {pengaduanList.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-slate-800/50 p-4 flex flex-col gap-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-[#0B2A4A] dark:text-blue-300">
                      {item.nomorAset}
                    </span>
                    <span className="text-xs font-semibold text-[#0B1C30] dark:text-white">
                      {item.jenis}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                      item.status === 'Selesai'
                        ? 'bg-[#2E9E5B]/15 text-[#1F7A43] border-[#2E9E5B]/40 dark:text-emerald-300'
                        : item.status === 'Diverifikasi'
                          ? 'bg-blue-500/15 text-blue-700 border-blue-500/30 dark:text-blue-300'
                          : 'bg-[#E0A800]/15 text-[#8A6500] border-[#E0A800]/40 dark:text-amber-300'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {item.uraian}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-700/70 text-[11px] text-slate-500 dark:text-slate-400">
                  <span>
                    {item.desa} · Pelapor:{' '}
                    <strong className="text-slate-700 dark:text-slate-200">
                      {item.anonim ? 'Anonim' : maskPersonName(item.pelapor, maskNames)}
                    </strong>{' '}
                    · {item.tanggal}
                  </span>

                  {canVerify && item.status !== 'Selesai' && (
                    <div className="flex items-center gap-2">
                      {item.status === 'Baru' && (
                        <button
                          type="button"
                          onClick={() => verifikasiPengaduan(item.id, 'Diverifikasi')}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0B2A4A] dark:bg-blue-600 text-white text-[11px] font-semibold cursor-pointer"
                        >
                          <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                          <span>Verifikasi</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => verifikasiPengaduan(item.id, 'Selesai')}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#2E9E5B] text-white text-[11px] font-semibold cursor-pointer"
                      >
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                        <span>Tandai Selesai</span>
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
