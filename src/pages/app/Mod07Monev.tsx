import { Activity, BarChart3, FlaskConical } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { IllustrativeBadge } from '../../components/StatusBadge';
import { useApp } from '../../context/AppContext';
import {
  computeSelisihPersen,
  computeSkorRisiko,
  computeStatus,
} from '../../lib/scoring';

export function Mod07Monev() {
  const { geraiList, draftList, desaMap } = useApp();

  const total = geraiList.length || 1;
  const cocokCount = geraiList.filter((g) => computeStatus(g) === 'Cocok').length;
  const abCount = geraiList.filter(
    (g) =>
      g.buktiOperasi.ada &&
      (g.buktiOperasi.peringkat === 'A' || g.buktiOperasi.peringkat === 'B')
  ).length;
  const beroperasiSaatCicilan = geraiList.filter(
    (g) => g.buktiOperasi.ada && g.bulanBerjalan >= 6
  ).length;
  const highRiskList = geraiList.filter((g) => {
    const r = desaMap[g.desa]?.riwayatTemuanDesa ?? 0;
    return computeSkorRisiko(g, r).total >= 60;
  });
  const highRiskReviewedTimely = highRiskList.filter(
    (g) => g.hariDiAntrean <= 30 && (g.statusReviu === 'selesai' || g.statusReviu === 'berjalan')
  ).length;

  const avgSelisih = Number(
    (
      geraiList.reduce((sum, g) => sum + computeSelisihPersen(g), 0) / total
    ).toFixed(2)
  );

  const recommendedCount = draftList.filter(
    (d) => d.status === 'Direkomendasikan'
  ).length;
  const pctPotongCocok =
    draftList.length > 0
      ? Math.round(
          (draftList.filter(
            (d) =>
              d.ringkasanEmpatBukti.bast &&
              d.ringkasanEmpatBukti.tagihan &&
              d.ringkasanEmpatBukti.catatanAset
          ).length /
            draftList.length) *
            100
        )
      : Math.round((cocokCount / total) * 100);

  const pctAB = Math.round((abCount / total) * 100);
  const pctBeroperasi = Math.round((beroperasiSaatCicilan / total) * 100);
  const pctHighRiskTimely =
    highRiskList.length > 0
      ? Math.round((highRiskReviewedTimely / highRiskList.length) * 100)
      : 100;

  const chartData = [
    { label: '4 Bukti Cocok', nilai: pctPotongCocok },
    { label: 'Bukti A/B', nilai: pctAB },
    { label: 'Beroperasi', nilai: pctBeroperasi },
    { label: 'Reviu ≤30h', nilai: pctHighRiskTimely },
  ];

  const indicators = [
    {
      judul: '% pemotongan didahului empat bukti cocok',
      nilai: `${pctPotongCocok}%`,
      catatan: `${recommendedCount} draf telah direkomendasikan dari ${draftList.length} berkas`,
    },
    {
      judul: '% gerai berbukti operasi A atau B',
      nilai: `${pctAB}%`,
      catatan: `${abCount} dari ${total} gerai memiliki jejak pihak ketiga`,
    },
    {
      judul: 'Selisih nilai BAST vs catatan desa (rata-rata)',
      nilai: `${avgSelisih}%`,
      catatan: 'Semakin rendah semakin sinkron antar-buku',
    },
    {
      judul: '% gerai beroperasi saat cicilan pertama',
      nilai: `${pctBeroperasi}%`,
      catatan: 'Gerai dengan masa berjalan ≥ 6 bulan yang memiliki bukti operasi',
    },
    {
      judul: '% gerai berskor tinggi direviu ≤ 30 hari',
      nilai: `${pctHighRiskTimely}%`,
      catatan: `${highRiskReviewedTimely} dari ${highRiskList.length} gerai prioritas ditangani tepat waktu`,
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold text-[#0B1C30] dark:text-white">
              Monitoring &amp; Evaluasi
            </h1>
            <IllustrativeBadge />
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Lima indikator kinerja lintas-pilar yang dihitung dinamis dari kondisi gerai dan draf rekomendasi saat ini.
          </p>
        </div>
      </div>

      {/* 5 Indicator Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {indicators.map((ind) => (
          <div
            key={ind.judul}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col justify-between gap-2"
          >
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300 leading-snug">
              {ind.judul}
            </p>
            <p className="font-mono text-3xl font-bold text-[#0B2A4A] dark:text-blue-300">
              {ind.nilai}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">{ind.catatan}</p>
          </div>
        ))}
      </div>

      {/* Chart + Pilot Design */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#0B1C30] dark:text-white flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-[#0E9F8E]" aria-hidden="true" />
              <span>Capaian Indikator Persentase (Dinamis)</span>
            </h2>
            <IllustrativeBadge />
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 16, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} unit="%" />
                <Tooltip
                  formatter={(v) => [`${v ?? 0}%`, 'Capaian']}
                  contentStyle={{ borderRadius: '12px', fontSize: '12px' }}
                />
                <Bar dataKey="nilai" fill="#0E9F8E" radius={[8, 8, 0, 0]} maxBarSize={54} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[#0B1C30] dark:text-white flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-[#0E9F8E]" aria-hidden="true" />
              <span>Desain Uji Coba (Pilot)</span>
            </h2>
            <IllustrativeBadge />
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Penerapan awal diusulkan pada <strong>satu kabupaten di Jawa Tengah dengan evaluasi beda-dalam-beda (difference-in-differences) terhadap kabupaten pembanding (ilustratif)</strong> sebelum diperluas secara nasional.
          </p>

          <div className="rounded-xl bg-[#F8FAFC] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 p-4 text-xs space-y-2">
            <p className="font-bold text-[#0B1C30] dark:text-white flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-[#0E9F8E]" aria-hidden="true" />
              <span>Parameter Pengukuran Pilot</span>
            </p>
            <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-300">
              <li>Kelompok perlakuan: kabupaten uji coba SATU-BUKU.</li>
              <li>Kelompok pembanding: kabupaten berkarakteristik fiskal desa sebanding.</li>
              <li>Keluaran yang dibandingkan: ketepatan pencatatan BAST, kecepatan reviu risiko, dan porsi gerai beroperasi saat jatuh tempo cicilan pertama.</li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
