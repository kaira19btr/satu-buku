export type UserRole =
  | 'pusat'
  | 'pemilik_aset'
  | 'verifikator'
  | 'pengawas'
  | 'pengelola_koperasi';

export interface RoleProfile {
  role: UserRole;
  label: string;
  shortLabel: string;
  nama: string;
  jabatan: string;
  instansi: string;
  deskripsi: string;
  kabupatenScope?: string;
  desaScope?: string;
}

export type ModuleId =
  | '00'
  | '01'
  | '02'
  | '03'
  | '04'
  | '05'
  | '06'
  | '07'
  | '08'
  | '09'
  | '10'
  | '11';

export type StageColor =
  | 'slate'
  | 'indigo'
  | 'teal'
  | 'sky'
  | 'violet'
  | 'fuchsia'
  | 'blue';

export interface ModuleMeta {
  id: ModuleId;
  group: 1 | 2;
  label: string;
  sublabel: string;
  stageLabel: string;
  stageColor: StageColor;
  allowedRoles: UserRole[];
  isExtension?: boolean;
}

export type DecisionStatus = 'Cocok' | 'Ditahan' | 'Tidak cocok';
export type PeringkatBukti = 'A' | 'B' | 'C' | null;
export type StatusReviu = 'belum' | 'berjalan' | 'selesai';

export interface BuktiOperasi {
  ada: boolean;
  peringkat: PeringkatBukti;
  sumber: string;
}

export interface Gerai {
  id: string;
  nomorAset: string;
  desa: string;
  kabupaten: string;
  nilaiBAST: number;
  nilaiTagihanBank: number;
  nilaiCatatanDesa: number | null;
  bast: boolean;
  tagihan: boolean;
  catatanAset: boolean;
  buktiOperasi: BuktiOperasi;
  kontrak: boolean;
  biayaPerM2: number;
  medianWilayahPerM2: number;
  masaTenggangBulan: 6 | 9 | 12;
  bulanBerjalan: number;
  statusReviu: StatusReviu;
  hariDiAntrean: number;
  langkah: 1 | 2 | 3 | 4 | 5 | 6;
  omzetBulananTerakhir?: number;
  tanggalPembaruan: string;
  pengurusNama: string;
}

export interface DesaInfo {
  desa: string;
  kabupaten: string;
  riwayatTemuanDesa: number; // 0..3
}

export interface RiskBreakdown {
  biaya: number; // max 30
  buktiOperasi: number; // max 30
  selisih: number; // max 25
  riwayat: number; // max 15
  total: number; // 0..100
  selisihPersen: number;
}

export interface DraftRekomendasi {
  id: string;
  nomorBerkas: string;
  geraiId: string;
  nomorAset: string;
  desa: string;
  nilaiCicilanIlustratif: number;
  pengusul: string;
  tanggalDibuat: string;
  status: 'Menunggu Persetujuan' | 'Direkomendasikan' | 'Ditolak';
  catatanPenolakan?: string;
  ringkasanEmpatBukti: {
    bast: boolean;
    tagihan: boolean;
    catatanAset: boolean;
    buktiOperasi: string;
  };
}

export interface PengaduanItem {
  id: string;
  tanggal: string;
  jenis:
    | 'Gerai tidak beroperasi'
    | 'Laporan operasi dipoles'
    | 'Konflik kepentingan'
    | 'Selisih nilai';
  nomorAset: string;
  desa: string;
  pelapor: string;
  anonim: boolean;
  uraian: string;
  status: 'Baru' | 'Diverifikasi' | 'Selesai';
}

export interface AntreanUnggahItem {
  id: string;
  nomorAset: string;
  desa: string;
  kabupaten: string;
  nilaiBAST: number;
  biayaPerM2: number;
  sumberBuktiOperasi: string;
  peringkatOperasi: 'A' | 'B' | 'C';
  catatan: string;
  status: 'Menunggu sinkronisasi' | 'Tersinkron';
  waktuInput: string;
}

export interface NotifikasiItem {
  id: string;
  judul: string;
  deskripsi: string;
  waktu: string;
  targetModule: ModuleId;
  dibaca: boolean;
}

export interface AuditEntry {
  id: string;
  waktu: string;
  pelaku: string;
  peran: string;
  aksi: string;
  sasaran: string;
  hashSebelumnya: string;
  hash: string;
}
