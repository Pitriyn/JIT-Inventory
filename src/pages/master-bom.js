/* ===== Master BOM Page ===== */



/* ──────────────────────────────────────────────────────────────

   DATA PILIHAN KOMPONEN + KODE ORACLE + LINE A-Y

   - Jangan ubah urutan item yang sudah ada (kode dibuat dari urutan).

   - Komponen baru: TAMBAHKAN di paling bawah array masing-masing.

   - Kalau punya kode Oracle asli, isi di KODE_OVERRIDE, contoh:

       'GULA': 'ORC-10025'

   ────────────────────────────────────────────────────────────── */
const KOMPONEN_BAG = [
  'BAG SPECIAL MIX 23 GR',
  'BAG ABC SUSU 30 GR',
];

const KOMPONEN_KARTON = [

  'KARTON ABC SUSU 12 X 10 X 30',
  
  'KARTON ABC PLUS 120 X 18 GR (R3)',

  'KARTON SP MERAH 50 X 60 (R2)',

  'KARTON SP MERAH 20 X 150 (R1)',

  'KARTON SPECIAL MIX 12 X 10 X 23 (R2)',

  'KARTON SP MERAH 20 X 11 X 6 (R1)',

  'KARTON GD CAPPUCINNO 12 X 10 X 25',

  'KARTON FRESCO MOKA 12 X 10 X 18',
  
  'KARTON ABC MOCCA 12 X 10 X 18',

];

const KOMPONEN_PLASTIK = [

  'PLASTIK ABC PLUS 18 GR (R5)',

  'PLASTIK SP MERAH 150 GR 1200 M (R2)',

  'PLASTIK SP MERAH 6 GR (1081) (R2)',

  'PLASTIK SPECIAL MIX 23 GR (3P) (R2)',

  'PLASTIK SPECIAL MIX 23 GR (R2)',

  'PLASTIK SPECIAL MIX 23 GR (6P) (R2)',

  'PLASTIK ABC MOCCA 18 GR',

  'PLASTIK FRESCO MOKA 18 GR',

  'PLASTIK GD CAPPUCINNO 30 GR',

  'PLASTIK ABC SUSU 30 GR',

  'PLASTIK SP MERAH 60 GR',

];

const KOMPONEN_LAKBAN = [
  'TULIP PUTIH 48MM X 500M',
  'OPP WARNA 48 X 500M',
];

const KOMPONEN_BAHAN = [

  "C.AF (D'BRILLO ALK) @ 25 kg",

  'C-BT 300',

  'C-BT 500 A',

  'C-CP 2060',

  'C-JB800-11 @ 25 kg',

  'CR-SC/P-33 V @ 25 kg',

  'CR-SC/P-33 V/I @ 600 kg',

  'CR-SM/W @ 25 kg',

  'CR-VB31E @ 25 kg',

  'CR-VB32F @ 25 kg',

  'EC 30 E @ 25 kg',

  'FC-FTR',

  'GULA',

  'SCP 32 B @ 25 kg',

  'SCP 32 B @ 600 kg',

  'SCP 32 F',

  'INS SIC 18-T',

  'INS SD48/1 @ 22 kg',

  'CR-SC32A 1 @ 600 kg',

  'INS SIC 8590 SD',

  'C-AK 200',

  'MBP/05',

  'INS RC 3 @ 30 kg',

  'MDX-12 @ 25 kg',

  'MDX-12 @ 25 kg ==> BARU',

  'INS SIC 9010 M3',

  'INS ACS-04 @ 30 kg',

  'CRML NTR',

  'GDCG-01 @ 25 kg',

  'MBO 870',

  'INS SIC 01 PC',

  'CR-VNCP 23 J',

  'C-DELFI (C. BARRY CBT) @ 25 kg',

  'PLM-SGR @ 25 kg',

  'PLM-SGR/PG @ 25 kg',

  'SCP 33 M',

];



const KODE_OVERRIDE = {};



const _buatKode = (prefix, list) =>

  list.map((nama, i) => ({

    nama,

    kode: KODE_OVERRIDE[nama] || `${prefix}-${String(i + 1).padStart(3, '0')}`,

  }));



