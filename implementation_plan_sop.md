# PRD v3: Sistem Manual Pengelolaan Material Helper Line Packing

## 📋 Latar Belakang

Atasan telah menyetujui konsep integrasi, namun meminta **hold** terlebih dahulu karena aturan dan SOP helper line untuk pengambilan bahan packing **belum terdefinisi dengan jelas**. Dokumen ini bertujuan untuk **memecahkan seluruh masalah operasional secara manual** sebelum dilakukan integrasi ke sistem digital.

> [!IMPORTANT]
> Dokumen ini adalah **fondasi SOP** yang harus divalidasi dengan data aktual di lapangan. Setelah semua parameter tervalidasi, baru bisa dilanjutkan ke tahap integrasi sistem.

---

## 🔍 Temuan dari Jawaban Q&A (Kondisi Aktual Lapangan)

Dari diskusi dengan user, terungkap **8 kondisi kritis** yang harus ditangani:

| No | Temuan | Dampak | Severity |
|----|--------|--------|----------|
| 1 | **1 pallet bisa berisi kemasan dari BANYAK supplier** (FIFO gudang), bukan 1 supplier per pallet | Distribusi ke mesin menjadi kompleks, harus sorting per supplier | 🔴 Tinggi |
| 2 | **Tidak ada area staging khusus** — sisa pallet ditaruh ~3m dari mesin, **TIDAK dikembalikan** ke transit | Sisa pallet menumpuk, over stock tidak terkontrol | 🔴 Tinggi |
| 3 | **Pergantian shift CUT-OFF** (tidak overlap) | Harus ada handover stock yang presisi, jika tidak → line stop | 🟡 Sedang |
| 4 | **1 pallet bisa dipakai untuk 2 line** (misal Line E & F jalan produk SPC mix) — aturan belum jelas | Tracking stock per line kacau, akuntabilitas tidak jelas | 🔴 Tinggi |
| 5 | **Speed PPIC vs aktual berbeda** — rumus PPIC sudah ada tapi kecepatan real di lapangan bervariasi | Perhitungan kebutuhan tidak akurat jika pakai rumus PPIC saja | 🟡 Sedang |
| 6 | **Isi PCS per pallet TIDAK STANDAR** — tergantung stock on-hand gudang, bisa beda setiap pallet | Semua rumus yang asumsi PCS/pallet fix → TIDAK BISA DIPAKAI. Helper harus COUNT setiap pallet | 🔴 Tinggi |
| 7 | **1 helper untuk 28 mesin SENDIRIAN** — transport, bongkar, sorting supplier, distribusi ke 28 mesin | Beban kerja sangat tinggi, risiko line stop jika helper kewalahan | 🔴 Tinggi |
| 8 | **Shift bervariasi 2-3 shift** tergantung jadwal produksi | Planning harus fleksibel, form harus support kedua skenario | 🟡 Sedang |

> [!CAUTION]
> **Masalah #4 adalah ROOT CAUSE dari kekacauan**: Tanpa aturan yang jelas tentang 1 pallet untuk 1 line vs 2 line, semua perhitungan stock, buffer, dan supply menjadi **tidak bisa di-track**. Ini harus diselesaikan PERTAMA sebelum masalah lainnya.

---

## 🎯 Masalah yang Harus Dipecahkan (Updated v3)

| No | Masalah | Status | Prioritas |
|----|---------|--------|-----------|
| **0** | **Aturan governance: 1 pallet = 1 line atau boleh sharing?** | ❌ Belum ada | 🔴 P0 |
| 1 | Berapa **max PCS** bahan packing yang boleh ada di line? | ❌ Belum ada | 🔴 P1 |
| 2 | **Buffer stock** berapa jam & berapa jumlahnya? | ❌ Belum ada | 🔴 P1 |
| 3 | Berapa **PCS/pallet** yang harus masuk ke line dari transit per shift? → Isi pallet VARIABEL! | ❌ Belum ada | 🔴 P1 |
| 4 | **Stock akhir shift** berapa pallet + **handover cut-off** | ❌ Belum ada | 🔴 P1 |
| 5 | **Stock awal shift** supaya terpetakan & tidak over stock | ❌ Belum ada | 🟡 P2 |
| 6 | **Waktu bongkar** plastik kemasan (loading/bongkar/stacking) | ❌ Belum terukur | 🟡 P2 |
| 7 | **Kebutuhan per jam per mesin** (aktual vs PPIC) | ❌ Belum validated | 🟡 P2 |
| **8** | **Policy sisa pallet** yang tidak kembali ke transit | ❌ Belum ada | 🔴 P1 |
| **9** | **Workload 1 helper vs 28 mesin** — apakah realistis? | ❌ Belum dianalisa | 🔴 P0 |
| **10** | **Planning fleksibel 2-3 shift** per hari | ❌ Belum ada | 🟡 P2 |

---

## User Review Required

> [!WARNING]
> Beberapa **keputusan besar** yang perlu disetujui atasan sebelum implementasi:

### Keputusan 1: Aturan 1 Pallet = 1 Line

**Rekomendasi**: 1 pallet WAJIB di-assign ke 1 line saja. Jika 2 line (misal E & F) jalan produk sama, transit harus menyiapkan **pallet terpisah** per line.

**Alasan**: 
- Tanpa ini, tracking stock per line **mustahil**
- Akuntabilitas helper menjadi jelas
- Perhitungan buffer dan max stock bisa akurat

**Trade-off**: Transit harus memecah pallet (jika isi pallet tidak cukup untuk 1 line penuh) → butuh area re-packing di transit

### Keputusan 2: Policy Sisa Pallet

**Opsi A** (Rekomendasi): Sisa pallet di dekat mesin (~3m) **DIHITUNG sebagai stock line** dan masuk form tracking. Sisa ini menjadi prioritas pakai (FIFO) sebelum buka pallet baru.

**Opsi B**: Sisa pallet dikembalikan ke transit di akhir shift (menambah beban kerja helper)

### Keputusan 3: Speed Benchmark

**Rekomendasi**: Gunakan **speed aktual** (rata-rata dari time study) sebagai basis perhitungan, BUKAN rumus PPIC. Rumus PPIC dipakai sebagai **upper limit/target**, aktual dipakai sebagai **planning basis**.

### Keputusan 4: Workload Helper — CRITICAL ⚠️

**Fakta**: 1 helper SENDIRIAN menangani 1 line (28 mesin). Aktivitas helper mencakup:
- Transport pallet dari transit ke line
- Bongkar plastik kemasan
- Sorting supplier (jika campur)
- **Hitung PCS aktual** (karena isi pallet tidak standar)
- Distribusi ke 28 mesin
- Monitoring stock & isi form tracking
- Serah terima shift

