import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Info,
  Layers,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { IllustrativeBadge, StatusBadge } from '../../components/StatusBadge';
import { AnimatedNumber } from '../../components/ui/animated-number';
import { GradientButton } from '../../components/ui/gradient-button';
import { useApp } from '../../context/AppContext';
import {
  ENAM_LANGKAH_MEKANISME,
  canAccessModule,
  getRequiredRoleHint,
} from '../../data/seed';
import {
  computeSelisihPersen,
  computeStatus,
  formatRupiah,
  getMissingProofs,
} from '../../lib/scoring';
import { DecisionStatus, ModuleId } from '../../types';

interface StepDetailMeta {
  langkah: 1 | 2 | 3 | 4 | 5 | 6;
  sistem: string;
  prasyaratMasuk: string;
  keluaranLulus: string;
  uraianLengkap: string;
  targetModule: ModuleId;
  targetModuleLabel: string;
}

const STEP_DETAILS: Record<number, StepDetailMeta> = {
  1: {
    langkah: 1,
    sistem: 'Sistem Agrinas & Basis Lahan',
    prasyaratMasuk: 'Penetapan titik lahan pembangunan gerai KDMP di tingkat desa/kelurahan.',
    keluaranLulus: 'Terbit satu Nomor Identitas Aset tunggal yang mengikat ketiga buku.',
    uraianLengkap:
      'Agrinas (aktor sistem) menerbitkan nomor aset tunggal sejak tahap awal pendaftaran lahan. Nomor ini menjadi kunci rekonsiliasi bersama di Simkopdes, Siskeudes/Sipades, dan sistem perbankan.',
    targetModule: '02',
    targetModuleLabel: 'Buka Modul 02 · Nomor Aset & Rekonsiliasi',
  },
  2: {
    langkah: 2,
    sistem: 'Modul Verifikasi Daerah & BAST',
    prasyaratMasuk: 'Nomor aset tunggal aktif dan pekerjaan fisik gerai selesai dibangun.',
    keluaranLulus: 'BAST terunggah dengan biaya konstruksi riil yang telah direviu BPKP/APIP.',
    uraianLengkap:
      'Tim verifikasi daerah mengunggah berita acara serah terima fisik beserta rincian biaya per m². BPKP/APIP mereviu kewajaran biaya terhadap median wilayah sebelum nilai perolehan dikunci.',
    targetModule: '06',
    targetModuleLabel: 'Buka Modul 06 · Input Verifikasi Gerai',
  },
  3: {
    langkah: 3,
    sistem: 'Siskeudes / Sipades (Pemilik Aset)',
    prasyaratMasuk: 'BAST beserta nilai perolehan wajar telah diverifikasi dan direviu.',
    keluaranLulus: 'Gedung gerai tercatat resmi sebagai aset tetap pemilik aset sesuai nilai BAST.',
    uraianLengkap:
      'Pemda/Pemdes mencatat gedung gerai di buku aset sebesar biaya perolehan pada BAST (Pilar 1) dan mengungkap sisa komitmen cicilan pada CaLK agar tidak terjadi selisih antar-buku.',
    targetModule: '01',
    targetModuleLabel: 'Buka Modul 01 · Pedoman Pengakuan Aset',
  },
  4: {
    langkah: 4,
    sistem: 'Simkopdes & Jejak Pihak Ketiga',
    prasyaratMasuk: 'Aset tercatat pada buku pemilik aset dan siap dimanfaatkan koperasi.',
    keluaranLulus: 'Kontrak pemanfaatan diteken & bukti operasi ditautkan (Peringkat A atau B).',
    uraianLengkap:
      'Desa dan pengurus koperasi menandatangani kontrak baku pemanfaatan. Laporan omzet mandiri pengelola hanya berperingkat C (Ditahan) hingga tertaut ke pembayaran digital POS/QRIS (A), pasokan BUMN (A), atau dokumen pihak ketiga terverifikasi (B).',
    targetModule: '04',
    targetModuleLabel: 'Buka Modul 04 · Kontrak & Bukti Operasi',
  },
  5: {
    langkah: 5,
    sistem: 'Core Banking, OM-SPAN & KPA BUN',
    prasyaratMasuk: 'Empat bukti lengkap, bukti operasi peringkat A/B, dan selisih nilai dalam batas toleransi.',
    keluaranLulus: 'Draf rekomendasi pemotongan Dana Desa disusun sistem dan disetujui KPA BUN.',
    uraianLengkap:
      'Bank (aktor sistem) mengajukan jadwal tagihan ke gerbang "cocok dulu, baru potong". Hanya gerai berstatus Cocok yang dapat disusun draf rekomendasinya oleh Administrator Pusat (KPA BUN) di Modul 03 & 09.',
    targetModule: '03',
    targetModuleLabel: 'Buka Modul 03 · Cocok Dulu, Baru Potong',
  },
  6: {
    langkah: 6,
    sistem: 'Dasbor Pengawasan BPKP / APIP',
    prasyaratMasuk: 'Bukti belum lengkap (Tidak cocok), Peringkat C (Ditahan), atau Skor Risiko ≥ 60.',
    keluaranLulus: 'Hasil reviu & klarifikasi diselesaikan maksimal 30 hari sebelum keputusan final.',
    uraianLengkap:
      'Langkah kondisional (bukan urutan wajib) untuk gerai yang tertahan atau memiliki deviasi biaya, selisih nilai antar-buku, maupun riwayat temuan desa. Skor risiko membantu pengawas memprioritaskan pemeriksaan.',
    targetModule: '05',
    targetModuleLabel: 'Buka Modul 05 · Antrean Reviu Skor Risiko',
  },
};

