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
            <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-white">
              Nomor Aset &amp; Rekonsiliasi Tiga Buku
            </h1>
            <IllustrativeBadge />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Pilar 3: menyatukan catatan buku Agrinas &amp; bank, pemilik aset (Pemda/Pemdes), dan koperasi pada satu nomor aset tunggal.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowIssueForm((p) => !p)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B2A4A] dark:bg-blue-600 text-white text-xs font-semibold hover:opacity-95 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Terbitkan Nomor Aset (simulasi Agrinas)</span>
        </button>
      </div>

      {/* Form Terbitkan Nomor Aset */}
      {showIssueForm && (
        <form
          onSubmit={handleCreateNomorAset}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#0B1C30] dark:text-white flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#0E9F8E]" aria-hidden="true" />
              <span>Registrasi Lahan &amp; Penerbitan Nomor Aset (Simulasi Agrinas)</span>
            </h2>
            <button
              type="button"
              onClick={() => setShowIssueForm(false)}
              aria-label="Tutup form terbitkan nomor aset"
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="issue-desa" className="text-xs font-semibold">
                Nama Desa
              </label>
              <input
                id="issue-desa"
                type="text"
                value={newDesa}
                onChange={(e) => setNewDesa(e.target.value)}
                required
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-[#0E9F8E]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="issue-kab" className="text-xs font-semibold">
                Kabupaten
              </label>
              <select
                id="issue-kab"
                value={newKabupaten}
                onChange={(e) => setNewKabupaten(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-[#0E9F8E]"
              >
                <option value="Kabupaten Banyumas (Ilustratif)">Kabupaten Banyumas (Ilustratif)</option>
                <option value="Kabupaten Kebumen (Ilustratif)">Kabupaten Kebumen (Ilustratif)</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="issue-bast" className="text-xs font-semibold">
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
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#0E9F8E]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="issue-biaya" className="text-xs font-semibold">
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
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#0E9F8E]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowIssueForm(false)}
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#0E9F8E] text-white text-xs font-semibold hover:opacity-95 cursor-pointer"
            >
              Terbitkan &amp; Masuk Langkah 1
            </button>
          </div>
        </form>
      )}

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: List of Gerai */}
        <section className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm flex flex-col gap-3">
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
              className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-[#0E9F8E]"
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
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col gap-1.5 ${
                    active
                      ? 'border-[#0E9F8E] bg-teal-50/40 dark:bg-teal-950/30'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#0B2A4A] dark:text-blue-300">
                      {g.nomorAset}
                    </span>
                    <StatusBadge status={s} size="sm" />
                  </div>
                  <p className="text-xs font-semibold text-[#0B1C30] dark:text-white">{g.desa}</p>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>Selisih: {diff}%</span>
                    {diff > toleransiSelisih && (
                      <span className="text-amber-700 dark:text-amber-300 font-semibold">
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
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-mono text-sm font-bold px-2.5 py-1 rounded-lg bg-[#0B2A4A] text-white">
                      {selectedGerai.nomorAset}
                    </span>
                    <StatusBadge status={status} />
                  </div>
                  <h2 className="text-lg font-bold text-[#0B1C30] dark:text-white mt-2">
                    {selectedGerai.desa} · {selectedGerai.kabupaten}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Pengurus koperasi: {maskPersonName(selectedGerai.pengurusNama, maskNames)} · Diperbarui{' '}
                    {selectedGerai.tanggalPembaruan}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs text-slate-500 dark:text-slate-400">Selisih Antar-Buku</p>
                  <p
                    className={`font-mono text-2xl font-bold ${
                      nilaiBelumSeragam ? 'text-[#D64545]' : 'text-[#2E9E5B]'
                    }`}
                  >
                    {selisihPersen}%
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Toleransi simulasi: {toleransiSelisih}%
                  </p>
                </div>
              </div>

              {nilaiBelumSeragam && (
                <div
                  role="alert"
                  className="px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-2.5"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" aria-hidden="true" />
                  <div>
                    <p className="font-bold">Peringatan: nilai belum seragam ({selisihPersen}% &gt; toleransi {toleransiSelisih}%)</p>
                    <p className="mt-0.5">
                      Meskipun empat bukti mungkin ada, penyusunan draf rekomendasi pemotongan di Modul 03 dinonaktifkan sampai selisih nilai antar-buku diselaraskan ke BAST.
                    </p>
                  </div>
                </div>
              )}

              {/* 3 Kartu Sumber Buku */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/60 p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-[#0B2A4A] dark:text-blue-300 font-bold text-xs">
                    <Landmark className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Buku Agrinas &amp; Bank</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Nilai Tagihan Kredit</p>
                  <p className="font-mono text-sm font-bold text-[#0B1C30] dark:text-white">
                    {selectedGerai.tagihan ? formatRupiah(selectedGerai.nilaiTagihanBank) : 'Belum ada tagihan'}
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-auto">
                    BAST tercatat: {selectedGerai.bast ? formatRupiah(selectedGerai.nilaiBAST) : 'Belum ada BAST'}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/60 p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-[#0E9F8E] font-bold text-xs">
                    <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Buku Pemilik Aset</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Catatan Siskeudes / Sipades</p>
                  <p className="font-mono text-sm font-bold text-[#0B1C30] dark:text-white">
                    {selectedGerai.catatanAset
                      ? formatRupiah(selectedGerai.nilaiCatatanDesa)
                      : 'Belum dicatat'}
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-auto">
                    {selectedGerai.catatanAset
                      ? 'Terdaftar di daftar aset desa/daerah'
                      : 'Nilai perolehan belum masuk daftar aset'}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/60 p-4 flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-violet-700 dark:text-violet-300 font-bold text-xs">
                    <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Buku Koperasi</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Kontrak &amp; Operasi</p>
                  <p className="text-xs font-bold text-[#0B1C30] dark:text-white">
                    Kontrak: {selectedGerai.kontrak ? 'Sudah ditandatangani' : 'Belum dikontrakkan'}
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-auto">
                    Bukti operasi:{' '}
                    {selectedGerai.buktiOperasi.ada
                      ? `Peringkat ${selectedGerai.buktiOperasi.peringkat}`
                      : 'Belum ada'}
                  </p>
                </div>
              </div>

              {/* Rekomendasi SATU-BUKU */}
              <div className="rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/50 dark:bg-teal-950/30 p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-teal-900 dark:text-teal-200">
                    Rekomendasi SATU-BUKU: rekonsiliasi ke nilai BAST beserta biaya riil yang telah direviu
                  </p>
                  <p className="text-xs text-teal-800 dark:text-teal-300 mt-1">
                    Nilai acuan tunggal BAST:{' '}
                    <span className="font-mono font-bold">
                      {formatRupiah(
                        selectedGerai.nilaiBAST > 0
                          ? selectedGerai.nilaiBAST
                          : selectedGerai.nilaiTagihanBank
                      )}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleApplyReconcile}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0E9F8E] text-white text-xs font-semibold hover:opacity-95 shrink-0 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>Terapkan Rekonsiliasi</span>
                </button>
              </div>
            </div>
          </section>
        ) : (
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center text-sm text-slate-500">
            Tidak ada gerai pada cakupan wilayah peran ini.
          </div>
        )}
      </div>

      {/* Modal Konflik Data Berhasil Diurai */}
      {konflikModalOpen && selectedGerai && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setKonflikModalOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="konflik-modal-title"
            className="relative z-50 w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-xl flex flex-col gap-4"
          >
            <div className="flex items-center gap-2.5 text-[#2E9E5B]">
              <CheckCircle2 className="w-6 h-6 shrink-0" aria-hidden="true" />
              <h3 id="konflik-modal-title" className="text-base font-bold text-[#0B1C30] dark:text-white">
                Konflik Data Berhasil Diurai
              </h3>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Catatan pada <span className="font-mono font-bold">{selectedGerai.nomorAset}</span> di tiga buku (Agrinas &amp; bank, Pemilik aset, dan Koperasi) telah diselaraskan ke satu nilai perolehan BAST (
              <span className="font-mono font-semibold">{formatRupiah(selectedGerai.nilaiBAST)}</span>) dan dicatat ke jejak audit.
            </p>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setKonflikModalOpen(false)}
                className="px-4 py-2 rounded-xl bg-[#0B2A4A] dark:bg-blue-600 text-white text-xs font-semibold cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
