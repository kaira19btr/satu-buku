import { CheckCircle2, FileCheck2, Info, XCircle } from 'lucide-react';
import { useState } from 'react';
import { IllustrativeBadge } from '../../components/StatusBadge';
import { AnimatedNumber } from '../../components/ui/animated-number';
import { GradientButton } from '../../components/ui/gradient-button';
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
            <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
              Antrean Persetujuan (HITL)
            </h1>
            <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-[#0B2A4A] to-[#1D4ED8] border border-sky-400/50 text-[#E2EEFF] text-xs font-semibold shadow-xs">
              Perluasan prototipe (di luar naskah esai)
            </span>
            <IllustrativeBadge />
          </div>
          <p className="text-sm text-slate-600 dark:text-blue-200/85 mt-1">
            Draf disusun sistem; rekomendasi pemotongan tetap oleh KPA BUN.
          </p>
        </div>
      </div>

      <div className="rounded-xl gradient-card-subtle px-4 py-3 text-xs text-blue-100 flex items-center gap-2">
        <Info className="w-4 h-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
        <span>
          Keputusan pada modul ini bersifat <em>Human-in-the-Loop</em>: menyetujui mengubah status menjadi <strong className="text-[#4ADE80]">Direkomendasikan</strong>, sedangkan menolak mengembalikan gerai ke antrean reviu (Langkah 6) dengan catatan wajib.
        </span>
      </div>

      {draftList.length === 0 ? (
        <div className="gradient-card rounded-2xl p-8 text-center text-sm text-blue-200">
          Belum ada draf rekomendasi pemotongan. Susun draf dari Modul 03 untuk gerai berstatus Cocok.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {draftList.map((draft) => (
            <article
              key={draft.id}
              className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-mono text-sm font-bold px-2.5 py-1 rounded-lg bg-[#04142E] text-[#FACC15] border border-[#FACC15]/40">
                      {draft.nomorBerkas}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#7DD3FC]">
                      {draft.nomorAset}
                    </span>
                  </div>
                  <h2 className="text-base font-bold text-[#E2EEFF] mt-2">
                    {draft.desa}
                  </h2>
                  <p className="text-xs text-blue-200/80">
                    Pengusul: {maskPersonName(draft.pengusul, maskNames)} · Dibuat {draft.tanggalDibuat}
                  </p>
                </div>

                <div className="text-right">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                      draft.status === 'Direkomendasikan'
                        ? 'bg-[#2E9E5B]/20 text-[#6EE79D] border-[#2E9E5B]/50'
                        : draft.status === 'Ditolak'
                          ? 'bg-[#D64545]/20 text-[#FCA5A5] border-[#D64545]/50'
                          : 'bg-[#E0A800]/20 text-[#FDE047] border-[#E0A800]/50'
                    }`}
                  >
                    {draft.status === 'Direkomendasikan' && <CheckCircle2 className="w-3.5 h-3.5" />}
                    {draft.status === 'Ditolak' && <XCircle className="w-3.5 h-3.5" />}
                    {draft.status === 'Menunggu Persetujuan' && <FileCheck2 className="w-3.5 h-3.5" />}
                    <span>{draft.status}</span>
                  </span>
                  <p className="font-mono text-sm font-bold text-[#FACC15] mt-2">
                    <AnimatedNumber value={draft.nilaiCicilanIlustratif} formatter={formatRupiah} duration={600} /> / bln (ilustratif)
                  </p>
                </div>
              </div>

              {/* Ringkasan 4 Bukti */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                <div className="p-2.5 rounded-xl gradient-card-subtle">
                  <span className="text-blue-200/75 block text-[11px]">BAST</span>
                  <span className="font-semibold text-[#4ADE80]">
                    {draft.ringkasanEmpatBukti.bast ? 'Ada' : 'Belum'}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl gradient-card-subtle">
                  <span className="text-blue-200/75 block text-[11px]">Tagihan Bank</span>
                  <span className="font-semibold text-[#4ADE80]">
                    {draft.ringkasanEmpatBukti.tagihan ? 'Ada' : 'Belum'}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl gradient-card-subtle">
                  <span className="text-blue-200/75 block text-[11px]">Catatan Aset</span>
                  <span className="font-semibold text-[#4ADE80]">
                    {draft.ringkasanEmpatBukti.catatanAset ? 'Ada' : 'Belum'}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl gradient-card-subtle">
                  <span className="text-blue-200/75 block text-[11px]">Bukti Operasi</span>
                  <span className="font-semibold text-[#4ADE80]">
                    {draft.ringkasanEmpatBukti.buktiOperasi}
                  </span>
                </div>
              </div>

              {draft.catatanPenolakan && (
                <p className="text-xs text-red-200 gradient-card-danger px-3 py-2 rounded-xl">
                  Catatan penolakan: {draft.catatanPenolakan}
                </p>
              )}

              {draft.status === 'Menunggu Persetujuan' && (
                <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-blue-400/20">
                  <GradientButton
                    type="button"
                    variant="danger"
                    size="sm"
                    onClick={() => {
                      setRejectDraftId(draft.id);
                      setRejectReason('');
                    }}
                  >
                    <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tolak &amp; Kembalikan ke Reviu</span>
                  </GradientButton>
                  <GradientButton
                    type="button"
                    variant="emerald"
                    size="sm"
                    onClick={() => handleApprove(draft.id, draft.nomorBerkas)}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Setujui Rekomendasi</span>
                  </GradientButton>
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
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setRejectDraftId(null)}
            aria-hidden="true"
          />
          <form
            onSubmit={handleRejectSubmit}
            role="dialog"
            aria-modal="true"
            aria-labelledby="reject-modal-title"
            className="relative z-50 w-full max-w-md gradient-card rounded-2xl p-6 shadow-2xl flex flex-col gap-4"
          >
            <h3 id="reject-modal-title" className="text-base font-bold text-[#E2EEFF]">
              Alasan Penolakan Draf Rekomendasi
            </h3>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="reject-reason" className="text-xs font-semibold text-blue-100">
                Catatan Penolakan (Wajib)
              </label>
              <textarea
                id="reject-reason"
                rows={3}
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                required
                placeholder="Mis. Perlu klarifikasi ulang nilai BAST bersama tim verifikasi daerah..."
                className="px-3 py-2 rounded-xl gradient-input text-xs focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              />
            </div>
            <div className="flex justify-end gap-2">
              <GradientButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setRejectDraftId(null)}
              >
                Batal
              </GradientButton>
              <GradientButton type="submit" variant="danger" size="sm">
                Tolak &amp; Catat ke Audit
              </GradientButton>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
