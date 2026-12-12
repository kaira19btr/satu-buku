import React, { createContext, useContext, useMemo, useState } from 'react';
import { DasborAggregates, Gerai } from '../types';
import { BASE_DASBOR, DEFAULT_GERAI_ID, INITIAL_GERAI_LIST } from '../data/seed';

interface AppContextValue {
  geraiList: Gerai[];
  activeGeraiId: string;
  setActiveGeraiId: (id: string) => void;
  getGeraiById: (id?: string) => Gerai;
  dasborAggregates: DasborAggregates;
  hubungkanTransaksi: (id: string) => void;
  unggahBaVerval: (id: string) => void;
  kirimRekomendasiKpaBun: () => void;
  tugaskanReviewer: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [geraiList, setGeraiList] = useState<Gerai[]>(() => INITIAL_GERAI_LIST);
  const [activeGeraiId, setActiveGeraiId] = useState<string>(DEFAULT_GERAI_ID);

  const getGeraiById = (id?: string): Gerai => {
    const target = id || activeGeraiId || DEFAULT_GERAI_ID;
    return (
      geraiList.find((g) => g.id.toLowerCase() === target.toLowerCase()) ||
      geraiList.find((g) => g.id === DEFAULT_GERAI_ID) ||
      geraiList[0]
    );
  };

  const terapkanBuktiOperasi = (
    id: string,
    jenis: 'transaksi' | 'ba'
  ) => {
    setGeraiList((prev) =>
      prev.map((gerai) => {
        if (gerai.id !== id) return gerai;

        const nextTransaksi = jenis === 'transaksi' ? true : gerai.transaksiTerhubung;
        const nextBa = jenis === 'ba' ? true : gerai.baVervalTerunggah;

        // Jika sudah diklik sebelumnya, jangan gandakan efeknya
        if (
          (jenis === 'transaksi' && gerai.transaksiTerhubung) ||
          (jenis === 'ba' && gerai.baVervalTerunggah)
        ) {
          return gerai;
        }

        const buktiBaru = nextTransaksi && nextBa ? 'A' : 'B';
        const turunSkor = gerai.komponenSkor.buktiOperasi > 0 ? 30 : 0;
        const skorBaru = Math.max(0, gerai.skorRisiko - turunSkor);
        const statusBaru =
          gerai.status === 'Ditahan' ? 'Cocok' : gerai.status;

        const peristiwa =
          jenis === 'transaksi'
            ? 'Data transaksi POS/kas dihubungkan'
            : 'Berita Acara (BA) verval diunggah';

        const keterangan =
          statusBaru === 'Cocok'
            ? `Peringkat bukti meningkat ke ${buktiBaru}; gerai berstatus Cocok dan siap direkomendasikan ke KPA BUN.`
            : `Bukti operasi diperbarui (peringkat ${buktiBaru}); selisih catatan aset tetap perlu penyelesaian.`;

        return {
          ...gerai,
          transaksiTerhubung: nextTransaksi,
          baVervalTerunggah: nextBa,
          peringkatBukti: gerai.status === 'Tidak cocok' ? gerai.peringkatBukti : buktiBaru,
          status: statusBaru,
          skorRisiko: skorBaru,
          sumberPendapatan:
            jenis === 'transaksi'
              ? 'POS kasir & mutasi bank terhubung'
              : gerai.sumberPendapatan,
          komponenSkor: {
            ...gerai.komponenSkor,
            buktiOperasi: 0,
          },
          jejakAudit: [
            {
              id: `A-${gerai.id}-${Date.now()}`,
              tanggal: '3 Des 2026',
              peristiwa,
              pelaku: 'Pemerintah Desa Sukamaju',
              keterangan,
            },
            ...gerai.jejakAudit,
          ],
        };
      })
    );
  };

  const hubungkanTransaksi = (id: string) => terapkanBuktiOperasi(id, 'transaksi');
  const unggahBaVerval = (id: string) => terapkanBuktiOperasi(id, 'ba');

  const kirimRekomendasiKpaBun = () => {
    setGeraiList((prev) =>
      prev.map((gerai) => {
        if (!gerai.dalamPencocokan || gerai.status !== 'Cocok' || gerai.terkirimKpaBun) {
          return gerai;
        }
        return {
          ...gerai,
          terkirimKpaBun: true,
          jejakAudit: [
            {
              id: `A-${gerai.id}-KPA-${Date.now()}`,
              tanggal: '3 Des 2026',
              peristiwa: 'Rekomendasi pembayaran dikirim ke KPA BUN',
              pelaku: 'Pemerintah Desa / Gerbang SATU-BUKU',
              keterangan: `Tagihan ${gerai.tagihanDisplay} dinyatakan Cocok · terkirim ke KPA BUN.`,
            },
            ...gerai.jejakAudit,
          ],
        };
      })
    );
  };

  const tugaskanReviewer = () => {
    setGeraiList((prev) =>
      prev.map((gerai) => {
        if (!gerai.dalamAntrean || gerai.reviewer !== 'Belum ditugaskan') {
          return gerai;
        }
        return {
          ...gerai,
          reviewer: 'Auditor BPKP 2',
          jejakAudit: [
            {
              id: `A-${gerai.id}-REV-${Date.now()}`,
              tanggal: '3 Des 2026',
              peristiwa: 'Penugasan reviewer antrean reviu',
              pelaku: 'Koordinator APIP / BPKP',
              keterangan: 'Auditor BPKP 2 ditugaskan melakukan pemeriksaan lanjutan.',
            },
            ...gerai.jejakAudit,
          ],
        };
      })
    );
  };

  const dasborAggregates = useMemo<DasborAggregates>(() => {
    const jumlahTransisiCocok = geraiList.filter(
      (g) => g.statusAwal === 'Ditahan' && g.status === 'Cocok'
    ).length;

    const jumlahKeluarAntrean = geraiList.filter(
      (g) => g.skorRisikoAwal >= 60 && g.skorRisiko < 60
    ).length;

    return {
      terdaftar: BASE_DASBOR.terdaftar,
      cocok: BASE_DASBOR.cocok + jumlahTransisiCocok,
      ditahan: Math.max(0, BASE_DASBOR.ditahan - jumlahTransisiCocok),
      tidakCocok: BASE_DASBOR.tidakCocok,
      antrean: Math.max(0, BASE_DASBOR.antrean - jumlahKeluarAntrean),
      persenCocokOtomatis: BASE_DASBOR.persenCocokOtomatis,
      nilaiTerverifikasi: BASE_DASBOR.nilaiTerverifikasi,
      kepatuhanBa: BASE_DASBOR.kepatuhanBa,
      tagihanSiap: BASE_DASBOR.tagihanSiap + jumlahTransisiCocok,
    };
  }, [geraiList]);

  return (
    <AppContext.Provider
      value={{
        geraiList,
        activeGeraiId,
        setActiveGeraiId,
        getGeraiById,
        dasborAggregates,
        hubungkanTransaksi,
        unggahBaVerval,
        kirimRekomendasiKpaBun,
        tugaskanReviewer,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp harus digunakan di dalam AppProvider');
  }
  return ctx;
}