**Analisis Workload** (harus divalidasi dengan time study):

```
╔══════════════════════════════════════════════════════════════════════╗
║  ANALISIS BEBAN KERJA 1 HELPER — 28 MESIN                          ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  Asumsi: Speed 612 pcs/mesin/jam × 28 mesin = 17.136 pcs/jam       ║
║  Asumsi: Rata-rata isi pallet = 5.000 pcs (VARIABEL!)               ║
║  → Kebutuhan = ~3.4 pallet per jam                                  ║
║                                                                      ║
║  Waktu per pallet (estimasi):                                        ║
║  ┌─────────────────────────────────┬────────────┐                    ║
║  │ Aktivitas                       │ Menit      │                    ║
║  ├─────────────────────────────────┼────────────┤                    ║
║  │ Jalan ke transit & ambil pallet │ 3-5        │                    ║
║  │ Transport ke line               │ 3-5        │                    ║
║  │ Hitung PCS aktual               │ 2-3        │ ← NEW (karena     ║
║  │                                 │            │   isi variabel)   ║
║  │ Bongkar plastik kemasan         │ 5-8        │                    ║
║  │ Sorting supplier (jika campur)  │ 3-5        │                    ║
║  │ Distribusi ke 28 mesin          │ 10-15      │                    ║
║  ├─────────────────────────────────┼────────────┤                    ║
║  │ TOTAL per pallet                │ 26-41 mnt  │                    ║
║  └─────────────────────────────────┴────────────┘                    ║
║                                                                      ║
║  Kebutuhan: 3.4 pallet/jam                                          ║
║  Waktu tersedia: 60 menit/jam                                       ║
║  Waktu dibutuhkan: 3.4 × 26-41 = 88-139 menit/jam                  ║
║                                                                      ║
║  ⚠️ HASIL: HELPER KEMUNGKINAN OVERLOAD!                             ║
║  → Waktu yang dibutuhkan (88-139 mnt) > waktu tersedia (60 mnt)    ║
║  → HARUS divalidasi dengan time study aktual                        ║
║                                                                      ║
║  OPSI SOLUSI:                                                        ║
║  A. Tambah helper (2 helper per line: 1 transport, 1 distribusi)    ║
║  B. Perbesar isi pallet (kurangi frekuensi supply)                  ║
║  C. Pre-staging oleh transit (transit antar ke area staging line)    ║
║  D. Reduce scope: 1 helper per 14 mesin (bagi line jadi 2 zone)    ║
║                                                                      ║
╚══════════════════════════════════════════════════════════════════════╝
```

> [!CAUTION]
> Jika time study membuktikan helper overload, **seluruh SOP harus disesuaikan**. Ini bisa menjadi showstopper jika tidak ada tambahan manpower. Keputusan ini HARUS diambil di Fase 1 setelah time study.

---

## Status Jawaban Q&A

| Q# | Pertanyaan | Jawaban | Implikasi |
|----|-----------|---------|----------|
| Q1 | Tipe kemasan sama atau beda per mesin? | **Beda-beda**, 1 pallet bisa campur supplier (FIFO gudang) | Helper harus sorting, tambah waktu kerja |
| Q2 | Batasan fisik area staging? | **Belum ada**, sisa ditaruh ~3m, tidak balik ke transit | Perlu survey area, hard limit harus ditetapkan |
| Q3 | Overlap atau cut-off? | **Cut-off** | Handover harus presisi, perlu form serah terima |
| Q4 | Berapa tipe bahan packing? | **Belum spesifik**, 1 helper ambil 1 pallet untuk 1-2 line | Aturan 1 pallet = 1 line harus ditegakkan |
| Q5 | Data cycle time? | **Ada rumus PPIC**, tapi aktual **berbeda** | Dual speed system: PPIC vs Aktual |
| Q6 | Isi PCS per pallet? | **VARIABEL** — tergantung stock on-hand gudang | ⚠️ Rumus tidak bisa asumsi fix → Helper WAJIB hitung |
| Q7 | Jadwal 2 line sinkron? | *(belum dijawab)* | — |
| Q8 | Jumlah helper per line? | **1 helper per line** | ⚠️ Risiko overload tinggi — perlu workload analysis |
| Q9 | Berapa shift per hari? | **2-3 shift** tergantung jadwal produksi | Planning harus fleksibel |
| Q10 | Transit bisa pecah pallet? | *(belum dijawab)* | — |

## Open Questions (Tersisa)

> [!IMPORTANT]
> **Q7**: Dalam skenario 2 line jalan produk sama (E & F), apakah **jadwal produksi** selalu sinkron (mulai dan selesai bersamaan)? Atau bisa beda?

> [!IMPORTANT]
> **Q10**: Apakah transit punya **kapasitas/manpower** untuk memecah pallet jika nanti aturannya 1 pallet = 1 line?

> [!IMPORTANT]
> **Q11 (NEW)**: Berapa **range isi PCS per pallet** yang biasa diterima dari gudang? (misal: minimum ___pcs, maximum ___pcs, rata-rata ___pcs). Ini critical karena isi pallet variabel.

---

## Proposed Changes — Sistem Manual Step-by-Step

### ⚡ FASE 0: Standarisasi & Tata Kelola (Minggu 1) — **NEW**

> [!CAUTION]
> Fase ini HARUS diselesaikan terlebih dahulu. Tanpa standarisasi governance, semua perhitungan di Fase 2 tidak akan berguna.

#### 0.1 Aturan Kepemilikan Pallet

