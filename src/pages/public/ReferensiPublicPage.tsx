import { AlertTriangle, Search } from 'lucide-react';
import { useState } from 'react';
import { TEAM_PLACEHOLDERS } from '../../data/seed';

const GLOSARIUM_ITEMS = [
  {
    istilah: 'BAST',
    definisi: 'Berita Acara Serah Terima fisik gerai dari pelaksana pembangunan kepada pemilik aset sebagai dasar pengakuan nilai perolehan.',
  },
  {
    istilah: 'Simkopdes',
    definisi: 'Sistem Informasi Koperasi Desa yang memuat kelembagaan, kontrak pemanfaatan, dan pelaporan operasional koperasi.',
  },
  {
    istilah: 'Siskeudes',
    definisi: 'Sistem Keuangan Desa untuk pencatatan anggaran, belanja, dan realisasi transfer Dana Desa.',
  },
  {
    istilah: 'Sipades',
    definisi: 'Sistem Pengelolaan Aset Desa untuk pencatatan aset tetap milik pemerintah desa.',
  },
  {
    istilah: 'KPA BUN',
    definisi: 'Kuasa Pengguna Anggaran Bendahara Umum Negara yang berwenang menerbitkan rekomendasi penyaluran/pemotongan transfer.',
  },
  {
    istilah: 'BPKP',
    definisi: 'Badan Pengawasan Keuangan dan Pembangunan sebagai auditor internal pemerintah lintas kementerian/daerah.',
  },
  {
    istilah: 'APIP',
    definisi: 'Aparat Pengawasan Intern Pemerintah (Inspektorat Daerah/Kementerian) yang menjalankan reviu berbasis risiko.',
  },
  {
    istilah: 'DJPK',
    definisi: 'Direktorat Jenderal Perimbangan Keuangan Kementerian Keuangan pengelola kebijakan transfer ke daerah dan Dana Desa.',
  },
  {
    istilah: 'KSAP',
    definisi: 'Komite Standar Akuntansi Pemerintahan yang menyusun dan menafsirkan Standar Akuntansi Pemerintahan (SAP).',
  },
  {
    istilah: 'PSAP 07',
    definisi: 'Pernyataan Standar Akuntansi Pemerintahan Nomor 07 tentang Akuntansi Aset Tetap.',
  },
  {
    istilah: 'DAU/DBH',
    definisi: 'Dana Alokasi Umum / Dana Bagi Hasil sebagai komponen dana transfer daerah yang relevan dengan mekanisme intersep/pemotongan.',
  },
  {
    istilah: 'Agrinas',
    definisi: 'Pelaksana/koordinator pengadaan pembangunan fisik gerai KDMP dan pengajuan dokumen serah terima bersama bank.',
  },
];

const TOC = [
  { id: 'tentang-esai', label: 'Tentang Esai' },
  { id: 'dasar-hukum', label: 'Dasar Hukum' },
  { id: 'sumber-data', label: 'Sumber Data' },
  { id: 'glosarium', label: 'Glosarium' },
  { id: 'keterbatasan', label: 'Keterbatasan' },
  { id: 'tim', label: 'Tim Penyusun' },
];