const KOMPONEN_GROUPS = [
  { label: 'Bag', items: _buatKode('BAG', KOMPONEN_BAG) },

  { label: 'Karton', items: _buatKode('KRT', KOMPONEN_KARTON) },

  { label: 'Plastik', items: _buatKode('PLS', KOMPONEN_PLASTIK) },

  { label: 'Lakban', items: _buatKode('LKB', KOMPONEN_LAKBAN) },

  { label: 'Bahan Baku', items: _buatKode('BHN', KOMPONEN_BAHAN) },

];



const ALL_LINES = 'ABCDEFGHIJKLMNOPQRSTUVWXY'.split(''); // Line A - Y



function findKomponen(nama) {

  for (const g of KOMPONEN_GROUPS) {

    const found = g.items.find(k => k.nama === nama);

    if (found) return found;

  }

  return null;

}



function escapeAttr(str) {

  return String(str ?? '')

    .replace(/&/g, '&amp;')

    .replace(/"/g, '&quot;')

    .replace(/</g, '&lt;')

    .replace(/>/g, '&gt;');

}



// HTML <select> komponen. Kalau nama lama (data lama) tidak ada di daftar, tetap ditampilkan.

function komponenSelectHTML(id, selectedName) {

  const known = !!findKomponen(selectedName);

  const legacy = selectedName && !known

    ? `<option value="${escapeAttr(selectedName)}" selected>${escapeAttr(selectedName)} (data lama)</option>`

    : '';

  const groups = KOMPONEN_GROUPS.map(g => `

    <optgroup label="${g.label}">

      ${g.items.map(k => `<option value="${escapeAttr(k.nama)}" ${k.nama === selectedName ? 'selected' : ''}>${escapeAttr(k.nama)}</option>`).join('')}

    </optgroup>`).join('');

  return `<select class="form-input" id="${id}">

    <option value="">-- Pilih komponen --</option>

    ${legacy}

    ${groups}

  </select>`;

}



// Saat pilihan komponen berubah -> kode Oracle terisi otomatis

function oracleSelectHTML(id, selectedCode = '') {
  const codes = [...new Set(KOMPONEN_GROUPS.flatMap(g => g.items.map(k => k.kode)))];
  const options = codes.map(code => `<option value="${escapeAttr(code)}" ${code === selectedCode ? 'selected' : ''}>${escapeAttr(code)}</option>`).join('');
  return `<select class="form-input" id="${id}"><option value="">-- Pilih Kode Oracle --</option>${options}</select>`;
}

function lineSelectHTML(id, selectedLine = '') {
  const singleLine = selectedLine && !String(selectedLine).includes(',') ? String(selectedLine).trim() : '';
  return `<select class="form-input" id="${id}">
    <option value="" ${!singleLine ? 'selected' : ''}>Semua Line</option>
    ${ALL_LINES.map(line => `<option value="${line}" ${line === singleLine ? 'selected' : ''}>Line ${line}</option>`).join('')}
  </select>`;
}

function bindKomponenAutofill(form, selectId, oracleId) {

  const sel = form.querySelector('#' + selectId);

  const orc = form.querySelector('#' + oracleId);

  sel.addEventListener('change', () => {

    const k = findKomponen(sel.value);

    if (k) orc.value = k.kode;

    else if (!sel.value) orc.value = '';

  });

}



const MasterBOMPage = (() => {

  let searchQuery = '';

  const openItems = new Set();

  let _listening = false;



  function render() {

    if (window.location.hash !== '#/master/bom') return;

    ChartWrapper.destroyAll();

    const container = document.getElementById('page-content');

    container.innerHTML = '';



    if (!_listening) {

      PMCStore.on('bomChanged', () => {

        if (window.location.hash === '#/master/bom') render();

      });

      _listening = true;

    }



    const page = document.createElement('div');

    page.className = 'page-enter';



    // Topbar

    const addBtn = document.createElement('button');

    addBtn.className = 'btn btn-primary';

    addBtn.innerHTML = '+ Tambah BOM';

    addBtn.addEventListener('click', () => openAddBOMModal());

    TopbarComponent.render('/master/bom', [addBtn]);



    // ── Search ──

    const toolbar = document.createElement('div');

    toolbar.className = 'toolbar';

    const search = document.createElement('div');

    search.className = 'search-input';

    search.innerHTML = `<span class="icon"></span>`;

    const searchInput = document.createElement('input');

    searchInput.placeholder = 'Cari SKU / Komponen...';

    searchInput.value = searchQuery;

    searchInput.addEventListener('input', e => { searchQuery = e.target.value; render(); });

    search.appendChild(searchInput);

    toolbar.appendChild(search);

    page.appendChild(toolbar);



    // ── BOM Accordions ──

    const filtered = PMCStore.bomData.filter(bom => {

      const sku = PMCStore.getSKU(bom.skuId);

      if (!sku) return false;

      if (!searchQuery) return true;

      const q = searchQuery.toLowerCase();

      return sku.code.toLowerCase().includes(q) || sku.name.toLowerCase().includes(q) ||

        bom.components.some(c => c.name.toLowerCase().includes(q));

    });



    if (filtered.length === 0) {

      page.innerHTML += '<div class="empty-state"><div class="empty-state-icon">📭</div><div class="empty-state-text">Tidak ada BOM ditemukan</div></div>';

    }



    filtered.forEach(bom => {
      const sku = PMCStore.getSKU(bom.skuId);
      const isOpen = openItems.has(bom.skuId);

      const accordion = document.createElement('div');
      accordion.className = `accordion-item ${isOpen ? 'open' : ''}`;

      // Header produk: aksi hanya satu pasang untuk setiap SKU/BOM
      const header = document.createElement('div');
      header.className = 'accordion-header';
      header.style.display = 'flex';
      header.style.flexWrap = 'wrap';
      header.style.gap = '10px';
      header.innerHTML = `
        <span class="accordion-arrow">▶</span>
        <span class="accordion-title">${escapeAttr(sku?.code || bom.skuId)} — ${escapeAttr(sku?.name || 'Unknown')}</span>
        <span class="accordion-badge badge badge-accent">${bom.components.length} KOMPONEN</span>
        <div data-no-toggle="true" class="bom-product-actions" style="display:flex;gap:6px;margin-left:auto;">
          <button type="button" data-action="edit" aria-label="Edit BOM" title="Edit BOM"
            style="width:30px;height:30px;padding:0;border:1px solid #aaa;border-radius:8px;background:#fff;color:#f06436;cursor:pointer;font-size:15px;">✏️</button>
          <button type="button" data-action="delete" aria-label="Hapus BOM" title="Hapus BOM"
            style="width:30px;height:30px;padding:0;border:1px solid #aaa;border-radius:8px;background:#fff;color:#777;cursor:pointer;font-size:14px;">🗑</button>
        </div>
      `;

      header.addEventListener('click', e => {
        if (e.target.closest('[data-no-toggle]')) return;
        if (openItems.has(bom.skuId)) openItems.delete(bom.skuId);
        else openItems.add(bom.skuId);
        render();
      });

      header.querySelector('[data-action="edit"]').addEventListener('click', e => {
        e.stopPropagation();
        editBOMProduct(bom);
      });

      header.querySelector('[data-action="delete"]').addEventListener('click', e => {
        e.stopPropagation();
        deleteBOMProduct(bom);
      });

      accordion.appendChild(header);

      // Body tabel komponen: tanpa tombol Edit/Hapus per baris
      const body = document.createElement('div');
      body.className = 'accordion-body';

      if (isOpen) {
        body.appendChild(DataTableComponent.create({
          columns: [
            { key: 'name', label: 'Komponen' },
            {
              key: 'oracleCode', label: 'Kode Oracle',
              render: v => v || '<span style="color:var(--text-muted)">-</span>'
            },
            {
              key: 'coefficient', label: 'Koefisien', align: 'right',
              render: v => PMCStore.formatDecimal(v, 6)
            },
            {
              key: 'uom', label: 'UOM', align: 'center',
              render: v => `<span class="badge badge-accent">${escapeAttr(v)}</span>`
            },
            {
              key: 'line', label: 'Line', align: 'center',
              render: v => v
                ? `<span class="badge badge-primary">Line ${escapeAttr(v.split(',').join(', '))}</span>`
                : '<span class="badge">Semua Line</span>'
            },
            {
              key: 'rounding', label: 'Pembulatan', align: 'center',
              render: v => v === 'ceiling' ? '⬆ Ceiling' : escapeAttr(v)
            }
          ],
          data: bom.components
        }));

        const addCompBtn = document.createElement('button');
        addCompBtn.className = 'btn btn-secondary btn-sm';
        addCompBtn.style.marginTop = 'var(--sp-3)';
        addCompBtn.textContent = '+ Tambah Komponen';
        addCompBtn.addEventListener('click', () => openComponentModal(bom.skuId));
        body.appendChild(addCompBtn);
      }

      accordion.appendChild(body);
      page.appendChild(accordion);
    });

    container.appendChild(page);

  }



  function openAddBOMModal() {

    const skusWithoutBOM = PMCStore.skuList.filter(s => !PMCStore.getBOM(s.id));

    if (skusWithoutBOM.length === 0) {

      ToastComponent.show('Semua SKU sudah memiliki BOM', 'info');

      return;

    }



    const form = document.createElement('div');

    form.innerHTML = `

      <div class="form-group">

        <label class="form-label">Pilih SKU</label>

        <select class="form-input" id="bom-sku">

          ${skusWithoutBOM.map(s => `<option value="${s.id}">${s.code} — ${s.name}</option>`).join('')}

        </select>

      </div>

      <div class="form-group">

        <label class="form-label">Nama Komponen Pertama</label>

        ${komponenSelectHTML('bom-comp-name', '')}

      </div>

      <div class="form-group">

        <label class="form-label">Kode Oracle</label>

        ${oracleSelectHTML('bom-comp-oracle', '')}

      </div>

      <div class="form-group">

        <label class="form-label">Koefisien</label>

        <input class="form-input" id="bom-comp-coef" type="number" step="any" value="1" />

      </div>

      <div class="form-group">

        <label class="form-label">UOM</label>

        <select class="form-input" id="bom-comp-uom">

          <option value="PCS">PCS</option>

          <option value="ROL">ROL</option>

          <option value="KG">KG</option>

          <option value="LBR">LBR</option>

        </select>

      </div>

      <div class="form-group">

        <label class="form-label">Line</label>

        ${lineSelectHTML('bom-comp-line', '')}

      </div>

      <div class="form-group">

        <label class="form-label">Pembulatan</label>

        <select class="form-input" id="bom-comp-round">

          <option value="ceiling">⬆ Ceiling</option>

          <option value="2decimal">2 Desimal</option>

          <option value="3decimal">3 Desimal</option>

          <option value="4decimal">4 Desimal</option>

        </select>

      </div>

    `;

    form.querySelector('#bom-comp-name').addEventListener('change', () => {
      const found = findKomponen(form.querySelector('#bom-comp-name').value);
      form.querySelector('#bom-comp-oracle').value = found ? found.kode : '';
    });



    ModalComponent.open({

      title: 'Tambah BOM Baru',

      body: form,

      onSave: () => {

        const skuId = document.getElementById('bom-sku').value;

        const comp = {

          name: document.getElementById('bom-comp-name').value.trim(),

          oracleCode: document.getElementById('bom-comp-oracle').value.trim(),

          coefficient: parseFloat(document.getElementById('bom-comp-coef').value) || 0,

          uom: document.getElementById('bom-comp-uom').value,

          rounding: document.getElementById('bom-comp-round').value,

          line: document.getElementById('bom-comp-line').value || null

        };

        if (!comp.name) { ToastComponent.show('Nama komponen wajib dipilih', 'error'); return; }

        PMCStore.addBOMComponent(skuId, comp);

        openItems.add(skuId);

        ModalComponent.close();

        ToastComponent.show('Menyimpan BOM baru...', 'info');

      }

    });

  }



  function openComponentModal(skuId, idx, existing) {
    const isEdit = existing !== undefined;
    const form = document.createElement('div');
    form.innerHTML = `
      <div class="form-group">
        <label class="form-label">Nama Komponen</label>
        ${komponenSelectHTML('comp-name', existing?.name || '')}
      </div>
      <div class="form-group">
        <label class="form-label">Kode Oracle</label>
        ${oracleSelectHTML('comp-oracle', existing?.oracleCode || findKomponen(existing?.name || '')?.kode || '')}
      </div>
      <div class="form-group">
        <label class="form-label">Koefisien (per 1 Box)</label>
        <input class="form-input" id="comp-coef" type="number" min="0" step="any" value="${Number(existing?.coefficient ?? 1)}" />
      </div>
      <div class="form-group">
        <label class="form-label">UOM</label>
        <select class="form-input" id="comp-uom">
          ${['PCS','ROL','KG','LBR'].map(u => `<option value="${u}" ${existing?.uom === u ? 'selected' : ''}>${u}</option>`).join('')}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Line</label>
        ${lineSelectHTML('comp-line', existing?.line || '')}
      </div>
      <div class="form-group">
        <label class="form-label">Pembulatan</label>
        <select class="form-input" id="comp-round">
          ${[['ceiling','⬆ Ceiling'],['2decimal','2 Desimal'],['3decimal','3 Desimal'],['4decimal','4 Desimal']].map(([v,label]) => `<option value="${v}" ${existing?.rounding === v ? 'selected' : ''}>${label}</option>`).join('')}
        </select>
      </div>
    `;

    // Pilih nama komponen untuk mengisi pilihan kode Oracle yang sesuai.
    form.querySelector('#comp-name').addEventListener('change', () => {
      const found = findKomponen(form.querySelector('#comp-name').value);
      form.querySelector('#comp-oracle').value = found ? found.kode : '';
    });

    ModalComponent.open({
      title: isEdit ? 'Edit Komponen' : 'Tambah Komponen',
      body: form,
      onSave: () => {
        const name = form.querySelector('#comp-name').value.trim();
        const coefficientText = form.querySelector('#comp-coef').value;
        const coefficient = Number(coefficientText);
        const comp = {
          name,
          oracleCode: form.querySelector('#comp-oracle').value.trim(),
          coefficient,
          uom: form.querySelector('#comp-uom').value,
          rounding: form.querySelector('#comp-round').value,
          line: form.querySelector('#comp-line').value || null
        };
        if (!comp.name) {
          ToastComponent.show('Nama komponen wajib dipilih', 'error');
          return;
        }
        if (!comp.oracleCode) {
          ToastComponent.show('Kode Oracle wajib dipilih', 'error');
          return;
        }
        if (coefficientText.trim() === '' || !Number.isFinite(coefficient) || coefficient < 0) {
          ToastComponent.show('Koefisien harus berupa angka nol atau lebih', 'error');
          return;
        }
        if (isEdit) PMCStore.updateBOMComponent(skuId, idx, comp);
        else PMCStore.addBOMComponent(skuId, comp);
        ModalComponent.close();
        ToastComponent.show(isEdit ? 'Menyimpan perubahan...' : 'Menambahkan komponen...', 'info');
      }
    });
  }


  // Edit semua komponen dalam satu SKU dari satu modal.
  function editBOMProduct(bom) {
    const components = bom.components || [];
    if (!components.length) {
      ToastComponent.show('Produk belum memiliki komponen BOM', 'info');
      return;
    }

    const form = document.createElement('div');
    form.innerHTML = `
      ${components.map((c, i) => `
        <div style="border:1px solid var(--border-color);border-radius:8px;padding:14px;margin-bottom:12px;">
          <strong>Komponen ${i + 1}</strong>
          <div class="form-group">
            <label class="form-label">Nama Komponen</label>
            ${komponenSelectHTML(`edit-name-${i}`, c.name || '')}
          </div>
          <div class="form-group">
            <label class="form-label">Kode Oracle</label>
            ${oracleSelectHTML(`edit-oracle-${i}`, c.oracleCode || findKomponen(c.name || '')?.kode || '')}
          </div>
          <div class="form-group">
            <label class="form-label">Koefisien</label>
            <input class="form-input" id="edit-coef-${i}" type="number" min="0" step="any" value="${Number(c.coefficient ?? 0)}">
          </div>
          <div class="form-group">
            <label class="form-label">UOM</label>
            <select class="form-input" id="edit-uom-${i}">
              ${['PCS','ROL','KG','LBR'].map(u => `<option value="${u}" ${c.uom === u ? 'selected' : ''}>${u}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Line</label>
            ${lineSelectHTML(`edit-line-${i}`, c.line || '')}
          </div>
          <div class="form-group">
            <label class="form-label">Pembulatan</label>
            <select class="form-input" id="edit-round-${i}">
              ${[['ceiling','⬆ Ceiling'],['2decimal','2 Desimal'],['3decimal','3 Desimal'],['4decimal','4 Desimal']].map(([v,label]) => `<option value="${v}" ${c.rounding === v ? 'selected' : ''}>${label}</option>`).join('')}
            </select>
          </div>
        </div>
      `).join('')}
    `;

    components.forEach((c, i) => {
      form.querySelector(`#edit-name-${i}`).addEventListener('change', () => {
        const found = findKomponen(form.querySelector(`#edit-name-${i}`).value);
        form.querySelector(`#edit-oracle-${i}`).value = found ? found.kode : '';
      });
    });

    ModalComponent.open({
      title: `Edit BOM — ${PMCStore.getSKU(bom.skuId)?.code || bom.skuId}`,
      body: form,
      onSave: () => {
        const updates = [];
        for (let i = 0; i < components.length; i++) {
          const name = form.querySelector(`#edit-name-${i}`).value.trim();
          const coefficientText = form.querySelector(`#edit-coef-${i}`).value;
          const coefficient = Number(coefficientText);
          const oracleCode = form.querySelector(`#edit-oracle-${i}`).value.trim();
          if (!name || !oracleCode) {
            ToastComponent.show(`Nama komponen dan Kode Oracle komponen ${i + 1} wajib dipilih`, 'error');
            return;
          }
          if (coefficientText.trim() === '' || !Number.isFinite(coefficient) || coefficient < 0) {
            ToastComponent.show(`Koefisien komponen ${i + 1} tidak valid`, 'error');
            return;
          }
          updates.push({
            name,
            oracleCode,
            coefficient,
            uom: form.querySelector(`#edit-uom-${i}`).value,
            line: form.querySelector(`#edit-line-${i}`).value || null,
            rounding: form.querySelector(`#edit-round-${i}`).value
          });
        }
        updates.forEach((component, i) => PMCStore.updateBOMComponent(bom.skuId, i, component));
        ModalComponent.close();
        ToastComponent.show('Perubahan BOM sedang disimpan...', 'info');
      }
    });
  }


  // Hapus seluruh komponen dari satu BOM, bukan SKU master-nya.
  function deleteBOMProduct(bom) {
    const sku = PMCStore.getSKU(bom.skuId);
    const label = `${sku?.code || bom.skuId} — ${sku?.name || ''}`;
    const count = (bom.components || []).length;

    if (!confirm(`Hapus BOM ${label} beserta ${count} komponennya?\n\nData SKU master tidak ikut dihapus.`)) return;

    // Salin jumlah awal dan hapus dari indeks paling belakang.
    // Ini mempertahankan indeks komponen yang belum dihapus.
    for (let i = count - 1; i >= 0; i--) {
      PMCStore.deleteBOMComponent(bom.skuId, i);
    }

    openItems.delete(bom.skuId);
    ToastComponent.show('Penghapusan komponen BOM diproses...', 'info');
  }

  return { render };

})();



window.MasterBOMPage = MasterBOMPage;

export default MasterBOMPage;