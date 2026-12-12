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
          <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
            Peran &amp; Penanggung Jawab
          </h1>
          <IllustrativeBadge label="Keterlacakan Gagasan" />
        </div>
        <p className="text-sm text-slate-600 dark:text-blue-200/85 mt-1">
          Matriks keterlacakan lima akar masalah (A1–A5) terhadap pilar solusi, penanggung jawab kelembagaan, dan hak akses modul.
        </p>
      </div>

      {/* Tabel Keterlacakan A1-A5 */}
      <section className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-4">
        <h2 className="text-base font-bold text-[#E2EEFF] flex items-center gap-2">
          <Users className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
          <span>Matriks Keterlacakan A1–A5</span>
        </h2>

        <div className="overflow-x-auto gradient-card-subtle rounded-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-[#04142E]/85 text-[#FACC15] border-b border-blue-400/25">
              <tr>
                <th className="px-4 py-3 font-semibold">Akar Masalah</th>
                <th className="px-4 py-3 font-semibold">Pilar Solusi</th>
                <th className="px-4 py-3 font-semibold">Sistem Terlibat</th>
                <th className="px-4 py-3 font-semibold">Penanggung Jawab</th>
                <th className="px-4 py-3 font-semibold">Indikator Keberhasilan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-400/15">
              {LIMA_PILAR.map((pilar) => {
                const akar = LIMA_AKAR.find((a) => a.id === pilar.akar);
                return (
                  <tr key={pilar.id} className="hover:bg-blue-900/35">
                    <td className="px-4 py-3">
                      <span className="font-mono font-bold text-[#FACC15]">
                        {akar?.id} · {akar?.judul}
                      </span>
                      <p className="text-[11px] text-blue-200/80 mt-0.5">{akar?.deskripsi}</p>
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#E2EEFF]">
                      {pilar.judul}
                    </td>
                    <td className="px-4 py-3 text-blue-100/85">
                      {pilar.sistem}
                    </td>
                    <td className="px-4 py-3 font-semibold text-teal-300">{pilar.pj}</td>
                    <td className="px-4 py-3 text-blue-100">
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
      <section className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <h2 className="text-base font-bold text-[#E2EEFF]">
            Matriks Akses Peran × Modul (Read-Only)
          </h2>
          <IllustrativeBadge />
        </div>

        <div className="overflow-x-auto gradient-card-subtle rounded-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-[#04142E]/85 text-[#FACC15] border-b border-blue-400/25">
              <tr>
                <th className="px-4 py-3 font-semibold">Modul</th>
                {ROLES.map((r) => (
                  <th key={r} className="px-3 py-3 font-semibold text-center whitespace-nowrap">
                    {ROLE_PROFILES[r].shortLabel}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-400/15">
              {MODULES_META.map((mod) => (
                <tr key={mod.id} className="hover:bg-blue-900/35">
                  <td className="px-4 py-2.5">
                    <span className="font-mono font-bold text-[#FACC15] mr-2">
                      {mod.id}
                    </span>
                    <span className="font-medium text-[#E2EEFF]">{mod.label}</span>
                  </td>
                  {ROLES.map((r) => {
                    const allowed = canAccessModule(r, mod.id);
                    return (
                      <td key={r} className="px-3 py-2.5 text-center">
                        {allowed ? (
                          <span
                            aria-label="Diizinkan"
                            className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#2E9E5B]/20 border border-[#4ADE80]/40 text-[#4ADE80]"
                          >
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        ) : (
                          <span
                            aria-label="Tidak diizinkan"
                            className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#04142E]/80 border border-blue-400/20 text-blue-300/45"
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
