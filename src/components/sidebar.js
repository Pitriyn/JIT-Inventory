/* ===== Sidebar Component (tema merah-putih, grup mengikuti alur PMC) ===== */
const SidebarComponent = (() => {
  // Ikon garis (SVG) — menggantikan emoji
  const P = {
    dash: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',
    box: '<path d="M12 3l9 5v8l-9 5-9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    bld: '<path d="M4 21V5l8-2v18M12 9h8v12M7 9h2M7 13h2M7 17h2"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 12h.01M12 12h.01M15 12h.01M9 16h.01M12 16h.01M15 16h.01"/>',
    chart: '<path d="M4 20h16M7 16v-5M12 16V6M17 16v-8"/>',
    wh: '<path d="M3 21V9l9-6 9 6v12M8 21v-7h8v7"/>',
    truck: '<path d="M2 6h11v10H2zM13 10h5l3 3v3h-8M6 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z"/>',
    fac: '<path d="M3 21V10l6 4v-4l6 4V6h3v15zM8 17h.01M12 17h.01M16 17h.01"/>',
    clip: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12l1.5 1.5L14 10M9 17h6"/>',
    doc: '<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 17v-3M13 17v-5M16 17v-2"/>',
    tv: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    down: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
    up: '<path d="M12 16V4M7 9l5-5 5 5M5 20h14"/>',
    swap: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
    alert: '<path d="M12 3l9 17H3zM12 9v5M12 17h.01"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>',
    print: '<path d="M7 9V3h10v6M7 17H4v-6h16v6h-3M7 14h10v7H7z"/>',
    book: '<path d="M5 4h10a3 3 0 013 3v13H8a3 3 0 01-3-3zM5 17a3 3 0 013-3h10"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
    out: '<path d="M15 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4M10 16l-4-4 4-4M6 12h10"/>'
  };
  const ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${P[k] || P.box}</svg>`;

  // Format item: [id, ikon, teks, route]  (id tetap sama agar Auth.hasAccess tidak berubah)
  const NAV_ITEMS = [
    { group: 'Monitoring', items: [
      ['dashboard', 'dash', 'Pusat Kendali JIT', '#/dashboard'],
      ['summary', 'chart', 'Shift Summary', '#/summary'],
      ['transit-info', 'chart', 'Info Distribusi', '#/transit/info'],
      ['tv-inbound', 'tv', 'TV Dashboard', '#/tv/inbound'],
    ]},
    { group: 'Perencanaan PPIC', items: [
      ['schedule', 'cal', 'Schedule Import', '#/schedule'],
      ['master-sku', 'box', 'Master SKU', '#/master/sku'],
      ['master-bom', 'list', 'Master BOM', '#/master/bom'],
      ['master-supplier', 'bld', 'Master Supplier', '#/master/supplier'],
    ]},
    { group: 'PMC · BOM + JIT', items: [
      ['materials', 'calc', 'Material Calc', '#/materials'],
      ['distribution', 'truck', 'SPB Harian', '#/distribution'],
      ['distribution-hourly', 'clock', 'Distribusi / Jam', '#/distribution/hourly'],
      ['manual-spb', 'list', 'SPB Manual', '#/transit/manual-spb'],
    ]},
    { group: 'Warehouse', items: [
      ['warehouse-stock', 'wh', 'Stok Utama/WMS', '#/warehouse/stock'],
      ['warehouse-delivery', 'truck', 'Req. Pengiriman', '#/warehouse/delivery'],
      ['warehouse-outbound', 'up', 'Outbound Gudang', '#/warehouse/outbound'],
    ]},
    { group: 'Transit', items: [
      ['stock', 'list', 'Cek Stok Awal', '#/stock'],
      ['transit-inbound', 'down', 'Penerimaan', '#/transit/inbound'],
      ['transit-verify-reject', 'trash', 'Verifikasi Rijek', '#/transit/verify-reject'],
      ['transit-outbound', 'up', 'Pengeluaran', '#/transit/outbound'],
      ['transit-stock-on-hand', 'box', 'Stock On Hand', '#/transit/stock-on-hand'],
      ['transit-mutation', 'doc', 'Mutasi Stok', '#/transit/mutation'],
      ['transit-relocation', 'swap', 'Relokasi Internal', '#/transit/relocation'],
      ['transit-opname', 'clip', 'Opname Blok Transit', '#/transit/opname'],
      ['transit-master-receh', 'book', 'Master Receh', '#/transit/master-receh'],
    ]},
    { group: 'Produksi', items: [
      ['prod-inbound', 'down', 'Line Inbound', '#/produksi/inbound'],
      ['prod-outbound', 'up', 'Line Outbound', '#/produksi/outbound'],
      ['prod-reject', 'trash', 'Reject Out', '#/produksi/reject'],
      ['prod-onhand', 'box', 'Line On Hand', '#/produksi/onhand'],
      ['prod-bpp', 'fac', 'BPP (Hasil Produksi)', '#/produksi/bpp'],
      ['prod-mutation', 'doc', 'Mutasi Stok Produksi', '#/produksi/mutation'],
      ['prod-opname', 'clip', 'Opname Line', '#/produksi/opname'],
      ['prod-3in1', 'swap', '3F2 Produksi', '#/external/onhand-3f2'],
      ['pack-3in1', 'swap', '3P2 Packing', '#/external/onhand-3p2'],
    ]},
    { group: 'Kontrol & Laporan', items: [
      ['opname-recap', 'chart', 'Hasil Rekap Opname', '#/opname-recap'],
      ['transit-anomaly', 'alert', 'Laporan Anomali', '#/transit/anomaly'],
      ['audit-log', 'search', 'Log Aktivitas', '#/audit'],
    ]},
    { group: 'Pengaturan & Master', items: [
      ['master-block', 'map', 'Master Blok', '#/master/block'],
      ['master-line-sku', 'link', 'Line per SKU', '#/master/line-sku'],
      ['master-kamus-opname', 'book', 'Kamus Opname', '#/master/kamus-opname'],
      ['print-barcode', 'print', 'Cetak Barcode', '#/print-barcode'],
    ]},
  ];

  // Gaya sidebar disuntik langsung dari sini, jadi tidak bergantung pada urutan/penautan file CSS
  const STYLE = `
#sidebar{background:#a91b1b!important;border-right:none!important}
#sidebar .sidebar-logo{background:transparent!important;border-bottom:1px solid rgba(255,255,255,.22)!important}
#sidebar .sidebar-logo-icon{background:#fff!important;color:#b91c1c!important;box-shadow:none!important;font-size:.72rem!important;letter-spacing:0!important}
#sidebar .logo-title{color:#fff!important}
#sidebar .logo-subtitle{color:rgba(255,255,255,.78)!important}
#sidebar .santos-brand{padding:12px 16px 8px;text-align:center}
#sidebar .santos-brand img{width:72px;height:auto;display:block;margin:0 auto 8px;background:#fff;border-radius:12px;padding:8px}
#sidebar .santos-brand-name{color:#fff;font-size:12px;font-weight:700;letter-spacing:.02em}
#sidebar.collapsed .santos-brand{display:none}
#sidebar .nav-section-label{color:rgba(255,255,255,.65)!important;text-transform:none!important;letter-spacing:0!important;font-size:12px!important;font-weight:600!important;border-top:1px solid rgba(255,255,255,.16)!important;margin-top:12px!important;padding-top:12px!important}
#sidebar .sidebar-nav .nav-section-label:first-child{border-top:0!important;margin-top:0!important;padding-top:8px!important}
#sidebar .nav-item{color:rgba(255,255,255,.9)!important}
#sidebar .nav-item:hover{background:rgba(255,255,255,.16)!important;color:#fff!important}
#sidebar .nav-item.active{background:#fff!important;color:#b91c1c!important;font-weight:600!important}
#sidebar .nav-item.active::before{display:none!important}
#sidebar .nav-item-icon svg{width:18px;height:18px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#sidebar .sidebar-footer{border-top:1px solid rgba(255,255,255,.22)!important;display:flex;flex-direction:column;gap:4px}
#sidebar .sidebar-collapse-btn{color:rgba(255,255,255,.9)!important}
#sidebar .sidebar-collapse-btn:hover{background:rgba(255,255,255,.16)!important;color:#fff!important}`;

  function ensureStyle() {
    if (document.getElementById('pmc-sidebar-style')) return;
    const st = document.createElement('style');
    st.id = 'pmc-sidebar-style';
    st.textContent = STYLE;
    document.head.appendChild(st);
  }

  let collapsed = false;

  function render() {
    ensureStyle();
    const sidebar = document.getElementById('sidebar');
    const existingNav = sidebar.querySelector('.sidebar-nav');
    const savedScrollTop = existingNav ? existingNav.scrollTop : 0;
    sidebar.innerHTML = '';

    // Logo PMC
    const logo = document.createElement('div');
    logo.className = 'sidebar-logo';
    logo.innerHTML = `
      <div class="sidebar-logo-icon">PMC</div>
      <div class="sidebar-logo-text">
        <span class="logo-title">PMC</span>
        <span class="logo-subtitle">Inventory System</span>
      </div>`;
    sidebar.appendChild(logo);

    // Logo perusahaan (warna diatur lewat CSS .santos-brand)
    const brand = document.createElement('div');
    brand.className = 'santos-brand';
    brand.innerHTML = `
      <img src="santos-logo.png" alt="PT. Santos Jaya Abadi" onerror="this.style.display='none'" />
      <div class="santos-brand-name">PT. SANTOS JAYA ABADI</div>`;
    sidebar.appendChild(brand);

    // Menu
    const nav = document.createElement('nav');
    nav.className = 'sidebar-nav';
    const hash = window.location.hash || '#/';

    NAV_ITEMS.forEach(cat => {
      const allowed = cat.items.filter(([id]) =>
        window.Auth && window.Auth.isLoggedIn() ? window.Auth.hasAccess(id) : true
      );
      if (allowed.length === 0) return;

      const label = document.createElement('div');
      label.className = 'nav-section-label';
      label.textContent = cat.group;
      nav.appendChild(label);

      allowed.forEach(([id, icon, text, route]) => {
        const a = document.createElement('a');
        a.className = 'nav-item' + (hash === route ? ' active' : '');
        a.href = route;
        a.innerHTML = `<span class="nav-item-icon">${ic(icon)}</span><span class="nav-item-text">${text}</span>`;
        a.addEventListener('click', (e) => {
          e.preventDefault();
          window.location.hash = route.replace('#', '');
          closeMobile();
        });
        nav.appendChild(a);
      });
    });
    sidebar.appendChild(nav);
    requestAnimationFrame(() => { nav.scrollTop = savedScrollTop; });

    // Footer
    const footer = document.createElement('div');
    footer.className = 'sidebar-footer';

    const collapseBtn = document.createElement('button');
    collapseBtn.className = 'sidebar-collapse-btn';
    collapseBtn.innerHTML = `<span>${collapsed ? '▶' : '◀'}</span><span class="nav-item-text">${collapsed ? '' : 'Kecilkan'}</span>`;
    collapseBtn.addEventListener('click', toggleCollapse);
    footer.appendChild(collapseBtn);
    sidebar.appendChild(footer);

    sidebar.classList.toggle('collapsed', collapsed);
  }

  function toggleCollapse() { collapsed = !collapsed; render(); }

  function closeMobile() {
    document.getElementById('sidebar').classList.remove('mobile-open');
    const overlay = document.querySelector('.sidebar-overlay');
    if (overlay) overlay.classList.remove('visible');
  }

  function openMobile() {
    document.getElementById('sidebar').classList.add('mobile-open');
    let overlay = document.querySelector('.sidebar-overlay');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'sidebar-overlay';
      document.getElementById('app').appendChild(overlay);
      overlay.addEventListener('click', closeMobile);
    }
    overlay.classList.add('visible');
    overlay.style.display = 'block';
  }

  // Hanya ganti kelas aktif, tanpa membangun ulang sidebar
  function updateActiveState() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return render();
    const items = sidebar.querySelectorAll('.nav-item');
    if (items.length === 0) return render();
    const hash = window.location.hash || '#/';
    items.forEach(a => a.classList.toggle('active', a.getAttribute('href') === hash));
  }

  return { render, updateActiveState, openMobile, closeMobile };
})();

window.SidebarComponent = SidebarComponent;
export default SidebarComponent;