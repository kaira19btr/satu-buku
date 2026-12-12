import { AuditEntry } from '../types';

function fallbackSimpleHash(input: string): string {
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const p1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const p2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return `${p1}${p2}${p1}${p2}${p1}${p2}${p1}${p2}`;
}

export async function sha256Hex(message: string): Promise<string> {
  try {
    if (typeof window !== 'undefined' && window.crypto?.subtle) {
      const encoder = new TextEncoder();
      const data = encoder.encode(message);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
    }
  } catch {
    // Fallback if crypto.subtle unavailable
  }
  return fallbackSimpleHash(message);
}

export function buildAuditPayload(entry: Omit<AuditEntry, 'hash'>): string {
  return JSON.stringify({
    id: entry.id,
    waktu: entry.waktu,
    pelaku: entry.pelaku,
    peran: entry.peran,
    aksi: entry.aksi,
    sasaran: entry.sasaran,
    hashSebelumnya: entry.hashSebelumnya,
  });
}

export async function createAuditEntry(
  prevHash: string,
  params: {
    id?: string;
    waktu?: string;
    pelaku: string;
    peran: string;
    aksi: string;
    sasaran: string;
  }
): Promise<AuditEntry> {
  const base: Omit<AuditEntry, 'hash'> = {
    id: params.id ?? `AUD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    waktu:
      params.waktu ??
      new Date().toLocaleString('id-ID', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    pelaku: params.pelaku,
    peran: params.peran,
    aksi: params.aksi,
    sasaran: params.sasaran,
    hashSebelumnya: prevHash,
  };
  const payload = buildAuditPayload(base);
  const hash = await sha256Hex(`${prevHash}|${payload}`);
  return { ...base, hash };
}

export async function verifyAuditChain(
  entries: AuditEntry[]
): Promise<{ valid: boolean; brokenIndex: number | null }> {
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const expectedPrev = i === 0 ? 'GENESIS-SATU-BUKU-2026' : entries[i - 1].hash;
    if (entry.hashSebelumnya !== expectedPrev) {
      return { valid: false, brokenIndex: i };
    }
    const payload = buildAuditPayload({
      id: entry.id,
      waktu: entry.waktu,
      pelaku: entry.pelaku,
      peran: entry.peran,
      aksi: entry.aksi,
      sasaran: entry.sasaran,
      hashSebelumnya: entry.hashSebelumnya,
    });
    const recomputed = await sha256Hex(`${entry.hashSebelumnya}|${payload}`);
    if (recomputed !== entry.hash) {
      return { valid: false, brokenIndex: i };
    }
  }
  return { valid: true, brokenIndex: null };
}

export function exportAuditCsv(entries: AuditEntry[]): string {
  const header = ['ID', 'Waktu', 'Pelaku', 'Peran', 'Aksi', 'Sasaran', 'Hash Sebelumnya', 'Hash'];
  const rows = entries.map((e) =>
    [e.id, e.waktu, e.pelaku, e.peran, e.aksi, e.sasaran, e.hashSebelumnya, e.hash]
      .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
      .join(',')
  );
  return [header.join(','), ...rows].join('\n');
}
