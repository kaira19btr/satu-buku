import { ArrowRight, CheckCircle2, Info, Loader2, Shield } from 'lucide-react';
import { useState } from 'react';
import { SatuBukuLogo } from '../../components/SatuBukuLogo';
import { GradientButton } from '../../components/ui/gradient-button';
import { ScrollingGridShader } from '../../components/ui/grid-shader';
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
    <div className="relative overflow-hidden py-12 bg-[#04142E] flex-1 flex items-center">
      <ScrollingGridShader
        className="pointer-events-none absolute inset-0"
        speed={0.07}
        scale={11.0}
        baseColor="#04142E"
        lineColor="#1D4ED8"
        accentColor="#FACC15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#04142E]/88 via-[#071D40]/72 to-[#04142E]/80"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Kiri: Branding + Tujuan */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          <SatuBukuLogo size="md" showWordmark darkSurface />

          <h1 className="text-3xl font-bold text-[#E2EEFF] leading-tight">
            Portal Demo <span className="text-[#FACC15]">Rekonsiliasi Tripartit</span>
          </h1>

          <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
            Masuk ke ruang kerja simulasi berbasis peran untuk menguji alur pengakuan aset, rekonsiliasi tiga buku, gerbang otorisasi &quot;cocok dulu, baru potong&quot;, antrean reviu skor risiko, pengaduan, hingga verifikasi jejak audit berantai hash.
          </p>

          <div className="gradient-card-subtle rounded-2xl p-4 flex items-start gap-3 text-xs text-blue-100">
            <Info className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-[#E2EEFF]">Catatan Aktor Sistem</p>
              <p className="mt-0.5 text-blue-200">
                Agrinas dan Bank tidak diberi login terpisah; keduanya tampil sebagai aktor sistem otomatis (<span className="font-mono text-[#FACC15]">Agrinas (sistem)</span> &amp; <span className="font-mono text-[#FACC15]">Bank (sistem)</span>) di Modul 00 dan Jejak Audit.
              </p>
            </div>
          </div>

          <p className="text-xs text-blue-200/80">
            Prototipe gagasan, bukan sistem resmi pemerintah. Seluruh identitas pengguna adalah data fiktif ilustratif.
          </p>
        </div>

        {/* Kanan: Kartu Login & 5 Peran Demo */}
        <div className="lg:col-span-7 gradient-card rounded-2xl p-6 sm:p-8 shadow-2xl flex flex-col gap-6">
          <div>
            <h2 className="text-xl font-bold text-[#E2EEFF]">
              Masuk Portal SATU-BUKU
            </h2>
            <p className="text-xs text-blue-200/80 mt-1">
              Gunakan kredensial simulasi di bawah atau klik salah satu peran demo untuk langsung masuk.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-email" className="text-xs font-semibold text-blue-100">
                Email Demo
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="px-3.5 py-2.5 rounded-xl gradient-input text-sm focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="login-pass" className="text-xs font-semibold text-blue-100">
                Kata Sandi Demo
              </label>
              <input
                id="login-pass"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="px-3.5 py-2.5 rounded-xl gradient-input text-sm focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              />
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
              <GradientButton
                type="submit"
                variant="variant"
                size="md"
                disabled={authStep !== 'idle'}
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
              </GradientButton>
              <span className="text-xs text-blue-200/75">
                Autentikasi dummy (state memori)
              </span>
            </div>
          </form>

          <div className="border-t border-blue-400/20 pt-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#E2EEFF] flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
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
                    className="text-left p-3.5 rounded-xl gradient-card-subtle hover:-translate-y-0.5 transition-all cursor-pointer disabled:opacity-60 flex flex-col gap-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#FACC15]">
                        {p.label}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#7DD3FC] shrink-0" aria-hidden="true" />
                    </div>
                    <p className="text-xs font-semibold text-[#E2EEFF]">{p.nama}</p>
                    <p className="text-[11px] text-blue-200/80">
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
