import { Check, Minus, Users } from 'lucide-react';
import { IllustrativeBadge } from '../../components/StatusBadge';
import {
  LIMA_AKAR,
  LIMA_PILAR,
  MODULES_META,
  ROLE_PROFILES,
  canAccessModule,
} from '../../data/seed';
import { UserRole } from '../../types';

const ROLES: UserRole[] = [
  'pusat',
  'pemilik_aset',
  'verifikator',
  'pengawas',
  'pengelola_koperasi',
];

export function Mod10PeranPenanggungJawab() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <div className="flex items-center gap-2 flex-wrap">
          <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-white">
            Peran &amp; Penanggung Jawab
          </h1>
          <IllustrativeBadge label="Keterlacakan Gagasan" />
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          Matriks keterlacakan lima akar masalah (A1–A5) terhadap pilar solusi, penanggung jawab kelembagaan, dan hak akses modul.
        </p>
      </div>

      {/* Tabel Keterlacakan A1-A5 */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
        <h2 className="text-base font-bold text-[#0B1C30] dark:text-white flex items-center gap-2">
          <Users className="w-4 h-4 text-[#0E9F8E]" aria-hidden="true" />
          <span>Matriks Keterlacakan A1–A5</span>
        </h2>

        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Akar Masalah</th>
                <th className="px-4 py-3 font-semibold">Pilar Solusi</th>
                <th className="px-4 py-3 font-semibold">Sistem Terlibat</th>
                <th className="px-4 py-3 font-semibold">Penanggung Jawab</th>
                <th className="px-4 py-3 font-semibold">Indikator Keberhasilan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {LIMA_PILAR.map((pilar) => {
                const akar = LIMA_AKAR.find((a) => a.id === pilar.akar);
                return (
                  <tr key={pilar.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3">
                      <span className="font-mono font-bold text-[#0B2A4A] dark:text-blue-300">
                        {akar?.id} · {akar?.judul}
                      </span>
                      <p className="text-[11px] text-slate-500 mt-0.5">{akar?.deskripsi}</p>
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#0B1C30] dark:text-white">
                      {pilar.judul}
                    </td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">
                      {pilar.sistem}
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#0E9F8E]">{pilar.pj}</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                      {pilar.indikator}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Matriks Akses Peran x Modul */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="text-base font-bold text-[#0B1C30] dark:text-white">
            Matriks Akses Peran × Modul (Read-Only)
          </h2>
          <IllustrativeBadge />
        </div>

        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              <tr>
                <th className="px-4 py-3 font-semibold">Modul</th>
                {ROLES.map((r) => (
                  <th key={r} className="px-3 py-3 font-semibold text-center whitespace-nowrap">
                    {ROLE_PROFILES[r].shortLabel}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {MODULES_META.map((mod) => (
                <tr key={mod.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="px-4 py-2.5">
                    <span className="font-mono font-bold text-[#0B2A4A] dark:text-blue-300 mr-2">
                      {mod.id}
                    </span>
                    <span className="font-medium text-[#0B1C30] dark:text-white">{mod.label}</span>
                  </td>
                  {ROLES.map((r) => {
                    const allowed = canAccessModule(r, mod.id);
                    return (
                      <td key={r} className="px-3 py-2.5 text-center">
                        {allowed ? (
                          <span
                            aria-label="Diizinkan"
                            className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#2E9E5B]/15 text-[#2E9E5B]"
                          >
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        ) : (
                          <span
                            aria-label="Tidak diizinkan"
                            className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
