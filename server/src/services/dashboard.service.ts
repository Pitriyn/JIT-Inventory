import { db } from "../config/database.js";

export async function getStats() {
  const cutoffDate30 = new Date();
  cutoffDate30.setDate(cutoffDate30.getDate() - 30);

  // Use SQL aggregation instead of pulling all rows into Node.js memory
  const [skuCount, bomCount, totalBoxAgg, dateGroups, pendingDateGroups] = await Promise.all([
    db.sku.count(),
    db.bomComponent.count(),
    // SUM(sh1 + sh2 + sh3) directly in SQL Server
    db.schedule.aggregate({
      where: { date: { gte: cutoffDate30 } },
      _sum: { sh1: true, sh2: true, sh3: true }
    }),
    // Get unique dates using groupBy (SQL GROUP BY)
    db.schedule.groupBy({
      by: ['date'],
      where: { date: { gte: cutoffDate30 } },
      orderBy: { date: 'asc' }
    }),
    // Count pending dates using groupBy with filter
    db.schedule.groupBy({
      by: ['date'],
      where: { date: { gte: cutoffDate30 }, status: 'pending' }
    })
  ]);

  const totalBox = (totalBoxAgg._sum.sh1 || 0) + (totalBoxAgg._sum.sh2 || 0) + (totalBoxAgg._sum.sh3 || 0);
  const dates = dateGroups.map((g: any) => g.date.toISOString().split('T')[0]);

  return {
    totalSKU: skuCount,
    totalBOM: bomCount,
    totalBox,
    pending: pendingDateGroups.length,
    dates,
  };
}

export async function getDailyProduction() {
  // Limit to last 14 days
  const fourteenDaysAgo = new Date();
  fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14);

  // Use SQL GROUP BY + SUM instead of pulling all rows into JS
  const grouped = await db.schedule.groupBy({
    by: ['date'],
    where: { date: { gte: fourteenDaysAgo } },
    _sum: { sh1: true, sh2: true, sh3: true },
    orderBy: { date: 'asc' }
  });

  return grouped.map((g: any) => {
    const sh1 = g._sum.sh1 || 0;
    const sh2 = g._sum.sh2 || 0;
    const sh3 = g._sum.sh3 || 0;
    return {
      date: g.date.toISOString().split('T')[0],
      sh1, sh2, sh3,
      total: sh1 + sh2 + sh3
    };
  });
}

export async function getRecentSchedules() {
  const fourteenDaysAgo = new Date();
  fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14);

  // Use SQL GROUP BY for totals per date
  const grouped = await db.schedule.groupBy({
    by: ['date'],
    where: { date: { gte: fourteenDaysAgo } },
    _sum: { sh1: true, sh2: true, sh3: true },
    _count: { skuId: true },
    orderBy: { date: 'desc' }
  });

  // Check which dates have pending status (separate lightweight query)
  const pendingDates = await db.schedule.groupBy({
    by: ['date'],
    where: { date: { gte: fourteenDaysAgo }, status: 'pending' }
  });
  const pendingSet = new Set(pendingDates.map((p: any) => p.date.toISOString().split('T')[0]));

  return grouped.map((g: any) => {
    const dateStr = g.date.toISOString().split('T')[0];
    const total = (g._sum.sh1 || 0) + (g._sum.sh2 || 0) + (g._sum.sh3 || 0);
    return {
      date: dateStr,
      skuCount: g._count.skuId || 0,
      total,
      status: pendingSet.has(dateStr) ? 'pending' : 'converted'
    };
  });
}

import * as masterService from "./master.service.js";
import * as transitService from "./transit.service.js";
import * as deliveryService from "./delivery.service.js";
import * as productionService from "./production.service.js";

