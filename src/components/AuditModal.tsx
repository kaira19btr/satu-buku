import { AlertCircle, CheckCircle2, Download, ShieldCheck, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { exportAuditCsv, verifyAuditChain } from '../lib/audit';
import { maskPersonName } from '../lib/scoring';

export function AuditModal() {
  const { auditModalOpen, setAuditModalOpen, auditLog, maskNames } = useApp();
  const [filterActor, setFilterActor] = useState('ALL');
  const [filterQuery, setFilterQuery] = useState('');
  const [verifyState, setVerifyState] = useState<{
    checked: boolean;
    valid: boolean;
    brokenIndex: number | null;
  } | null>(null);

  useEffect(() => {
    setVerifyState(null);
  }, [auditLog.length, auditModalOpen]);

  useEffect(() => {
    if (!auditModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAuditModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [auditModalOpen, setAuditModalOpen]);

  const actors = useMemo(() => {
    const set = new Set<string>();
    auditLog.forEach((a) => set.add(a.pelaku));
    return Array.from(set);
  }, [auditLog]);

  const filtered = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    return [...auditLog]
      .reverse()
      .filter((entry) => {
        const matchActor = filterActor === 'ALL' || entry.pelaku === filterActor;
        const matchQ =
          !q ||
          entry.aksi.toLowerCase().includes(q) ||
          entry.sasaran.toLowerCase().includes(q) ||
          entry.pelaku.toLowerCase().includes(q);
        return matchActor && matchQ;
      });
  }, [auditLog, filterActor, filterQuery]);

  if (!auditModalOpen) return null;

  const handleVerify = async () => {
    const result = await verifyAuditChain(auditLog);
    setVerifyState({ checked: true, ...result });
  };

  const handleExport = () => {
    const csv = exportAuditCsv(auditLog);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jejak-audit-satu-buku.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs"
        onClick={() => setAuditModalOpen(false)}
        aria-hidden="true"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="audit-modal-title"
        className="relative z-50 w-full max-w-4xl max-h-[88vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-xl flex flex-col overflow-hidden"
      >
        <header className="px-6 py-4 bg-[#0B2A4A] text-white flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#0E9F8E]" aria-hidden="true" />
            <div>
              <h2 id="audit-modal-title" className="text-base font-bold">
                Jejak Audit Append-Only Berantai Hash
              </h2>
              <p className="text-xs text-slate-300">
                Total {auditLog.length} entri tercatat · Data ilustratif
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAuditModalOpen(false)}
            aria-label="Tutup modal jejak audit"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="p-5 flex flex-col gap-4 overflow-y-auto flex-1">
          {/* Catatan Pilar 3 */}
          <div className="px-4 py-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs text-blue-900 dark:text-blue-200">
            Sesuai Pilar 3: buku besar bersama tidak harus berbasis blockchain; yang wajib adalah catatan yang tidak dapat diubah sepihak dan jejak audit.
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Filter pelaku"
                value={filterActor}
                onChange={(e) => setFilterActor(e.target.value)}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs"
              >
                <option value="ALL">Semua pelaku</option>
                {actors.map((a) => (
                  <option key={a} value={a}>
                    {maskPersonName(a, maskNames)}
                  </option>
                ))}
              </select>
              <input
                type="search"
                aria-label="Filter aksi atau sasaran"
                value={filterQuery}
                onChange={(e) => setFilterQuery(e.target.value)}
                placeholder="Cari aksi atau sasaran..."
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-xs w-52"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleVerify}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B2A4A] dark:bg-blue-600 text-white text-xs font-semibold hover:opacity-95 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Verifikasi Integritas Rantai</span>
              </button>
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ekspor CSV</span>
              </button>
            </div>
          </div>

          {verifyState && (
            <div
              role="status"
              className={`px-4 py-3 rounded-xl border flex items-center gap-2 text-xs font-semibold ${
                verifyState.valid
                  ? 'bg-[#2E9E5B]/15 border-[#2E9E5B]/40 text-[#1F7A43] dark:text-emerald-300'
                  : 'bg-[#D64545]/15 border-[#D64545]/40 text-[#B12A2E] dark:text-red-300'
              }`}
            >
              {verifyState.valid ? (
                <>
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Integritas hash valid — seluruh {auditLog.length} entri terverifikasi berantai tanpa perubahan sepihak.
                  </span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Rantai hash terputus pada entri indeks ke-{(verifyState.brokenIndex ?? 0) + 1}.
                  </span>
                </>
              )}
            </div>
          )}

          {/* Table */}
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                <tr>
                  <th className="px-3 py-2.5 font-semibold">Waktu</th>
                  <th className="px-3 py-2.5 font-semibold">Pelaku &amp; Peran</th>
                  <th className="px-3 py-2.5 font-semibold">Aksi</th>
                  <th className="px-3 py-2.5 font-semibold">Sasaran</th>
                  <th className="px-3 py-2.5 font-semibold">Hash (SHA-256)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filtered.map((entry) => (
                  <tr key={entry.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-3 py-2.5 font-mono text-[11px] whitespace-nowrap text-slate-600 dark:text-slate-400">
                      {entry.waktu}
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="font-semibold text-[#0B1C30] dark:text-white">
                        {maskPersonName(entry.pelaku, maskNames)}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{entry.peran}</div>
                    </td>
                    <td className="px-3 py-2.5 font-semibold text-[#0B2A4A] dark:text-blue-300">
                      {entry.aksi}
                    </td>
                    <td className="px-3 py-2.5 text-slate-700 dark:text-slate-300">{entry.sasaran}</td>
                    <td className="px-3 py-2.5 font-mono text-[11px]">
                      <div title={entry.hash} className="text-teal-700 dark:text-teal-300">
                        {entry.hash.slice(0, 12)}…
                      </div>
                      <div title={entry.hashSebelumnya} className="text-[10px] text-slate-400">
                        prev: {entry.hashSebelumnya.slice(0, 8)}…
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
