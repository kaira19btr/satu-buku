import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DEFAULT_GERAI_ID } from '../data/seed';
import { PageHeader, StatusChip } from '../components/UiPrimitives';
import { GradientButton } from '../components/ui/gradient-button';

const PILAR_PUBLIK = [
  {
    id: 'aset',
    judul: '1. Nilai Aset BAST Terbuka',
    ringkas: 'Warga dapat mengecek nilai aset gerai desa sesuai BAST.',
    detail:
      'Setiap gerai yang berdiri di desa tercatat nilainya secara terbuka agar masyarakat dapat mengawasi kesesuaian fisik bangunan dengan nilai yang diserahkan.',
  },
  {
    id: 'bukti',
    judul: '2. Syarat Bukti Operasi Nyata',
    ringkas: 'Gerai harus beroperasi aktif dengan bukti peringkat A atau B.',
    detail:
      'Apabila gerai belum memiliki catatan transaksi POS atau BA verval lapangan (peringkat C), statusnya otomatis Ditahan dan warga dapat melaporkannya melalui formulir aduan.',
  },
  {
    id: 'danadesa',
    judul: '3. Perlindungan Dana Desa (Rp0)',
    ringkas: 'Dana Desa tidak dipotong selama status belum Cocok · terkirim.',
    detail:
      'Selama gerai masih Ditahan, Tidak cocok, atau belum dikirim rekomendasinya ke KPA BUN, kolom Dibayar dari Dana Desa selalu bernilai Rp0.',
  },
];

