import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  ANTREAN_UNGGAH_INITIAL,
  DESA_INITIAL,
  DRAFT_INITIAL,
  GERAI_INITIAL,
  NOTIFIKASI_INITIAL,
  PENGADUAN_INITIAL,
  ROLE_PROFILES,
} from '../data/seed';
import { createAuditEntry } from '../lib/audit';
import { computeSelisihPersen, computeSkorRisiko, computeStatus } from '../lib/scoring';
import {
  AntreanUnggahItem,
  AuditEntry,
  DesaInfo,
  DraftRekomendasi,
  Gerai,
  ModuleId,
  NotifikasiItem,
  PengaduanItem,
  PeringkatBukti,
  RoleProfile,
  StatusReviu,
  UserRole,
} from '../types';

const THEME_STORAGE_KEY = 'satu-buku-theme-v2';
const ROLE_STORAGE_KEY = 'satu-buku-role-v2';

interface AppContextValue {
  // Auth & Role
  isAuthenticated: boolean;
  currentRole: UserRole;
  currentProfile: RoleProfile;
  loginAsRole: (role: UserRole) => void;
  switchRole: (role: UserRole) => void;
  logout: () => void;

  // Theme & Privacy & Simulation Assumptions
  isDark: boolean;
  toggleTheme: () => void;
  maskNames: boolean;
  setMaskNames: (val: boolean) => void;
  toleransiSelisih: number;
  setToleransiSelisih: (val: number) => void;

  // Core Unified State
  geraiList: Gerai[];
  visibleGeraiList: Gerai[];
  desaMap: Record<string, DesaInfo>;
  draftList: DraftRekomendasi[];
  pengaduanList: PengaduanItem[];
  antreanUnggah: AntreanUnggahItem[];
  notifikasiList: NotifikasiItem[];
  auditLog: AuditEntry[];

  // UI Overlays & Toast
  toastMessage: string | null;
  showToast: (msg: string) => void;
  auditModalOpen: boolean;
  setAuditModalOpen: (open: boolean) => void;
  searchPaletteOpen: boolean;
  setSearchPaletteOpen: (open: boolean) => void;

  // Actions
  markAllNotificationsRead: () => void;
  terapkanRekonsiliasi: (geraiId: string) => void;
  terbitkanNomorAset: (payload: {
    desa: string;
    kabupaten: string;
    nilaiBAST: number;
    biayaPerM2: number;
  }) => Gerai;
  toggleBuktiGerai: (
    geraiId: string,
    field: 'bast' | 'tagihan' | 'catatanAset' | 'buktiOperasi',
    value: boolean,
    peringkat?: PeringkatBukti
  ) => void;
  ubahPeringkatOperasi: (geraiId: string, peringkat: PeringkatBukti, sumber?: string) => void;
  susunDrafRekomendasi: (geraiId: string) => DraftRekomendasi | null;
  putuskanDraf: (
    draftId: string,
    keputusan: 'Direkomendasikan' | 'Ditolak',
    catatan?: string
  ) => void;
  simpanLaporanOmzet: (geraiId: string, omzet: number) => void;
  tautkanJejakPihakKetiga: (
    geraiId: string,
    sumber: 'Pembayaran digital (Peringkat A)' | 'Pasokan BUMN (Peringkat A)' | 'Dokumen pihak ketiga terverifikasi (Peringkat B)'
  ) => void;
  ubahStatusReviu: (geraiId: string, statusReviu: StatusReviu) => void;
  tambahGeraiContoh: (payload: {
    nomorAset: string;
    desa: string;
    kabupaten: string;
    biayaPerM2: number;
    medianWilayahPerM2: number;
    buktiAda: boolean;
    peringkat: PeringkatBukti;
    nilaiBAST: number;
    nilaiTagihanBank: number;
    nilaiCatatanDesa: number | null;
    riwayatTemuan: number;
  }) => void;
  resetDataDemo: () => void;
  tambahAntreanUnggah: (payload: Omit<AntreanUnggahItem, 'id' | 'status' | 'waktuInput'>) => void;
  sinkronkanAntreanUnggah: (itemId: string) => void;
  kirimPengaduan: (payload: Omit<PengaduanItem, 'id' | 'tanggal' | 'status'>) => void;
  verifikasiPengaduan: (pengaduanId: string, targetStatus: 'Diverifikasi' | 'Selesai') => void;