```
╔══════════════════════════════════════════════════════════════════════╗
║          ATURAN BARU: KEPEMILIKAN PALLET (DRAFT)                    ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  ATURAN UTAMA:                                                       ║
║  ══════════════                                                      ║
║  1 PALLET = 1 LINE = 1 HELPER                                       ║
║                                                                      ║
║  • Setiap pallet yang keluar dari transit WAJIB di-label             ║
║    dengan nomor LINE tujuan                                          ║
║  • Helper HANYA boleh mengambil pallet yang ber-label                ║
║    line-nya sendiri                                                  ║
║  • DILARANG sharing pallet antar line                                ║
║                                                                      ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  SKENARIO: 2 LINE JALAN PRODUK SAMA (misal Line E & F)             ║
║  ═══════════════════════════════════════════════════════              ║
║                                                                      ║
║  SEBELUM (❌ tidak boleh lagi):                                      ║
║  ┌─────────┐                                                         ║
║  │1 Pallet │──► Helper ambil ──► Bagi ke Line E (mesin 1-14)        ║
║  │dari     │                 ──► Bagi ke Line F (mesin 1-14)        ║
║  │Transit  │                                                         ║
║  └─────────┘                                                         ║
║  Masalah: Tidak ketahuan stock masing-masing line berapa             ║
║                                                                      ║
║  SESUDAH (✅ aturan baru):                                           ║
║  ┌─────────────┐                                                     ║
║  │Pallet #1    │──► Label "LINE E" ──► Helper E ambil               ║
║  │(dari transit)│                                                     ║
║  └─────────────┘                                                     ║
║  ┌─────────────┐                                                     ║
║  │Pallet #2    │──► Label "LINE F" ──► Helper F ambil               ║
║  │(dari transit)│                                                     ║
║  └─────────────┘                                                     ║
║  → Setiap line punya pallet sendiri, stock bisa di-track            ║
║                                                                      ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  JIKA ISI PALLET CAMPUR SUPPLIER (kondisi FIFO gudang):             ║
║  ═══════════════════════════════════════════════════════              ║
║                                                                      ║
║  • Pallet tetap UTUH masuk ke line (tidak dipecah di transit)        ║
║  • Helper MENCATAT jumlah pcs dan supplier di form                   ║
║  • Distribusi ke mesin tetap FIFO: habiskan supplier A               ║
║    sebelum lanjut ke supplier B dalam 1 pallet yang sama             ║
║  • Jika ada perbedaan kualitas antar supplier, helper                ║
║    WAJIB lapor ke QC/supervisor                                      ║
║                                                                      ║
╚══════════════════════════════════════════════════════════════════════╝
```

#### 0.2 Labeling System Pallet

```
┌──────────────────────────────────────────────────────────┐
│                 LABEL PALLET (Template)                   │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │  📦 PALLET SUPPLY LINE                             │  │
│  │                                                    │  │
│  │  LINE TUJUAN  : _______ (E / F / G / dll)         │  │
│  │  SHIFT        : _______ (1 / 2 / 3)              │  │
│  │  Tanggal      : ___/___/______                    │  │
│  │  Jam Disiapkan: ___:___                           │  │
│  │                                                    │  │
│  │  ISI PALLET:                                      │  │
│  │  Produk/SKU   : _______________                   │  │
│  │  Total PCS    : _______                           │  │
│  │  Supplier(s)  : _______________________________   │  │
│  │                                                    │  │
│  │  Pallet ke-   : ___ dari ___ (shift ini)          │  │
│  │  PIC Transit  : _______________                   │  │
│  │                                                    │  │
│  │  ─────────────────────────────────────────────    │  │
│  │  Diterima oleh Helper: _____________              │  │
│  │  Jam Diterima        : ___:___                    │  │
│  └────────────────────────────────────────────────────┘  │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

#### 0.3 Policy Sisa Pallet

```
╔══════════════════════════════════════════════════════════════════════╗
║          ATURAN SISA PALLET DI LINE                                 ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  KONDISI SAAT INI:                                                   ║
║  Sisa pallet yang tidak habis ditaruh ~3m dari mesin                ║
║  TIDAK dikembalikan ke transit                                       ║
║                                                                      ║
║  ATURAN BARU:                                                        ║
║  ─────────────                                                       ║
║  1. Sisa pallet TETAP di area line (~3m dari mesin)                 ║
║     → TAPI wajib DICATAT di form tracking                           ║
║                                                                      ║
║  2. Sisa pallet = PRIORITAS PAKAI pertama (FIFO)                    ║
║     → Sebelum buka pallet baru, habiskan sisa dulu                  ║
║                                                                      ║
║  3. Sisa pallet DIHITUNG sebagai bagian dari stock line              ║
║     → Masuk perhitungan max stock & buffer                          ║
║                                                                      ║
║  4. Akhir shift: sisa pallet WAJIB di-stock opname                  ║
║     → Dicatat di form serah terima shift                            ║
║     → Menjadi STOCK AWAL shift berikutnya                           ║
║                                                                      ║
║  5. Penempatan sisa pallet:                                          ║
║     → Harus di SISI YANG SAMA (tidak menghalangi jalur)             ║
║     → Diberi tanda "SISA — PAKAI DULU" agar shift berikutnya tahu   ║
║                                                                      ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  FLOW PENGGUNAAN:                                                    ║
║                                                                      ║
║  ┌──────────┐    ┌──────────────┐    ┌──────────────┐               ║
║  │ Sisa     │    │ Pallet Baru  │    │ Pallet Baru  │               ║
║  │ Pallet   │──► │ Pallet #1    │──► │ Pallet #2    │──► dst        ║
║  │ (FIFO 1) │    │ (FIFO 2)     │    │ (FIFO 3)     │               ║
║  └──────────┘    └──────────────┘    └──────────────┘               ║
║   Pakai dulu!     Baru buka ini      Baru buka ini                  ║
║                                                                      ║
╚══════════════════════════════════════════════════════════════════════╝
```

---

### FASE 1: Pengukuran & Pengumpulan Data (Minggu 2-3)

#### 1.1 Time Study — Waktu Bongkar Plastik Kemasan

**Tujuan**: Mengetahui waktu aktual untuk loading, bongkar, dan stacking bahan packing.

**Metode Manual:**

```
┌───────────────────────────────────────────────────────────────────┐
│              FORM TIME STUDY BONGKAR KEMASAN                      │
├───────────────────────────────────────────────────────────────────┤
│ Tanggal        : ___/___/______                                   │
│ Line           : ___________                                      │
│ Observer       : ___________                                      │
│ Tipe Kemasan   : ___________                                      │
│ Isi per Pallet : _______ dus/pcs                                  │
│ Supplier       : ___________                                      │
│ Campur Supplier: Ya / Tidak (lingkari)                            │
├───────────┬──────────┬──────────┬──────────┬──────────────────────┤
│ Aktivitas │ Mulai    │ Selesai  │ Durasi   │ Catatan              │
│           │ (HH:MM)  │ (HH:MM)  │ (menit)  │                      │
├───────────┼──────────┼──────────┼──────────┼──────────────────────┤
│ Transport │          │          │          │ Transit→Line         │
│ dari      │          │          │          │ Jarak: ___m          │
│ Transit   │          │          │          │                      │
├───────────┼──────────┼──────────┼──────────┼──────────────────────┤
│ Bongkar   │          │          │          │ Buka plastik         │
│ Plastik   │          │          │          │ & dus luar           │
│ Kemasan   │          │          │          │ Jumlah layer: ___    │
├───────────┼──────────┼──────────┼──────────┼──────────────────────┤
│ Sorting   │          │          │          │ HANYA jika campur    │
│ Supplier  │          │          │          │ supplier (pisahkan)  │
│ (jika ada)│          │          │          │                      │
├───────────┼──────────┼──────────┼──────────┼──────────────────────┤
│ Stacking  │          │          │          │ Tata di area ~3m     │
│ di Line   │          │          │          │ dari mesin           │
├───────────┼──────────┼──────────┼──────────┼──────────────────────┤
│ Distribusi│          │          │          │ Dari area staging    │
│ ke Mesin  │          │          │          │ ke masing-masing     │
│ (1 round) │          │          │          │ mesin (___ mesin)    │
├───────────┼──────────┼──────────┼──────────┼──────────────────────┤
│ TOTAL     │          │          │          │                      │
└───────────┴──────────┴──────────┴──────────┴──────────────────────┘