export const PortalPublikPage: React.FC = () => {
  const { geraiList } = useApp();

  const [kataKunci, setKataKunci] = useState('');
  const [selectedId, setSelectedId] = useState<string>(DEFAULT_GERAI_ID);
  const [tidakDitemukan, setTidakDitemukan] = useState(false);
  const [activePilarId, setActivePilarId] = useState<string>(PILAR_PUBLIK[0].id);

  const [namaPelapor, setNamaPelapor] = useState('');
  const [asetPelapor, setAsetPelapor] = useState('');
  const [uraianAduan, setUraianAduan] = useState('');
  const [aduanTerkirim, setAduanTerkirim] = useState(false);

  const geraiDitampilkan =
    geraiList.find((g) => g.id === selectedId) ||
    geraiList.find((g) => g.id === DEFAULT_GERAI_ID) ||
    geraiList[0];

  const pilarAktif =
    PILAR_PUBLIK.find((p) => p.id === activePilarId) || PILAR_PUBLIK[0];

  const handleCari = (e: React.FormEvent) => {
    e.preventDefault();
    const q = kataKunci.trim().toLowerCase();
    if (!q) {
      setSelectedId(DEFAULT_GERAI_ID);
      setTidakDitemukan(false);
      return;
    }

    const cocok = geraiList.find(
      (g) =>
        g.id.toLowerCase().includes(q) ||
        g.desa.toLowerCase().includes(q)
    );

    if (cocok) {
      setSelectedId(cocok.id);
      setTidakDitemukan(false);
    } else {
      setTidakDitemukan(true);
    }
  };

  const handlePilihCepat = (id: string, desa: string) => {
    setKataKunci(desa);
    setSelectedId(id);
    setTidakDitemukan(false);
  };

  const handleKirimAduan = (e: React.FormEvent) => {
    e.preventDefault();
    setNamaPelapor('');
    setAsetPelapor('');
    setUraianAduan('');
    setAduanTerkirim(true);
  };

  const dibayarDanaDesa =
    geraiDitampilkan.status === 'Cocok' && geraiDitampilkan.terkirimKpaBun
      ? geraiDitampilkan.tagihanDisplay
      : 'Rp0';

  return (
    <>
      <PageHeader
        eyebrow="TRANSPARANSI PUBLIK · WARGA DESA"
        title="Portal Publik KDMP"
        menuGuide={{
          ringkas:
            'Portal Publik memungkinkan warga desa memeriksa status rekonsiliasi gerai serta memastikan apakah Dana Desa sudah dibayarkan atau masih Rp0.',
          tujuan:
            'Menghadirkan kontrol sosial warga desa atas keberadaan fisik, nilai aset BAST, dan pemotongan Dana Desa.',
          aturanKunci:
            'Kolom Dibayar dari Dana Desa hanya menampilkan nominal cicilan apabila gerai berstatus Cocok dan telah dikirim ke KPA BUN.',
          caraPakai:
            'Pilih nama desa atau cari nomor aset di bawah, klik pilar transparansi untuk penjelasan, atau kirim aduan warga.',
        }}
      />

      {/* Cek status gerai */}
      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <h2 className="text-[16px] font-bold text-white">
          Cek status gerai desa
        </h2>
        <p className="text-[13px] text-[#BFDBFE] mt-0.5">
          Masukkan atau pilih nama desa / nomor aset untuk melihat status rekonsiliasi dan pembayaran dari Dana Desa
        </p>

        <form onSubmit={handleCari} className="flex flex-wrap gap-3 mt-4">
          <input
            type="text"
            value={kataKunci}
            onChange={(e) => setKataKunci(e.target.value)}
            placeholder="Cari nama desa atau nomor aset (contoh: Sukamaju atau KDMP-3301-0042)"
            aria-label="Cari nama desa atau nomor aset"
            className="gradient-input flex-[1_1_280px] min-h-[48px] rounded-[12px] px-3.5 text-[14px] focus:outline-none focus:border-[#FACC15]"
          />
          <GradientButton type="submit" variant="variant" className="min-h-[48px] px-6">
            Cari
          </GradientButton>
        </form>

        {/* Tombol pilih desa cepat */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-semibold text-[#93C5FD]">Pilih cepat:</span>
          {geraiList.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => handlePilihCepat(g.id, g.desa)}
              className={`rounded-[8px] px-2.5 py-1 text-[12px] font-semibold transition-all cursor-pointer border ${
                !tidakDitemukan && geraiDitampilkan.id === g.id
                  ? 'bg-[#C9A227] text-[#04142E] border-[#FDE047]'
                  : 'bg-[#04142E]/80 text-[#BFDBFE] border-[#38BDF8]/30 hover:border-[#FACC15]/70'
              }`}
            >
              {g.desa}
            </button>
          ))}
        </div>

        {tidakDitemukan ? (
          <div className="mt-4 rounded-[12px] border border-[#38BDF8]/30 bg-[#04142E]/85 px-4 py-3 text-[13.5px] text-[#E2EEFF] animate-panel-enter">
            Data gerai dengan kata kunci "{kataKunci}" tidak ditemukan dalam daftar contoh. Coba kata kunci: Sukamaju, Karanganyar, Tegalsari, Wonosari, Mulyorejo, Banyuurip, atau Ngemplak.
          </div>
        ) : (
          <div
            key={geraiDitampilkan.id}
            className="mt-4 gradient-card rounded-[12px] px-4 py-4 animate-panel-enter"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#38BDF8]/25">
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#FDE047] font-mono">
                  {geraiDitampilkan.id}
                </div>
                <div className="text-[18px] font-bold text-white mt-0.5">
                  Gerai KDMP Desa {geraiDitampilkan.desa}
                </div>
              </div>
              <StatusChip
                status={geraiDitampilkan.status}
                label={
                  geraiDitampilkan.status === 'Cocok' && geraiDitampilkan.terkirimKpaBun
                    ? 'Cocok · terkirim'
                    : geraiDitampilkan.status
                }
              />
            </div>

            <div className="flex flex-wrap gap-6 mt-3.5">
              <div className="flex-[1_1_180px]">
                <div className="text-[12px] text-[#93C5FD]">Nilai aset BAST</div>
                <div className="text-[18px] font-bold text-white mt-0.5 tabular-nums font-mono">
                  {geraiDitampilkan.nilaiBastDisplay}
                </div>
              </div>
              <div className="flex-[1_1_180px]">
                <div className="text-[12px] text-[#93C5FD]">Peringkat bukti operasi</div>
                <div className="text-[18px] font-bold text-[#FDE047] mt-0.5">
                  Peringkat {geraiDitampilkan.peringkatBukti}
                </div>
              </div>
              <div className="flex-[1_1_220px]">
                <div className="text-[12px] text-[#93C5FD]">Dibayar dari Dana Desa</div>
                <div className="text-[18px] font-extrabold text-[#4ADE80] mt-0.5 tabular-nums font-mono">
                  {dibayarDanaDesa}
                </div>
              </div>
            </div>

            <p className="text-[12.5px] text-[#BFDBFE] mt-3">
              Dana Desa hanya dipotong apabila catatan BAST, neraca desa, dan bukti operasi gerai berstatus Cocok serta rekomendasi telah dikirim ke KPA BUN.
            </p>
          </div>
        )}
      </section>

      {/* Pilar Transparansi Publik Interaktif */}
      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <h2 className="text-[16px] font-bold text-white">
          Bagaimana Dana Desa Dilindungi?
        </h2>
        <p className="text-[13px] text-[#BFDBFE] mt-0.5">
          Klik tiap pilar di bawah untuk memahami hak informasi dan pengawasan warga
        </p>

        <div className="mt-4 flex flex-wrap gap-3">
          {PILAR_PUBLIK.map((pilar) => {
            const active = pilar.id === activePilarId;
            return (
              <button
                key={pilar.id}
                type="button"
                onClick={() => setActivePilarId(pilar.id)}
                className={`flex-[1_1_220px] text-left rounded-[12px] p-4 transition-all cursor-pointer ${
                  active
                    ? 'gradient-card-gold ring-2 ring-[#FACC15]'
                    : 'gradient-card hover:brightness-110'
                }`}
              >
                <div className="text-[14px] font-bold text-[#FDE047]">{pilar.judul}</div>
                <div className="text-[12.5px] text-[#E2EEFF] mt-1">{pilar.ringkas}</div>
              </button>
            );
          })}
        </div>

        <div
          key={pilarAktif.id}
          className="mt-3 rounded-[12px] border border-[#38BDF8]/35 bg-[#04142E]/85 px-4 py-3.5 animate-panel-enter"
        >
          <div className="text-[13.5px] font-bold text-[#FDE047]">{pilarAktif.judul}</div>
          <p className="text-[13px] text-[#E2EEFF] mt-1 leading-relaxed">{pilarAktif.detail}</p>
        </div>
      </section>

      {/* Form aduan warga */}
      <section className="gradient-card-subtle rounded-[14px] px-5 py-[18px]">
        <h2 className="text-[16px] font-bold text-white">
          Sampaikan aduan atau masukan warga
        </h2>
        <p className="text-[13px] text-[#BFDBFE] mt-0.5">
          Gunakan formulir ini untuk melaporkan ketidaksesuaian kondisi fisik gerai atau operasional lapangan
        </p>

        <form onSubmit={handleKirimAduan} className="mt-4 flex flex-col gap-3.5">
          <div className="flex flex-wrap gap-3.5">
            <div className="flex-[1_1_240px]">
              <label
                htmlFor="nama-pelapor"
                className="block text-[13px] font-semibold text-[#E2EEFF] mb-1.5"
              >
                Nama pelapor
              </label>
              <input
                id="nama-pelapor"
                type="text"
                value={namaPelapor}
                onChange={(e) => {
                  setNamaPelapor(e.target.value);
                  if (aduanTerkirim) setAduanTerkirim(false);
                }}
                placeholder="Nama lengkap warga"
                className="gradient-input w-full min-h-[48px] rounded-[12px] px-3.5 text-[14px] focus:outline-none focus:border-[#FACC15]"
              />
            </div>

            <div className="flex-[1_1_240px]">
              <label
                htmlFor="aset-pelapor"
                className="block text-[13px] font-semibold text-[#E2EEFF] mb-1.5"
              >
                Nomor aset / Desa
              </label>
              <input
                id="aset-pelapor"
                type="text"
                value={asetPelapor}
                onChange={(e) => {
                  setAsetPelapor(e.target.value);
                  if (aduanTerkirim) setAduanTerkirim(false);
                }}
                placeholder="Contoh: KDMP-3301-0042 / Sukamaju"
                className="gradient-input w-full min-h-[48px] rounded-[12px] px-3.5 text-[14px] focus:outline-none focus:border-[#FACC15]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="uraian-aduan"
              className="block text-[13px] font-semibold text-[#E2EEFF] mb-1.5"
            >
              Uraian aduan
            </label>
            <textarea
              id="uraian-aduan"
              rows={3}
              value={uraianAduan}
              onChange={(e) => {
                setUraianAduan(e.target.value);
                if (aduanTerkirim) setAduanTerkirim(false);
              }}
              placeholder="Tuliskan informasi atau pengamatan kondisi gerai di lapangan"
              className="gradient-input w-full rounded-[12px] px-3.5 py-3 text-[14px] focus:outline-none focus:border-[#FACC15]"
            />
          </div>

          <div className="flex justify-end">
            <GradientButton
              type="submit"
              variant={aduanTerkirim ? 'emerald' : 'variant'}
            >
              {aduanTerkirim ? 'Aduan terkirim' : 'Kirim aduan'}
            </GradientButton>
          </div>
        </form>
      </section>
    </>
  );
};