const AMBANG_TRANSISI = [
  {
    step: 1,
    fase: 'Langkah 1 → 2',
    kondisi: 'Nomor aset tunggal terbit dari pendaftaran lahan Agrinas',
    intervensi: 'Tim verifikasi daerah unggah BAST & BPKP/APIP mereviu biaya riil',
    keluaran: 'BAST terverifikasi menjadi dasar tunggal nilai perolehan',
  },
  {
    step: 2,
    fase: 'Langkah 2 → 3',
    kondisi: 'BAST dan nilai wajar perolehan telah direviu',
    intervensi: 'Pemilik aset (Pemda/Pemdes) mencatat aset di Siskeudes/Sipades',
    keluaran: 'Catatan aset daerah sinkron dengan nilai BAST pada satu nomor aset',
  },
  {
    step: 3,
    fase: 'Langkah 3 → 4',
    kondisi: 'Aset tercatat di buku pemilik aset',
    intervensi: 'Desa dan koperasi meneken kontrak pemanfaatan & tautan jejak pihak ketiga',
    keluaran: 'Bukti operasi berperingkat A, B, atau C tercatat di sistem',
  },
  {
    step: 4,
    fase: 'Langkah 4 → 5',
    kondisi: 'Empat bukti lengkap dan bukti operasi berperingkat A atau B',
    intervensi: 'Sistem mencocokkan empat bukti; KPA BUN meninjau draf pemotongan',
    keluaran: 'Status Cocok → rekomendasi pemotongan Dana Desa diterbitkan',
  },
  {
    step: 6,
    fase: 'Kondisional → 6',
    kondisi: 'Bukti belum lengkap (Tidak cocok), Peringkat C (Ditahan), atau Skor Risiko ≥ 60',
    intervensi: 'Masuk antrean reviu pengawasan BPKP/APIP maksimal 30 hari',
    keluaran: 'Hasil reviu & klarifikasi desa/koperasi sebelum keputusan final',
  },
];