  // Helper navigation callback
  activeModule: ModuleId;
  setActiveModule: (id: ModuleId) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function safeGetStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // fallback in-memory only
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentRole, setCurrentRole] = useState<UserRole>(() => {
    const saved = safeGetStorage(ROLE_STORAGE_KEY);
    if (
      saved === 'pusat' ||
      saved === 'pemilik_aset' ||
      saved === 'verifikator' ||
      saved === 'pengawas' ||
      saved === 'pengelola_koperasi'
    ) {
      return saved;
    }
    return 'pusat';
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    return safeGetStorage(THEME_STORAGE_KEY) === 'dark';
  });

  const [maskNames, setMaskNames] = useState(false);
  const [toleransiSelisih, setToleransiSelisih] = useState(2);

  const [geraiList, setGeraiList] = useState<Gerai[]>(GERAI_INITIAL);
  const [desaMap, setDesaMap] = useState<Record<string, DesaInfo>>(DESA_INITIAL);
  const [draftList, setDraftList] = useState<DraftRekomendasi[]>(DRAFT_INITIAL);
  const [pengaduanList, setPengaduanList] = useState<PengaduanItem[]>(PENGADUAN_INITIAL);
  const [antreanUnggah, setAntreanUnggah] = useState<AntreanUnggahItem[]>(ANTREAN_UNGGAH_INITIAL);
  const [notifikasiList, setNotifikasiList] = useState<NotifikasiItem[]>(NOTIFIKASI_INITIAL);
  const [auditLog, setAuditLog] = useState<AuditEntry[]>([]);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [searchPaletteOpen, setSearchPaletteOpen] = useState(false);
  const [activeModule, setActiveModule] = useState<ModuleId>('00');

  // Theme DOM sync
  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
      html.classList.remove('light');
    } else {
      html.classList.add('light');
      html.classList.remove('dark');
    }
    safeSetStorage(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
  }, [isDark]);

  // Seed valid initial hash-chained audit entries on mount
  useEffect(() => {
    let cancelled = false;
    async function initAudit() {
      const e1 = await createAuditEntry('GENESIS-SATU-BUKU-2026', {
        id: 'AUD-2026-001',
        waktu: '23/11/2026, 08:30:00',
        pelaku: 'Agrinas (sistem)',
        peran: 'Aktor Sistem',
        aksi: 'Nomor Aset Terbit',
        sasaran: 'KDMP-JTG-0001 s.d. KDMP-KBM-0010 (10 gerai contoh)',
      });
      const e2 = await createAuditEntry(e1.hash, {
        id: 'AUD-2026-002',
        waktu: '23/11/2026, 10:12:00',
        pelaku: 'Bank (sistem)',
        peran: 'Aktor Sistem',
        aksi: 'Tagihan Masuk',
        sasaran: 'KDMP-KBM-0008 (Tagihan masuk tanpa berita acara)',
      });
      const e3 = await createAuditEntry(e2.hash, {
        id: 'AUD-2026-003',
        waktu: '24/11/2026, 09:00:00',
        pelaku: 'Raden Hendra Wijaya',
        peran: 'Administrator Pusat',
        aksi: 'Draf Dibuat',
        sasaran: 'REK-2026-0001 · KDMP-JTG-0001',
      });
      if (!cancelled) {
        setAuditLog([e1, e2, e3]);
      }
    }
    initAudit();
    return () => {
      cancelled = true;
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(t);
  }, [toastMessage]);

  const appendAudit = useCallback(
    (params: { pelaku?: string; peran?: string; aksi: string; sasaran: string }) => {
      const profile = ROLE_PROFILES[currentRole];
      setAuditLog((prev) => {
        const prevHash =
          prev.length > 0 ? prev[prev.length - 1].hash : 'GENESIS-SATU-BUKU-2026';
        // Optimistically create placeholder then finalize via promise? Better: queue promise sequentially!
        void createAuditEntry(prevHash, {
          pelaku: params.pelaku ?? profile.nama,
          peran: params.peran ?? profile.label,
          aksi: params.aksi,
          sasaran: params.sasaran,
        }).then((entry) => {
          setAuditLog((latest) => {
            const lastHash =
              latest.length > 0 ? latest[latest.length - 1].hash : 'GENESIS-SATU-BUKU-2026';
            if (entry.hashSebelumnya === lastHash) {
              return [...latest, entry];
            }
            // Re-chain with actual latest hash if concurrent
            void createAuditEntry(lastHash, {
              id: entry.id,
              waktu: entry.waktu,
              pelaku: entry.pelaku,
              peran: entry.peran,
              aksi: entry.aksi,
              sasaran: entry.sasaran,
            }).then((rechained) => {
              setAuditLog((curr) => [...curr, rechained]);
            });
            return latest;
          });
        });
        return prev;
      });
    },
    [currentRole]
  );

  const currentProfile = ROLE_PROFILES[currentRole];

  const loginAsRole = useCallback(
    (role: UserRole) => {
      setCurrentRole(role);
      safeSetStorage(ROLE_STORAGE_KEY, role);
      setIsAuthenticated(true);
      const profile = ROLE_PROFILES[role];
      appendAudit({
        pelaku: profile.nama,
        peran: profile.label,
        aksi: 'Masuk Portal Demo',
        sasaran: `Sesi peran ${profile.label}`,
      });
    },
    [appendAudit]
  );

  const switchRole = useCallback(
    (role: UserRole) => {
      setCurrentRole(role);
      safeSetStorage(ROLE_STORAGE_KEY, role);
      const profile = ROLE_PROFILES[role];
      appendAudit({
        pelaku: profile.nama,
        peran: profile.label,
        aksi: 'Ganti Peran Simulasi',
        sasaran: `Berpindah ke ${profile.label}`,
      });
      showToast(`Simulasi peran beralih ke ${profile.label}`);
    },
    [appendAudit, showToast]
  );

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setActiveModule('00');
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const visibleGeraiList = useMemo(() => {
    if (currentRole === 'pemilik_aset' && currentProfile.kabupatenScope) {
      return geraiList.filter((g) => g.kabupaten === currentProfile.kabupatenScope);
    }
    if (currentRole === 'pengelola_koperasi' && currentProfile.desaScope) {
      return geraiList.filter((g) => g.desa === currentProfile.desaScope);
    }
    return geraiList;
  }, [geraiList, currentRole, currentProfile]);

  const markAllNotificationsRead = useCallback(() => {
    setNotifikasiList((prev) => prev.map((n) => ({ ...n, dibaca: true })));
  }, []);

  const terapkanRekonsiliasi = useCallback(
    (geraiId: string) => {
      const target = geraiList.find((g) => g.id === geraiId);
      if (!target) return;
      setGeraiList((prev) =>
        prev.map((g) => {
          if (g.id !== geraiId) return g;
          const syncedValue = g.nilaiBAST > 0 ? g.nilaiBAST : g.nilaiTagihanBank;
          return {
            ...g,
            bast: true,
            nilaiBAST: syncedValue,
            nilaiTagihanBank: syncedValue,
            nilaiCatatanDesa: syncedValue,
            catatanAset: true,
            langkah: Math.max(g.langkah, 3) as Gerai['langkah'],
            tanggalPembaruan: '24 Nov 2026',
          };
        })
      );
      appendAudit({
        aksi: 'Rekonsiliasi Diterapkan',
        sasaran: `${target.nomorAset} (disamakan ke nilai BAST)`,
      });
    },
    [geraiList, appendAudit]
  );

  const terbitkanNomorAset = useCallback(
    (payload: { desa: string; kabupaten: string; nilaiBAST: number; biayaPerM2: number }) => {
      const nextIdx = geraiList.length + 1;
      const prefix = payload.kabupaten.includes('Kebumen') ? 'KDMP-KBM' : 'KDMP-JTG';
      const nomorAset = `${prefix}-${String(nextIdx).padStart(4, '0')}`;
      const newGerai: Gerai = {
        id: `g-${Date.now()}`,
        nomorAset,
        desa: payload.desa,
        kabupaten: payload.kabupaten,
        nilaiBAST: payload.nilaiBAST,
        nilaiTagihanBank: payload.nilaiBAST,
        nilaiCatatanDesa: null,
        bast: true,
        tagihan: false,
        catatanAset: false,
        buktiOperasi: { ada: false, peringkat: null, sumber: 'Menunggu verifikasi operasi' },
        kontrak: false,
        biayaPerM2: payload.biayaPerM2,
        medianWilayahPerM2: payload.kabupaten.includes('Kebumen') ? 4050000 : 4200000,
        masaTenggangBulan: 12,
        bulanBerjalan: 1,
        statusReviu: 'belum',
        hariDiAntrean: 0,
        langkah: 1,
        tanggalPembaruan: '24 Nov 2026',
        pengurusNama: 'Pengurus Baru (Ilustratif)',
      };
      setGeraiList((prev) => [newGerai, ...prev]);
      setDesaMap((prev) => {
        if (prev[payload.desa]) return prev;
        return {
          ...prev,
          [payload.desa]: {
            desa: payload.desa,
            kabupaten: payload.kabupaten,
            riwayatTemuanDesa: 0,
          },
        };
      });
      appendAudit({
        pelaku: 'Agrinas (sistem)',
        peran: 'Aktor Sistem',
        aksi: 'Nomor Aset Terbit',
        sasaran: `${nomorAset} · ${payload.desa}`,
      });
      return newGerai;
    },
    [geraiList.length, appendAudit]
  );

  const toggleBuktiGerai = useCallback(
    (
      geraiId: string,
      field: 'bast' | 'tagihan' | 'catatanAset' | 'buktiOperasi',
      value: boolean,
      peringkat?: PeringkatBukti
    ) => {
      const target = geraiList.find((g) => g.id === geraiId);
      if (!target) return;
      setGeraiList((prev) =>
        prev.map((g) => {
          if (g.id !== geraiId) return g;
          const updated: Gerai = { ...g, tanggalPembaruan: '24 Nov 2026' };
          if (field === 'bast') {
            updated.bast = value;
            if (value && updated.nilaiBAST === 0) {
              updated.nilaiBAST = updated.nilaiTagihanBank || 2800000000;
            }
          } else if (field === 'tagihan') {
            updated.tagihan = value;
            if (value && updated.nilaiTagihanBank === 0) {
              updated.nilaiTagihanBank = updated.nilaiBAST || 2800000000;
            }
          } else if (field === 'catatanAset') {
            updated.catatanAset = value;
            if (value && updated.nilaiCatatanDesa === null) {
              updated.nilaiCatatanDesa = updated.nilaiBAST || 2800000000;
            }
          } else if (field === 'buktiOperasi') {
            updated.buktiOperasi = {
              ...g.buktiOperasi,
              ada: value,
              peringkat: value ? peringkat ?? g.buktiOperasi.peringkat ?? 'A' : null,
            };
          }
          return updated;
        })
      );
      if (field === 'tagihan' && value) {
        appendAudit({
          pelaku: 'Bank (sistem)',
          peran: 'Aktor Sistem',
          aksi: 'Tagihan Masuk',
          sasaran: `${target.nomorAset} · Status tagihan diubah menjadi Ada`,
        });
      } else {
        appendAudit({
          aksi: 'Ubah Status Bukti',
          sasaran: `${target.nomorAset} · ${field} = ${value ? 'Ada' : 'Belum'}`,
        });
      }
    },
    [geraiList, appendAudit]
  );

  const ubahPeringkatOperasi = useCallback(
    (geraiId: string, peringkat: PeringkatBukti, sumber?: string) => {
      const target = geraiList.find((g) => g.id === geraiId);
      if (!target) return;
      setGeraiList((prev) =>
        prev.map((g) => {
          if (g.id !== geraiId) return g;
          return {
            ...g,
            buktiOperasi: {
              ada: peringkat !== null,
              peringkat,
              sumber: sumber ?? g.buktiOperasi.sumber,
            },
            tanggalPembaruan: '24 Nov 2026',
          };
        })
      );
      appendAudit({
        aksi: 'Ubah Peringkat Bukti Operasi',
        sasaran: `${target.nomorAset} · Peringkat ${peringkat ?? '-'}`,
      });
    },
    [geraiList, appendAudit]
  );

  const susunDrafRekomendasi = useCallback(
    (geraiId: string): DraftRekomendasi | null => {
      const target = geraiList.find((g) => g.id === geraiId);
      if (!target) return null;
      const status = computeStatus(target);
      const selisih = computeSelisihPersen(target);
      if (status !== 'Cocok' || selisih > toleransiSelisih) return null;

      const existingPending = draftList.find(
        (d) => d.geraiId === geraiId && d.status === 'Menunggu Persetujuan'
      );
      if (existingPending) return existingPending;

      const nomorBerkas = `REK-2026-${String(draftList.length + 1).padStart(4, '0')}`;
      const newDraft: DraftRekomendasi = {
        id: `dr-${Date.now()}`,
        nomorBerkas,
        geraiId: target.id,
        nomorAset: target.nomorAset,
        desa: target.desa,
        nilaiCicilanIlustratif: Math.round(target.nilaiBAST / 72),
        pengusul: currentProfile.nama,
        tanggalDibuat: '24 Nov 2026',
        status: 'Menunggu Persetujuan',
        ringkasanEmpatBukti: {
          bast: target.bast,
          tagihan: target.tagihan,
          catatanAset: target.catatanAset,
          buktiOperasi: `Ada (Peringkat ${target.buktiOperasi.peringkat})`,
        },
      };
      setDraftList((prev) => [newDraft, ...prev]);
      appendAudit({
        aksi: 'Draf Dibuat',
        sasaran: `${nomorBerkas} · ${target.nomorAset}`,
      });
      return newDraft;
    },
    [geraiList, draftList, toleransiSelisih, currentProfile.nama, appendAudit]
  );

  const putuskanDraf = useCallback(
    (draftId: string, keputusan: 'Direkomendasikan' | 'Ditolak', catatan?: string) => {
      const targetDraft = draftList.find((d) => d.id === draftId);
      if (!targetDraft) return;

      setDraftList((prev) =>
        prev.map((d) => {
          if (d.id !== draftId) return d;
          return {
            ...d,
            status: keputusan,
            catatanPenolakan: keputusan === 'Ditolak' ? catatan : undefined,
          };
        })
      );

      const gId = targetDraft.geraiId;
      const nomorBerkas = targetDraft.nomorBerkas;
      setGeraiList((prev) =>
        prev.map((g) => {
          if (g.id !== gId) return g;
          if (keputusan === 'Direkomendasikan') {
            return { ...g, langkah: 5, statusReviu: 'selesai', tanggalPembaruan: '24 Nov 2026' };
          }
          return {
            ...g,
            langkah: 6,
            statusReviu: 'belum',
            hariDiAntrean: Math.max(1, g.hariDiAntrean),
            tanggalPembaruan: '24 Nov 2026',
          };
        })
      );
      appendAudit({
        aksi: keputusan === 'Direkomendasikan' ? 'Draf Disetujui' : 'Draf Ditolak',
        sasaran:
          keputusan === 'Ditolak' && catatan
            ? `${nomorBerkas} (${catatan})`
            : nomorBerkas,
      });
    },
    [draftList, appendAudit]
  );

  const simpanLaporanOmzet = useCallback(
    (geraiId: string, omzet: number) => {
      const target = geraiList.find((g) => g.id === geraiId);
      if (!target) return;
      setGeraiList((prev) =>
        prev.map((g) => {
          if (g.id !== geraiId) return g;
          return {
            ...g,
            omzetBulananTerakhir: omzet,
            buktiOperasi: {
              ada: true,
              peringkat: 'C',
              sumber: 'Laporan omzet pengelola koperasi (klaim mandiri, menunggu tautan pihak ketiga)',
            },
            tanggalPembaruan: '24 Nov 2026',
          };
        })
      );
      appendAudit({
        aksi: 'Laporan Omzet Diisi (Peringkat C)',
        sasaran: `${target.nomorAset} · Omzet Rp${omzet.toLocaleString('id-ID')}`,
      });
    },
    [geraiList, appendAudit]
  );

  const tautkanJejakPihakKetiga = useCallback(
    (
      geraiId: string,
      sumber:
        | 'Pembayaran digital (Peringkat A)'
        | 'Pasokan BUMN (Peringkat A)'
        | 'Dokumen pihak ketiga terverifikasi (Peringkat B)'
    ) => {
      const target = geraiList.find((g) => g.id === geraiId);
      if (!target) return;
      const peringkat: PeringkatBukti = sumber.includes('Peringkat B') ? 'B' : 'A';
      setGeraiList((prev) =>
        prev.map((g) => {
          if (g.id !== geraiId) return g;
          return {
            ...g,
            kontrak: true,
            buktiOperasi: {
              ada: true,
              peringkat,
              sumber,
            },
            langkah: Math.max(g.langkah, 4) as Gerai['langkah'],
            tanggalPembaruan: '24 Nov 2026',
          };
        })
      );
      appendAudit({
        aksi: 'Tautkan Jejak Pihak Ketiga',
        sasaran: `${target.nomorAset} · ${sumber}`,
      });
    },
    [geraiList, appendAudit]
  );

  const ubahStatusReviu = useCallback(
    (geraiId: string, statusReviu: StatusReviu) => {
      const target = geraiList.find((g) => g.id === geraiId);
      if (!target) return;
      setGeraiList((prev) =>
        prev.map((g) => {
          if (g.id !== geraiId) return g;
          return {
            ...g,
            statusReviu,
            tanggalPembaruan: '24 Nov 2026',
          };
        })
      );
      appendAudit({
        aksi: statusReviu === 'berjalan' ? 'Mulai Reviu Pengawasan' : 'Tandai Reviu Selesai',
        sasaran: target.nomorAset,
      });
    },
    [geraiList, appendAudit]
  );

  const tambahGeraiContoh = useCallback(
    (payload: {
      nomorAset: string;
      desa: string;
      kabupaten: string;
      biayaPerM2: number;
      medianWilayahPerM2: number;
      buktiAda: boolean;
      peringkat: PeringkatBukti;
      nilaiBAST: number;
      nilaiTagihanBank: number;
      nilaiCatatanDesa: number | null;
      riwayatTemuan: number;
    }) => {
      const newGerai: Gerai = {
        id: `g-sample-${Date.now()}`,
        nomorAset: payload.nomorAset,
        desa: payload.desa,
        kabupaten: payload.kabupaten,
        nilaiBAST: payload.nilaiBAST,
        nilaiTagihanBank: payload.nilaiTagihanBank,
        nilaiCatatanDesa: payload.nilaiCatatanDesa,
        bast: payload.nilaiBAST > 0,
        tagihan: payload.nilaiTagihanBank > 0,
        catatanAset: payload.nilaiCatatanDesa !== null,
        buktiOperasi: {
          ada: payload.buktiAda,
          peringkat: payload.buktiAda ? payload.peringkat : null,
          sumber: payload.buktiAda
            ? `Bukti operasi contoh (Peringkat ${payload.peringkat})`
            : 'Belum ada bukti operasi',
        },
        kontrak: payload.buktiAda,
        biayaPerM2: payload.biayaPerM2,
        medianWilayahPerM2: payload.medianWilayahPerM2,
        masaTenggangBulan: 12,
        bulanBerjalan: 8,
        statusReviu: 'belum',
        hariDiAntrean: 3,
        langkah: 4,
        tanggalPembaruan: '24 Nov 2026',
        pengurusNama: 'Pengurus Contoh (Ilustratif)',
      };
      setGeraiList((prev) => [newGerai, ...prev]);
      setDesaMap((prev) => ({
        ...prev,
        [payload.desa]: {
          desa: payload.desa,
          kabupaten: payload.kabupaten,
          riwayatTemuanDesa: payload.riwayatTemuan,
        },
      }));
      const breakdown = computeSkorRisiko(newGerai, payload.riwayatTemuan);
      appendAudit({
        aksi: 'Tambah Gerai Contoh',
        sasaran: `${payload.nomorAset} (Skor ${breakdown.total})`,
      });
    },
    [appendAudit]
  );

  const resetDataDemo = useCallback(() => {
    setGeraiList(GERAI_INITIAL);
    setDesaMap(DESA_INITIAL);
    setDraftList(DRAFT_INITIAL);
    setPengaduanList(PENGADUAN_INITIAL);
    setAntreanUnggah(ANTREAN_UNGGAH_INITIAL);
    setToleransiSelisih(2);
    appendAudit({
      aksi: 'Reset Data Simulasi',
      sasaran: 'Seluruh data ilustratif dikembalikan ke kondisi awal',
    });
    showToast('Data simulasi dikembalikan ke kondisi awal');
  }, [appendAudit, showToast]);

  const tambahAntreanUnggah = useCallback(
    (payload: Omit<AntreanUnggahItem, 'id' | 'status' | 'waktuInput'>) => {
      const item: AntreanUnggahItem = {
        ...payload,
        id: `ung-${Date.now()}`,
        status: 'Menunggu sinkronisasi',
        waktuInput: '24 Nov 2026 · Baru saja',
      };
      setAntreanUnggah((prev) => [item, ...prev]);
      appendAudit({
        aksi: 'Input Antrean Unggah',
        sasaran: `${payload.nomorAset} · ${payload.desa}`,
      });
    },
    [appendAudit]
  );

  const sinkronkanAntreanUnggah = useCallback(
    (itemId: string) => {
      const target = antreanUnggah.find((a) => a.id === itemId);
      if (!target || target.status === 'Tersinkron') return;

      const newGerai: Gerai = {
        id: `g-sync-${Date.now()}`,
        nomorAset: target.nomorAset,
        desa: target.desa,
        kabupaten: target.kabupaten,
        nilaiBAST: target.nilaiBAST,
        nilaiTagihanBank: target.nilaiBAST,
        nilaiCatatanDesa: target.nilaiBAST,
        bast: true,
        tagihan: true,
        catatanAset: true,
        buktiOperasi: {
          ada: true,
          peringkat: target.peringkatOperasi,
          sumber: target.sumberBuktiOperasi,
        },
        kontrak: true,
        biayaPerM2: target.biayaPerM2,
        medianWilayahPerM2: target.kabupaten.includes('Kebumen') ? 4050000 : 4200000,
        masaTenggangBulan: 12,
        bulanBerjalan: 4,
        statusReviu: 'belum',
        hariDiAntrean: 0,
        langkah: 3,
        tanggalPembaruan: '24 Nov 2026',
        pengurusNama: 'Pengurus Terverifikasi (Ilustratif)',
      };

      setGeraiList((prev) => {
        const existsIdx = prev.findIndex((g) => g.nomorAset === target.nomorAset);
        if (existsIdx >= 0) {
          const copy = [...prev];
          copy[existsIdx] = { ...copy[existsIdx], ...newGerai, id: copy[existsIdx].id };
          return copy;
        }
        return [newGerai, ...prev];
      });

      setDesaMap((prev) => {
        if (prev[target.desa]) return prev;
        return {
          ...prev,
          [target.desa]: {
            desa: target.desa,
            kabupaten: target.kabupaten,
            riwayatTemuanDesa: 0,
          },
        };
      });

      setAntreanUnggah((prev) =>
        prev.map((a) => (a.id === itemId ? { ...a, status: 'Tersinkron' } : a))
      );

      appendAudit({
        aksi: 'Sinkronisasi Data Verifikasi',
        sasaran: `${target.nomorAset} · Dipindahkan ke data utama`,
      });
      showToast(`${target.nomorAset} berhasil disinkronkan ke data utama`);
    },
    [antreanUnggah, appendAudit, showToast]
  );

  const kirimPengaduan = useCallback(
    (payload: Omit<PengaduanItem, 'id' | 'tanggal' | 'status'>) => {
      const newItem: PengaduanItem = {
        ...payload,
        id: `adu-${Date.now()}`,
        tanggal: '24 Nov 2026',
        status: 'Baru',
      };
      setPengaduanList((prev) => [newItem, ...prev]);
      appendAudit({
        pelaku: payload.anonim ? 'Pelapor Anonim' : payload.pelapor,
        peran: 'Pelapor Pengaduan',
        aksi: 'Pengaduan Dikirim',
        sasaran: `${payload.nomorAset} (${payload.jenis})`,
      });
    },
    [appendAudit]
  );

  const verifikasiPengaduan = useCallback(
    (pengaduanId: string, targetStatus: 'Diverifikasi' | 'Selesai') => {
      const target = pengaduanList.find((p) => p.id === pengaduanId);
      if (!target) return;

      setPengaduanList((prev) =>
        prev.map((p) => (p.id === pengaduanId ? { ...p, status: targetStatus } : p))
      );

      if (targetStatus === 'Diverifikasi' && target.status === 'Baru') {
        setDesaMap((prev) => {
          const existing = prev[target.desa] ?? {
            desa: target.desa,
            kabupaten: 'Kabupaten Banyumas (Ilustratif)',
            riwayatTemuanDesa: 0,
          };
          return {
            ...prev,
            [target.desa]: {
              ...existing,
              riwayatTemuanDesa: Math.min(3, existing.riwayatTemuanDesa + 1),
            },
          };
        });
      }

      appendAudit({
        aksi:
          targetStatus === 'Diverifikasi'
            ? 'Pengaduan Diverifikasi (Riwayat Temuan Desa +1)'
            : 'Pengaduan Dinyatakan Selesai',
        sasaran: `${target.nomorAset} · ${target.desa}`,
      });
    },
    [pengaduanList, appendAudit]
  );

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        currentRole,
        currentProfile,
        loginAsRole,
        switchRole,
        logout,
        isDark,
        toggleTheme,
        maskNames,
        setMaskNames,
        toleransiSelisih,
        setToleransiSelisih,
        geraiList,
        visibleGeraiList,
        desaMap,
        draftList,
        pengaduanList,
        antreanUnggah,
        notifikasiList,
        auditLog,
        toastMessage,
        showToast,
        auditModalOpen,
        setAuditModalOpen,
        searchPaletteOpen,
        setSearchPaletteOpen,
        markAllNotificationsRead,
        terapkanRekonsiliasi,
        terbitkanNomorAset,
        toggleBuktiGerai,
        ubahPeringkatOperasi,
        susunDrafRekomendasi,
        putuskanDraf,
        simpanLaporanOmzet,
        tautkanJejakPihakKetiga,
        ubahStatusReviu,
        tambahGeraiContoh,
        resetDataDemo,
        tambahAntreanUnggah,
        sinkronkanAntreanUnggah,
        kirimPengaduan,
        verifikasiPengaduan,
        activeModule,
        setActiveModule,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
