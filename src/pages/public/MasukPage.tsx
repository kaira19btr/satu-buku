import { ArrowRight, CheckCircle2, Info, Loader2, Shield } from 'lucide-react';
import { useState } from 'react';
import { SatuBukuLogo } from '../../components/SatuBukuLogo';
import { ROLE_PROFILES } from '../../data/seed';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';

const ROLE_ORDER: UserRole[] = [
  'pusat',
  'pemilik_aset',
  'verifikator',
  'pengawas',
  'pengelola_koperasi',
];

export function MasukPage({ onEnteredApp }: { onEnteredApp: () => void }) {
  const { loginAsRole } = useApp();
  const [email, setEmail] = useState('demo.kpa@satubuku.id');
  const [password, setPassword] = useState('••••••••••••');
  const [authStep, setAuthStep] = useState<'idle' | 'verifying' | 'success'>('idle');
  const [selectedRoleForForm, setSelectedRoleForForm] = useState<UserRole>('pusat');

  const triggerDemoLogin = (role: UserRole) => {
    setSelectedRoleForForm(role);
    setAuthStep('verifying');
    window.setTimeout(() => {
      setAuthStep('success');
      window.setTimeout(() => {
        loginAsRole(role);
        onEnteredApp();
      }, 450);
    }, 550);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerDemoLogin(selectedRoleForForm);
  };

  return (
    <div className="py-12 bg-[#F4F8FF] dark:bg-slate-950 flex-1 flex items-center">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Kiri: Branding + Tujuan */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <SatuBukuLogo size="md" showWordmark />

          <h1 className="text-3xl font-bold text-[#0B1C30] dark:text-white leading-tight">
            Portal Demo Rekonsiliasi Tripartit
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Masuk ke ruang kerja simulasi berbasis peran untuk menguji alur pengakuan aset, rekonsiliasi tiga buku, gerbang otorisasi &quot;cocok dulu, baru potong&quot;, antrean reviu skor risiko, pengaduan, hingga verifikasi jejak audit berantai hash.
          </p>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex items-start gap-3 text-xs text-slate-600 dark:text-slate-300">
            <Info className="w-4 h-4 text-[#0E9F8E] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#0B1C30] dark:text-white">Catatan Aktor Sistem</p>
              <p className="mt-0.5">
                Agrinas dan Bank tidak diberi login terpisah; keduanya tampil sebagai aktor sistem otomatis (<span className="font-mono">Agrinas (sistem)</span> &amp; <span className="font-mono">Bank (sistem)</span>) di Modul 00 dan Jejak Audit.
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Prototipe gagasan, bukan sistem resmi pemerintah. Seluruh identitas pengguna adalah data fiktif ilustratif.
          </p>
        </div>

        {/* Kanan: Kartu Login & 5 Peran Demo */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm flex flex-col gap-6">
          <div>
            <h2 className="text-xl font-bold text-[#0B1C30] dark:text-white">
              Masuk Portal SATU-BUKU
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Gunakan kredensial simulasi di bawah atau klik salah satu peran demo untuk langsung masuk.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-email" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Email Demo
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-sm"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-pass" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Kata Sandi Demo
              </label>
              <input
                id="login-pass"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800 text-sm"
              />
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                disabled={authStep !== 'idle'}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B2A4A] dark:bg-blue-600 text-white text-sm font-semibold hover:opacity-95 disabled:opacity-70 cursor-pointer"
              >
                {authStep === 'verifying' && (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Memverifikasi kredensial…</span>
                  </>
                )}
                {authStep === 'success' && (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                    <span>Berhasil Masuk!</span>
                  </>
                )}
                {authStep === 'idle' && (
                  <>
                    <span>Masuk sebagai {ROLE_PROFILES[selectedRoleForForm].shortLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Autentikasi dummy (state memori)
              </span>
            </div>
          </form>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#0B1C30] dark:text-white flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-[#0E9F8E]" aria-hidden="true" />
                <span>Pilih Peran Demo untuk Langsung Masuk</span>
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {ROLE_ORDER.map((roleKey) => {
                const p = ROLE_PROFILES[roleKey];
                return (
                  <button
                    key={roleKey}
                    type="button"
                    disabled={authStep !== 'idle'}
                    onClick={() => triggerDemoLogin(roleKey)}
                    className="text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-800/60 hover:border-[#0E9F8E] hover:bg-teal-50/40 dark:hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-60 flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#0B2A4A] dark:text-blue-300">
                        {p.label}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-semibold text-[#0B1C30] dark:text-white">{p.nama}</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {p.jabatan} · {p.instansi}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