Lakukan minimum 10x pengukuran per tipe kemasan.
Hitung: Rata-rata, Min, Max, Standar Deviasi.
```

**Target Output:**

| Aktivitas | Rata-rata (menit) | Satuan |
|-----------|-------------------|--------|
| Transport transit → line | `T_transport` | menit/pallet |
| Bongkar plastik kemasan | `T_bongkar` | menit/pallet |
| Sorting supplier (jika campur) | `T_sorting` | menit/pallet |
| Stacking di area line | `T_stacking` | menit/pallet |
| Distribusi ke mesin (1 round) | `T_distribusi` | menit/round |
| **Total waktu per pallet** | **`T_total`** | **menit/pallet** |

---

#### 1.2 Speed Variance Analysis — PPIC vs Aktual

**Tujuan**: Mengukur gap antara kecepatan di rumus PPIC dan kecepatan aktual lapangan, untuk mendapatkan **faktor koreksi** yang akurat.

```
┌───────────────────────────────────────────────────────────────────┐
│        FORM SPEED VARIANCE — PPIC vs AKTUAL                       │
├───────────────────────────────────────────────────────────────────┤
│ Tanggal        : ___/___/______                                   │
│ Line/Mesin No  : ___________                                      │
│ Produk/SKU     : ___________                                      │
│ Tipe Kemasan   : ___________                                      │
├───────────┬───────────────┬───────────────┬───────────────────────┤
│           │ Speed PPIC    │ Speed AKTUAL  │ Variance              │
│           │ (pcs/jam)     │ (pcs/jam)     │ (%)                   │
├───────────┼───────────────┼───────────────┼───────────────────────┤
│ Mesin 1   │               │               │                       │
│ Mesin 2   │               │               │                       │
│ Mesin 3   │               │               │                       │
│ ...       │               │               │                       │
│ Mesin 14  │               │               │                       │
│ Mesin 15  │               │               │                       │
│ ...       │               │               │                       │
│ Mesin 28  │               │               │                       │
├───────────┼───────────────┼───────────────┼───────────────────────┤
│ RATA-RATA │               │               │                       │
│ MIN       │               │               │                       │
│ MAX       │               │               │                       │
│ STDEV     │               │               │                       │
└───────────┴───────────────┴───────────────┴───────────────────────┘

Rumus Variance: ((Aktual - PPIC) ÷ PPIC) × 100%

KESIMPULAN:
Faktor Koreksi = Rata-rata Aktual ÷ Speed PPIC = ____%
→ Gunakan faktor ini untuk semua perhitungan kebutuhan
```

**Kenapa ini penting?**

```
╔══════════════════════════════════════════════════════════════╗
║  DUAL SPEED SYSTEM                                          ║
╠══════════════════════════════════════════════════════════════╣
║                                                              ║
║  Speed PPIC (Target)     → Untuk target produksi harian     ║
║  Speed AKTUAL (Planning) → Untuk perhitungan supply packing ║
║                                                              ║
║  CONTOH:                                                     ║
║  • Speed PPIC  = 720 pcs/mesin/jam (target)                 ║
║  • Speed Aktual = 612 pcs/mesin/jam (rata-rata lapangan)    ║
║  • Faktor koreksi = 612/720 = 85%                           ║
║                                                              ║
║  → Gunakan 612 (aktual) untuk hitung kebutuhan packing      ║
║  → Jika pakai 720 (PPIC) → over supply → over stock!        ║
║  → Jika aktual naik (improvement) → update faktor koreksi   ║
║                                                              ║
╚══════════════════════════════════════════════════════════════╝
```

---

#### 1.3 Pengukuran Kapasitas Fisik Area Line

**Tujuan**: Mengetahui berapa pallet MAKSIMAL yang bisa disimpan di dekat mesin (~3m).

```
┌───────────────────────────────────────────────────────────────────┐
│        FORM SURVEY KAPASITAS AREA LINE                            │
├───────────────────────────────────────────────────────────────────┤
│ Tanggal    : ___/___/______     Surveyor: ___________            │
│ Line       : ___________                                          │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│  Area sekitar mesin 1-14:                                         │
│  • Panjang area kosong  : _____ meter                             │
│  • Lebar area kosong    : _____ meter                             │
│  • Ukuran 1 pallet      : _____ × _____ meter                    │
│  • MAX pallet yang muat : _____ pallet                            │
│  • Ada halangan?        : Ya / Tidak                              │
│    Jika ya, jelaskan    : ___________________________             │
│                                                                   │
│  Area sekitar mesin 15-28:                                        │
│  • Panjang area kosong  : _____ meter                             │
│  • Lebar area kosong    : _____ meter                             │
│  • Ukuran 1 pallet      : _____ × _____ meter                    │
│  • MAX pallet yang muat : _____ pallet                            │
│  • Ada halangan?        : Ya / Tidak                              │
│    Jika ya, jelaskan    : ___________________________             │
│                                                                   │
│  TOTAL MAX PALLET DI LINE: _____ pallet                           │
│  → Ini menjadi HARD LIMIT untuk max stock di line!               │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

---

### FASE 2: Perhitungan Parameter (Minggu 3-4)

#### 2.1 Rumus Kebutuhan Per Jam Per Mesin