export function ReferensiPublicPage() {
  const [activeToc, setActiveToc] = useState('tentang-esai');
  const [glosQuery, setGlosQuery] = useState('');

  const filteredGlos = GLOSARIUM_ITEMS.filter((item) => {
    const q = glosQuery.trim().toLowerCase();
    return !q || item.istilah.toLowerCase().includes(q) || item.definisi.toLowerCase().includes(q);
  });

  return (
    <div className="py-10 bg-[#F8FAFC] dark:bg-slate-950 flex-1">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Daftar Isi */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 px-3 pb-2">
            Daftar Isi
          </p>
          <nav aria-label="Navigasi referensi" className="flex flex-col gap-1">
            {TOC.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveToc(item.id);
                  const el = document.getElementById(item.id);
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeToc === item.id
                    ? 'bg-teal-50 dark:bg-teal-950/60 text-[#0B2A4A] dark:text-teal-200 font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Konten Utama */}
        <div className="lg:col-span-9 flex flex-col gap-8">
          <section
            id="tentang-esai"
            className="scroll-mt-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col gap-3"
          >
            <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#0E9F8E]">
              <span>INESCO ACC OF UMP 2026</span>
              <span aria-hidden="true">·</span>
              <span>Subtema: Ethics, Governance &amp; Integrity</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#0B1C30] dark:text-white leading-snug">
              SATU ASET TIGA BUKU: REKONSILIASI DIGITAL BERINTEGRITAS ASET–KEWAJIBAN KOPERASI DESA MERAH PUTIH
            </h1>
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Tema: ACCINTELLIGENCE: Advancing Accounting Through Innovation and Integrity
            </p>
          </section>

          <section id="dasar-hukum" className="scroll-mt-24 flex flex-col gap-4">
            <h2 className="text-xl font-bold text-[#0B1C30] dark:text-white">Dasar Hukum</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
                <span className="text-xs font-semibold text-[#0E9F8E]">Regulasi Keuangan</span>
                <h3 className="text-base font-bold text-[#0B1C30] dark:text-white mt-1">PMK 15/2026</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  Pengelolaan, pengalokasian dukungan Dana Desa untuk KDMP, serta ketentuan masa tenggang 6–12 bulan.
                </p>
              </article>
              <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
                <span className="text-xs font-semibold text-[#0E9F8E]">Penyaluran Dana</span>
                <h3 className="text-base font-bold text-[#0B1C30] dark:text-white mt-1">PMK 7/2026</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  Mekanisme penyaluran, pemotongan transfer, dan pelaporan antar-entitas melalui OM-SPAN dan KPA BUN.
                </p>
              </article>
              <article className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
                <span className="text-xs font-semibold text-[#0E9F8E]">Tata Kelola</span>
                <h3 className="text-base font-bold text-[#0B1C30] dark:text-white mt-1">Perpres 82/2026</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  Percepatan pembangunan dan tata kelola operasional Koperasi Desa/Kelurahan Merah Putih.
                </p>
              </article>
            </div>
          </section>

          <section id="sumber-data" className="scroll-mt-24 flex flex-col gap-4">
            <h2 className="text-xl font-bold text-[#0B1C30] dark:text-white">Sumber Data Angka Resmi</h2>
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead className="bg-[#0B2A4A] text-white text-xs">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Indikator</th>
                    <th className="px-4 py-3 font-semibold">Angka Resmi</th>
                    <th className="px-4 py-3 font-semibold">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                  <tr>
                    <td className="px-4 py-3">Gerai rampung bertahap</td>
                    <td className="px-4 py-3 font-mono font-semibold">9.294 → 16.868 → 19.222 → 30.725</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">16 Mei, 19 Jul, 4 Agu, dan 23 Nov 2026</td>
                  </tr>
                  <tr className="bg-[#F8FAFC] dark:bg-slate-800/40">
                    <td className="px-4 py-3">Gerai tercatat bertransaksi</td>
                    <td className="px-4 py-3 font-mono font-semibold">2.589 (8,43%)</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">Per 23 November 2026 (tidak dibandingkan sebagai tren dengan Mei)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Pagu Dana Desa 2026 dukungan KDMP</td>
                    <td className="px-4 py-3 font-mono font-semibold">58,03% (Rp34,57 triliun)</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">Alokasi dukungan KDMP, tidak seluruhnya berupa cicilan</td>
                  </tr>
                  <tr className="bg-[#F8FAFC] dark:bg-slate-800/40">
                    <td className="px-4 py-3">Kasus korupsi sektor desa</td>
                    <td className="px-4 py-3 font-mono font-semibold">77 dari 364 kasus</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">Pemantauan ICW 2024</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Tinjauan lapangan Ombudsman</td>
                    <td className="px-4 py-3 font-mono font-semibold">14 gerai di 6 daerah</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">Temuan tinjauan Ombudsman RI</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section id="glosarium" className="scroll-mt-24 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-[#0B1C30] dark:text-white">Glosarium</h2>
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                <input
                  type="search"
                  aria-label="Cari istilah glosarium"
                  value={glosQuery}
                  onChange={(e) => setGlosQuery(e.target.value)}
                  placeholder="Cari istilah..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredGlos.map((item) => (
                <article
                  key={item.istilah}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm"
                >
                  <h3 className="font-mono text-sm font-bold text-[#0B2A4A] dark:text-blue-300">
                    {item.istilah}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                    {item.definisi}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section
            id="keterbatasan"
            className="scroll-mt-24 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 rounded-2xl p-6 flex items-start gap-4"
          >
            <AlertTriangle className="w-6 h-6 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex flex-col gap-2">
              <h2 className="text-base font-bold text-amber-950 dark:text-amber-200">
                Keterbatasan Kajian &amp; Prototipe
              </h2>
              <ul className="list-disc pl-4 text-xs text-amber-900 dark:text-amber-100 space-y-1">
                <li>Data per gerai secara terperinci belum dipublikasikan kepada publik.</li>
                <li>Definisi &quot;bertransaksi&quot; belum baku antar-sumber pelaporan.</li>
                <li>Kajian disusun tanpa pengamatan lapangan langsung.</li>
                <li>Perlakuan akuntansi Pilar 1 perlu diuji terhadap Standar Akuntansi Pemerintahan (PSAP).</li>
                <li>Seluruh isi aplikasi demo, nama desa, skor, dan antrean bersifat ilustratif; prototipe gagasan, bukan sistem resmi pemerintah.</li>
              </ul>
            </div>
          </section>

          <section id="tim" className="scroll-mt-24 flex flex-col gap-4">
            <h2 className="text-xl font-bold text-[#0B1C30] dark:text-white">Tim Penyusun</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {TEAM_PLACEHOLDERS.map((member) => (
                <article
                  key={member.inisial}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col items-center text-center gap-2"
                >
                  <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-800 text-[#0B2A4A] dark:text-blue-300 flex items-center justify-center font-bold text-base">
                    {member.inisial}
                  </div>
                  <h3 className="text-sm font-bold text-[#0B1C30] dark:text-white">{member.nama}</h3>
                  <p className="text-xs font-medium text-[#0E9F8E]">{member.peran}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{member.afiliasi}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
