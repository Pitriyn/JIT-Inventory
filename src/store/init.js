/* ===== PMC Global Store - Auto Init ===== */
import './core.js';
import './master.js';
import './inventory.js';
import './production.js';
import './delivery.js';
import './audit.js';

const PMCStore = window.PMCStore;

// loadMasterDataFromAPI internally loads:
//   → warehouse stock, transit layout
//   → transit info (info + used-barcodes + inventory), active deliveries,
//     outbound pending, line stock, line barcodes, pending returns
// So we only need to fire it + schedules + a few independent loaders.
PMCStore.loadMasterDataFromAPI();
PMCStore.loadSchedulesFromAPI();

// These are NOT part of the master chain, so load independently
if (PMCStore.loadStockMutationsFromAPI) PMCStore.loadStockMutationsFromAPI();
if (PMCStore.loadMaterialRecehFromAPI) PMCStore.loadMaterialRecehFromAPI();