```
╔══════════════════════════════════════════════════════════════════════╗
║  RUMUS KEBUTUHAN BAHAN PACKING PER JAM PER MESIN                   ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  ┌────────────────────────────────────────────────────────────┐      ║
║  │  Konsumsi/mesin/jam = Speed AKTUAL × Faktor Koreksi       │      ║
║  │                                                            │      ║
║  │  ATAU jika menggunakan cycle time:                         │      ║
║  │  Konsumsi/mesin/jam = (3600 ÷ Cycle Time Aktual) × OEE    │      ║
║  └────────────────────────────────────────────────────────────┘      ║
║                                                                      ║
║  Dimana:                                                             ║
║  • Speed AKTUAL    = dari speed variance analysis (Fase 1.2)        ║
║  • Cycle Time Aktual = detik per pcs (dari pengukuran lapangan)     ║
║  • OEE = efisiensi aktual (bukan target PPIC)                       ║
║  • Faktor Koreksi = Speed Aktual ÷ Speed PPIC                      ║
║                                                                      ║
╠══════════════════════════════════════════════════════════════════════╣
║  TABEL PERHITUNGAN — ISI DENGAN DATA AKTUAL                        ║
║                                                                      ║
║  ┌─────────────────────┬──────────────┬──────────────┐              ║
║  │ Parameter           │ 28 Mesin     │ 14 Mesin     │              ║
║  ├─────────────────────┼──────────────┼──────────────┤              ║
║  │ Speed PPIC/mesin/jam│ _____ pcs    │ _____ pcs    │              ║
║  │ Speed AKTUAL/msn/jam│ _____ pcs    │ _____ pcs    │              ║
║  │ Faktor koreksi      │ _____% │ _____% │              ║
║  │ Total kebutuhan/jam │ = aktual × _ │ = aktual × _ │              ║
║  │ Total keb/shift     │ = /jam × _hr │ = /jam × _hr │              ║
║  │ Dalam PALLET/jam    │ = /jam ÷ isi │ = /jam ÷ isi │              ║
║  │ Dalam PALLET/shift  │ = /sft ÷ isi │ = /sft ÷ isi │              ║
║  └─────────────────────┴──────────────┴──────────────┘              ║
║                                                                      ║
║  CONTOH (asumsi Speed Aktual = 612 pcs/mesin/jam):                  ║
║  • 28 mesin: 612 × 28 = 17.136 pcs/jam                             ║
║  • 14 mesin: 612 × 14 =  8.568 pcs/jam                             ║
║  • Per shift (7 jam efektif):                                        ║
║    28 mesin: 119.952 pcs | 14 mesin: 59.976 pcs                    ║
║                                                                      ║
╚══════════════════════════════════════════════════════════════════════╝
```

---

#### 2.2 Penetapan MAX PCS di Line & Buffer Stock

```
╔══════════════════════════════════════════════════════════════════════╗
║  FORMULA MAX STOCK & BUFFER — DISESUAIKAN KONDISI LAPANGAN          ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  Karena SISA pallet TIDAK dikembalikan ke transit dan               ║
║  disimpan ~3m dari mesin, maka:                                     ║
║                                                                      ║
║  MAX STOCK di LINE = MIN dari:                                       ║
║    (a) Kebutuhan Running + Buffer Stock  ← kalkulasi                ║
║    (b) Kapasitas fisik area line         ← hard limit               ║
║                                                                      ║
║  ════════════════════════════════════════════════════════════════     ║
║                                                                      ║
║  BUFFER STOCK:                                                       ║
║  ┌─────────────────────────────────────────────────────────┐        ║
║  │  Buffer Stock = Konsumsi per jam TOTAL × Buffer Hours    │        ║
║  │                                                          │        ║
║  │  Buffer Hours = T_total (supply 1 pallet) × 2            │        ║
║  │               = Waktu aman agar line tidak stop           │        ║
║  │                                                          │        ║
║  │  REKOMENDASI: Buffer = 2 jam kebutuhan                   │        ║
║  │  (Karena cut-off shift, buffer harus cukup untuk         │        ║
║  │   cover waktu handover + start-up shift baru)            │        ║
║  └─────────────────────────────────────────────────────────┘        ║
║                                                                      ║
║  CATATAN PENTING — SISA PALLET:                                      ║
║  ┌─────────────────────────────────────────────────────────┐        ║
║  │  Stock di Line = Pallet Utuh + SISA Pallet              │        ║
║  │                                                          │        ║
║  │  Sisa pallet (~3m dari mesin) TERMASUK dalam             │        ║
║  │  perhitungan stock line!                                  │        ║
║  │                                                          │        ║
║  │  → Helper WAJIB hitung sisa sebelum request pallet baru  │        ║
║  │  → Jika (Sisa + Stock) ≥ Max → JANGAN request           │        ║
║  └─────────────────────────────────────────────────────────┘        ║
║                                                                      ║
║  CONTOH (28 mesin, Aktual=612/mesin/jam):                            ║
║  • Running = 17.136 pcs/jam                                          ║
║  • Buffer 2 jam = 34.272 pcs                                         ║
║  • MAX STOCK = 17.136 + 34.272 = 51.408 pcs                         ║
║  • Misal area line max 8 pallet × 5.000 pcs = 40.000 pcs            ║
║  • → MAX STOCK efektif = 40.000 pcs (hard limit menang!)             ║
║  • Buffer disesuaikan = 40.000 - 17.136 = 22.864 pcs                ║
║  •                    = ~1.3 jam buffer (bukan 2 jam)                ║
║                                                                      ║
║  ⚠️ Jika hard limit < buffer ideal → PERLU tambah frekuensi supply  ║
║                                                                      ║
╚══════════════════════════════════════════════════════════════════════╝
```

---

#### 2.3 Stock Akhir Shift & Handover CUT-OFF

