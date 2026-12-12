import { AlertCircle, CheckCircle2, Download, ShieldCheck, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import { exportAuditCsv, verifyAuditChain } from '../lib/audit';
import { maskPersonName } from '../lib/scoring';
import { AnimatedNumber } from './ui/animated-number';
import { GradientButton } from './ui/gradient-button';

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
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
        onClick={() => setAuditModalOpen(false)}
        aria-hidden="true"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="audit-modal-title"
        className="relative z-50 w-full max-w-4xl max-h-[88vh] gradient-card rounded-2xl shadow-2xl flex flex-col overflow-hidden"
      >
        <header className="px-6 py-4 bg-gradient-to-r from-[#04142E] via-[#0B2A4A] to-[#0E3261] text-[#E2EEFF] flex items-center justify-between gap-4 border-b border-blue-400/25">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#FACC15]" aria-hidden="true" />
            <div>
              <h2 id="audit-modal-title" className="text-base font-bold">
                Jejak Audit Append-Only Berantai Hash
              </h2>
              <p className="text-xs text-blue-200">
                Total <AnimatedNumber value={auditLog.length} duration={500} className="font-mono font-bold text-[#FACC15]" /> entri tercatat · Data ilustratif
              </p>
            </div>
          </div>

          <GradientButton
            type="button"
            variant="sidebar"
            size="icon"
            onClick={() => setAuditModalOpen(false)}
            aria-label="Tutup modal jejak audit"
            className="w-8 h-8"
          >
            <X className="w-4 h-4" />
          </GradientButton>
        </header>

        <div className="p-5 flex flex-col gap-4 overflow-y-auto flex-1">
          {/* Catatan Pilar 3 */}
          <div className="px-4 py-3 rounded-xl gradient-card-subtle text-xs text-blue-100">
            Sesuai Pilar 3: buku besar bersama tidak harus berbasis blockchain; yang wajib adalah catatan yang tidak dapat diubah sepihak dan jejak audit.
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Filter pelaku"
                value={filterActor}
                onChange={(e) => setFilterActor(e.target.value)}
                className="px-3 py-2 rounded-xl gradient-input text-xs"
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
                className="px-3 py-2 rounded-xl gradient-input text-xs w-52"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <GradientButton
                type="button"
                variant="default"
                size="sm"
                onClick={handleVerify}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
                <span>Verifikasi Integritas Rantai</span>
              </GradientButton>
              <GradientButton
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleExport}
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ekspor CSV</span>
              </GradientButton>
            </div>
          </div>

          {verifyState && (
            <div
              role="status"
              className={`px-4 py-3 rounded-xl flex items-center gap-2 text-xs font-semibold ${
                verifyState.valid
                  ? 'gradient-card-teal text-emerald-200'
                  : 'gradient-card-danger text-red-200'
              }`}
            >
              {verifyState.valid ? (
                <>
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  <span>
                    Integritas hash valid — seluruh <AnimatedNumber value={auditLog.length} duration={400} className="font-mono font-bold text-[#FACC15]" /> entri terverifikasi berantai tanpa perubahan sepihak.
                  </span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-300" aria-hidden="true" />
                  <span>
                    Rantai hash terputus pada entri indeks ke-{(verifyState.brokenIndex ?? 0) + 1}.
                  </span>
                </>
              )}
            </div>
          )}

          {/* Table */}
          <div className="gradient-card-subtle rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-[#04142E]/85 text-[#FACC15] border-b border-blue-400/25">
                <tr>
                  <th className="px-3 py-2.5 font-semibold">Waktu</th>
                  <th className="px-3 py-2.5 font-semibold">Pelaku &amp; Peran</th>
                  <th className="px-3 py-2.5 font-semibold">Aksi</th>
                  <th className="px-3 py-2.5 font-semibold">Sasaran</th>
                  <th className="px-3 py-2.5 font-semibold">Hash (SHA-256)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-400/15">
                {filtered.map((entry) => (
                  <tr key={entry.id} className="hover:bg-blue-900/35">
                    <td className="px-3 py-2.5 font-mono text-[11px] whitespace-nowrap text-blue-200/80">
                      {entry.waktu}
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="font-semibold text-[#E2EEFF]">
                        {maskPersonName(entry.pelaku, maskNames)}
                      </div>
                      <div className="text-[11px] text-sky-300/80">{entry.peran}</div>
                    </td>
                    <td className="px-3 py-2.5 font-semibold text-[#FACC15]">
                      {entry.aksi}
                    </td>
                    <td className="px-3 py-2.5 text-blue-100">{entry.sasaran}</td>
                    <td className="px-3 py-2.5 font-mono text-[11px]">
                      <div title={entry.hash} className="text-teal-300">
                        {entry.hash.slice(0, 12)}…
                      </div>
                      <div title={entry.hashSebelumnya} className="text-[10px] text-blue-200/60">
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
