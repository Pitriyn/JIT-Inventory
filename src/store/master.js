/* ===== PMC Store - Master ===== */
import './core.js';
((PMCStore) => {
  // Use direct PMCStore access to avoid destructuring closure bugs during modular load
  const API_BASE = PMCStore.API_BASE;
  const safeFetch = PMCStore.safeFetch;
  const emit = PMCStore.emit;
  // ── Master SKU Data ──
  

  // ── Supplier Data ──
  

  function addSupplier(sup) {
    const { id, ...dbSup } = sup;
    PMCStore.safeFetch(`${PMCStore.API_BASE}/master/supplier`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dbSup)
    })
    .then(res => {
      if(!res.ok) throw new Error("Gagal menyimpan Supplier. Pastikan Kode tidak duplikat.");
      return PMCStore.loadMasterDataFromAPI();
    })
    .catch(err => {
      console.error('Error adding supplier', err);
      alert(err.message);
    });
  }

  function updateSupplier(id, data) {
    PMCStore.safeFetch(`${PMCStore.API_BASE}/master/supplier/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data)
    })
    .then(res => { if(!res.ok) throw new Error('Gagal update supplier'); return PMCStore.loadMasterDataFromAPI(); })
    .catch(err => { console.error('Error updating supplier', err); alert(err.message); });
  }

  function deleteSupplier(id) {
    PMCStore.safeFetch(`${PMCStore.API_BASE}/master/supplier/${id}`, { method: 'DELETE' })
    .then(res => { if(!res.ok) throw new Error('Gagal menghapus supplier'); return PMCStore.loadMasterDataFromAPI(); })
    .catch(err => { console.error('Error deleting supplier', err); alert(err.message); });
  }

  // ── BOM Data ──
  

  // ── Pallet Qty Data (material name → qty per pallet) ──
  

  // ── Line per SKU Mapping ──
  

  // ── Schedules (imported data) ──
  // Helper: generate ISO date string offset from today
  function _demoDate(offset) {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return d.toISOString().split('T')[0];
  }
  const _today = _demoDate(0);
  const _yesterday = _demoDate(-1);
  const _tomorrow = _demoDate(1);

  // Schedules loaded from backend API (starts empty, populated by loadSchedulesFromAPI)
  
  

  // Fallback demo data used when backend has no PMCStore.schedules yet
  const _demoSchedules = [
    { date: _yesterday, line: 'A', skuId: 'SKU001', sh1: 400, sh2: 350, sh3: 250, status: 'converted' },
    { date: _yesterday, line: 'A', skuId: 'SKU002', sh1: 200, sh2: 300, sh3: 200, status: 'converted' },
    { date: _yesterday, line: 'B', skuId: 'SKU001', sh1: 150, sh2: 200, sh3: 150, status: 'converted' },
    { date: _yesterday, line: 'B', skuId: 'SKU003', sh1: 300, sh2: 200, sh3: 250, status: 'converted' },
    { date: _today, line: 'A', skuId: 'SKU004', sh1: 350, sh2: 400, sh3: 300, status: 'pending' },
    { date: _today, line: 'A', skuId: 'SKU005', sh1: 250, sh2: 200, sh3: 180, status: 'pending' },
    { date: _today, line: 'B', skuId: 'SKU006', sh1: 500, sh2: 450, sh3: 400, status: 'pending' },
    { date: _tomorrow, line: 'A', skuId: 'SKU001', sh1: 600, sh2: 550, sh3: 500, status: 'pending' },
    { date: _tomorrow, line: 'B', skuId: 'SKU002', sh1: 300, sh2: 350, sh3: 250, status: 'pending' },
  ];

  // In-flight request deduplication map
  const _inflightMaster = {};

  // Master Data API Loader
  async function loadMasterDataFromAPI() {
    if (_inflightMaster.master) return _inflightMaster.master;
    _inflightMaster.master = (async () => {
    try {
      const endpoints = [
        PMCStore.safeFetch(`${PMCStore.API_BASE}/master/sku`),
        PMCStore.safeFetch(`${PMCStore.API_BASE}/master/supplier`),
        PMCStore.safeFetch(`${PMCStore.API_BASE}/master/bom`),
        PMCStore.safeFetch(`${PMCStore.API_BASE}/master/line-sku`),
        PMCStore.safeFetch(`${PMCStore.API_BASE}/master/pallet-qty`)
      ];

      const [skuRes, supRes, bomRes, lineRes, palRes] = await Promise.all(endpoints.map(p => p.catch(() => null)));

      if (skuRes && skuRes.ok) {
        const data = await skuRes.json();
        PMCStore.skuList = data || [];
        PMCStore.emit('skuChanged');
      }

      if (supRes && supRes.ok) {
        const data = await supRes.json();
        PMCStore.supplierList = data || [];
        PMCStore.emit('supplierChanged');
      }

      if (bomRes && bomRes.ok) {
        const rawBom = await bomRes.json();
        // API returns flat rows, group by skuId into { skuId, components: [...] }
        const grouped = {};
        (rawBom || []).forEach(row => {
          const sid = row.skuId || row.sku_id;
          if (!grouped[sid]) grouped[sid] = { skuId: sid, components: [] };
          grouped[sid].components.push({
            id: row.id,
            name: row.materialName || row.name,
            oracleCode: row.oracleCode || row.oracle_code || '',
            coefficient: parseFloat(row.coefficient) || 0,
            uom: row.uom,
            rounding: row.rounding || 'ceiling',
            line: row.line || null,
          });
        });
        PMCStore.bomData = Object.values(grouped);
        PMCStore.emit('bomChanged');
      }

      if (lineRes && lineRes.ok) {
        const data = await lineRes.json();
        PMCStore.linePerSku = data || [];
        PMCStore.emit('linePerSkuChanged');
      }

      if (palRes && palRes.ok) {
        const data = await palRes.json();
        if (data && Array.isArray(data)) {
           const map = {};
           data.forEach(p => { map[p.materialName] = p.qtyPerPallet; });
           PMCStore.palletQtyMap = map;
        }
        PMCStore.emit('palletQtyChanged');
      }

      console.log('✅ Master data loaded from database.');
    } catch (err) {
      console.warn('⚠️ Error loading master data:', err);
    }
    // Load warehouse stock and transit layout in PARALLEL (not serial)
    try {
      await Promise.all([
        PMCStore.loadWarehouseStockFromAPI(),
        PMCStore.loadTransitLayoutFromAPI()
      ]);
    } finally {
      delete _inflightMaster.master;
    }
    })();
    return _inflightMaster.master;
  }

  async function loadTransitLayoutFromAPI() {
    try {
      const res = await PMCStore.safeFetch(`${PMCStore.API_BASE}/master/block-layout`);
      if (res.ok) {
        const layout = await res.json();
        if (layout && layout.length > 0) {
          PMCStore.blockLayout = layout.map(b => ({
            id: b.id,
            blockCode: b.blockCode,
            skuCategories: b.skuCategories || [],
            rows: (b.rows || []).map(r => ({
              id: r.id,
              rowNumber: r.rowNumber,
              maxPallets: r.maxPallets,
              material: r.materialName || '',
              assignedLines: r.assignedLines || [],
              lines: r.assignedLines || [],
              isFlexible: r.isFlexible || false
            }))
          }));
          PMCStore.emit('layoutChanged');
        }
      }
    } catch (err) {
      console.warn('Error loading transit layout:', err);
    }
    // Load all dependent data in PARALLEL (was 6 sequential awaits = 6x latency)
    await Promise.all([
      PMCStore.loadTransitInfoFromAPI(),
      PMCStore.loadActiveDeliveriesFromAPI(),
      PMCStore.loadTransitOutboundPendingFromAPI(),
      PMCStore.loadLineStockFromAPI(),
      PMCStore.loadLineBarcodesFromAPI(),
      PMCStore.loadPendingReturnsFromAPI()
    ]);
  }


  // Load Warehouse (WMS) Stock from backend
  async function loadWarehouseStockFromAPI() {
    try {
      const res = await PMCStore.safeFetch(`${PMCStore.API_BASE}/warehouse/stock`);
      if (res.ok) {
        const data = await res.json();
        // Map backend to frontend expectations
        PMCStore.warehouseInventory = data.map(item => ({
          ...item,
          material: item.materialName,
          supplier: item.supplierName,
          barcodeStart: item.barcode,
          barcodeEnd: item.barcode,
        }));
        PMCStore.emit('warehouseStockChanged');
        console.log('✅ Warehouse stock loaded from database.');
      }
      // Also sync counters
      await PMCStore.loadWarehouseCountersFromAPI();
    } catch (err) {
      console.warn('⚠️ Error loading warehouse stock:', err);
    }
  }

  async function loadWarehouseCountersFromAPI() {
    try {
      const res = await PMCStore.safeFetch(`${PMCStore.API_BASE}/warehouse/counters`);
      if (res.ok) {
        const data = await res.json();
        PMCStore._barcodeCounter = data.barcodeCounter || 0;
        PMCStore._midCounter = data.midCounter || 0;
        console.log(`✅ System counters synced: Barcode=${PMCStore._barcodeCounter}, MID=${PMCStore._midCounter}`);
      }
    } catch (err) {
      console.warn('⚠️ Error syncing warehouse counters:', err);
    }
  }

  async function loadSchedulesFromAPI() {
    if (_inflightMaster.schedules) return _inflightMaster.schedules;
    _inflightMaster.schedules = (async () => {
    try {
      const res = await PMCStore.safeFetch(`${PMCStore.API_BASE}/schedule`);
      if (!res.ok) throw new Error('Failed to fetch PMCStore.schedules');
      const data = await res.json();
      if (data && data.length > 0) {
        // Map backend fields: sku_id -> skuId
        PMCStore.schedules = data.map(s => {
          let dateStr = s.date;
          if (dateStr && typeof dateStr !== 'string') {
            // Handle Date object
            const d = new Date(dateStr);
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            dateStr = `${y}-${m}-${day}`;
          } else if (dateStr && dateStr.includes('T')) {
            dateStr = dateStr.split('T')[0];
          }
          
          return {
            id: s.id,
            date: dateStr,
            line: s.line,
            skuId: s.skuId || s.sku_id || s.skuCode || s.skuid,
            sh1: s.sh1 || 0,
            sh2: s.sh2 || 0,
            sh3: s.sh3 || 0,
            status: s.status || 'pending'
          };
        });
      } else {
        // No data in DB yet, fallback to empty
        PMCStore.schedules = [];
      }
      PMCStore._schedulesLoaded = true;
      PMCStore.emit('scheduleChanged');
      console.log(`✅ Schedules loaded from API: ${PMCStore.schedules.length} records`);
    } catch (err) {
      console.warn('⚠️ Could not load PMCStore.schedules from API', err.message);
      PMCStore._schedulesLoaded = true;
      PMCStore.emit('scheduleChanged');
    } finally {
      delete _inflightMaster.schedules;
    }
    })();
    return _inflightMaster.schedules;
  }

  // ── LocalStorage Cache Key ──
  const LS_INIT_KEY = 'pmc_dashboard_init_cache';
  const LS_INIT_TS_KEY = 'pmc_dashboard_init_ts';

  function _hydrateStoreFromInitData(data) {
    // 1. Schedules
    if (data.schedules && data.schedules.length > 0) {
      PMCStore.schedules = data.schedules.map(s => {
        let dateStr = s.date;
        if (dateStr && typeof dateStr !== 'string') {
          const d = new Date(dateStr);
          dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        } else if (dateStr && dateStr.includes('T')) {
          dateStr = dateStr.split('T')[0];
        }
        return {
          id: s.id, date: dateStr, line: s.line,
          skuId: s.skuId || s.sku_id || s.skuCode || s.skuid,
          sh1: s.sh1 || 0, sh2: s.sh2 || 0, sh3: s.sh3 || 0,
          status: s.status || 'pending'
        };
      });
    } else {
      PMCStore.schedules = [];
    }
    PMCStore._schedulesLoaded = true;
    
    // 2. Master Data
    if (data.master) {
      PMCStore.skuList = data.master.sku || [];
      PMCStore.supplierList = data.master.supplier || [];
      PMCStore.bomData = (data.master.bom || []).map(bomGroup => ({
        skuId: bomGroup.skuId,
        components: bomGroup.components.map(c => ({
          id: c.id, name: c.materialName || c.name, oracleCode: c.oracleCode || '',
          coefficient: parseFloat(c.coefficient) || 0, uom: c.uom,
          rounding: c.rounding || 'ceiling', line: c.line || null,
        }))
      }));
      PMCStore.linePerSku = data.master.lineSku || [];
      const pMap = {};
      (data.master.palletQty || []).forEach(p => { pMap[p.materialName] = p.qty; });
      PMCStore.palletQtyMap = pMap;
    }
    
    // 3. Layout & Warehouse
    PMCStore.blockLayout = (data.transitLayout || []).map(b => {
      let parsedSkuCats = b.skuCategories || [];
      if (typeof parsedSkuCats === 'string') {
        try { parsedSkuCats = JSON.parse(parsedSkuCats); } catch(e) { parsedSkuCats = []; }
      }
      if (!Array.isArray(parsedSkuCats)) parsedSkuCats = [];
      
      return {
      id: b.id, blockCode: b.blockCode, skuCategories: parsedSkuCats,
      rows: (b.blockRows || b.rows || []).map(r => {
        let parsedLines = [];
        if (typeof r.assignedLines === 'string') {
           try { parsedLines = JSON.parse(r.assignedLines); } catch(e) { parsedLines = [r.assignedLines]; }
        } else if (Array.isArray(r.assignedLines)) {
           parsedLines = r.assignedLines;
        }
        return {
          id: r.id, rowNumber: r.rowNumber, maxPallets: r.maxPallets,
          material: r.materialName || '', assignedLines: parsedLines,
          lines: parsedLines, isFlexible: r.isFlexible || false
        };
      })
      };
    });
    PMCStore.warehouseInventory = (data.warehouseStock || []).map(item => ({
      ...item, material: item.materialName, supplier: item.supplierName,
      barcodeStart: item.barcode, barcodeEnd: item.barcode,
    }));
    if (data.warehouseCounters) {
       PMCStore._barcodeCounter = data.warehouseCounters.barcodeCounter || 0;
       PMCStore._midCounter = data.warehouseCounters.midCounter || 0;
    }
    
    // 4. Transit Info
    if (data.transitInfo) {
      PMCStore.transitInfoCache = data.transitInfo;
      PMCStore.transitStock = {};
      if (data.transitInfo.blocks) {
         data.transitInfo.blocks.forEach(b => {
           PMCStore.transitStock[b.id] = {};
           b.rows.forEach(r => {
             PMCStore.transitStock[b.id][r.id] = { material: r.material, qty: r.qty, pcs: r.pcs || (r.qty * (PMCStore.getPalletQty(r.material) || 1)) };
           });
         });
      }
    }
    
    // usedBarcodes
    (data.usedBarcodes || []).forEach(b => PMCStore.usedBarcodes.add(b.barcode));
    
    // transitInventory
    PMCStore.transitInventory = (data.transitInventory || []).map(d => ({
      ...d, material: d.materialName, rowId: d.blockRowId
    }));
    
    // 5. Deliveries & Others
    PMCStore.activeDeliveries = (data.activeDeliveries || []).map(d => ({
      ...d,
      items: (d.items || []).map(i => ({ ...i, material: i.materialName }))
    }));
    PMCStore.lineStock = data.lineStock || [];
    PMCStore.pendingReturns = data.pendingReturns || [];
    
    // Emit events
    ['scheduleChanged', 'skuChanged', 'supplierChanged', 'bomChanged', 'linePerSkuChanged', 'palletQtyChanged', 'layoutChanged', 'warehouseStockChanged', 'transitChanged', 'activeDeliveryChanged', 'lineStockChanged'].forEach(e => PMCStore.emit(e));

    return { stats: data.stats, daily: data.dailyProduction, recent: data.recentSchedules };
  }

  async function _fetchAndCacheInitData() {
    try {
      const t0 = performance.now();
      const res = await PMCStore.safeFetch(`${PMCStore.API_BASE}/dashboard/init`);
      if (!res.ok) throw new Error('Failed to load init data');
      const data = await res.json();
      console.log(`🌐 API /dashboard/init fetched in ${Math.round(performance.now() - t0)}ms`);
      
      // Save to localStorage for instant next load
      try {
        localStorage.setItem(LS_INIT_KEY, JSON.stringify(data));
        localStorage.setItem(LS_INIT_TS_KEY, String(Date.now()));
      } catch (e) {
        // localStorage full — clear and skip
        try { localStorage.removeItem(LS_INIT_KEY); } catch(_) {}
      }
      
      return _hydrateStoreFromInitData(data);
    } catch (err) {
      console.error('Error in _fetchAndCacheInitData:', err);
      throw err;
    } finally {
      delete _inflightMaster.init;
    }
  }

  async function loadDashboardInitFromAPI(skipBackgroundRefresh = false) {
    if (_inflightMaster.init) return _inflightMaster.init;

    // ═══════════════════════════════════════════════════════════════
    // STALE-WHILE-REVALIDATE (SWR):
    // Serve cached data INSTANTLY (<100ms) from localStorage,
    // then refresh from API in background.
    // First load = slow (API). All subsequent loads = INSTANT.
    // ═══════════════════════════════════════════════════════════════
    try {
      const cachedJson = localStorage.getItem(LS_INIT_KEY);
      const cachedTs = parseInt(localStorage.getItem(LS_INIT_TS_KEY) || '0');
      const cacheAge = Date.now() - cachedTs;
      
      if (cachedJson && cacheAge < 600_000) { // Cache valid 10 menit
        const t0 = performance.now();
        const cachedData = JSON.parse(cachedJson);
        const result = _hydrateStoreFromInitData(cachedData);
        console.log(`⚡ Dashboard INSTANT from cache in ${Math.round(performance.now() - t0)}ms (age: ${Math.round(cacheAge/1000)}s)`);
        
        // Background refresh — silent, non-blocking
        if (!skipBackgroundRefresh) {
          setTimeout(() => {
            _fetchAndCacheInitData().then(() => {
              console.log('🔄 Background refresh complete');
              if (window.location.hash.startsWith('#/dashboard') || window.location.hash === '' || window.location.hash === '#/') {
                PMCStore.emit('data_sync_required', { source: 'background_refresh' });
              }
            }).catch(err => console.warn('Background refresh failed:', err.message));
          }, 500);
        }
        
        return result;
      }
    } catch (e) {
      console.warn('Cache read failed, falling back to API:', e.message);
    }
    
    // No cache or expired — fetch from API directly
    _inflightMaster.init = _fetchAndCacheInitData();
    return _inflightMaster.init;
  }

// Auto-Exports
  PMCStore.addSupplier = addSupplier;
  PMCStore.updateSupplier = updateSupplier;
  PMCStore.deleteSupplier = deleteSupplier;
  PMCStore.loadMasterDataFromAPI = loadMasterDataFromAPI;
  PMCStore.loadTransitLayoutFromAPI = loadTransitLayoutFromAPI;
  PMCStore.loadWarehouseStockFromAPI = loadWarehouseStockFromAPI;
  PMCStore.loadWarehouseCountersFromAPI = loadWarehouseCountersFromAPI;
  PMCStore.loadSchedulesFromAPI = loadSchedulesFromAPI;
  PMCStore.loadDashboardInitFromAPI = loadDashboardInitFromAPI;
})(window.PMCStore);