// ── UNIFIED INIT API (Performance Optimized) ──
export async function getDashboardInitData() {
  const cutoffDate30 = new Date();
  cutoffDate30.setDate(cutoffDate30.getDate() - 30);
  
  const cutoffDate7 = new Date();
  cutoffDate7.setDate(cutoffDate7.getDate() - 7);

  // Fetch all data concurrently using existing service functions + direct Prisma
  // PERF: Added select clauses to reduce JSON payload by ~40-60%
  const [
    stats, dailyProduction, recentSchedules,
    schedules, skus, suppliers, boms, lineSkus, palletQtys,
    blocks, warehouseStocks, warehouseCounterBar, warehouseCounterMid,
    transitInfo, usedBarcodes, transitInventories,
    activeDeliveries, lineStocks, pendingReturns
  ] = await Promise.all([
    getStats(),
    getDailyProduction(),
    getRecentSchedules(),
    // PERF: Select only needed columns for schedules (drop createdAt, id bloat)
    db.schedule.findMany({ 
      where: { date: { gte: cutoffDate30 } }, 
      select: { id: true, date: true, line: true, skuId: true, sh1: true, sh2: true, sh3: true, status: true },
      orderBy: { date: 'asc' } 
    }),
    db.sku.findMany({ orderBy: { code: 'asc' } }),
    db.supplier.findMany({ select: { id: true, code: true, name: true } }),
    db.bomComponent.findMany({ orderBy: [ { skuId: 'asc' }, { sortOrder: 'asc' } ] }),
    db.lineSkuMapping.findMany(),
    db.palletQtyConfig.findMany(),
    db.blockLayout.findMany({ include: { blockRows: true } }),
    // PERF: Select only needed warehouse columns
    db.warehouseInventory.findMany({ 
      where: { palletsAvailable: { gt: 0 } }, 
      select: { id: true, mid: true, barcode: true, materialName: true, supplierName: true, qtyPerPallet: true, palletsAvailable: true, dateIn: true },
      orderBy: { dateIn: 'asc' } 
    }),
    db.systemCounter.findUnique({ where: { id: "barcode_counter" } }).catch(() => null),
    db.systemCounter.findUnique({ where: { id: "mid_counter" } }).catch(() => null),
    transitService.getTransitInfo(),
    // PERF: Select only barcode field for usedBarcodes
    db.usedBarcode.findMany({ where: { usedAt: { gte: cutoffDate7 } }, select: { barcode: true } }),
    // PERF FIX: Added date cutoff! Was previously unbounded (ALL records)
    db.transitInventory.findMany({ 
      where: { createdAt: { gte: cutoffDate30 } },
      select: { id: true, materialName: true, barcode: true, mid: true, dateInGudang: true, dateInTransit: true, timeInTransit: true, palletsAvailable: true, pcs: true, supplier: true, blockId: true, blockRowId: true }
    }),
    // PERF: Select only needed delivery fields 
    db.delivery.findMany({ 
      where: { 
        OR: [
          { status: { in: ['preparing', 'delivering'] } },
          { createdAt: { gte: cutoffDate7 } }
        ]
      }, 
      include: { 
        items: { select: { id: true, deliveryId: true, materialName: true, requiredPallets: true, scannedPallets: true } }, 
        scans: { select: { id: true, deliveryId: true, deliveryItemId: true, barcode: true, qtyPallet: true, pcs: true, supplier: true, targetBlockRowId: true, scannedAt: true } } 
      } 
    }),
    db.lineStock.findMany(), // Active stock should be small
    db.pendingReturn.findMany({ where: { createdAt: { gte: cutoffDate7 } } })
  ]);

  // Transform boms to match what the frontend expects
  const bomMap: Record<string, any> = {};
  for (const comp of boms) {
    if (!bomMap[comp.skuId]) {
      bomMap[comp.skuId] = { skuId: comp.skuId, components: [] };
    }
    bomMap[comp.skuId].components.push(comp);
  }
  const bomData = Object.values(bomMap);

  return {
    stats,
    dailyProduction,
    recentSchedules,
    schedules,
    master: {
      sku: skus,
      supplier: suppliers,
      bom: bomData,
      lineSku: lineSkus,
      palletQty: palletQtys
    },
    transitLayout: blocks,
    warehouseStock: warehouseStocks,
    warehouseCounters: {
      barcodeCounter: warehouseCounterBar?.value || 0,
      midCounter: warehouseCounterMid?.value || 0
    },
    transitInfo,
    usedBarcodes,
    transitInventory: transitInventories,
    activeDeliveries,
    lineStock: lineStocks,
    pendingReturns
  };
}
