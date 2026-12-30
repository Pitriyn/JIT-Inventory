/* ===== Schedule Import Page (Step 1) ===== */
const ScheduleImportPage = (() => {
  let importedRows = [];
  let validationErrors = [];
  let selectedDate = new Date().toISOString().split('T')[0];

  function render() {
    if (window.location.hash !== '#/schedule') return;
    ChartWrapper.destroyAll();
    const container = document.getElementById('page-content');
    container.innerHTML = '';

    const page = document.createElement('div');
    page.className = 'page-enter pmc-schedule-page';

    TopbarComponent.render('/schedule');
    // ── Professional Schedule Header ──
const scheduleHeader = document.createElement('div');

scheduleHeader.className = 'pmc-schedule-header';

scheduleHeader.innerHTML = `
  <div>
    <div class="pmc-page-eyebrow">
      PRODUCTION PLANNING
    </div>

    <h1>
      Jadwal Produksi
    </h1>

    <p>
      Kelola target produksi berdasarkan tanggal, line, SKU, dan shift.
    </p>
  </div>

  <div class="pmc-schedule-status">
    <span class="pmc-status-dot"></span>
    SISTEM ONLINE
  </div>
`;

page.appendChild(scheduleHeader);

// ── Schedule Statistics ──
const scheduleStats = document.createElement('div');

scheduleStats.className = 'pmc-schedule-stats';

scheduleStats.innerHTML = `
  <div class="pmc-schedule-stat" style="--stat-color:#6c5ce7;">
    <span class="pmc-schedule-stat-icon"></span>
    <div class="pmc-schedule-stat-label">Total Jadwal</div>
    <div class="pmc-schedule-stat-value" id="schedule-stat-total">0</div>
  </div>

  <div class="pmc-schedule-stat" style="--stat-color:#0984e3;">
    <span class="pmc-schedule-stat-icon"></span>
    <div class="pmc-schedule-stat-label">Total Line</div>
    <div class="pmc-schedule-stat-value" id="schedule-stat-line">0</div>
  </div>

  <div class="pmc-schedule-stat" style="--stat-color:#00b894;">
    <span class="pmc-schedule-stat-icon"></span>
    <div class="pmc-schedule-stat-label">Total SKU</div>
    <div class="pmc-schedule-stat-value" id="schedule-stat-sku">0</div>
  </div>

  <div class="pmc-schedule-stat" style="--stat-color:#f59e0b;">
    <span class="pmc-schedule-stat-icon"></span>
    <div class="pmc-schedule-stat-label">Total Target</div>
    <div class="pmc-schedule-stat-value" id="schedule-stat-target">0</div>
  </div>
`;

page.appendChild(scheduleStats);

// ── Schedule Filter ──
const scheduleFilter = document.createElement('div');

scheduleFilter.className = 'pmc-schedule-filter';

scheduleFilter.innerHTML = `
  <div class="pmc-filter-group">
    <label for="schedule-filter-date">Tanggal</label>
    <input
      type="date"
      id="schedule-filter-date"
      value="${selectedDate}"
    >
  </div>

  <div class="pmc-filter-group">
    <label for="schedule-filter-line">Line</label>
    <select id="schedule-filter-line">
      <option value="">Semua Line</option>
      ${Array.from({ length: 25 }, (_, i) => {
        const line = String.fromCharCode(65 + i);
        return `<option value="${line}">Line ${line}</option>`;
      }).join('')}
    </select>
  </div>

  <div class="pmc-filter-group">
    <label for="schedule-filter-shift">Shift</label>
    <select id="schedule-filter-shift">
      <option value="">Semua Shift</option>
      <option value="SH1">Shift 1</option>
      <option value="SH2">Shift 2</option>
      <option value="SH3">Shift 3</option>
    </select>
  </div>

  <div class="pmc-filter-group">
    <label for="schedule-filter-sku">SKU</label>
    <input
      type="text"
      id="schedule-filter-sku"
      placeholder="Cari SKU..."
    >
  </div>

  <button
    type="button"
    id="schedule-filter-reset"
    class="btn btn-secondary pmc-filter-reset"
  >
    Reset
  </button>
`;

page.appendChild(scheduleFilter);

// ── Update Schedule Statistics ──
const updateScheduleStats = () => {
  const total = importedRows.length;

  const lines = new Set(
    importedRows
      .map(row => row.line)
      .filter(Boolean)
  );

  const skus = new Set(
    importedRows
      .map(row => row.skuId)
      .filter(Boolean)
  );

  const totalTarget = importedRows.reduce((sum, row) => {
    return sum
      + (Number(row.sh1) || 0)
      + (Number(row.sh2) || 0)
      + (Number(row.sh3) || 0);
  }, 0);

  const totalEl = document.getElementById('schedule-stat-total');
  const lineEl = document.getElementById('schedule-stat-line');
  const skuEl = document.getElementById('schedule-stat-sku');
  const targetEl = document.getElementById('schedule-stat-target');

  if (totalEl) totalEl.textContent = total;
  if (lineEl) lineEl.textContent = lines.size;
  if (skuEl) skuEl.textContent = skus.size;
  if (targetEl) {
    targetEl.textContent = PMCStore.formatNumber
      ? PMCStore.formatNumber(totalTarget)
      : totalTarget.toLocaleString('id-ID');
  }
};


    // ── Step indicator ──
    const stepBadge = document.createElement('div');
    stepBadge.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:20px;';
    stepBadge.innerHTML = `
      <span class="badge badge-accent" style="font-size:0.8rem;padding:4px 12px;">Step 1</span>
      <span style="color:var(--text-secondary);font-size:var(--fs-sm);">Upload jadwal produksi dan validasi data</span>
    `;
    page.appendChild(stepBadge);

    // ── Drag & Drop ──
    const dropSection = document.createElement('div');
    dropSection.className = 'section';
    dropSection.appendChild(DragDropComponent.create({
      onFile: (data, fileName) => processExcelData(data, fileName)
    }));

    // Template hint (like Kamus Opname)
    const templateHint = document.createElement('div');
    templateHint.style.cssText = 'margin-top:var(--sp-3); padding:var(--sp-3) var(--sp-4); background:rgba(99,102,241,0.08); border-radius:var(--radius-md); border:1px dashed rgba(99,102,241,0.3);';
    templateHint.innerHTML = `
      <div style="display:flex; align-items:flex-start; gap:var(--sp-3);">
        <span style="font-size:1.2rem;"></span>
        <div style="font-size:0.85rem; color:var(--text-secondary); line-height:1.6;">
          <strong style="color:var(--text-primary);">Format Kolom Excel:</strong><br>
          File Excel harus memiliki header kolom sebagai berikut (urutan bebas):<br>
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">TANGGAL</code> &nbsp;
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">LINE</code> &nbsp;
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">SKU</code> &nbsp;
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">SH1</code> &nbsp;
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">SH2</code> &nbsp;
          <code style="background:rgba(255,255,255,0.08); padding:2px 6px; border-radius:4px; font-size:0.8rem;">SH3</code>
          <br><button id="btn-download-schedule-template" class="btn btn-sm btn-secondary" style="margin-top:var(--sp-2); font-size:0.78rem; padding:4px 12px;">📄 Download Template Excel</button>
        </div>
      </div>
    `;
    dropSection.appendChild(templateHint);

    page.appendChild(dropSection);

    // ── Manual Input ──
    const divText = document.createElement('div');
    divText.className = 'divider-text';
    divText.textContent = 'Atau Input Manual';
    page.appendChild(divText);

    const manualRow = document.createElement('div');
    manualRow.className = 'import-manual-row';
    manualRow.innerHTML = `
      <div class="form-group">
        <label class="form-label">Tanggal</label>
        <input class="form-input" type="date" id="manual-date" value="${selectedDate}" />
      </div>
      <div class="form-group">
        <label class="form-label">Line</label>
        <select class="form-input" id="manual-line">
          ${Array.from({length: 25}, (_, i) => String.fromCharCode(65 + i)).map(l => `<option>${l}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">SKU</label>
        <select class="form-input" id="manual-sku">
          ${PMCStore.skuList.map(s => `<option value="${s.code}">${s.code} — ${s.name}</option>`).join('')}
        </select>
      </div>
    `;
    page.appendChild(manualRow);

    const shiftRow = document.createElement('div');
    shiftRow.className = 'import-manual-row';
    shiftRow.innerHTML = `
      <div class="form-group">
        <label class="form-label">Target SH1</label>
        <input class="form-input" type="number" id="manual-sh1" placeholder="0" />
      </div>
      <div class="form-group">
        <label class="form-label">Target SH2</label>
        <input class="form-input" type="number" id="manual-sh2" placeholder="0" />
      </div>
      <div class="form-group">
        <label class="form-label">Target SH3</label>
        <input class="form-input" type="number" id="manual-sh3" placeholder="0" />
      </div>
      <div class="form-group" style="display:flex;align-items:flex-end;">
        <button class="btn btn-secondary" id="manual-add-btn">+ Tambah</button>
      </div>
    `;
    page.appendChild(shiftRow);

    // ── Validation Alerts ──
    if (validationErrors.length > 0) {
      const valPanel = document.createElement('div');
      valPanel.className = 'validation-panel section';
      valPanel.innerHTML = `<div class="validation-panel-header">⚠️ Validation Alerts (${validationErrors.length})</div>`;
      validationErrors.forEach(err => {
        const alert = document.createElement('div');
        alert.className = `alert alert-${err.type}`;
        alert.innerHTML = `<span class="alert-icon">${err.type === 'error' ? '❌' : '⚠️'}</span><span>${err.message}</span>`;
        valPanel.appendChild(alert);
      });
      page.appendChild(valPanel);
    }

    // ── Current Schedule Data (Mapping Table) ──
    const existingSchedules = PMCStore.schedules.filter(s => {
      return true; // show all for now
    });

    if (existingSchedules.length > 0 || importedRows.length > 0) {
      const tableSection = document.createElement('div');
      tableSection.className = 'section';
      const tableHeader = document.createElement('div');
      tableHeader.className = 'section-header';
      tableHeader.innerHTML = `<h3 class="section-title">Mapping Table Preview</h3>`;
      tableSection.appendChild(tableHeader);

      const tableActions = document.createElement('div');
      tableActions.style.display = 'flex';
      tableActions.style.gap = '12px';
      tableActions.style.alignItems = 'center';
      tableActions.style.marginBottom = 'var(--sp-4)';
      
      const selectAllLabel = document.createElement('label');
      selectAllLabel.style.display = 'flex';
      selectAllLabel.style.alignItems = 'center';
      selectAllLabel.style.gap = '6px';
      selectAllLabel.style.cursor = 'pointer';
      selectAllLabel.style.fontWeight = '600';
      selectAllLabel.innerHTML = `<input type="checkbox" id="select-all-cb" /> Pilih Semua`;
      
      const bulkDeleteBtn = document.createElement('button');
      bulkDeleteBtn.className = 'btn btn-danger btn-sm';
      bulkDeleteBtn.id = 'bulk-delete-btn';
      bulkDeleteBtn.innerHTML = '🗑️ Hapus Terpilih';
      
      tableActions.appendChild(selectAllLabel);
      tableActions.appendChild(bulkDeleteBtn);
      
      tableSection.appendChild(tableActions);

      const displayData = importedRows.length > 0 ? importedRows : existingSchedules;

      tableSection.appendChild(DataTableComponent.create({
        columns: [
          { key: '_idx', label: '', width: '40px', align: 'center', render: (v, row, idx) => `<input type="checkbox" class="row-cb" data-idx="${idx}" />` },
          { key: 'date', label: 'Tanggal', render: v => PMCStore.formatDate(v) },
          { key: 'line', label: 'Line' },
          { key: 'skuId', label: 'SKU', render: (v) => {
            const sku = PMCStore.getSKU(v);
            return sku ? `${sku.code}` : `<span style="color:var(--danger)">${v} ⚠️</span>`;
          }},
          { key: 'sh1', label: 'SH1', align: 'right', editable: true, type: 'number' },
          { key: 'sh2', label: 'SH2', align: 'right', editable: true, type: 'number' },
          { key: 'sh3', label: 'SH3', align: 'right', editable: true, type: 'number' },
          { key: 'total', label: 'Total', align: 'right',
            render: (v, row) => `<strong>${PMCStore.formatNumber((row.sh1 || 0) + (row.sh2 || 0) + (row.sh3 || 0))}</strong>` },
        ],
        data: displayData,
        editable: true,
        onCellEdit: (rowIdx, field, value) => {
          if (importedRows.length > 0) {
            importedRows[rowIdx][field] = value;
          } else {
            PMCStore.updateScheduleCell(rowIdx, field, value);
          }
          render();
        },
        footer: displayData.length > 0 ? [
          { value: 'TOTAL', colspan: 4 },
          { value: PMCStore.formatNumber(displayData.reduce((s, r) => s + (r.sh1 || 0), 0)), align: 'right' },
          { value: PMCStore.formatNumber(displayData.reduce((s, r) => s + (r.sh2 || 0), 0)), align: 'right' },
          { value: PMCStore.formatNumber(displayData.reduce((s, r) => s + (r.sh3 || 0), 0)), align: 'right' },
          { value: PMCStore.formatNumber(displayData.reduce((s, r) => s + (r.sh1 || 0) + (r.sh2 || 0) + (r.sh3 || 0), 0)), align: 'right' },
        ] : undefined,
        actions: [
          {
            label: 'Hapus',
            icon: '🗑️',
            onClick: (row, rowIdx) => {
              if (confirm('Yakin ingin menghapus jadwal ini?')) {
                if (importedRows.length > 0) {
                  importedRows.splice(rowIdx, 1);
                } else if (row.id) {
                  PMCStore.deleteSchedule(row.id);
                } else {
                  PMCStore.deleteSchedule(rowIdx);
                }
                ToastComponent.show('Jadwal berhasil dihapus', 'success');
                render();
              }
            }
          }
        ]
      }));
      page.appendChild(tableSection);

      // Attach bulk action listeners after rendering
      setTimeout(() => {
        const selectAllCb = document.getElementById('select-all-cb');
        if (selectAllCb) {
          selectAllCb.addEventListener('change', (e) => {
            document.querySelectorAll('.row-cb').forEach(cb => cb.checked = e.target.checked);
          });
        }
        
        const bDelBtn = document.getElementById('bulk-delete-btn');
        if (bDelBtn) {
          bDelBtn.addEventListener('click', () => {
            const checked = Array.from(document.querySelectorAll('.row-cb:checked'));
            if (checked.length === 0) {
              ToastComponent.show('Pilih minimal 1 data', 'warning');
              return;
            }
            if (confirm(`Yakin ingin menghapus ${checked.length} data terpilih?`)) {
              if (importedRows.length > 0) {
                const indices = checked.map(cb => parseInt(cb.getAttribute('data-idx'))).sort((a,b) => b-a);
                indices.forEach(idx => importedRows.splice(idx, 1));
              } else {
                checked.forEach(cb => {
                   const idx = parseInt(cb.getAttribute('data-idx'));
                   const row = existingSchedules[idx];
                   if (row && row.id) PMCStore.deleteSchedule(row.id);
                   else PMCStore.deleteSchedule(idx);
                });
              }
              ToastComponent.show(`${checked.length} data dihapus`, 'success');
              render();
            }
          });
        }
      }, 50);
    }

    // ── Action Bar ──
    const actionBar = document.createElement('div');
    actionBar.className = 'action-bar';
    actionBar.innerHTML = `<div></div>`;
    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn btn-primary btn-lg';
    nextBtn.innerHTML = 'Simpan & Lanjut ke Step 2';
    nextBtn.addEventListener('click', async () => {
      if (importedRows.length > 0) {
        nextBtn.disabled = true;
        nextBtn.innerHTML = '⏳ Menyimpan...';
        const result = await PMCStore.addSchedules(importedRows);
        if (result.success) {
          importedRows = [];
          ToastComponent.show('✅ Data berhasil disimpan ke database!', 'success');
          window.location.hash = '/summary';
        } else {
          nextBtn.disabled = false;
          nextBtn.innerHTML = 'Simpan & Lanjut ke Step 2';
          ToastComponent.show('❌ Gagal menyimpan! Pastikan server backend aktif. ' + (result.error || ''), 'error');
        }
      } else {
        window.location.hash = '/summary';
      }
    });
    actionBar.appendChild(nextBtn);
    page.appendChild(actionBar);

    container.appendChild(page);

    // Event handlers
    setTimeout(() => {
      // Download template button
      const dlBtn = document.getElementById('btn-download-schedule-template');
      if (dlBtn) dlBtn.addEventListener('click', downloadScheduleTemplate);

      // Manual add handler
      const addBtn = document.getElementById('manual-add-btn');
      if (addBtn) {
        addBtn.addEventListener('click', () => {
          const date = document.getElementById('manual-date').value;
          const line = document.getElementById('manual-line').value;
          const skuId = document.getElementById('manual-sku').value;
          const sh1 = parseInt(document.getElementById('manual-sh1').value) || 0;
          const sh2 = parseInt(document.getElementById('manual-sh2').value) || 0;
          const sh3 = parseInt(document.getElementById('manual-sh3').value) || 0;
          if (!date || !skuId) { ToastComponent.show('Tanggal dan SKU wajib diisi', 'error'); return; }
          PMCStore.addSchedules([{ date, line, skuId, sh1, sh2, sh3, status: 'pending' }]);
          ToastComponent.show('Data berhasil ditambahkan', 'success');
          render();
        });
      }
    }, 50);
  }

  // Helper: find value from row by checking multiple header name patterns (case-insensitive, trimmed)
  function _getVal(row, ...patterns) {
    for (const key of Object.keys(row)) {
      const norm = key.trim().toLowerCase();
      for (const p of patterns) {
        if (norm === p.toLowerCase()) return row[key];
      }
    }
    return undefined;
  }

  // Helper: Parse Excel dates (serial numbers or strings)
  // IMPORTANT: Uses local date components to avoid UTC timezone shift
  function parseExcelDate(val) {
    if (!val) return null;
    if (val instanceof Date) {
      if (isNaN(val.getTime())) return null;
      // Use LOCAL date components, NOT toISOString() which converts to UTC
      // and can shift the date back 1 day in UTC+7 timezone
      const y = val.getFullYear();
      const m = String(val.getMonth() + 1).padStart(2, '0');
      const d = String(val.getDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }
    if (typeof val === 'number') {
      // Excel epoch is Jan 1, 1900.
      const excelEpoch = new Date(Date.UTC(1899, 11, 30)); 
      const parsedDate = new Date(excelEpoch.getTime() + val * 86400000);
      // Use UTC components since we computed in UTC
      const y = parsedDate.getUTCFullYear();
      const m = String(parsedDate.getUTCMonth() + 1).padStart(2, '0');
      const d = String(parsedDate.getUTCDate()).padStart(2, '0');
      return `${y}-${m}-${d}`;
    }
    if (typeof val === 'string') {
      const str = val.trim();
      // Try DD/MM/YYYY or DD-MM-YYYY
      const dmMatch = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
      if (dmMatch) {
        const [, d, m, y] = dmMatch;
        return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      }
      // Try YYYY-MM-DD
      const isoMatch = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
      if (isoMatch) {
        return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;
      }
      const parsed = new Date(str);
      if (!isNaN(parsed.getTime())) {
        const y = parsed.getFullYear();
        const m = String(parsed.getMonth() + 1).padStart(2, '0');
        const d = String(parsed.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
      }
    }
    return null;
  }

  function processExcelData(data) {
    validationErrors = [];
    importedRows = [];

    // Log detected headers for debugging
    if (data.length > 0) {
      const headers = Object.keys(data[0]);
      console.log('[Schedule Import] Detected Excel headers:', headers);
    }

    data.forEach((row, idx) => {
      const rawDate = _getVal(row, 'Tanggal', 'Date', 'date', 'DATE', 'TGL', 'TANGGAL');
      const parsedDate = parseExcelDate(rawDate);
      const date = parsedDate || selectedDate;
      
      const line = _getVal(row, 'Line', 'line', 'LINE') || 'A';
      const rawSku = _getVal(row, 'SKU', 'sku', 'Oracle Code', 'ORACLE CODE', 'Oracle_Code', 'Kode SKU', 'KODE SKU', 'Kode', 'KODE');
      const skuId = String(rawSku || '').trim();
      const sh1 = parseInt(_getVal(row, 'SH1', 'sh1', 'Target SH1', 'TARGET SH1', 'Shift 1', 'SHIFT 1', 'Shift1') || 0);
      const sh2 = parseInt(_getVal(row, 'SH2', 'sh2', 'Target SH2', 'TARGET SH2', 'Shift 2', 'SHIFT 2', 'Shift2') || 0);
      const sh3 = parseInt(_getVal(row, 'SH3', 'sh3', 'Target SH3', 'TARGET SH3', 'Shift 3', 'SHIFT 3', 'Shift3') || 0);

      // Validations
      if (!skuId) {
        validationErrors.push({ type: 'warning', message: `Row ${idx + 1}: Kolom SKU kosong` });
        return;
      }
      if (!PMCStore.getSKU(skuId)) {
        validationErrors.push({ type: 'error', message: `Row ${idx + 1}: SKU "${skuId}" tidak ditemukan di Master Data` });
      }
      if (sh1 === 0 && sh2 === 0 && sh3 === 0) {
        validationErrors.push({ type: 'warning', message: `Row ${idx + 1}: Semua target shift kosong` });
      }

      importedRows.push({ date: String(date), line, skuId, sh1, sh2, sh3, status: 'pending' });
    });

    render();
  }

  function downloadScheduleTemplate() {
    try {
      const today = new Date().toISOString().split('T')[0];
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
      // Get existing SKU codes for realistic sample data
      const skuSamples = (PMCStore.skuList || []).slice(0, 3);
      const sampleRows = [];

      if (skuSamples.length > 0) {
        skuSamples.forEach((sku, i) => {
          sampleRows.push({
            'TANGGAL': i === 0 ? today : tomorrow,
            'LINE': i % 2 === 0 ? 'A' : 'B',
            'SKU': sku.code,
            'SH1': 400 + (i * 50),
            'SH2': 350 + (i * 50),
            'SH3': 250 + (i * 50),
          });
        });
      } else {
        sampleRows.push(
          { 'TANGGAL': today, 'LINE': 'A', 'SKU': 'SKU001', 'SH1': 400, 'SH2': 350, 'SH3': 250 },
          { 'TANGGAL': today, 'LINE': 'B', 'SKU': 'SKU002', 'SH1': 300, 'SH2': 200, 'SH3': 150 },
          { 'TANGGAL': tomorrow, 'LINE': 'A', 'SKU': 'SKU003', 'SH1': 500, 'SH2': 450, 'SH3': 400 },
        );
      }

      const ws = XLSX.utils.json_to_sheet(sampleRows);
      ws['!cols'] = [
        { wch: 14 }, // TANGGAL
        { wch: 8 },  // LINE
        { wch: 16 }, // SKU
        { wch: 10 }, // SH1
        { wch: 10 }, // SH2
        { wch: 10 }, // SH3
      ];
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Schedule');
      XLSX.writeFile(wb, 'Template_Schedule_Import.xlsx');
      ToastComponent.show('Template Excel berhasil didownload.', 'success');
    } catch (err) {
      ToastComponent.show('Gagal generate template: ' + err.message, 'danger');
    }
  }

  return { render };
})();

window.ScheduleImportPage = ScheduleImportPage;
export default ScheduleImportPage;
