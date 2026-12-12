import { CheckCircle2, FileCheck2, Info, XCircle } from 'lucide-react';
import { useState } from 'react';
import { IllustrativeBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import { formatRupiah, maskPersonName } from '../../lib/scoring';

export function Mod09AntreanPersetujuan() {
  const { draftList, putuskanDraf, maskNames, showToast } = useApp();
  const [rejectDraftId, setRejectDraftId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');

  const handleApprove = (draftId: string, nomorBerkas: string) => {
    putuskanDraf(draftId, 'Direkomendasikan');
    showToast(`${nomorBerkas} disetujui dan berstatus Direkomendasikan`);
  };

  const handleRejectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectDraftId || !rejectReason.trim()) return;
    putuskanDraf(rejectDraftId, 'Ditolak', rejectReason.trim());
    showToast('Draf ditolak dan gerai dikembalikan ke antrean reviu');
    setRejectDraftId(null);
    setRejectReason('');
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-white">
              Antrean Persetujuan (HITL)
            </h1>
            <span className="px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200 text-xs font-semibold">
              Perluasan prototipe (di luar naskah esai)
            </span>
            <IllustrativeBadge />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Draf disusun sistem; rekomendasi pemotongan tetap oleh KPA BUN.
          </p>
        </div>
      </div>

      <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 px-4 py-3 text-xs text-blue-900 dark:text-blue-200 flex items-center gap-2">
        <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>
          Keputusan pada modul ini bersifat <em>Human-in-the-Loop</em>: menyetujui mengubah status menjadi <strong>Direkomendasikan</strong>, sedangkan menolak mengembalikan gerai ke antrean reviu (Langkah 6) dengan catatan wajib.
        </span>
      </div>

      {draftList.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center text-sm text-slate-500">
          Belum ada draf rekomendasi pemotongan. Susun draf dari Modul 03 untuk gerai berstatus Cocok.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {draftList.map((draft) => (
            <article
              key={draft.id}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-mono text-sm font-bold px-2.5 py-1 rounded-lg bg-[#0B2A4A] text-white">
                      {draft.nomorBerkas}
                    </span>
                    <span className="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">
                      {draft.nomorAset}
                    </span>
                  </div>
                  <h2 className="text-base font-bold text-[#0B1C30] dark:text-white mt-2">
                    {draft.desa}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Pengusul: {maskPersonName(draft.pengusul, maskNames)} · Dibuat {draft.tanggalDibuat}
                  </p>
                </div>

                <div className="text-right">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                      draft.status === 'Direkomendasikan'
                        ? 'bg-[#2E9E5B]/15 text-[#1F7A43] border-[#2E9E5B]/40 dark:text-emerald-300'
                        : draft.status === 'Ditolak'
                          ? 'bg-[#D64545]/15 text-[#B12A2E] border-[#D64545]/40 dark:text-red-300'
                          : 'bg-[#E0A800]/15 text-[#8A6500] border-[#E0A800]/40 dark:text-amber-300'
                    }`}
                  >
                    {draft.status === 'Direkomendasikan' && <CheckCircle2 className="w-3.5 h-3.5" />}
                    {draft.status === 'Ditolak' && <XCircle className="w-3.5 h-3.5" />}
                    {draft.status === 'Menunggu Persetujuan' && <FileCheck2 className="w-3.5 h-3.5" />}
                    <span>{draft.status}</span>
                  </span>
                  <p className="font-mono text-sm font-bold text-[#0B1C30] dark:text-white mt-2">
                    {formatRupiah(draft.nilaiCicilanIlustratif)} / bln (ilustratif)
                  </p>
                </div>
              </div>

              {/* Ringkasan 4 Bukti */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 block text-[11px]">BAST</span>
                  <span className="font-semibold text-[#2E9E5B]">
                    {draft.ringkasanEmpatBukti.bast ? 'Ada' : 'Belum'}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 block text-[11px]">Tagihan Bank</span>
                  <span className="font-semibold text-[#2E9E5B]">
                    {draft.ringkasanEmpatBukti.tagihan ? 'Ada' : 'Belum'}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 block text-[11px]">Catatan Aset</span>
                  <span className="font-semibold text-[#2E9E5B]">
                    {draft.ringkasanEmpatBukti.catatanAset ? 'Ada' : 'Belum'}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500 block text-[11px]">Bukti Operasi</span>
                  <span className="font-semibold text-[#2E9E5B]">
                    {draft.ringkasanEmpatBukti.buktiOperasi}
                  </span>
                </div>
              </div>

              {draft.catatanPenolakan && (
                <p className="text-xs text-[#B12A2E] dark:text-red-300 bg-[#D64545]/10 px-3 py-2 rounded-xl border border-[#D64545]/30">
                  Catatan penolakan: {draft.catatanPenolakan}
                </p>
              )}

              {draft.status === 'Menunggu Persetujuan' && (
                <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      setRejectDraftId(draft.id);
                      setRejectReason('');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#D64545] text-[#D64545] text-xs font-semibold hover:bg-[#D64545]/10 cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tolak &amp; Kembalikan ke Reviu</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApprove(draft.id, draft.nomorBerkas)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2E9E5B] text-white text-xs font-semibold hover:opacity-95 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Setujui Rekomendasi</span>
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Modal Catatan Penolakan */}
      {rejectDraftId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setRejectDraftId(null)}
            aria-hidden="true"
          />
          <form
            onSubmit={handleRejectSubmit}
            role="dialog"
            aria-modal="true"
            aria-labelledby="reject-modal-title"
            className="relative z-50 w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-xl flex flex-col gap-4"
          >
            <h3 id="reject-modal-title" className="text-base font-bold text-[#0B1C30] dark:text-white">
              Alasan Penolakan Draf Rekomendasi
            </h3>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="reject-reason" className="text-xs font-semibold">
                Catatan Penolakan (Wajib)
              </label>
              <textarea
                id="reject-reason"
                rows={3}
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                required
                placeholder="Mis. Perlu klarifikasi ulang nilai BAST bersama tim verifikasi daerah..."
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRejectDraftId(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#D64545] text-white text-xs font-semibold cursor-pointer"
              >
                Tolak &amp; Catat ke Audit
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
