import { CheckCircle2, HeartHandshake, Megaphone, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { IllustrativeBadge } from '../../components/StatusBadge';
import { AnimatedNumber } from '../../components/ui/animated-number';
import { GradientButton } from '../../components/ui/gradient-button';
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
            <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
              Pengaduan &amp; Whistleblowing
            </h1>
            <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#0B2A4A] to-[#1D4ED8] border border-sky-400/50 text-[#E2EEFF] text-xs font-semibold shadow-xs">
              Perluasan prototipe (di luar naskah esai)
            </span>
            <IllustrativeBadge />
          </div>
          <p className="text-sm text-slate-600 dark:text-blue-200/85 mt-1">
            Kanal laporan warga, perangkat desa, atau pengelola terkait ketidaksesuaian fisik maupun potensi pemolesan laporan operasi.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Pengaduan */}
        <section className="lg:col-span-5 gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-4">
          <h2 className="text-base font-bold text-[#E2EEFF] flex items-center gap-2">
            <Megaphone className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
            <span>Kirim Laporan Pengaduan</span>
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="adu-jenis" className="text-xs font-semibold text-blue-100">
                Jenis Pengaduan
              </label>
              <select
                id="adu-jenis"
                value={jenis}
                onChange={(e) => setJenis(e.target.value as PengaduanItem['jenis'])}
                className="px-3 py-2.5 rounded-xl gradient-input text-xs focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              >
                {JENIS_PENGADUAN.map((j) => (
                  <option key={j} value={j}>
                    {j}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="adu-aset" className="text-xs font-semibold text-blue-100">
                Nomor Aset Terkait
              </label>
              <select
                id="adu-aset"
                value={nomorAset}
                onChange={(e) => setNomorAset(e.target.value)}
                className="px-3 py-2.5 rounded-xl gradient-input text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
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
                className="rounded border-blue-400/40 accent-[#FACC15]"
              />
              <label htmlFor="adu-anonim" className="text-xs font-medium text-blue-100">
                Kirim sebagai pelapor anonim
              </label>
            </div>

            {!anonim && (
              <div className="flex flex-col gap-1.5">
                <label htmlFor="adu-pelapor" className="text-xs font-semibold text-blue-100">
                  Nama Pelapor
                </label>
                <input
                  id="adu-pelapor"
                  type="text"
                  value={pelapor}
                  onChange={(e) => setPelapor(e.target.value)}
                  required
                  className="px-3 py-2 rounded-xl gradient-input text-xs focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
                />
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="adu-uraian" className="text-xs font-semibold text-blue-100">
                Uraian Fakta Lapangan
              </label>
              <textarea
                id="adu-uraian"
                rows={4}
                value={uraian}
                onChange={(e) => setUraian(e.target.value)}
                placeholder="Jelaskan kondisi gerai atau ketidaksesuaian yang ditemukan..."
                required
                className="px-3 py-2.5 rounded-xl gradient-input text-xs focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              />
            </div>

            <GradientButton type="submit" variant="default" size="md">
              Kirim Pengaduan
            </GradientButton>
          </form>

          {/* Dampak bagi warga desa */}
          <div className="rounded-xl gradient-card-teal p-4 flex items-start gap-2.5 text-xs">
            <HeartHandshake className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-[#E2EEFF]">Dampak bagi warga desa</p>
              <p className="text-teal-100/90 mt-0.5 leading-relaxed">
                Pelibatan warga berpotensi mencegah pemotongan Dana Desa atas gerai yang belum berfungsi sehingga belanja layanan publik desa tetap terjaga.
              </p>
            </div>
          </div>
        </section>

        {/* Daftar Pengaduan Real-time */}
        <section className="lg:col-span-7 gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h2 className="text-base font-bold text-[#E2EEFF]">
              Daftar Pengaduan (<AnimatedNumber value={pengaduanList.length} duration={400} className="font-mono text-[#FACC15]" />)
            </h2>
            <span className="text-[11px] text-[#7DD3FC]">
              Verifikasi memicu +1 riwayat temuan desa di skor risiko
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {pengaduanList.map((item) => (
              <article
                key={item.id}
                className="rounded-xl gradient-card-subtle p-4 flex flex-col gap-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-[#FACC15]">
                      {item.nomorAset}
                    </span>
                    <span className="text-xs font-semibold text-[#E2EEFF]">
                      {item.jenis}
                    </span>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                      item.status === 'Selesai'
                        ? 'bg-[#2E9E5B]/20 text-[#6EE79D] border-[#2E9E5B]/50'
                        : item.status === 'Diverifikasi'
                          ? 'bg-sky-500/20 text-[#7DD3FC] border-sky-400/45'
                          : 'bg-[#E0A800]/20 text-[#FDE047] border-[#E0A800]/50'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <p className="text-xs text-blue-100/90 leading-relaxed">
                  {item.uraian}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-blue-400/20 text-[11px] text-blue-200/80">
                  <span>
                    {item.desa} · Pelapor:{' '}
                    <strong className="text-[#E2EEFF]">
                      {item.anonim ? 'Anonim' : maskPersonName(item.pelapor, maskNames)}
                    </strong>{' '}
                    · {item.tanggal}
                  </span>

                  {canVerify && item.status !== 'Selesai' && (
                    <div className="flex items-center gap-2">
                      {item.status === 'Baru' && (
                        <GradientButton
                          type="button"
                          variant="default"
                          size="xs"
                          onClick={() => verifikasiPengaduan(item.id, 'Diverifikasi')}
                        >
                          <ShieldCheck className="w-3 h-3 text-[#FACC15]" aria-hidden="true" />
                          <span>Verifikasi</span>
                        </GradientButton>
                      )}
                      <GradientButton
                        type="button"
                        variant="emerald"
                        size="xs"
                        onClick={() => verifikasiPengaduan(item.id, 'Selesai')}
                      >
                        <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                        <span>Tandai Selesai</span>
                      </GradientButton>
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