```
╔══════════════════════════════════════════════════════════════════════╗
║  MAPPING STOCK ANTAR SHIFT — SISTEM CUT-OFF                        ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  Karena pergantian shift = CUT-OFF (tidak overlap),                 ║
║  maka handover stock harus PRESISI:                                 ║
║                                                                      ║
║  ┌────────────────────────────────────────────────────────────┐      ║
║  │  30 MENIT SEBELUM AKHIR SHIFT:                              │      ║
║  │                                                              │      ║
║  │  1. Helper STOP request pallet baru dari transit             │      ║
║  │  2. Helper HITUNG stock sisa:                                │      ║
║  │     • Pallet utuh yang belum dibuka = _____ pcs              │      ║
║  │     • Sisa pallet (dekat mesin) = _____ pcs                  │      ║
║  │     • Total stock akhir = _____ pcs                          │      ║
║  │  3. ISI form serah terima shift                              │      ║
║  │  4. TANDA TANGAN helper shift keluar & masuk                 │      ║
║  └────────────────────────────────────────────────────────────┘      ║
║                                                                      ║
║  TARGET STOCK AKHIR SHIFT:                                           ║
║  ═════════════════════════                                           ║
║  Stock Akhir = Buffer Stock (kebutuhan 2 jam)                       ║
║              = Stock Awal shift berikutnya                          ║
║                                                                      ║
║  Jika Stock Akhir < Buffer → shift yang BARU MASUK harus           ║
║  SEGERA request supply dari transit (prioritas #1)                  ║
║                                                                      ║
║  Jika Stock Akhir > Max Stock → ada masalah over supply             ║
║  → Catat sebagai anomali, review dengan supervisor                  ║
║                                                                      ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  FORM SERAH TERIMA SHIFT (CUT-OFF):                                ║
║                                                                      ║
║  ┌────────────────────────────────────────────────────────────┐      ║
║  │  Line: _______    Tanggal: ___/___/______                   │      ║
║  │  Shift Keluar: ___   Helper: _______________                │      ║
║  │  Shift Masuk : ___   Helper: _______________                │      ║
║  │                                                              │      ║
║  │  STOCK AKHIR:                                                │      ║
║  │  ┌──────────────────┬────────┬───────────┬──────────┐       │      ║
║  │  │ Item             │ Pcs    │ Pallet    │ Lokasi   │       │      ║
║  │  ├──────────────────┼────────┼───────────┼──────────┤       │      ║
║  │  │ Pallet utuh      │        │           │ Staging  │       │      ║
║  │  │ Sisa pallet      │        │           │ ~3m msn  │       │      ║
║  │  │ Stock di mesin   │        │ -         │ Mesin    │       │      ║
║  │  ├──────────────────┼────────┼───────────┼──────────┤       │      ║
║  │  │ TOTAL            │        │           │          │       │      ║
║  │  └──────────────────┴────────┴───────────┴──────────┘       │      ║
║  │                                                              │      ║
║  │  Status: □ Normal  □ Under buffer  □ Over stock              │      ║
║  │  Catatan: ________________________________________           │      ║
║  │                                                              │      ║
║  │  TTD Shift Keluar: ___________  Jam: ___:___                │      ║
║  │  TTD Shift Masuk : ___________  Jam: ___:___                │      ║
║  └────────────────────────────────────────────────────────────┘      ║
║                                                                      ║
╚══════════════════════════════════════════════════════════════════════╝
```

---

#### 2.4 Pallet yang Harus Disiapkan Transit Per Shift (dari SPB)

```
╔══════════════════════════════════════════════════════════════════════╗
║  FORMULA PERSIAPAN TRANSIT PER SHIFT — BERBASIS SPB                 ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  STEP 1: Breakdown SPB per Shift per Line                           ║
║  ─────────────────────────────────────────                           ║
║  SPB Harian (total) = _____ pcs                                     ║
║  Jumlah Shift       = ___                                            ║
║  Jumlah Line aktif  = ___                                            ║
║                                                                      ║
║  SPB per Shift = SPB Harian ÷ Jumlah Shift = _____ pcs              ║
║  SPB per Line per Shift = SPB per Shift ÷ Line aktif = _____ pcs    ║
║                                                                      ║
║  STEP 2: Hitung Supply dari Transit                                  ║
║  ──────────────────────────────────                                  ║
║  Total Supply = SPB/Line/Shift + Stock Akhir Target - Stock Awal    ║
║                                                                      ║
║  Dalam Pallet:                                                       ║
║  Pallet dari Transit = ⌈ Total Supply ÷ PCS per Pallet ⌉            ║
║                                                                      ║
║  ⚠️ PENTING: 1 Pallet = 1 Line (aturan baru Fase 0)                ║
║  → Transit TIDAK BOLEH kirim 1 pallet untuk 2 line                  ║
║  → Jika Line E & F butuh sama-sama, siapkan 2 pallet terpisah      ║
║                                                                      ║
╠══════════════════════════════════════════════════════════════════════╣
║  STEP 3: Jadwal Supply (Interval)                                    ║
║  ────────────────────────────────                                    ║
║                                                                      ║
║  Interval supply = Jam efektif per shift ÷ Jumlah pallet             ║
║                                                                      ║
║  Contoh: 7 jam ÷ 24 pallet = ~17.5 menit per pallet                ║
║  → Setiap ~17.5 menit, 1 pallet harus tiba di line                 ║
║                                                                      ║
║  TAPI: Helper perlu waktu bongkar & distribusi (T_total menit)      ║
║  → Jika T_total = 15 menit, dan interval = 17.5 menit              ║
║  → Helper hanya punya 2.5 menit idle                                ║
║  → Jika T_total > interval → BUTUH TAMBAHAN HELPER!                ║
║                                                                      ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  FORM RENCANA SUPPLY TRANSIT:                                        ║
║                                                                      ║
║  ┌──────┬────────┬────────┬────────┬────────┬────────┐              ║
║  │      │Line E  │Line F  │Line G  │Line H  │TOTAL   │              ║
║  ├──────┼────────┼────────┼────────┼────────┼────────┤              ║
║  │SPB/  │        │        │        │        │        │              ║
║  │shift │        │        │        │        │        │              ║
║  │(pcs) │        │        │        │        │        │              ║
║  ├──────┼────────┼────────┼────────┼────────┼────────┤              ║
║  │Stock │        │        │        │        │        │              ║
║  │awal  │        │        │        │        │        │              ║
║  │(pcs) │        │        │        │        │        │              ║
║  ├──────┼────────┼────────┼────────┼────────┼────────┤              ║
║  │Stock │        │        │        │        │        │              ║
║  │akhir │        │        │        │        │        │              ║
║  │target│        │        │        │        │        │              ║
║  ├──────┼────────┼────────┼────────┼────────┼────────┤              ║
║  │Supply│        │        │        │        │        │              ║
║  │(pcs) │        │        │        │        │        │              ║
║  ├──────┼────────┼────────┼────────┼────────┼────────┤              ║
║  │Supply│        │        │        │        │        │              ║
║  │(plt) │        │        │        │        │        │              ║
║  ├──────┼────────┼────────┼────────┼────────┼────────┤              ║
║  │Inter-│        │        │        │        │        │              ║
║  │val   │        │        │        │        │        │              ║
║  │(mnt) │        │        │        │        │        │              ║
║  └──────┴────────┴────────┴────────┴────────┴────────┘              ║
║                                                                      ║
║  Disiapkan oleh PIC Transit: _____________ Jam: ___:___             ║
║  Disetujui Supervisor      : _____________                          ║
║                                                                      ║
╚══════════════════════════════════════════════════════════════════════╝
```

