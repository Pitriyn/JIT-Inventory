import { Router, Request, Response } from "express";
import * as dashboardService from "../services/dashboard.service.js";

const router = Router();

// ═══════════════════════════════════════════
//  IN-MEMORY CACHE SYSTEM (Solusi 5)
//  - Menyimpan hasil query berat selama 60 detik
//  - Jika 10 user buka Dashboard bersamaan, SQL Server hanya bekerja 1x
//  - Cache otomatis di-reset saat ada perubahan data (scan/upload/mutasi)
// ═══════════════════════════════════════════
interface CacheEntry {
  data: any;
  expiresAt: number;
}

const CACHE_TTL = 300_000; // 5 menit — master data jarang berubah, operational data di-invalidate via socket
const cache: Record<string, CacheEntry> = {};

// In-flight deduplication: jika query sedang berjalan, user lain ikut menunggu hasil yang sama
const inflight: Record<string, Promise<any> | undefined> = {};

async function withCache(key: string, fetcher: () => Promise<any>): Promise<any> {
  // 1. Cek cache (apakah ada data yang masih segar?)
  const cached = cache[key];
  if (cached && Date.now() < cached.expiresAt) {
    return cached.data;
  }

  // 2. Cek apakah query yang sama sedang berjalan (deduplication)
  if (inflight[key]) {
    return inflight[key];
  }

  // 3. Jalankan query dan simpan hasilnya ke cache
  inflight[key] = (async () => {
    try {
      const result = await fetcher();
      cache[key] = { data: result, expiresAt: Date.now() + CACHE_TTL };
      return result;
    } finally {
      delete inflight[key];
    }
  })();

  return inflight[key];
}

// Fungsi untuk menghapus cache (dipanggil saat ada data baru)
export function invalidateDashboardCache() {
  Object.keys(cache).forEach(key => delete cache[key]);
}

// ═══════════════════════════════════════════
//  ROUTES (dengan Cache)
// ═══════════════════════════════════════════
router.get("/stats", async (_req: Request, res: Response) => {
  const data = await withCache("stats", () => dashboardService.getStats());
  res.json(data);
});

router.get("/daily-production", async (_req: Request, res: Response) => {
  const data = await withCache("daily", () => dashboardService.getDailyProduction());
  res.json(data);
});

router.get("/recent-schedules", async (_req: Request, res: Response) => {
  const data = await withCache("recent", () => dashboardService.getRecentSchedules());
  res.json(data);
});

router.get("/init", async (_req: Request, res: Response) => {
  const t0 = Date.now();
  try {
    const data = await withCache("init", () => dashboardService.getDashboardInitData());
    const elapsed = Date.now() - t0;
    console.log(`⚡ /dashboard/init responded in ${elapsed}ms ${elapsed < 10 ? '(CACHE HIT)' : ''}`);
    res.json(data);
  } catch (err: any) {
    console.error(`❌ /dashboard/init failed after ${Date.now() - t0}ms:`, err.message);
    res.status(500).json({ error: err.message });
  }
});

export default router;