export function Mod00RingkasanAlur({
  onSelectModule,
}: {
  onSelectModule: (id: ModuleId) => void;
}) {
  const { visibleGeraiList, currentProfile, currentRole, showToast } = useApp();

  const [selectedStep, setSelectedStep] = useState<number | null>(1);
  const [statusFocus, setStatusFocus] = useState<'ALL' | DecisionStatus | null>(null);

  const counts = visibleGeraiList.reduce(
    (acc, g) => {
      const s = computeStatus(g);
      if (s === 'Cocok') acc.cocok += 1;
      else if (s === 'Ditahan') acc.ditahan += 1;
      else acc.tidakCocok += 1;
      return acc;
    },
    { cocok: 0, ditahan: 0, tidakCocok: 0 }
  );

  const chartData = [
    { name: 'Cocok' as const, value: counts.cocok, color: '#2E9E5B' },
    { name: 'Ditahan' as const, value: counts.ditahan, color: '#E0A800' },
    { name: 'Tidak cocok' as const, value: counts.tidakCocok, color: '#D64545' },
  ];

  const countByStep = (step: number) =>
    visibleGeraiList.filter((g) => g.langkah === step).length;

  const activeStepItem =
    selectedStep !== null
      ? ENAM_LANGKAH_MEKANISME.find((m) => m.langkah === selectedStep) ?? null
      : null;
  const activeStepDetail =
    selectedStep !== null ? STEP_DETAILS[selectedStep] ?? null : null;
  const stepGeraiList =
    selectedStep !== null
      ? visibleGeraiList.filter((g) => g.langkah === selectedStep)
      : [];

  const statusGeraiList =
    statusFocus === null
      ? []
      : statusFocus === 'ALL'
        ? visibleGeraiList
        : visibleGeraiList.filter((g) => computeStatus(g) === statusFocus);

  const handleJumpModule = (modId: ModuleId) => {
    if (!canAccessModule(currentRole, modId)) {
      showToast(getRequiredRoleHint(modId));
      return;
    }
    onSelectModule(modId);
  };

  const toggleStatusFocus = (target: 'ALL' | DecisionStatus) => {
    setStatusFocus((prev) => (prev === target ? null : target));
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-[#E2EEFF]">
              Ringkasan Alur Rekonsiliasi
            </h1>
            <IllustrativeBadge />
          </div>
          <p className="text-sm text-slate-600 dark:text-blue-200/85 mt-1">
            Cakupan data aktif untuk peran{' '}
            <span className="font-semibold text-[#1D4ED8] dark:text-[#FACC15]">
              {currentProfile.label}
            </span>
            {currentProfile.kabupatenScope
              ? ` (${currentProfile.kabupatenScope})`
              : currentProfile.desaScope
                ? ` (${currentProfile.desaScope})`
                : ' (Seluruh wilayah simulasi)'}
            . Klik kartu status atau langkah mekanisme untuk melihat rincian interaktif.
          </p>
        </div>

        <GradientButton
          type="button"
          variant="variant"
          size="md"
          onClick={() => handleJumpModule('03')}
        >
          <span>Uji Gerbang Cocok Dulu, Baru Potong</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </GradientButton>
      </div>

      {/* 4 Interactive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => toggleStatusFocus('ALL')}
          aria-pressed={statusFocus === 'ALL'}
          className={`text-left rounded-2xl p-5 shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
            statusFocus === 'ALL'
              ? 'gradient-card-gold ring-2 ring-[#FACC15]/40'
              : 'gradient-card'
          }`}
        >
          <p className="text-xs font-semibold text-[#7DD3FC] uppercase tracking-wider">
            Gerai Dipantau
          </p>
          <p className="font-mono text-3xl font-bold text-[#E2EEFF] mt-2">
            <AnimatedNumber value={visibleGeraiList.length} duration={650} />
          </p>
          <p className="text-xs text-[#FACC15] font-medium mt-1">
            {statusFocus === 'ALL' ? 'Klik untuk tutup daftar' : 'Klik untuk lihat semua gerai →'}
          </p>
        </button>

        <button
          type="button"
          onClick={() => toggleStatusFocus('Cocok')}
          aria-pressed={statusFocus === 'Cocok'}
          className={`text-left rounded-2xl p-5 shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
            statusFocus === 'Cocok'
              ? 'gradient-card-teal ring-2 ring-[#4ADE80]/40'
              : 'gradient-card'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-emerald-300 uppercase tracking-wider">
              Status Cocok
            </p>
            <StatusBadge status="Cocok" size="sm" />
          </div>
          <p className="font-mono text-3xl font-bold text-[#4ADE80] mt-2">
            <AnimatedNumber value={counts.cocok} duration={650} />
          </p>
          <p className="text-xs text-blue-200/80 mt-1">
            4 bukti ada + peringkat A/B
          </p>
        </button>

        <button
          type="button"
          onClick={() => toggleStatusFocus('Ditahan')}
          aria-pressed={statusFocus === 'Ditahan'}
          className={`text-left rounded-2xl p-5 shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
            statusFocus === 'Ditahan'
              ? 'gradient-card-amber ring-2 ring-[#FACC15]/40'
              : 'gradient-card'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-[#FDE047] uppercase tracking-wider">
              Status Ditahan
            </p>
            <StatusBadge status="Ditahan" size="sm" />
          </div>
          <p className="font-mono text-3xl font-bold text-[#FACC15] mt-2">
            <AnimatedNumber value={counts.ditahan} duration={650} />
          </p>
          <p className="text-xs text-blue-200/80 mt-1">
            Bukti operasi masih peringkat C
          </p>
        </button>

        <button
          type="button"
          onClick={() => toggleStatusFocus('Tidak cocok')}
          aria-pressed={statusFocus === 'Tidak cocok'}
          className={`text-left rounded-2xl p-5 shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
            statusFocus === 'Tidak cocok'
              ? 'gradient-card-danger ring-2 ring-[#F87171]/40'
              : 'gradient-card'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-red-300 uppercase tracking-wider">
              Status Tidak Cocok
            </p>
            <StatusBadge status="Tidak cocok" size="sm" />
          </div>
          <p className="font-mono text-3xl font-bold text-[#F87171] mt-2">
            <AnimatedNumber value={counts.tidakCocok} duration={650} />
          </p>
          <p className="text-xs text-blue-200/80 mt-1">
            Salah satu dari 4 bukti kosong
          </p>
        </button>
      </div>

      {/* Animated Status Focus Panel */}
      {statusFocus !== null && (
        <section
          key={statusFocus}
          aria-live="polite"
          className="animate-panel-enter gradient-card rounded-2xl p-5 shadow-xl flex flex-col gap-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-blue-400/20">
            <div className="flex items-center gap-2.5 flex-wrap">
              <Sparkles className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
              <h2 className="text-sm font-bold text-[#E2EEFF]">
                Rincian Gerai:{' '}
                {statusFocus === 'ALL' ? 'Semua Status' : `Status ${statusFocus}`} (
                <AnimatedNumber value={statusGeraiList.length} duration={400} className="font-mono text-[#FACC15]" />)
              </h2>
              <IllustrativeBadge />
            </div>

            <GradientButton
              type="button"
              variant="secondary"
              size="icon"
              onClick={() => setStatusFocus(null)}
              aria-label="Tutup panel rincian status"
              className="w-8 h-8"
            >
              <X className="w-4 h-4" />
            </GradientButton>
          </div>

          {statusGeraiList.length === 0 ? (
            <p className="text-xs text-blue-200/80 py-3">
              Tidak ada gerai pada kategori status ini dalam cakupan peran aktif.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {statusGeraiList.map((g) => {
                const missing = getMissingProofs(g);
                const selisih = computeSelisihPersen(g);
                return (
                  <div
                    key={g.id}
                    className="rounded-xl gradient-card-subtle p-3.5 flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-[#FACC15]">
                        {g.nomorAset}
                      </span>
                      <StatusBadge status={computeStatus(g)} size="sm" />
                    </div>
                    <p className="text-xs font-semibold text-[#E2EEFF]">{g.desa}</p>
                    <p className="text-[11px] text-blue-200/85">
                      Langkah <AnimatedNumber value={g.langkah} duration={350} className="font-mono" /> · Selisih antar-buku:{' '}
                      <AnimatedNumber value={selisih} decimals={2} suffix="%" duration={500} className="font-mono font-semibold text-[#7DD3FC]" />
                    </p>
                    {missing.length > 0 && (
                      <p className="text-[11px] text-red-300">
                        Catatan: {missing[0]}
                      </p>
                    )}
                    <div className="pt-2 mt-auto flex items-center justify-between gap-2 border-t border-blue-400/20">
                      <GradientButton
                        type="button"
                        variant="secondary"
                        size="xs"
                        onClick={() => handleJumpModule('02')}
                      >
                        Rekonsiliasi (02)
                      </GradientButton>
                      <GradientButton
                        type="button"
                        variant="teal"
                        size="xs"
                        onClick={() => handleJumpModule('03')}
                      >
                        Uji Gerbang (03) →
                      </GradientButton>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Chart + 6-Step Pipeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Donut Chart */}
        <section className="lg:col-span-4 gradient-card rounded-2xl p-6 shadow-lg flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-4">
            <h2 className="text-base font-bold text-[#E2EEFF]">
              Distribusi Status Gerai
            </h2>
            <IllustrativeBadge />
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={3}
                  onClick={(entry) => {
                    if (entry?.name) toggleStatusFocus(entry.name as DecisionStatus);
                  }}
                  className="cursor-pointer outline-none"
                >
                  {chartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value ?? 0} gerai`, 'Jumlah']}
                  contentStyle={{
                    backgroundColor: '#04142E',
                    borderColor: '#1E4976',
                    borderRadius: '12px',
                    color: '#E2EEFF',
                    fontSize: '12px',
                  }}
                  itemStyle={{ color: '#FACC15' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-blue-400/20 text-center">
            {chartData.map((d) => (
              <button
                key={d.name}
                type="button"
                onClick={() => toggleStatusFocus(d.name)}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                  statusFocus === d.name
                    ? 'gradient-card-gold'
                    : 'hover:bg-blue-900/40'
                }`}
              >
                <p className="text-[11px] font-medium text-blue-200/80">
                  {d.name}
                </p>
                <p className="font-mono text-sm font-bold text-[#E2EEFF]">
                  <AnimatedNumber value={d.value} duration={550} />
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* 6-Step Interactive Pipeline */}
        <section className="lg:col-span-8 gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
              <h2 className="text-base font-bold text-[#E2EEFF]">
                Pipa Enam Langkah Mekanisme SATU-BUKU
              </h2>
            </div>
            <span className="text-xs text-[#7DD3FC]">
              Klik salah satu langkah untuk info lengkap
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {ENAM_LANGKAH_MEKANISME.map((item) => {
              const count = countByStep(item.langkah);
              const isConditional = item.langkah === 6;
              const isSelected = selectedStep === item.langkah;
              return (
                <button
                  key={item.langkah}
                  type="button"
                  onClick={() => setSelectedStep(isSelected ? null : item.langkah)}
                  aria-expanded={isSelected}
                  className={`text-left rounded-xl p-4 flex flex-col gap-2 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                    isSelected
                      ? isConditional
                        ? 'gradient-card-amber ring-2 ring-[#FACC15]/50 shadow-lg'
                        : 'gradient-card-gold ring-2 ring-[#FACC15]/50 shadow-lg'
                      : isConditional
                        ? 'gradient-card-amber opacity-90 hover:opacity-100'
                        : 'gradient-card-subtle'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 w-full">
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-md ${
                        isSelected
                          ? 'bg-[#FACC15] text-[#04142E]'
                          : 'bg-[#04142E] text-[#FACC15] border border-blue-400/30'
                      }`}
                    >
                      Langkah {item.langkah}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#7DD3FC]">
                      <AnimatedNumber value={count} duration={500} /> gerai
                    </span>
                  </div>
                  <p className="text-sm font-bold text-[#E2EEFF]">{item.judul}</p>
                  <p className="text-xs text-blue-100/85 leading-relaxed">
                    {item.ringkas}
                  </p>
                  <div className="flex items-center justify-between gap-2 w-full mt-auto pt-1">
                    <p className="text-[11px] font-semibold text-teal-300">
                      Aktor: {item.aktor}
                    </p>
                    <span className="text-[11px] font-semibold text-[#FACC15]">
                      {isSelected ? 'Terbuka ↑' : 'Lihat detail →'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Animated Step Inspector Panel */}
          {activeStepItem && activeStepDetail && (
            <div
              key={activeStepItem.langkah}
              aria-live="polite"
              className="animate-panel-enter mt-2 rounded-2xl gradient-card-gold p-5 shadow-lg flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-blue-400/25">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#04142E] text-[#FACC15] border border-[#FACC15]/40">
                      Detail Langkah {activeStepItem.langkah}
                    </span>
                    <span className="text-xs font-semibold text-[#7DD3FC]">
                      {activeStepDetail.sistem}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#E2EEFF] mt-2">
                    {activeStepItem.judul}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5">
                  <GradientButton
                    type="button"
                    variant="secondary"
                    size="icon"
                    aria-label="Langkah sebelumnya"
                    onClick={() =>
                      setSelectedStep(
                        activeStepItem.langkah === 1 ? 6 : activeStepItem.langkah - 1
                      )
                    }
                    className="w-8 h-8"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </GradientButton>
                  <GradientButton
                    type="button"
                    variant="secondary"
                    size="icon"
                    aria-label="Langkah berikutnya"
                    onClick={() =>
                      setSelectedStep(
                        activeStepItem.langkah === 6 ? 1 : activeStepItem.langkah + 1
                      )
                    }
                    className="w-8 h-8"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </GradientButton>
                  <GradientButton
                    type="button"
                    variant="secondary"
                    size="icon"
                    aria-label="Tutup panel detail langkah"
                    onClick={() => setSelectedStep(null)}
                    className="w-8 h-8"
                  >
                    <X className="w-4 h-4" />
                  </GradientButton>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                {activeStepDetail.uraianLengkap}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl gradient-card-subtle">
                  <p className="font-bold text-[#7DD3FC] flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
                    <span>Prasyarat Masuk</span>
                  </p>
                  <p className="text-blue-100/85 mt-1 leading-relaxed">
                    {activeStepDetail.prasyaratMasuk}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl gradient-card-subtle">
                  <p className="font-bold text-emerald-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#4ADE80]" aria-hidden="true" />
                    <span>Keluaran &amp; Ambang Lulus</span>
                  </p>
                  <p className="text-blue-100/85 mt-1 leading-relaxed">
                    {activeStepDetail.keluaranLulus}
                  </p>
                </div>
              </div>

              {/* Daftar Gerai pada Langkah Terpilih */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-[#E2EEFF]">
                    Gerai di Langkah {activeStepItem.langkah} (
                    <AnimatedNumber value={stepGeraiList.length} duration={400} className="font-mono text-[#FACC15]" />)
                  </p>
                  <IllustrativeBadge />
                </div>

                {stepGeraiList.length === 0 ? (
                  <p className="text-xs text-blue-200/80 gradient-card-subtle rounded-xl px-3.5 py-2.5">
                    Saat ini belum ada gerai yang berada pada posisi Langkah {activeStepItem.langkah} untuk cakupan peran Anda.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {stepGeraiList.map((g) => (
                      <div
                        key={g.id}
                        className="rounded-xl gradient-card-subtle px-3.5 py-2.5 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="font-mono text-xs font-bold text-[#FACC15] truncate">
                            {g.nomorAset}
                          </p>
                          <p className="text-[11px] text-blue-100 truncate">
                            {g.desa} ·{' '}
                            <span className="font-mono text-[#7DD3FC]">
                              {g.nilaiBAST > 0 ? (
                                <AnimatedNumber value={g.nilaiBAST} formatter={formatRupiah} duration={650} />
                              ) : (
                                'Menunggu BAST'
                              )}
                            </span>
                          </p>
                        </div>
                        <StatusBadge status={computeStatus(g)} size="sm" />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-blue-400/20">
                <span className="text-[11px] text-blue-200/80">
                  Aktor utama: <strong className="text-[#FACC15]">{activeStepItem.aktor}</strong>
                </span>
                <GradientButton
                  type="button"
                  variant="default"
                  size="sm"
                  onClick={() => handleJumpModule(activeStepDetail.targetModule)}
                >
                  <span>{activeStepDetail.targetModuleLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
                </GradientButton>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Ambang Transisi Antar-Langkah */}
      <section className="gradient-card rounded-2xl p-6 shadow-lg flex flex-col gap-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#E2EEFF]">
              Ambang Transisi Antar-Langkah
            </h2>
          </div>
          <span className="text-xs text-[#7DD3FC]">
            Klik baris tabel untuk membuka rincian langkah terkait
          </span>
        </div>

        <div className="overflow-x-auto gradient-card-subtle rounded-xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead className="bg-[#04142E]/85 text-[#FACC15] border-b border-blue-400/25">
              <tr>
                <th className="px-4 py-3 font-semibold">Fase</th>
                <th className="px-4 py-3 font-semibold">Kondisi Pemicu</th>
                <th className="px-4 py-3 font-semibold">Intervensi</th>
                <th className="px-4 py-3 font-semibold">Keluaran</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-400/15">
              {AMBANG_TRANSISI.map((row) => {
                const activeRow = selectedStep === row.step;
                return (
                  <tr
                    key={row.fase}
                    onClick={() => setSelectedStep(row.step)}
                    className={`cursor-pointer transition-colors ${
                      activeRow
                        ? 'bg-blue-800/45'
                        : 'hover:bg-blue-900/35'
                    }`}
                  >
                    <td className="px-4 py-3 font-mono font-semibold whitespace-nowrap text-[#FACC15]">
                      {row.fase}
                    </td>
                    <td className="px-4 py-3 text-blue-100">{row.kondisi}</td>
                    <td className="px-4 py-3 text-blue-100">
                      {row.intervensi}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#E2EEFF]">
                      {row.keluaran}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