---

### FASE 3: Pembuatan Tools Manual & SOP Final (Minggu 4-5)

#### 3.1 Tracking Board Supply Per Jam (Updated)

```
┌────────────────────────────────────────────────────────────────────────┐
│           TRACKING BOARD SUPPLY PER JAM — SHIFT ___                    │
│  Tanggal: ___/___/______   Line: ______   PIC Helper: ______          │
│  Produk/SKU: ____________  Mesin Aktif: ___ mesin                     │
│  Speed Aktual: ___pcs/msn/jam  Kebutuhan/jam total: ___pcs            │
├───────┬────────┬────────┬────────┬────────┬────────┬────────┬─────────┤
│       │ Jam 1  │ Jam 2  │ Jam 3  │ Jam 4  │ Jam 5  │ Jam 6  │ Jam 7  │
├───────┼────────┼────────┼────────┼────────┼────────┼────────┼─────────┤
│Stock  │        │        │        │        │        │        │         │
│Awal   │        │        │        │        │        │        │         │
│(pcs)  │        │        │        │        │        │        │         │
├───────┼────────┼────────┼────────┼────────┼────────┼────────┼─────────┤
│+Sisa  │        │        │        │        │        │        │         │
│pallet │        │        │        │        │        │        │         │
│(pcs)  │        │        │        │        │        │        │         │
├───────┼────────┼────────┼────────┼────────┼────────┼────────┼─────────┤
│Konsum-│        │        │        │        │        │        │         │
│si     │        │        │        │        │        │        │         │
│(pcs)  │        │        │        │        │        │        │         │
├───────┼────────┼────────┼────────┼────────┼────────┼────────┼─────────┤
│Supply │        │        │        │        │        │        │         │
│Masuk  │        │        │        │        │        │        │         │
│(plt)  │        │        │        │        │        │        │         │
├───────┼────────┼────────┼────────┼────────┼────────┼────────┼─────────┤
│Stock  │        │        │        │        │        │        │         │
│Akhir  │        │        │        │        │        │        │         │
│(pcs)  │        │        │        │        │        │        │         │
├───────┼────────┼────────┼────────┼────────┼────────┼────────┼─────────┤
│vs MAX │        │        │        │        │        │        │         │
│(ok/⚠️)│        │        │        │        │        │        │         │
├───────┼────────┼────────┼────────┼────────┼────────┼────────┼─────────┤
│vs     │        │        │        │        │        │        │         │
│Buffer │        │        │        │        │        │        │         │
│(ok/🔴)│        │        │        │        │        │        │         │
└───────┴────────┴────────┴────────┴────────┴────────┴────────┴─────────┘

Legend:  ok = Stock normal    ⚠️ = Mendekati/melebihi MAX    🔴 = Di/bawah Buffer
```

---

#### 3.2 SOP Helper Line — Aturan Pengambilan Bahan Packing (Updated)

```
╔══════════════════════════════════════════════════════════════════════╗
║                    SOP HELPER LINE PACKING v2                       ║
║               (Disesuaikan Kondisi Aktual Lapangan)                 ║
╠══════════════════════════════════════════════════════════════════════╣
║                                                                      ║
║  ATURAN 1: KEPEMILIKAN — 1 PALLET = 1 LINE                         ║
║  ───────────────────────────────────────────                         ║
║  • Setiap pallet WAJIB ber-label line tujuan                        ║
║  • DILARANG sharing 1 pallet untuk 2 line                           ║
║  • Helper HANYA ambil pallet ber-label line nya                     ║
║  • Jika 2 line jalan produk sama → transit siapkan                  ║
║    pallet TERPISAH per line                                         ║
║                                                                      ║
║  ATURAN 2: BATAS MAKSIMUM STOCK DI LINE                             ║
║  ─────────────────────────────────────────                           ║
║  • Max stock = _____ pcs (_____ pallet)                              ║
║    → ditentukan dari MIN(kebutuhan 3 jam, kapasitas area)           ║
║  • Stock line = pallet utuh + SISA pallet dekat mesin               ║
║  • DILARANG request jika stock sudah ≥ max                          ║
║                                                                      ║
║  ATURAN 3: TRIGGER POINT REQUEST SUPPLY                             ║
║  ──────────────────────────────────────────                          ║
║  • Reorder point = _____ pcs (buffer stock)                         ║
║  • Ketika stock TURUN ke reorder point → SEGERA request             ║
║  • Cek: pallet utuh + sisa pallet = stock aktual                   ║
║  • Request = 1 pallet per request (UTUH, tidak dipecah)             ║
║                                                                      ║
║  ATURAN 4: FIFO — URUTAN PENGGUNAAN                                 ║
║  ──────────────────────────────────────                              ║
║  • Urutan pakai:                                                     ║
║    ① Sisa pallet (dari shift/pallet sebelumnya)                     ║
║    ② Pallet utuh tertua (lihat label jam disiapkan)                 ║
║    ③ Pallet utuh terbaru                                            ║
║  • Jika dalam 1 pallet ada CAMPUR SUPPLIER:                         ║
║    → Habiskan supplier A sebelum lanjut supplier B                  ║
║    → Jika ada masalah kualitas antar supplier → LAPOR QC            ║
║                                                                      ║
║  ATURAN 5: BONGKAR & DISTRIBUSI                                     ║
║  ────────────────────────────────                                    ║
║  • Bongkar plastik/dus luar di area staging (~3m dari mesin)        ║
║  • Distribusi ke mesin berurutan: mesin 1→14 atau 15→28             ║
║  • DILARANG menumpuk lebih dari _____ pcs per mesin                 ║
║  • Sampah kemasan LANGSUNG dibuang setelah bongkar                  ║
║  • Waktu standar: T_total = _____ menit/pallet                      ║
║                                                                      ║
║  ATURAN 6: PERGANTIAN SHIFT (CUT-OFF)                               ║
║  ────────────────────────────────────────                            ║
║  • 30 menit sebelum akhir shift:                                    ║
║    → STOP request pallet baru                                       ║
║    → HITUNG semua stock (utuh + sisa + di mesin)                    ║
║    → ISI form serah terima                                          ║
║  • Serah terima WAJIB ditandatangani 2 helper                      ║
║  • Stock akhir target = buffer stock                                ║
║  • Jika stock akhir < buffer → CATAT, lapor supervisor              ║
║                                                                      ║
║  ATURAN 7: SISA PALLET                                              ║
║  ────────────────────────                                            ║
║  • Sisa pallet TETAP di area line (TIDAK kembali ke transit)        ║
║  • WAJIB diberi tanda "SISA — PAKAI DULU"                          ║
║  • Sisa masuk hitungan stock line                                    ║
║  • Sisa = prioritas pakai #1 (FIFO)                                ║
║                                                                      ║
║  ATURAN 8: LARANGAN                                                 ║
║  ────────────────────                                                ║
║  • DILARANG mengambil pallet tanpa label                            ║
║  • DILARANG sharing pallet antar line                               ║
║  • DILARANG meninggalkan area tanpa mengisi tracking board          ║
║  • DILARANG request pallet jika stock sudah max                     ║
║  • DILARANG bongkar kemasan di jalur mesin/area produksi            ║
║                                                                      ║
╚══════════════════════════════════════════════════════════════════════╝
```

