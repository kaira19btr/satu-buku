import { DecisionStatus, Gerai, RiskBreakdown } from '../types';

/**
 * STATUS (Pilar 2) hanya dari empat bukti dan peringkat:
 * - TIDAK COCOK = ada satu dari empat bukti (BAST, tagihan, catatan aset, bukti operasi) kosong
 * - DITAHAN = empat bukti ada tetapi peringkat bukti operasi C (atau belum berperingkat)
 * - COCOK = empat bukti ada dan peringkat A atau B
 */
export function computeStatus(gerai: Gerai): DecisionStatus {
  const allFourPresent =
    gerai.bast && gerai.tagihan && gerai.catatanAset && gerai.buktiOperasi.ada;

  if (!allFourPresent) {
    return 'Tidak cocok';
  }

  if (gerai.buktiOperasi.peringkat === 'A' || gerai.buktiOperasi.peringkat === 'B') {
    return 'Cocok';
  }

  return 'Ditahan';
}

/**
 * Selisih nilai antara BAST, tagihan, dan catatan desa = selisih terbesar / nilaiBAST * 100
 */
export function computeSelisihPersen(gerai: Gerai): number {
  const activeValues: number[] = [];
  if (gerai.bast && gerai.nilaiBAST > 0) {
    activeValues.push(gerai.nilaiBAST);
  }
  if (gerai.tagihan && gerai.nilaiTagihanBank > 0) {
    activeValues.push(gerai.nilaiTagihanBank);
  }
  if (gerai.catatanAset && gerai.nilaiCatatanDesa !== null && gerai.nilaiCatatanDesa > 0) {
    activeValues.push(gerai.nilaiCatatanDesa);
  }

  if (activeValues.length < 2) {
    // Jika tagihan ada namun BAST kosong ("tagihan tanpa berita acara"), tandai selisih 100%
    if (gerai.tagihan && !gerai.bast && gerai.nilaiTagihanBank > 0) {
      return 100;
    }
    return 0;
  }

  const maxVal = Math.max(...activeValues);
  const minVal = Math.min(...activeValues);
  const denominator = gerai.nilaiBAST > 0 ? gerai.nilaiBAST : maxVal;

  if (denominator <= 0) return 0;
  return Number((((maxVal - minVal) / denominator) * 100).toFixed(2));
}

/**
 * SKOR RISIKO 0–100 (Asumsi prototipe, bukan bagian naskah):
 * - biaya = min(30, round(|biayaPerM2 - median| / median * 100 * 0.6))
 * - buktiOperasi = 30 bila kosong atau peringkat C, selain itu 0
 * - selisih = min(25, round(selisihPersen * 2.5))
 * - riwayat = min(15, riwayatTemuanDesa * 5)
 */
export function computeSkorRisiko(
  gerai: Gerai,
  riwayatTemuanDesa: number
): RiskBreakdown {
  const selisihPersen = computeSelisihPersen(gerai);

  const biaya =
    gerai.medianWilayahPerM2 > 0
      ? Math.min(
          30,
          Math.round(
            (Math.abs(gerai.biayaPerM2 - gerai.medianWilayahPerM2) /
              gerai.medianWilayahPerM2) *
              100 *
              0.6
          )
        )
      : 0;

  const buktiOperasi =
    !gerai.buktiOperasi.ada ||
    gerai.buktiOperasi.peringkat === 'C' ||
    gerai.buktiOperasi.peringkat === null
      ? 30
      : 0;

  const selisih = Math.min(25, Math.round(selisihPersen * 2.5));
  const riwayat = Math.min(15, Math.max(0, riwayatTemuanDesa) * 5);

  const total = Math.min(100, biaya + buktiOperasi + selisih + riwayat);

  return {
    biaya,
    buktiOperasi,
    selisih,
    riwayat,
    total,
    selisihPersen,
  };
}

export function getMissingProofs(gerai: Gerai): string[] {
  const missing: string[] = [];
  if (!gerai.bast) missing.push('Berita Acara Serah Terima (BAST)');
  if (!gerai.tagihan) missing.push('Tagihan / Jadwal Bank & Agrinas');
  if (!gerai.catatanAset) missing.push('Catatan Aset Pemilik (Siskeudes/Sipades)');
  if (!gerai.buktiOperasi.ada) {
    missing.push('Bukti Operasi Independen');
  } else if (gerai.buktiOperasi.peringkat === 'C' || !gerai.buktiOperasi.peringkat) {
    missing.push('Bukti Operasi baru berperingkat C (klaim pengelola, belum terverifikasi pihak ketiga)');
  }
  return missing;
}

export function formatRupiah(amount: number | null | undefined): string {
  if (amount === null || amount === undefined) return 'Belum dicatat';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function maskPersonName(name: string, shouldMask: boolean): string {
  if (!shouldMask) return name;
  if (!name || name === 'Anonim' || name.includes('(sistem)')) return name;
  return name
    .split(' ')
    .map((part) => {
      if (part.length <= 2) return `${part[0]}*`;
      return `${part.slice(0, 2)}${'*'.repeat(Math.min(4, part.length - 2))}`;
    })
    .join(' ');
}
