import { EyeOff, Lock, ShieldCheck } from 'lucide-react';
import { IllustrativeBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';

const KATEGORI_DATA = [
  {
    kategori: 'Nomor identitas aset tunggal, koordinat desa, nilai BAST & jadwal tagihan',
    status: 'Masuk buku besar bersama',
    alasan: 'Diperlukan untuk pencocokan tripartit dan mencegah pembayaran ganda/fiktif.',
  },
  {
    kategori: 'Status kontrak pemanfaatan & peringkat bukti operasi (A/B/C)',
    status: 'Masuk buku besar bersama',
    alasan: 'Menjadi prasyarat gerbang "cocok dulu, baru potong" pada transfer Dana Desa.',
  },
  {
    kategori: 'Data pribadi anggota koperasi (NIK, alamat rumah, rekening pribadi)',
    status: 'Dikecualikan (tidak disimpan)',
    alasan: 'Prinsip minimisasi data: rekonsiliasi aset–kewajiban tidak memerlukan identitas pribadi anggota.',
  },
  {
    kategori: 'Identitas pelapor anonim pada kanal pengaduan',
    status: 'Disembunyikan / disamarkan',
    alasan: 'Melindungi pelapor dari konflik kepentingan di tingkat lokal saat reviu berjalan.',
  },
];

export function Mod11PrivasiTataKelola() {
  const { maskNames, setMaskNames, showToast } = useApp();

  const handleToggleMask = () => {
    const next = !maskNames;
    setMaskNames(next);
    showToast(
      next
        ? 'Penyamaran nama pengurus dan pelapor diaktifkan'
        : 'Penyamaran nama dimatikan'
    );
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-white">
            Privasi &amp; Tata Kelola Data
          </h1>
          <IllustrativeBadge />
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          Prinsip minimisasi data, catatan yang tidak dapat diubah sepihak, dan perlindungan identitas pengurus maupun pelapor.
        </p>
      </div>

      {/* Toggle Penyamaran Nama */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center shrink-0">
            <EyeOff className="w-5 h-5 text-blue-600 dark:text-blue-300" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#0B1C30] dark:text-white">
              Samarkan nama pengurus/pelapor
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              Jika diaktifkan, seluruh nama pengurus di Modul 02, pelapor non-anonim di Modul 08, profil sidebar, dan pelaku di Jejak Audit disamarkan secara langsung.
            </p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={maskNames}
          onClick={handleToggleMask}
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors shrink-0 cursor-pointer ${
            maskNames
              ? 'bg-[#0E9F8E] text-white border-[#0E9F8E]'
              : 'bg-[#F8FAFC] dark:bg-slate-800 text-[#0B1C30] dark:text-white border-slate-200 dark:border-slate-700'
          }`}
        >
          {maskNames ? 'Aktif — Nama Disamarkan' : 'Nonaktif — Nama Tampil'}
        </button>
      </section>

      {/* Tabel Kategori Data Masuk vs Dikecualikan */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
        <h2 className="text-base font-bold text-[#0B1C30] dark:text-white flex items-center gap-2">
          <Lock className="w-4 h-4 text-[#0E9F8E]" aria-hidden="true" />
          <span>Cakupan Data Buku Besar Bersama</span>
        </h2>

        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Kategori Data</th>
                <th className="px-4 py-3 font-semibold">Keputusan Tata Kelola</th>
                <th className="px-4 py-3 font-semibold">Dasar Pertimbangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {KATEGORI_DATA.map((row) => {
                const excluded = row.status.includes('Dikecualikan');
                return (
                  <tr key={row.kategori} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3 font-semibold text-[#0B1C30] dark:text-white">
                      {row.kategori}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                          excluded
                            ? 'bg-[#D64545]/10 text-[#B12A2E] border-[#D64545]/30 dark:text-red-300'
                            : 'bg-[#2E9E5B]/10 text-[#1F7A43] border-[#2E9E5B]/30 dark:text-emerald-300'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.alasan}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Prinsip Tata Kelola */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <p className="text-xs font-bold text-[#0B2A4A] dark:text-blue-300 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#0E9F8E]" aria-hidden="true" />
            <span>Tidak Dapat Diubah Sepihak</span>
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
            Perubahan nilai perolehan atau status bukti tidak menimpa histori tanpa catatan perubahan lintas pihak.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <p className="text-xs font-bold text-[#0B2A4A] dark:text-blue-300">
            Jejak Audit Append-Only
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
            Setiap penerbitan nomor aset, rekonsiliasi, persetujuan draf, dan pengaduan tercatat berantai hash untuk verifikasi integritas.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
          <p className="text-xs font-bold text-[#0B2A4A] dark:text-blue-300">
            Minimisasi Data Anggota
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
            Data pribadi anggota koperasi dikecualikan dari buku besar bersama karena tidak dibutuhkan untuk pengendalian aset dan Dana Desa.
          </p>
        </div>
      </section>
    </div>
  );
}