---

### FASE 4: Trial & Validasi (Minggu 5-7)

#### 4.1 Rencana Trial

| Tahap | Durasi | Scope | Fokus Khusus |
|-------|--------|-------|-------------|
| Trial 1 | 3 hari | 1 line, 14 mesin | Validasi aturan 1 pallet = 1 line, form tracking |
| Trial 2 | 3 hari | 1 line, 28 mesin | Validasi max stock, buffer, speed variance |
| Trial 3 | 5 hari | 2 line jalan produk sama (E & F) | **Critical**: validasi skenario pallet terpisah per line |
| Full Run | 2 minggu | Semua line | Implementasi penuh + monitoring KPI |

#### 4.2 KPI yang Dimonitor

| KPI | Target | Cara Ukur |
|-----|--------|-----------|
| Line stop karena kekurangan packing | 0 kejadian | Log downtime |
| Over stock di line (melebihi max) | 0 kejadian | Cek fisik per jam |
| Pallet sharing antar line | 0 kejadian | Audit label pallet |
| Akurasi stock (aktual vs form) | > 95% | Stock opname per shift |
| Compliance pengisian form | 100% | Audit form harian |
| Waktu response supply | ≤ T_total × 1.5 | Time log di form |
| Speed variance (PPIC vs aktual) | < 20% | Speed variance form |
| Form serah terima shift lengkap | 100% | Audit shift |

---

### FASE 5: Finalisasi SOP & Roll-Out (Minggu 7-9)

#### 5.1 Deliverables

- [ ] SOP Helper Line Packing v2 (final, parameter tervalidasi)
- [ ] Label template pallet (dicetak massal)
- [ ] Form time study bongkar kemasan (template + hasil)
- [ ] Form speed variance PPIC vs Aktual (template + hasil)
- [ ] Form survey kapasitas area line (template + hasil)
- [ ] Form rencana supply transit per shift (template final)
- [ ] Tracking board supply per jam (template final)
- [ ] Form serah terima shift cut-off (template final)
- [ ] Tabel parameter per line/produk (referensi)
- [ ] Training material helper & PIC transit
- [ ] Laporan trial & rekomendasi

#### 5.2 Setelah SOP Stabil → Siap Integrasi Sistem

```
┌──────────────┐    ┌──────────────┐    ┌──────────────────────┐
│  FASE 0-5    │    │  Parameter   │    │  Integrasi Sistem    │
│  Manual SOP  │──►│  Tervalidasi │──►│  Digital             │
│  (9 minggu)  │    │  & Stabil    │    │  (fase berikutnya)   │
└──────────────┘    └──────────────┘    └──────────────────────┘
                         │
                         ▼
                    Data yang siap:
                    • Max stock per line
                    • Buffer hours
                    • Speed aktual/mesin
                    • T_total bongkar
                    • Interval supply
                    • Kapasitas area
```

> [!TIP]
> Setelah SOP manual berjalan stabil selama minimal 2 minggu, semua parameter yang sudah tervalidasi bisa langsung digunakan sebagai **basis rule engine** dalam sistem digital. Integrasi akan jauh lebih smooth karena sudah ada **data real**, **SOP proven**, dan **KPI baseline**.

---

## Verification Plan

### Manual Verification (Fase Saat Ini)
- **Stock opname** setiap pergantian shift (wajib selama trial)
- **Audit label pallet** — cek compliance aturan 1 pallet = 1 line
- **Audit form serah terima** — kelengkapan isi & tanda tangan
- **Speed variance check** — bandingkan PPIC vs aktual per minggu
- **Area survey** — cek apakah sisa pallet menyebabkan penumpukan
- **Feedback session** mingguan dengan helper & PIC transit
- **KPI review** harian oleh supervisor

### Automated (Setelah Integrasi)
- Validasi rumus perhitungan di sistem/spreadsheet
- Alert otomatis jika stock > max atau < buffer
- Dashboard real-time stock per line

---

## Timeline Ringkas (Updated)

```
Minggu 1    ████████████████  FASE 0: Standarisasi & Governance
Minggu 2-3  ░░░░████████████  FASE 1: Pengukuran & Data (Time Study)
Minggu 3-4  ░░░░░░░░████████  FASE 2: Perhitungan Parameter
Minggu 4-5  ░░░░░░░░░░░░████████  FASE 3: Form & SOP Final
Minggu 5-7  ░░░░░░░░░░░░░░░░████████████████  FASE 4: Trial & Validasi
Minggu 7-9  ░░░░░░░░░░░░░░░░░░░░░░░░████████  FASE 5: Finalisasi & Roll-Out
            ──────────────────────────────────────
Minggu 9+   Ready untuk Integrasi Sistem Digital ✅
```

---

## Ringkasan Perubahan dari v1 ke v2

| Aspek | v1 (Sebelum) | v2 (Setelah Q&A) |
|-------|-------------|-------------------|
| Governance | Tidak ada | ✅ 1 Pallet = 1 Line, labeling wajib |
| Sisa pallet | Tidak diatur | ✅ Tetap di line, dihitung, pakai duluan |
| Mixed supplier | Tidak diketahui | ✅ FIFO per supplier dalam 1 pallet |
| Speed basis | Asumsi uniform | ✅ Dual system: PPIC (target) vs Aktual (planning) |
| Shift handover | Generic | ✅ CUT-OFF specific: 30 menit pre-shift, form TTD |
| Multi-line | Tidak diatur | ✅ Dilarang sharing, transit siapkan terpisah |
| Area fisik | Tidak diukur | ✅ Survey kapasitas, hard limit max stock |
| Timeline | 8 minggu | 9 minggu (tambah Fase 0) |
