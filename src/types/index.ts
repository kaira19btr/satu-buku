export type StatusRekonsiliasi = 'Cocok' | 'Ditahan' | 'Tidak cocok';

export type PeringkatBukti = 'A' | 'B' | 'C';

export interface KomponenSkorAi {
  polaOmzet: number;
  buktiOperasi: number;
  anomaliBiaya: number;
  riwayatDesa: number;
}

export interface JejakAuditItem {
  id: string;
  tanggal: string;
  peristiwa: string;
  pelaku: string;
  keterangan: string;
}

export interface JurnalEntry {
  id: string;
  tanggal: string;
  keterangan: string;
  akunDebit: string;
  akunKredit: string;
  nominal: string;
  isCicilanDesember?: boolean;
  statusTetap?: StatusRekonsiliasi;
}

export interface Gerai {
  id: string; // e.g. KDMP-3301-0042
  desa: string;
  kecamatan: string;
  nilaiBast: number;
  nilaiBastDisplay: string;
  nilaiDesa: number;
  nilaiDesaDisplay: string;
  selisihLabel?: string;
  tagihanBulanan: number;
  tagihanDisplay: string;
  peringkatBukti: PeringkatBukti;
  status: StatusRekonsiliasi;
  statusAwal: StatusRekonsiliasi;
  skorRisiko: number;
  skorRisikoAwal: number;
  komponenSkor: KomponenSkorAi;
  sisaMasaTenggang?: string;
  pendapatanNov: string;
  sumberPendapatan: string;
  transaksiTerhubung: boolean;
  baVervalTerunggah: boolean;
  terkirimKpaBun: boolean;
  dalamPencocokan: boolean;
  dalamAntrean: boolean;
  reviewer?: string;
  sisaWaktuAntrean?: string;
  alasanAntrean?: string;
  jejakAudit: JejakAuditItem[];
  jurnal: JurnalEntry[];
}

export interface DasborAggregates {
  terdaftar: number;
  cocok: number;
  ditahan: number;
  tidakCocok: number;
  antrean: number;
  persenCocokOtomatis: string;
  nilaiTerverifikasi: string;
  kepatuhanBa: string;
  tagihanSiap: number;
}
