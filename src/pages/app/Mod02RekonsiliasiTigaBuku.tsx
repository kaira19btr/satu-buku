import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  KeyRound,
  Landmark,
  Plus,
  Store,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { IllustrativeBadge, StatusBadge } from '../../components/StatusBadge';
import { AnimatedNumber } from '../../components/ui/animated-number';
import { GradientButton } from '../../components/ui/gradient-button';
import { useApp } from '../../context/AppContext';
import {
  computeSelisihPersen,
  computeStatus,
  formatRupiah,
  maskPersonName,
} from '../../lib/scoring';

export function Mod02RekonsiliasiTigaBuku() {
  const {
    visibleGeraiList,
    toleransiSelisih,
    terapkanRekonsiliasi,
    terbitkanNomorAset,
    maskNames,
    showToast,
  } = useApp();

  const [selectedId, setSelectedId] = useState<string>(visibleGeraiList[0]?.id ?? '');
  const [search, setSearch] = useState('');
  const [konflikModalOpen, setKonflikModalOpen] = useState(false);
  const [showIssueForm, setShowIssueForm] = useState(false);

  const [newDesa, setNewDesa] = useState('Desa Patikraja (Ilustratif)');
  const [newKabupaten, setNewKabupaten] = useState('Kabupaten Banyumas (Ilustratif)');
  const [newNilaiBAST, setNewNilaiBAST] = useState(2800000000);
  const [newBiayaM2, setNewBiayaM2] = useState(4250000);

  useEffect(() => {
    if (!visibleGeraiList.some((g) => g.id === selectedId)) {
      setSelectedId(visibleGeraiList[0]?.id ?? '');
    }
  }, [visibleGeraiList, selectedId]);

  const filteredList = visibleGeraiList.filter((g) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      g.nomorAset.toLowerCase().includes(q) ||
      g.desa.toLowerCase().includes(q) ||
      g.kabupaten.toLowerCase().includes(q)
    );
  });

  const selectedGerai =
    visibleGeraiList.find((g) => g.id === selectedId) ?? visibleGeraiList[0] ?? null;

  const selisihPersen = selectedGerai ? computeSelisihPersen(selectedGerai) : 0;
  const nilaiBelumSeragam = selisihPersen > toleransiSelisih;
  const status = selectedGerai ? computeStatus(selectedGerai) : 'Tidak cocok';

  const handleApplyReconcile = () => {
    if (!selectedGerai) return;
    terapkanRekonsiliasi(selectedGerai.id);
    setKonflikModalOpen(true);
  };

  const handleCreateNomorAset = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDesa.trim()) return;
    const created = terbitkanNomorAset({
      desa: newDesa.trim(),
      kabupaten: newKabupaten,
      nilaiBAST: Number(newNilaiBAST) || 2800000000,
      biayaPerM2: Number(newBiayaM2) || 4250000,
    });
    setSelectedId(created.id);
    setShowIssueForm(false);
    showToast(`Nomor aset ${created.nomorAset} diterbitkan (simulasi Agrinas)`);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
              Nomor Aset &amp; Rekonsiliasi Tiga Buku
            </h1>
            <IllustrativeBadge />
          </div>
          <p className="text-sm text-slate-600 dark:text-blue-200/85 mt-1">
            Pilar 3: menyatukan catatan buku Agrinas &amp; bank, pemilik aset (Pemda/Pemdes), dan koperasi pada satu nomor aset tunggal.
          </p>
        </div>

        <GradientButton
          type="button"
          variant="default"
          size="md"
          onClick={() => setShowIssueForm((p) => !p)}
        >
          <Plus className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
          <span>Terbitkan Nomor Aset (simulasi Agrinas)</span>
        </GradientButton>
      </div>

      {/* Form Terbitkan Nomor Aset */}
      {showIssueForm && (
        <form
          onSubmit={handleCreateNomorAset}
          className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#E2EEFF] flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
              <span>Registrasi Lahan &amp; Penerbitan Nomor Aset (Simulasi Agrinas)</span>
            </h2>
            <GradientButton
              type="button"
              variant="secondary"
              size="icon"
              onClick={() => setShowIssueForm(false)}
              aria-label="Tutup form terbitkan nomor aset"
              className="w-8 h-8"
            >
              <X className="w-4 h-4" />
            </GradientButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="issue-desa" className="text-xs font-semibold text-blue-100">
                Nama Desa
              </label>
              <input
                id="issue-desa"
                type="text"
                value={newDesa}
                onChange={(e) => setNewDesa(e.target.value)}
                required
                className="px-3 py-2 rounded-xl gradient-input text-xs focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="issue-kab" className="text-xs font-semibold text-blue-100">
                Kabupaten
              </label>
              <select
                id="issue-kab"
                value={newKabupaten}
                onChange={(e) => setNewKabupaten(e.target.value)}
                className="px-3 py-2 rounded-xl gradient-input text-xs focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              >
                <option value="Kabupaten Banyumas (Ilustratif)">Kabupaten Banyumas (Ilustratif)</option>
                <option value="Kabupaten Kebumen (Ilustratif)">Kabupaten Kebumen (Ilustratif)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="issue-bast" className="text-xs font-semibold text-blue-100">
                Nilai BAST Awal (Rp)
              </label>
              <input
                id="issue-bast"
                type="number"
                min={500000000}
                step={50000000}
                value={newNilaiBAST}
                onChange={(e) => setNewNilaiBAST(Number(e.target.value))}
                required
                className="px-3 py-2 rounded-xl gradient-input text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="issue-biaya" className="text-xs font-semibold text-blue-100">
                Biaya Konstruksi per m² (Rp)
              </label>
              <input
                id="issue-biaya"
                type="number"
                min={2000000}
                step={50000}
                value={newBiayaM2}
                onChange={(e) => setNewBiayaM2(Number(e.target.value))}
                required
                className="px-3 py-2 rounded-xl gradient-input text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <GradientButton
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => setShowIssueForm(false)}
            >
              Batal
            </GradientButton>
            <GradientButton type="submit" variant="teal" size="sm">
              Terbitkan &amp; Masuk Langkah 1
            </GradientButton>
          </div>
        </form>
      )}

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: List of Gerai */}
        <section className="lg:col-span-4 gradient-card rounded-2xl p-4 shadow-lg flex flex-col gap-3">
          <div>
            <label htmlFor="rek-search" className="sr-only">
              Cari nomor aset atau desa
            </label>
            <input
              id="rek-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nomor aset atau desa..."
              className="w-full px-3.5 py-2 rounded-xl gradient-input text-xs focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
            />
          </div>

          <div className="flex flex-col gap-2 max-h-[540px] overflow-y-auto pr-1">
            {filteredList.map((g) => {
              const s = computeStatus(g);
              const diff = computeSelisihPersen(g);
              const active = g.id === selectedGerai?.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedId(g.id)}
                  className={`w-full text-left p-3.5 rounded-xl transition-all cursor-pointer flex flex-col gap-1.5 ${
                    active
                      ? 'gradient-card-gold ring-2 ring-[#FACC15]/40'
                      : 'gradient-card-subtle hover:brightness-110'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#FACC15]">
                      {g.nomorAset}
                    </span>
                    <StatusBadge status={s} size="sm" />
                  </div>
                  <p className="text-xs font-semibold text-[#E2EEFF]">{g.desa}</p>
                  <div className="flex items-center justify-between text-[11px] text-blue-200/80">
                    <span>
                      Selisih:{' '}
                      <AnimatedNumber value={diff} decimals={2} suffix="%" duration={450} className="font-mono text-[#7DD3FC]" />
                    </span>
                    {diff > toleransiSelisih && (
                      <span className="text-[#FDE047] font-semibold">
                        Nilai belum seragam
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Right: Detail Rekonsiliasi Tiga Buku */}
        {selectedGerai ? (
          <section className="lg:col-span-8 flex flex-col gap-5">
            <div className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-blue-400/20">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-mono text-sm font-bold px-2.5 py-1 rounded-lg bg-[#04142E] text-[#FACC15] border border-[#FACC15]/40">
                      {selectedGerai.nomorAset}
                    </span>
                    <StatusBadge status={status} />
                  </div>
                  <h2 className="text-lg font-bold text-[#E2EEFF] mt-2">
                    {selectedGerai.desa} · {selectedGerai.kabupaten}
                  </h2>
                  <p className="text-xs text-blue-200/80 mt-0.5">
                    Pengurus koperasi: {maskPersonName(selectedGerai.pengurusNama, maskNames)} · Diperbarui{' '}
                    {selectedGerai.tanggalPembaruan}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-blue-200/80">Selisih Antar-Buku</p>
                  <p
                    className={`font-mono text-2xl font-bold ${
                      nilaiBelumSeragam ? 'text-[#F87171]' : 'text-[#4ADE80]'
                    }`}
                  >
                    <AnimatedNumber value={selisihPersen} decimals={2} suffix="%" duration={550} />
                  </p>
                  <p className="text-[11px] text-blue-200/75">
                    Toleransi simulasi: <AnimatedNumber value={toleransiSelisih} decimals={1} suffix="%" duration={350} className="font-mono" />
                  </p>
                </div>
              </div>

              {nilaiBelumSeragam && (
                <div
                  role="alert"
                  className="px-4 py-3 rounded-xl gradient-card-amber text-xs flex items-start gap-2.5"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#FACC15]" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-[#FDE047]">
                      Peringatan: nilai belum seragam (
                      <AnimatedNumber value={selisihPersen} decimals={2} suffix="%" duration={450} className="font-mono" /> &gt; toleransi{' '}
                      <AnimatedNumber value={toleransiSelisih} decimals={1} suffix="%" duration={350} className="font-mono" />)
                    </p>
                    <p className="mt-0.5 text-amber-100/90">
                      Meskipun empat bukti mungkin ada, penyusunan draf rekomendasi pemotongan di Modul 03 dinonaktifkan sampai selisih nilai antar-buku diselaraskan ke BAST.
                    </p>
                  </div>
                </div>
              )}

              {/* 3 Kartu Sumber Buku */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl gradient-card-subtle p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-[#FACC15] font-bold text-xs">
                    <Landmark className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Buku Agrinas &amp; Bank</span>
                  </div>
                  <p className="text-[11px] text-blue-200/75">Nilai Tagihan Kredit</p>
                  <p className="font-mono text-sm font-bold text-[#E2EEFF]">
                    {selectedGerai.tagihan ? (
                      <AnimatedNumber value={selectedGerai.nilaiTagihanBank} formatter={formatRupiah} duration={650} />
                    ) : (
                      'Belum ada tagihan'
                    )}
                  </p>
                  <p className="text-[11px] text-blue-100/85 mt-auto">
                    BAST tercatat:{' '}
                    {selectedGerai.bast ? (
                      <AnimatedNumber value={selectedGerai.nilaiBAST} formatter={formatRupiah} duration={650} className="font-mono text-[#7DD3FC]" />
                    ) : (
                      'Belum ada BAST'
                    )}
                  </p>
                </div>

                <div className="rounded-xl gradient-card-subtle p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-teal-300 font-bold text-xs">
                    <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Buku Pemilik Aset</span>
                  </div>
                  <p className="text-[11px] text-blue-200/75">Catatan Siskeudes / Sipades</p>
                  <p className="font-mono text-sm font-bold text-[#E2EEFF]">
                    {selectedGerai.catatanAset && selectedGerai.nilaiCatatanDesa !== null ? (
                      <AnimatedNumber value={selectedGerai.nilaiCatatanDesa} formatter={formatRupiah} duration={650} />
                    ) : (
                      'Belum dicatat'
                    )}
                  </p>
                  <p className="text-[11px] text-blue-100/85 mt-auto">
                    {selectedGerai.catatanAset
                      ? 'Terdaftar di daftar aset desa/daerah'
                      : 'Nilai perolehan belum masuk daftar aset'}
                  </p>
                </div>

                <div className="rounded-xl gradient-card-subtle p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-[#7DD3FC] font-bold text-xs">
                    <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Buku Koperasi</span>
                  </div>
                  <p className="text-[11px] text-blue-200/75">Kontrak &amp; Operasi</p>
                  <p className="text-xs font-bold text-[#E2EEFF]">
                    Kontrak: {selectedGerai.kontrak ? 'Sudah ditandatangani' : 'Belum dikontrakkan'}
                  </p>
                  <p className="text-[11px] text-blue-100/85 mt-auto">
                    Bukti operasi:{' '}
                    {selectedGerai.buktiOperasi.ada
                      ? `Peringkat ${selectedGerai.buktiOperasi.peringkat}`
                      : 'Belum ada'}
                  </p>
                </div>
              </div>

              {/* Rekomendasi SATU-BUKU */}
              <div className="rounded-xl gradient-card-teal p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-emerald-200">
                    Rekomendasi SATU-BUKU: rekonsiliasi ke nilai BAST beserta biaya riil yang telah direviu
                  </p>
                  <p className="text-xs text-teal-100 mt-1">
                    Nilai acuan tunggal BAST:{' '}
                    <span className="font-mono font-bold text-[#FACC15]">
                      <AnimatedNumber
                        value={
                          selectedGerai.nilaiBAST > 0
                            ? selectedGerai.nilaiBAST
                            : selectedGerai.nilaiTagihanBank
                        }
                        formatter={formatRupiah}
                        duration={650}
                      />
                    </span>
                  </p>
                </div>

                <GradientButton
                  type="button"
                  variant="teal"
                  size="md"
                  onClick={handleApplyReconcile}
                  className="shrink-0"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Terapkan Rekonsiliasi</span>
                </GradientButton>
              </div>
            </div>
          </section>
        ) : (
          <div className="lg:col-span-8 gradient-card rounded-2xl p-8 text-center text-sm text-blue-200">
            Tidak ada gerai pada cakupan wilayah peran ini.
          </div>
        )}
      </div>

      {/* Modal Konflik Data Berhasil Diurai */}
      {konflikModalOpen && selectedGerai && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setKonflikModalOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="konflik-modal-title"
            className="relative z-50 w-full max-w-md gradient-card rounded-2xl p-6 shadow-2xl flex flex-col gap-4"
          >
            <div className="flex items-center gap-2.5 text-[#4ADE80]">
              <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
              <h3 id="konflik-modal-title" className="text-base font-bold text-[#E2EEFF]">
                Konflik Data Berhasil Diurai
              </h3>
            </div>
            <p className="text-xs text-blue-100 leading-relaxed">
              Catatan pada <span className="font-mono font-bold text-[#FACC15]">{selectedGerai.nomorAset}</span> di tiga buku (Agrinas &amp; bank, Pemilik aset, dan Koperasi) telah diselaraskan ke satu nilai perolehan BAST (
              <AnimatedNumber value={selectedGerai.nilaiBAST} formatter={formatRupiah} duration={550} className="font-mono font-semibold text-[#7DD3FC]" />) dan dicatat ke jejak audit.
            </p>
            <div className="flex justify-end">
              <GradientButton
                type="button"
                variant="default"
                size="sm"
                onClick={() => setKonflikModalOpen(false)}
              >
                Tutup
              </GradientButton>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
