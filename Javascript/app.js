(() => {
  'use strict';

  const API_URL =
    'https://script.google.com/macros/s/AKfycbybPx5_QhP-Eraf5LlZqSUrx7uDODu8vpTSTGeOzPs4VSn9YcqLGJ_zXRVa9qd-G3c/exec';
  const SESSION_KEY = 'puyuhku_session';
  const UNIT_DEFAULT_PRICES = { Kg: 26500, Tray: 32400, Butir: 370.7 };

  function createDemoDataset() {
    return {
      eggStock: 12450,
      feedStock: 340,
      summary: null,
      transactions: [
        { id: 'TRX-1016', date: '2026-12-19', dateLabel: '19 Des 2026', category: 'Penjualan Telur', note: 'Agen Pasar Pagi (18 Tray)', qty: '18 Tray', nominal: 612000, payment: 'Transfer', type: 'Pemasukan' },
        { id: 'TRX-1015', date: '2026-12-19', dateLabel: '19 Des 2026', category: 'Penjualan Telur', note: 'Warung Bu Sari (30 Kg)', qty: '30 Kg', nominal: 1008000, payment: 'Tunai', type: 'Pemasukan' },
        { id: 'TRX-1014', date: '2026-12-18', dateLabel: '18 Des 2026', category: 'Pakan', note: 'Pakan Layer CP-Puyuh (150 Kg)', qty: '150 Kg', nominal: 1275000, payment: 'Transfer', type: 'Pengeluaran' },
        { id: 'TRX-1013', date: '2026-12-18', dateLabel: '18 Des 2026', category: 'Penjualan Telur', note: 'Resto Sate Taichan (25 Kg)', qty: '25 Kg', nominal: 850000, payment: 'Transfer', type: 'Pemasukan' },
        { id: 'TRX-1012', date: '2026-12-17', dateLabel: '17 Des 2026', category: 'Vitamin dan Obat', note: 'Vita Stress & Probiotik Kandang', qty: '4 Botol', nominal: 340000, payment: 'Tunai', type: 'Pengeluaran' },
        { id: 'TRX-1011', date: '2026-12-17', dateLabel: '17 Des 2026', category: 'Penjualan Telur', note: 'Distributor Cikarang (45 Tray)', qty: '45 Tray', nominal: 1530000, payment: 'Transfer', type: 'Pemasukan' },
        { id: 'TRX-1010', date: '2026-12-16', dateLabel: '16 Des 2026', category: 'Kemasan', note: 'Tray Mika & Kardus Packing', qty: '200 Set', nominal: 460000, payment: 'Transfer', type: 'Pengeluaran' },
        { id: 'TRX-1009', date: '2026-12-15', dateLabel: '15 Des 2026', category: 'Penjualan Telur', note: 'Pelanggan Eceran (900 Butir)', qty: '900 Butir', nominal: 350000, payment: 'Tunai', type: 'Pemasukan' },
        { id: 'TRX-1008', date: '2026-12-14', dateLabel: '14 Des 2026', category: 'Listrik dan Air', note: 'Token Listrik & Pompa Air Kandang', qty: '1 Bulan', nominal: 620000, payment: 'Transfer', type: 'Pengeluaran' },
        { id: 'TRX-1007', date: '2026-12-13', dateLabel: '13 Des 2026', category: 'Pakan', note: 'Konsentrat Puyuh Petelur (200 Kg)', qty: '200 Kg', nominal: 1720000, payment: 'Transfer', type: 'Pengeluaran' },
        { id: 'TRX-1006', date: '2026-12-12', dateLabel: '12 Des 2026', category: 'Penjualan Telur', note: 'Agen Pasar Induk (50 Kg)', qty: '50 Kg', nominal: 1700000, payment: 'Transfer', type: 'Pemasukan' },
        { id: 'TRX-1005', date: '2026-12-10', dateLabel: '10 Des 2026', category: 'Lain-lain', note: 'Perbaikan Sekat Kandang Blok B', qty: '1 Paket', nominal: 280000, payment: 'Tunai', type: 'Pengeluaran' },
        { id: 'TRX-1004', date: '2026-12-08', dateLabel: '08 Des 2026', category: 'Penjualan Telur', note: 'Katering Nusantara (32 Tray)', qty: '32 Tray', nominal: 1088000, payment: 'Transfer', type: 'Pemasukan' },
        { id: 'TRX-1003', date: '2026-12-07', dateLabel: '07 Des 2026', category: 'Pakan', note: 'Pakan Layer Halus (250 Kg)', qty: '250 Kg', nominal: 2255000, payment: 'Transfer', type: 'Pengeluaran' },
        { id: 'TRX-1002', date: '2026-12-05', dateLabel: '05 Des 2026', category: 'Vitamin dan Obat', note: 'Disinfektan Kandang 5L', qty: '2 Jerigen', nominal: 310000, payment: 'Tunai', type: 'Pengeluaran' },
        { id: 'TRX-1001', date: '2026-12-04', dateLabel: '04 Des 2026', category: 'Penjualan Telur', note: 'Toko Sembako Jaya (40 Kg)', qty: '40 Kg', nominal: 1360000, payment: 'Tunai', type: 'Pemasukan' }
      ],
      dailyIncome: [
        { label: '13 Des', value: 1120000 },
        { label: '14 Des', value: 1480000 },
        { label: '15 Des', value: 960000 },
        { label: '16 Des', value: 1850000 },
        { label: '17 Des', value: 1530000 },
        { label: '18 Des', value: 1390000 },
        { label: '19 Des', value: 1620000 }
      ],
      stockLogs: [
        { date: '19 Des 2026', item: 'Telur Puyuh', activity: 'Penjualan', delta: '-4.320 Butir', isPositive: false, note: 'Agen Pasar Pagi & Warung Bu Sari' },
        { date: '19 Des 2026', item: 'Telur Puyuh', activity: 'Panen Pagi', delta: '+2.450 Butir', isPositive: true, note: 'Produksi Kandang Blok A & B' },
        { date: '18 Des 2026', item: 'Pakan Layer', activity: 'Pembelian', delta: '+150 Kg', isPositive: true, note: 'Restock Pakan CP-Puyuh' },
        { date: '18 Des 2026', item: 'Pakan Layer', activity: 'Pemakaian', delta: '-68 Kg', isPositive: false, note: 'Konsumsi harian 3.200 ekor' },
        { date: '17 Des 2026', item: 'Telur Puyuh', activity: 'Panen Sore', delta: '+2.380 Butir', isPositive: true, note: 'Produksi Kandang Blok A & B' },
        { date: '16 Des 2026', item: 'Pakan Layer', activity: 'Pemakaian', delta: '-67 Kg', isPositive: false, note: 'Konsumsi harian 3.200 ekor' }
      ]
    };
  }

  const initialDemo = createDemoDataset();

  const state = {
    isDemo: true,
    isLoadingData: false,
    session: null,
    currentView: 'dashboard',
    period: 'month',
    eggStock: initialDemo.eggStock,
    feedStock: initialDemo.feedStock,
    summary: null,
    saleUnit: 'Kg',
    searchQuery: '',
    sortBy: 'date-desc',
    currentPage: 1,
    pageSize: 8,
    filterChips: [
      { id: 'Penjualan Telur', label: 'Penjualan Telur', field: 'category', active: false },
      { id: 'Pakan', label: 'Pakan', field: 'category', active: false },
      { id: 'Tunai', label: 'Tunai', field: 'payment', active: false },
      { id: 'Transfer', label: 'Transfer', field: 'payment', active: false }
    ],
    transactions: initialDemo.transactions,
    dailyIncome: initialDemo.dailyIncome,
    stockLogs: initialDemo.stockLogs
  };

  const DEMO_PERIOD_PRESETS = {
    month: {
      incomeOffset: 9952000,
      expenseOffset: 860000,
      txCountOffset: 32,
      incomeTrend: '+14,8%',
      expenseTrend: '+4,2%',
      profitTrend: '+21,5%',
      countTrend: '+6 order'
    },
    week: {
      incomeOffset: 0,
      expenseOffset: 0,
      txCountOffset: 0,
      incomeTrend: '+9,4%',
      expenseTrend: '-2,1%',
      profitTrend: '+15,2%',
      countTrend: '+3 order'
    },
    today: {
      incomeOffset: 0,
      expenseOffset: 0,
      txCountOffset: 0,
      incomeTrend: '+12,4%',
      expenseTrend: '0%',
      profitTrend: '+18,0%',
      countTrend: '2 order'
    }
  };

  const EXPENSE_COLORS = {
    'Pakan': 'rgb(108, 149, 255)',
    'Vitamin dan Obat': 'rgb(242, 153, 102)',
    'Kemasan': 'rgb(250, 224, 120)',
    'Listrik dan Air': 'rgb(104, 224, 158)',
    'Lain-lain': 'rgb(242, 116, 116)'
  };

  const MONTHS_SHORT_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const DAYS_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

  function calculateEggSale({ jumlah, satuan, hargaSatuan, butirPerKg = 90 }) {
    const qty = Number(jumlah);
    const price = Number(hargaSatuan);
    const unit = String(satuan || 'Kg');
    const ratio = Number(butirPerKg);

    if (!Number.isFinite(qty) || qty <= 0) {
      return { valid: false, error: 'Jumlah penjualan harus lebih dari 0.', total: 0, deductButir: 0, butirPerKg: 90 };
    }
    if (!Number.isFinite(price) || price <= 0) {
      return { valid: false, error: 'Harga satuan harus lebih dari 0.', total: 0, deductButir: 0, butirPerKg: 90 };
    }

    let resolvedRatio = 90;
    let deductButir = 0;

    if (unit === 'Tray') {
      deductButir = Math.round(qty * 90);
    } else if (unit === 'Kg') {
      if (!Number.isFinite(ratio) || ratio < 80 || ratio > 100) {
        return {
          valid: false,
          error: 'Konversi 1 Kg ke Butir harus berada di antara 80 sampai 100.',
          total: Math.round(qty * price),
          deductButir: 0,
          butirPerKg: ratio
        };
      }
      resolvedRatio = ratio;
      deductButir = Math.round(qty * resolvedRatio);
    } else if (unit === 'Butir') {
      deductButir = Math.round(qty);
    } else {
      return { valid: false, error: 'Satuan penjualan tidak valid.', total: 0, deductButir: 0, butirPerKg: 90 };
    }

    const total = Math.round(qty * price);
    return {
      valid: true,
      error: null,
      jumlah: qty,
      satuan: unit,
      hargaSatuan: price,
      butirPerKg: resolvedRatio,
      total,
      deductButir
    };
  }

  async function apiCall(actionOrPayload, extraPayload = {}) {
    let bodyObj;
    if (typeof actionOrPayload === 'string') {
      bodyObj = { action: actionOrPayload, ...extraPayload };
    } else if (actionOrPayload && typeof actionOrPayload === 'object') {
      bodyObj = { ...actionOrPayload };
    } else {
      throw new Error('Parameter action tidak valid.');
    }

    if (state.session && bodyObj.action !== 'login') {
      if (bodyObj.username === undefined) bodyObj.username = state.session.username;
      if (bodyObj.password === undefined) bodyObj.password = state.session.password;
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      throw new Error('Koneksi internet terputus. Periksa jaringan Anda lalu coba lagi.');
    }

    let response;
    try {
      response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain'
        },
        body: JSON.stringify(bodyObj)
      });
    } catch (_networkErr) {
      throw new Error('Gagal terhubung ke server Google Apps Script. Periksa koneksi internet Anda.');
    }

    let rawText = '';
    try {
      rawText = await response.text();
    } catch (_readErr) {
      throw new Error('Gagal membaca respon dari server.');
    }

    let data;
    try {
      data = JSON.parse(rawText);
    } catch (_parseErr) {
      if (rawText.includes('accounts.google.com') || rawText.toLowerCase().includes('<!doctype html')) {
        throw new Error(
          'Server mengembalikan halaman HTML (bukan JSON). Pastikan akses Web App Google Apps Script disetel ke "Anyone" / "Siapa saja".'
        );
      }
      throw new Error(`Respon server tidak valid (HTTP ${response.status}).`);
    }

    if (!data || data.ok === false) {
      const backendMsg =
        (data && (data.message || data.error || data.pesan || data.msg)) ||
        'Permintaan ditolak oleh server (ok: false).';
      throw new Error(backendMsg);
    }

    return data;
  }

  window.apiCall = apiCall;

  function toLocalISODate(d = new Date()) {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function parseAnyDate(input) {
    if (!input) {
      const now = new Date();
      return { iso: toLocalISODate(now), dateObj: now };
    }
    if (input instanceof Date && !Number.isNaN(input.getTime())) {
      return { iso: toLocalISODate(input), dateObj: input };
    }

    const str = String(input).trim();

    const isoMatch = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (isoMatch) {
      const y = Number(isoMatch[1]);
      const m = Number(isoMatch[2]);
      const d = Number(isoMatch[3]);
      const dt = new Date(y, m - 1, d);
      return { iso: toLocalISODate(dt), dateObj: dt };
    }

    const dmyMatch = str.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);
    if (dmyMatch) {
      const d = Number(dmyMatch[1]);
      const m = Number(dmyMatch[2]);
      const y = Number(dmyMatch[3]);
      const dt = new Date(y, m - 1, d);
      return { iso: toLocalISODate(dt), dateObj: dt };
    }

    const parsed = new Date(str);
    if (!Number.isNaN(parsed.getTime())) {
      return { iso: toLocalISODate(parsed), dateObj: parsed };
    }

    const fallback = new Date();
    return { iso: toLocalISODate(fallback), dateObj: fallback };
  }

  function formatDateLabelID(dateObj) {
    const d = String(dateObj.getDate()).padStart(2, '0');
    const m = MONTHS_SHORT_ID[dateObj.getMonth()];
    const y = dateObj.getFullYear();
    return `${d} ${m} ${y}`;
  }

  function formatShortDayMonthID(dateObj) {
    const d = dateObj.getDate();
    const m = MONTHS_SHORT_ID[dateObj.getMonth()];
    return `${d} ${m}`;
  }

  function formatFullTopbarDate(dateObj = new Date()) {
    const dayName = DAYS_ID[dateObj.getDay()];
    return `${dayName}, ${dateObj.getDate()} ${MONTHS_SHORT_ID[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
  }

  function parseCleanNumber(val) {
    if (typeof val === 'number') return Number.isFinite(val) ? val : 0;
    if (val === null || val === undefined || val === '') return 0;
    const str = String(val).trim();
    const direct = Number(str);
    if (Number.isFinite(direct)) return direct;
    const cleaned = str.replace(/[^0-9,-]/g, '').replace(/\./g, '').replace(',', '.');
    const num = Number(cleaned);
    return Number.isFinite(num) ? num : 0;
  }

  const formatRupiah = (num) => 'Rp ' + Math.round(Number(num) || 0).toLocaleString('id-ID');

  const formatShortRupiah = (num) => {
    const n = Number(num) || 0;
    if (n >= 1000000) {
      return 'Rp ' + (n / 1000000).toFixed(2).replace('.', ',') + ' Jt';
    }
    if (n >= 1000) {
      return 'Rp ' + Math.round(n / 1000).toLocaleString('id-ID') + ' rb';
    }
    return formatRupiah(n);
  };

  const formatNumber = (num) => (Number(num) || 0).toLocaleString('id-ID');

  function formatThousandInputValue(raw, allowDec = true) {
    const str = typeof raw === 'number' ? String(raw).replace('.', ',') : String(raw ?? '');
    const cleaned = allowDec ? str.replace(/[^0-9,]/g, '') : str.replace(/[^0-9]/g, '');
    if (!cleaned) return '';
    const [first, ...rest] = cleaned.split(',');
    const intRaw = first.replace(/^0+(?=\d)/, '');
    const intFormatted = intRaw.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return allowDec && rest.length > 0 ? `${intFormatted || '0'},${rest.join('')}` : intFormatted;
  }

  function parseInputNumber(val) {
    if (typeof val === 'number') return Number.isFinite(val) ? val : 0;
    const str = String(val ?? '').trim();
    if (!str) return 0;
    if (/^-?\d+\.\d{1,2}$/.test(str) && !str.includes(',')) return Number(str);
    const normalized = str.replace(/\./g, '').replace(',', '.').replace(/[^0-9.-]/g, '');
    const num = Number(normalized);
    return Number.isFinite(num) ? num : 0;
  }

  function attachThousandFormatter(input, { allowDecimal = true } = {}) {
    if (!input) return;
    const canDec = () => (typeof allowDecimal === 'function' ? allowDecimal() : Boolean(allowDecimal));
    input.value = formatThousandInputValue(input.value, canDec());
    input.addEventListener('input', () => {
      const dec = canDec();
      const prev = input.value;
      const sel = input.selectionStart ?? prev.length;
      const tokensBefore = formatThousandInputValue(prev.slice(0, sel), dec).replace(/\./g, '').length;
      const formatted = formatThousandInputValue(prev, dec);
      if (formatted === prev) return;
      input.value = formatted;
      let nextPos = 0;
      let seen = 0;
      const tokenChar = dec ? /[0-9,]/ : /[0-9]/;
      while (nextPos < formatted.length && seen < tokensBefore) {
        if (tokenChar.test(formatted[nextPos])) seen++;
        nextPos++;
      }
      if (typeof input.setSelectionRange === 'function') {
        input.setSelectionRange(nextPos, nextPos);
      }
    });
  }

  const showToast = (msg) => {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove('hidden');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.add('hidden');
    }, 3400);
  };

  function setButtonLoading(btn, isLoading, loadingText) {
    if (!btn) return;
    if (isLoading) {
      if (!btn.dataset.originalText) {
        btn.dataset.originalText = btn.textContent;
      }
      btn.disabled = true;
      btn.textContent = loadingText || 'Memproses...';
      btn.style.opacity = '0.65';
      btn.style.cursor = 'not-allowed';
    } else {
      btn.disabled = false;
      if (btn.dataset.originalText) {
        btn.textContent = btn.dataset.originalText;
      }
      btn.style.opacity = '';
      btn.style.cursor = '';
    }
  }

  function showFormError(formEl, message) {
    if (!formEl) return;
    let errEl = formEl.querySelector('.js-form-error');
    if (!errEl) {
      errEl = document.createElement('p');
      errEl.className = 'form-error js-form-error';
      errEl.setAttribute('role', 'alert');
      const footer = formEl.querySelector('.modal-footer');
      if (footer) {
        formEl.insertBefore(errEl, footer);
      } else {
        formEl.appendChild(errEl);
      }
    }
    if (message) {
      errEl.textContent = message;
      errEl.classList.remove('hidden');
    } else {
      errEl.textContent = '';
      errEl.classList.add('hidden');
    }
  }

  function isAdminUser() {
    if (state.isDemo || !state.session || !state.session.user) return false;
    return String(state.session.user.role || '').trim().toLowerCase() === 'admin';
  }

  function updateUserHeaderDisplay() {
    const greetingEl = document.querySelector('#view-dashboard .page-title');
    const avatarSpan = document.querySelector('.avatar-btn span');
    const avatarBtn = document.querySelector('.avatar-btn');
    const settingsBtn = document.getElementById('btn-settings');

    let displayName = 'Rhesa';
    if (!state.isDemo && state.session) {
      const u = state.session.user || {};
      displayName = String(u.nama || u.name || u.fullName || state.session.username || 'User').trim();
    }

    if (greetingEl) greetingEl.textContent = `Halo, ${displayName}`;
    if (avatarSpan) avatarSpan.textContent = (displayName.charAt(0) || 'U').toUpperCase();
    if (avatarBtn) avatarBtn.title = state.isDemo ? `${displayName} — Mode Demo` : `${displayName} — Akun Aktif`;
    if (settingsBtn) settingsBtn.classList.toggle('hidden', !isAdminUser());
  }

  function normalizeTransaction(raw, index, totalLen) {
    const parsedDate = parseAnyDate(raw.tanggal || raw.date || raw.waktu || raw.timestamp || raw.createdAt);
    const rawJenis = String(raw.jenis || raw.tipe || raw.type || '').trim().toLowerCase();
    const rawKategori = String(raw.kategori || raw.category || '').trim();

    let type = 'Pengeluaran';
    if (rawJenis === 'pemasukan' || rawJenis === 'income' || rawJenis === 'masuk') {
      type = 'Pemasukan';
    } else if (rawJenis === 'pengeluaran' || rawJenis === 'expense' || rawJenis === 'keluar') {
      type = 'Pengeluaran';
    } else if (rawKategori.toLowerCase().includes('penjualan')) {
      type = 'Pemasukan';
    }

    const category = rawKategori || (type === 'Pemasukan' ? 'Penjualan Telur' : 'Lain-lain');
    const note = String(raw.keterangan || raw.catatan || raw.deskripsi || raw.note || category).trim();

    const qtyNum = parseCleanNumber(raw.jumlah ?? raw.qty ?? raw.kuantitas);
    const unit = String(raw.satuan || raw.unit || '').trim();
    let qtyDisplay = '-';
    if (typeof raw.qty === 'string' && /[a-zA-Z]/.test(raw.qty)) {
      qtyDisplay = raw.qty.trim();
    } else if (qtyNum > 0 && unit) {
      qtyDisplay = `${formatNumber(qtyNum)} ${unit}`;
    } else if (qtyNum > 0) {
      qtyDisplay = formatNumber(qtyNum);
    }

    const hargaSatuan = parseCleanNumber(raw.hargaSatuan ?? raw.harga);
    let nominal = parseCleanNumber(raw.total ?? raw.nominal ?? raw.jumlahRp ?? raw.nilai);
    if (nominal <= 0 && qtyNum > 0 && hargaSatuan > 0) {
      nominal = Math.round(qtyNum * hargaSatuan);
    }

    const rawPay = String(raw.metodeBayar || raw.pembayaran || raw.metode || raw.payment || 'Tunai').trim();
    let payment = rawPay || 'Tunai';
    if (payment.toLowerCase() === 'tunai' || payment.toLowerCase() === 'cash') payment = 'Tunai';
    else if (payment.toLowerCase() === 'transfer' || payment.toLowerCase() === 'tf') payment = 'Transfer';
    else if (payment.toLowerCase() === 'qris') payment = 'QRIS';

    const fallbackNum = String(1000 + (totalLen - index));
    const id = String(raw.id || raw.idTransaksi || raw.kode || `TRX-${fallbackNum}`).trim();

    return {
      id,
      date: parsedDate.iso,
      dateObj: parsedDate.dateObj,
      dateLabel: formatDateLabelID(parsedDate.dateObj),
      category,
      note,
      qty: qtyDisplay,
      nominal,
      payment,
      type
    };
  }

  function normalizeStockLog(raw) {
    const parsedDate = parseAnyDate(raw.tanggal || raw.date || raw.waktu || raw.timestamp || raw.createdAt);
    const rawBarang = String(raw.barang || raw.item || raw.jenisBarang || 'Telur').trim();
    const isPakan = rawBarang.toLowerCase().includes('pakan');
    const itemLabel = isPakan ? 'Pakan Layer' : rawBarang.toLowerCase().includes('telur') ? 'Telur Puyuh' : rawBarang;

    const rawTipe = String(raw.tipe || raw.aksi || raw.jenis || raw.type || '').trim().toLowerCase();
    const rawQty = parseCleanNumber(raw.jumlah ?? raw.qty ?? raw.perubahan ?? raw.delta ?? 0);

    let isPositive = true;
    if (rawTipe === 'keluar' || rawTipe === 'kurang' || rawTipe === 'pemakaian' || rawTipe === 'penjualan' || rawQty < 0) {
      isPositive = false;
    } else if (rawTipe === 'masuk' || rawTipe === 'tambah' || rawTipe === 'panen' || rawTipe === 'pembelian') {
      isPositive = true;
    }

    const absQty = Math.abs(rawQty);
    const unit = String(raw.satuan || raw.unit || (isPakan ? 'Kg' : 'Butir')).trim();
    const delta =
      typeof raw.delta === 'string' && raw.delta.trim()
        ? raw.delta.trim()
        : `${isPositive ? '+' : '-'}${formatNumber(absQty)} ${unit}`;

    const defaultActivity = isPakan
      ? isPositive
        ? 'Pembelian Pakan'
        : 'Pemakaian Pakan'
      : isPositive
        ? 'Panen Telur'
        : 'Penjualan / Keluar';

    const activity = String(raw.aktivitas || raw.activity || raw.kegiatan || defaultActivity).trim();
    const note = String(raw.keterangan || raw.catatan || raw.note || '-').trim();

    return {
      rawDate: parsedDate.iso,
      date: formatDateLabelID(parsedDate.dateObj),
      item: itemLabel,
      activity,
      delta,
      isPositive,
      note
    };
  }

  function buildDynamicDailyIncome(transactions) {
    const incomeTxs = transactions.filter((t) => t.type === 'Pemasukan');
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let anchorDate = today;
    const sevenDaysAgoISO = toLocalISODate(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6));
    const todayISO = toLocalISODate(today);
    const hasRecent = incomeTxs.some((t) => t.date >= sevenDaysAgoISO && t.date <= todayISO);

    if (!hasRecent && incomeTxs.length > 0) {
      const sortedDates = incomeTxs.map((t) => t.date).sort();
      const latestISO = sortedDates[sortedDates.length - 1];
      anchorDate = parseAnyDate(latestISO).dateObj;
    }

    const buckets = [];
    const mapByISO = {};
    for (let offset = 6; offset >= 0; offset--) {
      const d = new Date(anchorDate.getFullYear(), anchorDate.getMonth(), anchorDate.getDate() - offset);
      const iso = toLocalISODate(d);
      const entry = { iso, label: formatShortDayMonthID(d), value: 0 };
      buckets.push(entry);
      mapByISO[iso] = entry;
    }

    incomeTxs.forEach((tx) => {
      if (mapByISO[tx.date]) {
        mapByISO[tx.date].value += tx.nominal;
      }
    });

    return buckets;
  }

  function applyBackendData(res) {
    const root = (res && typeof res.data === 'object' && !Array.isArray(res.data) ? res.data : res) || {};
    const summarySrc = root.summary || root.ringkasan || root.kpi || root.rekap || root;

    const rawTxList = Array.isArray(root.transaksi)
      ? root.transaksi
      : Array.isArray(root.transactions)
        ? root.transactions
        : Array.isArray(res.transaksi)
          ? res.transaksi
          : [];

    const rawStokList = Array.isArray(root.stok)
      ? root.stok
      : Array.isArray(root.riwayatStok)
        ? root.riwayatStok
        : Array.isArray(root.logStok)
          ? root.logStok
          : Array.isArray(res.stok)
            ? res.stok
            : [];

    const normalizedTx = rawTxList.map((item, idx) => normalizeTransaction(item, idx, rawTxList.length));
    normalizedTx.sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id));

    const normalizedStok = rawStokList.map((item) => normalizeStockLog(item));
    normalizedStok.sort((a, b) => (b.rawDate || '').localeCompare(a.rawDate || ''));

    const computedIncome = normalizedTx
      .filter((t) => t.type === 'Pemasukan')
      .reduce((acc, t) => acc + t.nominal, 0);
    const computedExpense = normalizedTx
      .filter((t) => t.type === 'Pengeluaran')
      .reduce((acc, t) => acc + t.nominal, 0);

    const hasPemasukan = summarySrc.pemasukan !== undefined || summarySrc.totalPemasukan !== undefined;
    const hasPengeluaran = summarySrc.pengeluaran !== undefined || summarySrc.totalPengeluaran !== undefined;
    const hasLaba = summarySrc.laba !== undefined || summarySrc.labaBersih !== undefined;

    const pemasukan = hasPemasukan
      ? parseCleanNumber(summarySrc.pemasukan ?? summarySrc.totalPemasukan)
      : computedIncome;
    const pengeluaran = hasPengeluaran
      ? parseCleanNumber(summarySrc.pengeluaran ?? summarySrc.totalPengeluaran)
      : computedExpense;
    const laba = hasLaba
      ? parseCleanNumber(summarySrc.laba ?? summarySrc.labaBersih)
      : pemasukan - pengeluaran;

    const stokTelur = Math.max(
      0,
      Math.round(parseCleanNumber(summarySrc.stokTelur ?? summarySrc.totalStokTelur ?? root.stokTelur ?? 0))
    );
    const stokPakan = Math.max(
      0,
      Number(parseCleanNumber(summarySrc.stokPakan ?? summarySrc.totalStokPakan ?? root.stokPakan ?? 0).toFixed(2))
    );

    state.summary = { pemasukan, pengeluaran, laba, stokTelur, stokPakan };
    state.eggStock = stokTelur;
    state.feedStock = stokPakan;
    state.transactions = normalizedTx;
    state.stockLogs = normalizedStok;
    state.dailyIncome = buildDynamicDailyIncome(normalizedTx);

    refreshAll();
  }

  async function loadLiveData({ silent = false } = {}) {
    if (state.isDemo) return;
    state.isLoadingData = true;
    if (!silent) showToast('Memuat data terbaru dari Google Sheets...');

    try {
      const res = await apiCall('getData');
      applyBackendData(res);
      if (!silent) showToast('Data Google Sheets berhasil disinkronkan.');
    } catch (err) {
      showToast(err.message || 'Gagal memuat data dari Google Sheets.');
      throw err;
    } finally {
      state.isLoadingData = false;
    }
  }

  function resetToDemoData() {
    const demo = createDemoDataset();
    state.isDemo = true;
    state.summary = null;
    state.eggStock = demo.eggStock;
    state.feedStock = demo.feedStock;
    state.transactions = demo.transactions;
    state.dailyIncome = demo.dailyIncome;
    state.stockLogs = demo.stockLogs;
    state.currentPage = 1;
    updateUserHeaderDisplay();
    refreshAll();
  }

  function saveSession(username, password, user, remember = true) {
    const sessionObj = { username, password, user: user || { username } };
    state.session = sessionObj;
    const serialized = JSON.stringify(sessionObj);
    if (remember) {
      localStorage.setItem(SESSION_KEY, serialized);
      sessionStorage.removeItem(SESSION_KEY);
    } else {
      sessionStorage.setItem(SESSION_KEY, serialized);
      localStorage.removeItem(SESSION_KEY);
    }
  }

  function clearSession() {
    state.session = null;
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  }

  function readStoredSession() {
    for (const storage of [localStorage, sessionStorage]) {
      try {
        const raw = storage.getItem(SESSION_KEY);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        if (parsed && parsed.username && parsed.password) {
          return parsed;
        }
      } catch (_e) {
        storage.removeItem(SESSION_KEY);
      }
    }
    return null;
  }

  const switchView = (viewName) => {
    state.currentView = viewName;
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.sidebar-nav .nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  document.querySelectorAll('.sidebar-nav .nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.querySelectorAll('[data-nav]').forEach((el) => {
    el.addEventListener('click', () => switchView(el.dataset.nav));
  });

  const loginOverlay = document.getElementById('login-overlay');
  const loginForm = document.getElementById('login-form');
  const loginError = document.getElementById('login-error');
  const loginSubmitBtn = loginForm.querySelector('button[type="submit"]');
  const demoModeBtn = document.getElementById('btn-demo-mode');

  function showLoginError(msg) {
    if (!loginError) return;
    if (msg) {
      loginError.textContent = msg;
      loginError.classList.remove('hidden');
    } else {
      loginError.classList.add('hidden');
    }
  }

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value.trim();

    if (!username || !password) {
      showLoginError('Username dan password wajib diisi, atau pilih Mode Demo.');
      return;
    }

    showLoginError('');
    setButtonLoading(loginSubmitBtn, true, 'Memverifikasi...');
    demoModeBtn.disabled = true;

    try {
      const res = await apiCall('login', { username, password });
      const rawUser = res.user || (res.data && res.data.user) || {};
      const userObj = {
        ...rawUser,
        username: rawUser.username || username,
        nama: rawUser.nama || rawUser.name || res.nama || res.name || username,
        role: rawUser.role || res.role || (res.data && res.data.role) || 'Staf'
      };

      const rememberEl = document.getElementById('login-remember');
      saveSession(username, password, userObj, rememberEl ? rememberEl.checked : true);
      state.isDemo = false;
      updateUserHeaderDisplay();
      loginOverlay.classList.add('hidden');

      await loadLiveData({ silent: true });
      const greetingName = userObj.nama || userObj.name || username;
      showToast(`Login berhasil! Selamat datang, ${greetingName}.`);
    } catch (err) {
      clearSession();
      showLoginError(err.message || 'Username atau password salah.');
    } finally {
      setButtonLoading(loginSubmitBtn, false);
      demoModeBtn.disabled = false;
    }
  });

  demoModeBtn.addEventListener('click', () => {
    clearSession();
    showLoginError('');
    resetToDemoData();
    loginOverlay.classList.add('hidden');
    showToast('Masuk sebagai Mode Demo (data lokal)');
  });

  document.getElementById('btn-logout').addEventListener('click', () => {
    clearSession();
    state.isDemo = true;
    document.getElementById('login-password').value = '';
    showLoginError('');
    if (typeof closeAccountModal === 'function') closeAccountModal();
    updateUserHeaderDisplay();
    loginOverlay.classList.remove('hidden');
    showToast('Sesi telah keluar.');
  });

  const topbarDateEl = document.getElementById('topbar-date');
  if (topbarDateEl) {
    topbarDateEl.textContent = formatFullTopbarDate(new Date());
  }

  const notifBtn = document.getElementById('btn-notifications');
  const notifPopover = document.getElementById('notif-popover');

  notifBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    notifPopover.classList.toggle('hidden');
  });

  document.addEventListener('click', (e) => {
    if (!notifPopover.contains(e.target) && e.target !== notifBtn) {
      notifPopover.classList.add('hidden');
    }
  });

  const accountModal = document.getElementById('account-modal');
  const formAddAccount = document.getElementById('form-add-account');
  const accUsernameInput = document.getElementById('acc-username');
  const accPasswordInput = document.getElementById('acc-password');
  const accNamaInput = document.getElementById('acc-nama');
  const accRoleSelect = document.getElementById('acc-role');
  const btnSubmitAccount = document.getElementById('btn-submit-account');
  let isSubmittingAccount = false;

  function openAccountModal() {
    if (!isAdminUser() || isSubmittingAccount) return;
    showFormError(formAddAccount, '');
    accountModal.classList.remove('hidden');
  }

  function closeAccountModal() {
    if (isSubmittingAccount || !accountModal) return;
    showFormError(formAddAccount, '');
    accountModal.classList.add('hidden');
  }

  document.getElementById('btn-settings').addEventListener('click', () => {
    if (!isAdminUser()) return;
    openAccountModal();
  });

  document.getElementById('btn-close-account-modal').addEventListener('click', closeAccountModal);
  document.getElementById('btn-cancel-account-modal').addEventListener('click', closeAccountModal);
  accountModal.addEventListener('click', (e) => {
    if (e.target === accountModal) closeAccountModal();
  });

  [accUsernameInput, accPasswordInput, accNamaInput, accRoleSelect].forEach((el) => {
    el.addEventListener('input', () => showFormError(formAddAccount, ''));
  });

  formAddAccount.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isSubmittingAccount) return;

    if (!isAdminUser()) {
      showFormError(formAddAccount, 'Hanya Admin yang dapat menambahkan akun baru.');
      return;
    }

    const username = accUsernameInput.value.trim();
    const password = accPasswordInput.value;
    const nama = accNamaInput.value.trim();
    const role = accRoleSelect.value === 'Admin' ? 'Admin' : 'Staf';

    if (!username) {
      showFormError(formAddAccount, 'Username wajib diisi.');
      return;
    }
    if (/\s/.test(username)) {
      showFormError(formAddAccount, 'Username tidak boleh mengandung spasi.');
      return;
    }
    if (!password || password.length < 6) {
      showFormError(formAddAccount, 'Password minimal 6 karakter.');
      return;
    }
    if (!nama) {
      showFormError(formAddAccount, 'Nama lengkap wajib diisi.');
      return;
    }

    showFormError(formAddAccount, '');
    isSubmittingAccount = true;
    setButtonLoading(btnSubmitAccount, true, 'Menyimpan...');

    try {
      await apiCall('addUser', {
        data: {
          username,
          password,
          nama,
          role
        }
      });

      formAddAccount.reset();
      accRoleSelect.value = 'Staf';
      isSubmittingAccount = false;
      setButtonLoading(btnSubmitAccount, false);
      closeAccountModal();
      showToast(`Akun ${nama} (${role}) berhasil ditambahkan!`);
    } catch (err) {
      isSubmittingAccount = false;
      setButtonLoading(btnSubmitAccount, false);
      showFormError(formAddAccount, err.message || 'Gagal menambahkan akun baru.');
      showToast(err.message || 'Gagal menambahkan akun baru.');
    }
  });

  document.getElementById('btn-calendar').addEventListener('click', () => {
    const sel = document.getElementById('period-filter');
    const order = ['month', 'week', 'today'];
    const nextIdx = (order.indexOf(sel.value) + 1) % order.length;
    sel.value = order[nextIdx];
    state.period = sel.value;
    renderDashboard();
    showToast(`Periode diubah ke: ${sel.options[sel.selectedIndex].text}`);
  });

  document.getElementById('period-filter').addEventListener('change', (e) => {
    state.period = e.target.value;
    renderDashboard();
  });

  const globalSearch = document.getElementById('global-search');
  globalSearch.addEventListener('input', (e) => {
    state.searchQuery = e.target.value.trim().toLowerCase();
    document.getElementById('tx-search').value = e.target.value;
    state.currentPage = 1;
    if (state.searchQuery && state.currentView !== 'transaksi') {
      switchView('transaksi');
    }
    renderTransactionTable();
  });

  function computeKPIs() {
    if (state.isDemo) {
      let txs = state.transactions;
      if (state.period === 'today') {
        txs = txs.filter((t) => t.date === '2026-12-19');
      } else if (state.period === 'week') {
        txs = txs.filter((t) => t.date >= '2026-12-13');
      }

      const baseIncome = txs.filter((t) => t.type === 'Pemasukan').reduce((s, t) => s + t.nominal, 0);
      const baseExpense = txs.filter((t) => t.type === 'Pengeluaran').reduce((s, t) => s + t.nominal, 0);
      const preset = DEMO_PERIOD_PRESETS[state.period];

      const totalIncome = baseIncome + preset.incomeOffset;
      const totalExpense = baseExpense + preset.expenseOffset;
      const netProfit = totalIncome - totalExpense;
      const totalCount = txs.length + preset.txCountOffset;

      return {
        totalIncome,
        totalExpense,
        netProfit,
        totalCount,
        incomeTrend: preset.incomeTrend,
        expenseTrend: preset.expenseTrend,
        profitTrend: preset.profitTrend,
        countTrend: preset.countTrend
      };
    }

    const todayISO = toLocalISODate(new Date());
    const now = new Date();
    const weekAgoISO = toLocalISODate(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6));
    const monthPrefix = todayISO.slice(0, 7);

    let filteredTxs = state.transactions;
    if (state.period === 'today') {
      filteredTxs = state.transactions.filter((t) => t.date === todayISO);
    } else if (state.period === 'week') {
      filteredTxs = state.transactions.filter((t) => t.date >= weekAgoISO && t.date <= todayISO);
    }

    let totalIncome;
    let totalExpense;
    let netProfit;

    if (state.period === 'month' && state.summary) {
      totalIncome = state.summary.pemasukan;
      totalExpense = state.summary.pengeluaran;
      netProfit = state.summary.laba;
    } else {
      totalIncome = filteredTxs.filter((t) => t.type === 'Pemasukan').reduce((s, t) => s + t.nominal, 0);
      totalExpense = filteredTxs.filter((t) => t.type === 'Pengeluaran').reduce((s, t) => s + t.nominal, 0);
      netProfit = totalIncome - totalExpense;
    }

    const totalCount = state.period === 'month' ? state.transactions.length : filteredTxs.length;
    const marginPct = totalIncome > 0 ? ((netProfit / totalIncome) * 100).toFixed(1).replace('.', ',') : '0';
    const monthCount = state.transactions.filter((t) => t.date.startsWith(monthPrefix)).length;

    return {
      totalIncome,
      totalExpense,
      netProfit,
      totalCount,
      incomeTrend: 'Live Data',
      expenseTrend: totalIncome > 0 ? `${Math.round((totalExpense / totalIncome) * 100)}% rasio` : '0%',
      profitTrend: `${marginPct}%`,
      countTrend: `${monthCount || totalCount} entri`
    };
  }

  function renderDashboard() {
    const kpi = computeKPIs();

    document.getElementById('kpi-income').textContent = formatRupiah(kpi.totalIncome);
    document.getElementById('kpi-expense').textContent = formatRupiah(kpi.totalExpense);
    document.getElementById('kpi-profit').textContent = formatRupiah(kpi.netProfit);
    document.getElementById('kpi-count').textContent = formatNumber(kpi.totalCount);

    document.getElementById('kpi-income-trend').textContent = kpi.incomeTrend;
    document.getElementById('kpi-expense-trend').textContent = kpi.expenseTrend;

    const profitTrendEl = document.getElementById('kpi-profit-trend');
    profitTrendEl.textContent = kpi.profitTrend;
    profitTrendEl.className = `trend-pill ${kpi.netProfit >= 0 ? 'pill-mint' : 'pill-red'}`;

    document.getElementById('kpi-count-trend').textContent = kpi.countTrend;

    document.getElementById('dash-egg-stock').textContent = formatNumber(state.eggStock);
    document.getElementById('dash-egg-tray').textContent = `≈ ${Math.floor(state.eggStock / 90)} Tray siap jual`;
    const eggBadge = document.getElementById('egg-stock-badge');
    if (state.eggStock <= 0) {
      eggBadge.textContent = 'Stok Habis';
      eggBadge.className = 'status-badge badge-red';
    } else if (state.eggStock < 3000) {
      eggBadge.textContent = 'Stok Menipis';
      eggBadge.className = 'status-badge badge-yellow';
    } else {
      eggBadge.textContent = 'Stok Aman';
      eggBadge.className = 'status-badge badge-mint';
    }

    document.getElementById('dash-feed-stock').textContent = formatNumber(state.feedStock);
    const feedDays = state.feedStock > 0 ? Math.max(1, Math.round(state.feedStock / 68)) : 0;
    document.getElementById('dash-feed-days').textContent =
      state.feedStock > 0 ? `Estimasi cukup ${feedDays} hari` : 'Stok pakan kosong';
    const feedBadge = document.getElementById('feed-stock-badge');
    if (state.feedStock < 150) {
      feedBadge.textContent = 'Segera Restock';
      feedBadge.className = 'status-badge badge-red';
    } else if (state.feedStock < 400) {
      feedBadge.textContent = 'Perlu Pantau';
      feedBadge.className = 'status-badge badge-yellow';
    } else {
      feedBadge.textContent = 'Stok Aman';
      feedBadge.className = 'status-badge badge-mint';
    }

    renderBarChart();
    renderDonutChart();
  }

  function renderBarChart() {
    const svg = document.getElementById('bar-chart-svg');
    const tooltip = document.getElementById('bar-tooltip');
    const wrap = document.getElementById('bar-chart-wrap');
    const data = state.dailyIncome && state.dailyIncome.length > 0 ? state.dailyIncome : buildDynamicDailyIncome([]);

    const width = 560;
    const height = 220;
    const padLeft = 52;
    const padRight = 14;
    const padTop = 18;
    const padBottom = 34;
    const chartW = width - padLeft - padRight;
    const chartH = height - padTop - padBottom;

    const rawMax = Math.max(...data.map((d) => d.value), 0);
    const stepUnit = rawMax > 2000000 ? 1000000 : rawMax >= 400000 ? 500000 : 100000;
    const ceilVal = Math.max(stepUnit * 4, Math.ceil(rawMax / stepUnit) * stepUnit);
    const steps = 4;

    let html = '';

    for (let i = 0; i <= steps; i++) {
      const ratio = i / steps;
      const y = padTop + chartH - ratio * chartH;
      const val = Math.round(ceilVal * ratio);
      const label =
        val === 0
          ? '0'
          : val >= 1000000
            ? (val / 1000000).toFixed(1).replace('.0', '').replace('.', ',') + 'jt'
            : Math.round(val / 1000) + 'rb';

      html += `<line x1="${padLeft}" y1="${y}" x2="${width - padRight}" y2="${y}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3 4" />`;
      html += `<text x="${padLeft - 10}" y="${y + 4}" text-anchor="end" fill="#696E7C" font-size="11" font-weight="600">${label}</text>`;
    }

    const slotW = chartW / data.length;
    const barW = Math.min(36, slotW * 0.54);

    data.forEach((d, idx) => {
      const barH = d.value > 0 ? Math.max(8, (d.value / ceilVal) * chartH) : 4;
      const x = padLeft + idx * slotW + (slotW - barW) / 2;
      const y = padTop + chartH - barH;
      const barOpacity = d.value > 0 ? '1' : '0.22';

      html += `
        <rect class="bar-rect"
          x="${x}" y="${y}" width="${barW}" height="${barH}" rx="10"
          fill="rgb(108, 149, 255)"
          opacity="${barOpacity}"
          data-label="${d.label}"
          data-value="${d.value}" />
        <text x="${x + barW / 2}" y="${height - 10}" text-anchor="middle" fill="#8E929F" font-size="11.5" font-weight="500">${d.label}</text>
      `;
    });

    svg.innerHTML = html;

    svg.querySelectorAll('.bar-rect').forEach((rect) => {
      rect.addEventListener('mouseenter', () => {
        const val = Number(rect.dataset.value);
        const lbl = rect.dataset.label;
        tooltip.textContent = `${lbl}: ${formatRupiah(val)}`;
        tooltip.classList.remove('hidden');

        const svgRect = svg.getBoundingClientRect();
        const wrapRect = wrap.getBoundingClientRect();
        const rx = Number(rect.getAttribute('x')) + Number(rect.getAttribute('width')) / 2;
        const ry = Number(rect.getAttribute('y'));

        const leftPx = (rx / width) * svgRect.width + (svgRect.left - wrapRect.left);
        const topPx = (ry / height) * svgRect.height + (svgRect.top - wrapRect.top);
        tooltip.style.left = `${leftPx}px`;
        tooltip.style.top = `${topPx}px`;
      });

      rect.addEventListener('mouseleave', () => {
        tooltip.classList.add('hidden');
      });
    });
  }

  function renderDonutChart() {
    const svg = document.getElementById('donut-chart-svg');
    const legend = document.getElementById('donut-legend');
    const tooltip = document.getElementById('donut-tooltip');
    const wrap = document.getElementById('donut-chart-wrap');
    const centerLabel = document.getElementById('donut-center-label');
    const centerVal = document.getElementById('donut-center-val');

    const categories = ['Pakan', 'Vitamin dan Obat', 'Kemasan', 'Listrik dan Air', 'Lain-lain'];
    const totals = {};
    categories.forEach((c) => {
      totals[c] = 0;
    });

    state.transactions
      .filter((t) => t.type === 'Pengeluaran')
      .forEach((t) => {
        const matched = categories.find((c) => c.toLowerCase() === String(t.category).toLowerCase());
        const cat = matched || 'Lain-lain';
        totals[cat] += t.nominal;
      });

    const realTotal = Object.values(totals).reduce((a, b) => a + b, 0);
    centerLabel.textContent = 'Total Biaya';
    centerVal.textContent = formatShortRupiah(realTotal);

    const cx = 100;
    const cy = 100;
    const r = 72;
    const circumference = 2 * Math.PI * r;
    let offset = 0;
    let svgHtml = '';
    let legendHtml = '';

    if (realTotal <= 0) {
      svgHtml = `
        <circle cx="${cx}" cy="${cy}" r="${r}"
          fill="transparent"
          stroke="rgba(255,255,255,0.08)"
          stroke-width="24" />
      `;
    }

    categories.forEach((cat) => {
      const val = totals[cat];
      const pct = realTotal > 0 ? val / realTotal : 0;
      const dash = pct * circumference;
      const color = EXPENSE_COLORS[cat];

      if (realTotal > 0 && dash > 0) {
        svgHtml += `
          <circle class="donut-segment"
            cx="${cx}" cy="${cy}" r="${r}"
            fill="transparent"
            stroke="${color}"
            stroke-width="24"
            stroke-dasharray="${dash} ${circumference - dash}"
            stroke-dashoffset="${-offset}"
            data-cat="${cat}"
            data-val="${val}"
            data-pct="${(pct * 100).toFixed(1)}" />
        `;
        offset += dash;
      }

      legendHtml += `
        <li>
          <span class="legend-left">
            <span class="legend-dot" style="background:${color}"></span>
            <span class="legend-name">${cat}</span>
          </span>
          <span class="legend-val">${formatShortRupiah(val)}</span>
        </li>
      `;
    });

    svg.innerHTML = svgHtml;
    legend.innerHTML = legendHtml;

    svg.querySelectorAll('.donut-segment').forEach((seg) => {
      seg.addEventListener('mouseenter', (e) => {
        const cat = seg.dataset.cat;
        const val = Number(seg.dataset.val);
        const pct = seg.dataset.pct;

        centerLabel.textContent = cat;
        centerVal.textContent = `${pct}%`;

        tooltip.textContent = `${cat}: ${formatRupiah(val)} (${pct}%)`;
        tooltip.classList.remove('hidden');

        const rect = wrap.getBoundingClientRect();
        tooltip.style.left = `${e.clientX - rect.left}px`;
        tooltip.style.top = `${e.clientY - rect.top}px`;
      });

      seg.addEventListener('mousemove', (e) => {
        const rect = wrap.getBoundingClientRect();
        tooltip.style.left = `${e.clientX - rect.left}px`;
        tooltip.style.top = `${e.clientY - rect.top}px`;
      });

      seg.addEventListener('mouseleave', () => {
        tooltip.classList.add('hidden');
        centerLabel.textContent = 'Total Biaya';
        centerVal.textContent = formatShortRupiah(realTotal);
      });
    });
  }

  function renderSummaryStrips() {
    const targetToday = state.isDemo ? '2026-12-19' : toLocalISODate(new Date());

    const todaySales = state.transactions
      .filter((t) => t.date === targetToday && t.type === 'Pemasukan')
      .reduce((s, t) => s + t.nominal, 0);

    const feedExp = state.transactions
      .filter((t) => String(t.category).toLowerCase() === 'pakan' && t.type === 'Pengeluaran')
      .reduce((s, t) => s + t.nominal, 0);

    document.getElementById('sum-today-sales').textContent = formatRupiah(todaySales);
    document.getElementById('sum-feed-expense').textContent = formatRupiah(feedExp);
    document.getElementById('sum-egg-stock').textContent = `${formatNumber(state.eggStock)} Butir`;
    document.getElementById('sum-feed-stock').textContent = `${formatNumber(state.feedStock)} Kg`;
  }

  function renderFilterChips() {
    const wrap = document.getElementById('filter-chips-wrap');
    let html = '';

    state.filterChips.forEach((chip) => {
      html += `
        <span class="filter-chip ${chip.active ? '' : 'inactive'}" data-chip-id="${chip.id}">
          <button type="button" class="filter-chip-label" data-toggle-chip="${chip.id}">${chip.label}</button>
          <button type="button" class="filter-chip-close" data-remove-chip="${chip.id}" aria-label="Hapus filter ${chip.label}">&times;</button>
        </span>
      `;
    });

    html += `<button type="button" id="btn-clear-filters" class="clear-all-btn">Clear all</button>`;
    wrap.innerHTML = html;

    wrap.querySelectorAll('[data-toggle-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chip = state.filterChips.find((c) => c.id === btn.dataset.toggleChip);
        if (chip) chip.active = !chip.active;
        state.currentPage = 1;
        renderFilterChips();
        renderTransactionTable();
      });
    });

    wrap.querySelectorAll('[data-remove-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filterChips = state.filterChips.filter((c) => c.id !== btn.dataset.removeChip);
        state.currentPage = 1;
        renderFilterChips();
        renderTransactionTable();
      });
    });

    document.getElementById('btn-clear-filters').addEventListener('click', () => {
      state.searchQuery = '';
      document.getElementById('tx-search').value = '';
      document.getElementById('global-search').value = '';
      state.filterChips = [
        { id: 'Penjualan Telur', label: 'Penjualan Telur', field: 'category', active: false },
        { id: 'Pakan', label: 'Pakan', field: 'category', active: false },
        { id: 'Tunai', label: 'Tunai', field: 'payment', active: false },
        { id: 'Transfer', label: 'Transfer', field: 'payment', active: false }
      ];
      state.currentPage = 1;
      renderFilterChips();
      renderTransactionTable();
    });
  }

  function getFilteredTransactions() {
    const activeChips = state.filterChips.filter((c) => c.active);

    let list = state.transactions.filter((tx) => {
      if (state.searchQuery) {
        const hay = `${tx.id} ${tx.category} ${tx.note} ${tx.payment} ${tx.dateLabel} ${tx.type}`.toLowerCase();
        if (!hay.includes(state.searchQuery)) return false;
      }

      if (activeChips.length > 0) {
        const catChips = activeChips.filter((c) => c.field === 'category').map((c) => c.id.toLowerCase());
        const payChips = activeChips.filter((c) => c.field === 'payment').map((c) => c.id.toLowerCase());
        if (catChips.length > 0 && !catChips.includes(String(tx.category).toLowerCase())) return false;
        if (payChips.length > 0 && !payChips.includes(String(tx.payment).toLowerCase())) return false;
      }

      return true;
    });

    list = [...list].sort((a, b) => {
      if (state.sortBy === 'date-desc') return b.date.localeCompare(a.date) || b.id.localeCompare(a.id);
      if (state.sortBy === 'date-asc') return a.date.localeCompare(b.date) || a.id.localeCompare(b.id);
      if (state.sortBy === 'amount-desc') return b.nominal - a.nominal;
      if (state.sortBy === 'amount-asc') return a.nominal - b.nominal;
      return 0;
    });

    return list;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderTransactionTable() {
    const list = getFilteredTransactions();
    const totalPages = Math.max(1, Math.ceil(list.length / state.pageSize));
    if (state.currentPage > totalPages) state.currentPage = totalPages;

    const start = (state.currentPage - 1) * state.pageSize;
    const pageRows = list.slice(start, start + state.pageSize);

    document.getElementById('tx-counter').textContent = `${list.length} entri`;
    document.getElementById('page-indicator').textContent = `${state.currentPage} / ${totalPages}`;
    document.getElementById('btn-prev-page').disabled = state.currentPage <= 1;
    document.getElementById('btn-next-page').disabled = state.currentPage >= totalPages;

    const tbody = document.getElementById('tx-table-body');
    if (pageRows.length === 0) {
      const emptyMsg = state.isLoadingData
        ? 'Sedang memuat data dari Google Sheets...'
        : 'Tidak ada transaksi yang cocok dengan filter.';
      tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:#8e929f;padding:28px;">${emptyMsg}</td></tr>`;
      return;
    }

    tbody.innerHTML = pageRows
      .map((tx) => {
        const isIncome = tx.type === 'Pemasukan';
        const typeClass = isIncome ? 'pill-mint' : 'pill-red';
        const amountClass = isIncome ? 'tx-amount-in' : 'tx-amount-out';
        const sign = isIncome ? '+' : '-';
        const payClass =
          tx.payment === 'Transfer'
            ? 'pill-periwinkle'
            : tx.payment === 'QRIS'
              ? 'pill-yellow'
              : 'pill-orange';

        return `
        <tr>
          <td class="tx-id">${escapeHtml(tx.id)}</td>
          <td>${escapeHtml(tx.dateLabel)}</td>
          <td>${escapeHtml(tx.category)}</td>
          <td>${escapeHtml(tx.note)}</td>
          <td>${escapeHtml(tx.qty)}</td>
          <td class="${amountClass}">${sign} ${formatRupiah(tx.nominal)}</td>
          <td><span class="status-badge ${payClass}">${escapeHtml(tx.payment)}</span></td>
          <td><span class="status-badge ${typeClass}">${escapeHtml(tx.type)}</span></td>
        </tr>
      `;
      })
      .join('');
  }

  document.getElementById('tx-search').addEventListener('input', (e) => {
    state.searchQuery = e.target.value.trim().toLowerCase();
    document.getElementById('global-search').value = e.target.value;
    state.currentPage = 1;
    renderTransactionTable();
  });

  document.getElementById('tx-sort').addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    state.currentPage = 1;
    renderTransactionTable();
  });

  document.getElementById('btn-prev-page').addEventListener('click', () => {
    if (state.currentPage > 1) {
      state.currentPage--;
      renderTransactionTable();
    }
  });

  document.getElementById('btn-next-page').addEventListener('click', () => {
    const totalPages = Math.max(1, Math.ceil(getFilteredTransactions().length / state.pageSize));
    if (state.currentPage < totalPages) {
      state.currentPage++;
      renderTransactionTable();
    }
  });

  document.getElementById('btn-export-csv').addEventListener('click', () => {
    const rows = getFilteredTransactions();
    if (rows.length === 0) {
      showToast('Tidak ada data transaksi untuk diekspor.');
      return;
    }
    const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const header = ['ID', 'Tanggal', 'Kategori', 'Keterangan', 'Jumlah', 'Nominal', 'Pembayaran', 'Tipe'];
    const csvLines = [
      header.join(','),
      ...rows.map((r) =>
        [
          escapeCsv(r.id),
          escapeCsv(r.dateLabel),
          escapeCsv(r.category),
          escapeCsv(r.note),
          escapeCsv(r.qty),
          r.nominal,
          escapeCsv(r.payment),
          escapeCsv(r.type)
        ].join(',')
      )
    ];
    const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `puyuhku-transaksi-${toLocalISODate(new Date())}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`File CSV (${rows.length} transaksi) berhasil diunduh.`);
  });

  function renderStockView() {
    document.getElementById('stok-view-egg').innerHTML = `${formatNumber(state.eggStock)} <small>Butir</small>`;
    document.getElementById('stok-view-egg-tray').textContent = `${(state.eggStock / 90).toFixed(1).replace('.', ',')} Tray`;
    document.getElementById('stok-view-egg-kg').textContent = `${(state.eggStock / 90).toFixed(1).replace('.', ',')} Kg`;
    document.getElementById('stok-view-egg-val').textContent = formatRupiah(Math.round(state.eggStock * UNIT_DEFAULT_PRICES.Butir));

    document.getElementById('stok-view-feed').innerHTML = `${formatNumber(state.feedStock)} <small>Kg</small>`;
    const days = state.feedStock > 0 ? Math.max(1, Math.round(state.feedStock / 68)) : 0;
    document.getElementById('stok-view-feed-days').textContent = `${days} Hari`;

    document.getElementById('stok-log-counter').textContent = `${state.stockLogs.length} catatan`;
    const body = document.getElementById('stok-log-body');

    if (state.stockLogs.length === 0) {
      body.innerHTML = `<tr><td colspan="5" style="text-align:center;color:#8e929f;padding:24px;">Belum ada riwayat pergerakan stok.</td></tr>`;
      return;
    }

    body.innerHTML = state.stockLogs
      .map(
        (log) => `
      <tr>
        <td>${escapeHtml(log.date)}</td>
        <td>${escapeHtml(log.item)}</td>
        <td>${escapeHtml(log.activity)}</td>
        <td><span class="status-badge ${log.isPositive ? 'pill-mint' : 'pill-red'}">${escapeHtml(log.delta)}</span></td>
        <td>${escapeHtml(log.note)}</td>
      </tr>
    `
      )
      .join('');
  }

  const modal = document.getElementById('input-modal');
  const modalTabs = document.querySelectorAll('.modal-tab');
  const modalForms = document.querySelectorAll('.modal-form');
  let isSubmittingModal = false;

  ['sale-payment', 'exp-payment'].forEach((selId) => {
    const sel = document.getElementById(selId);
    if (sel) {
      const current = sel.value === 'Transfer' ? 'Transfer' : 'Tunai';
      sel.innerHTML = `
        <option value="Tunai">Tunai</option>
        <option value="Transfer">Transfer</option>
      `;
      sel.value = current;
    }
  });

  function openModal(defaultTab = 'penjualan') {
    if (isSubmittingModal) return;
    modalForms.forEach((f) => showFormError(f, ''));
    resetPenjualanFormDefaults();
    switchModalTab(defaultTab);
    modal.classList.remove('hidden');
  }

  function closeModal() {
    if (isSubmittingModal) return;
    modal.classList.add('hidden');
  }

  function switchModalTab(tabName) {
    if (isSubmittingModal) return;
    modalTabs.forEach((t) => {
      const active = t.dataset.tab === tabName;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    modalForms.forEach((f) => {
      f.classList.toggle('active', f.id === `form-${tabName}`);
      showFormError(f, '');
    });
  }

  modalTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchModalTab(tab.dataset.tab));
  });

  document.getElementById('btn-open-modal').addEventListener('click', () => openModal('penjualan'));
  document.getElementById('btn-quick-add').addEventListener('click', () => openModal('penjualan'));
  document.getElementById('btn-open-stock-modal').addEventListener('click', () => openModal('stok'));
  document.getElementById('btn-close-modal').addEventListener('click', closeModal);
  document.querySelectorAll('.modal-cancel').forEach((b) => b.addEventListener('click', closeModal));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  const formPenjualan = document.getElementById('form-penjualan');
  formPenjualan.noValidate = true;
  const unitButtons = document.querySelectorAll('.seg-btn');
  const saleQtyInput = document.getElementById('sale-qty');
  const salePriceInput = document.getElementById('sale-unit-price');
  const kgRatioGroup = document.getElementById('kg-ratio-group');
  const kgRatioInput = document.getElementById('sale-kg-ratio');

  attachThousandFormatter(saleQtyInput, { allowDecimal: () => state.saleUnit !== 'Butir' });
  attachThousandFormatter(salePriceInput, { allowDecimal: true });

  function applySaleUnitDefaults(unit) {
    state.saleUnit = unit;
    unitButtons.forEach((b) => b.classList.toggle('active', b.dataset.unit === unit));
    document.getElementById('sale-unit-label').textContent = unit;
    document.getElementById('sale-price-unit').textContent = unit;
    salePriceInput.value = formatThousandInputValue(UNIT_DEFAULT_PRICES[unit], true);
    saleQtyInput.value = formatThousandInputValue(unit === 'Butir' ? 180 : 5, unit !== 'Butir');
    kgRatioGroup.classList.toggle('hidden', unit !== 'Kg');
  }

  function resetPenjualanFormDefaults() {
    kgRatioInput.value = '90';
    applySaleUnitDefaults('Kg');
    updateSalePreview();
  }

  unitButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (isSubmittingModal) return;
      applySaleUnitDefaults(btn.dataset.unit);
      showFormError(formPenjualan, '');
      updateSalePreview();
    });
  });

  function updateSalePreview() {
    const rawQty = parseInputNumber(saleQtyInput.value);
    const rawPrice = parseInputNumber(salePriceInput.value);
    const rawRatio = kgRatioInput.value === '' ? 90 : Number(kgRatioInput.value);

    const calc = calculateEggSale({
      jumlah: rawQty,
      satuan: state.saleUnit,
      hargaSatuan: rawPrice,
      butirPerKg: rawRatio
    });

    const previewTotal = Number.isFinite(rawQty) && Number.isFinite(rawPrice) && rawQty > 0 && rawPrice > 0
      ? Math.round(rawQty * rawPrice)
      : 0;
    const clampedRatio = Math.min(100, Math.max(80, Number.isFinite(rawRatio) ? rawRatio : 90));
    let previewDeduct = 0;
    if (Number.isFinite(rawQty) && rawQty > 0) {
      if (state.saleUnit === 'Tray') previewDeduct = Math.round(rawQty * 90);
      else if (state.saleUnit === 'Kg') previewDeduct = Math.round(rawQty * clampedRatio);
      else previewDeduct = Math.round(rawQty);
    }

    document.getElementById('sale-total-preview').textContent = formatRupiah(calc.valid ? calc.total : previewTotal);
    document.getElementById('sale-deduct-preview').textContent = `-${formatNumber(calc.valid ? calc.deductButir : previewDeduct)} Butir`;
    return calc;
  }

  [saleQtyInput, salePriceInput, kgRatioInput].forEach((inp) => {
    inp.addEventListener('input', () => {
      showFormError(formPenjualan, '');
      updateSalePreview();
    });
  });

  formPenjualan.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isSubmittingModal) return;

    const rawQty = parseInputNumber(saleQtyInput.value);
    const rawPrice = parseInputNumber(salePriceInput.value);
    const rawRatio = Number(kgRatioInput.value);
    const note = document.getElementById('sale-note').value.trim();
    const payment = document.getElementById('sale-payment').value;

    const calc = calculateEggSale({
      jumlah: rawQty,
      satuan: state.saleUnit,
      hargaSatuan: rawPrice,
      butirPerKg: state.saleUnit === 'Kg' ? rawRatio : 90
    });

    if (!calc.valid) {
      showFormError(formPenjualan, calc.error);
      return;
    }
    if (!note) {
      showFormError(formPenjualan, 'Keterangan penjualan wajib diisi.');
      return;
    }
    if (payment !== 'Tunai' && payment !== 'Transfer') {
      showFormError(formPenjualan, 'Metode pembayaran harus Tunai atau Transfer.');
      return;
    }

    showFormError(formPenjualan, '');
    const todayISO = toLocalISODate(new Date());

    if (state.isDemo) {
      const nextNum = 1001 + state.transactions.length;
      state.transactions.unshift({
        id: `TRX-${nextNum}`,
        date: '2026-12-19',
        dateLabel: '19 Des 2026',
        category: 'Penjualan Telur',
        note,
        qty: `${formatNumber(calc.jumlah)} ${calc.satuan}`,
        nominal: calc.total,
        payment,
        type: 'Pemasukan'
      });
      state.eggStock = Math.max(0, state.eggStock - calc.deductButir);
      state.dailyIncome[state.dailyIncome.length - 1].value += calc.total;
      state.stockLogs.unshift({
        date: '19 Des 2026',
        item: 'Telur Puyuh',
        activity: 'Penjualan',
        delta: `-${formatNumber(calc.deductButir)} Butir`,
        isPositive: false,
        note
      });
      refreshAll();
      closeModal();
      showToast(`Penjualan ${formatRupiah(calc.total)} tersimpan (Mode Demo).`);
      return;
    }

    const submitBtn = formPenjualan.querySelector('button[type="submit"]');
    isSubmittingModal = true;
    setButtonLoading(submitBtn, true, 'Menyimpan...');

    try {
      await apiCall('addTransaksi', {
        data: {
          tanggal: todayISO,
          jenis: 'Pemasukan',
          kategori: 'Penjualan Telur',
          keterangan: note,
          jumlah: calc.jumlah,
          satuan: calc.satuan,
          butirPerKg: calc.butirPerKg,
          hargaSatuan: calc.hargaSatuan,
          total: calc.total,
          metodeBayar: payment
        }
      });

      await loadLiveData({ silent: true });
      isSubmittingModal = false;
      setButtonLoading(submitBtn, false);
      closeModal();
      showToast(`Penjualan ${formatRupiah(calc.total)} berhasil disimpan!`);
    } catch (err) {
      isSubmittingModal = false;
      setButtonLoading(submitBtn, false);
      showFormError(formPenjualan, err.message || 'Gagal menyimpan penjualan.');
      showToast(err.message || 'Gagal menyimpan penjualan.');
    }
  });

  const formPengeluaran = document.getElementById('form-pengeluaran');
  formPengeluaran.noValidate = true;
  const expCategory = document.getElementById('exp-category');
  const expKgGroup = document.getElementById('exp-kg-group');
  const expKgInput = document.getElementById('exp-kg');
  const expAmountInput = document.getElementById('exp-amount');

  attachThousandFormatter(expAmountInput, { allowDecimal: false });
  attachThousandFormatter(expKgInput, { allowDecimal: true });

  function syncExpenseCategoryUI() {
    const isPakan = expCategory.value === 'Pakan';
    expKgGroup.classList.toggle('hidden', !isPakan);
    expKgInput.required = isPakan;
    showFormError(formPengeluaran, '');
  }

  expCategory.addEventListener('change', syncExpenseCategoryUI);
  syncExpenseCategoryUI();

  formPengeluaran.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isSubmittingModal) return;

    const cat = expCategory.value;
    const isPakan = cat === 'Pakan';
    const nominal = parseInputNumber(expAmountInput.value);
    const kg = parseInputNumber(expKgInput.value);
    const payment = document.getElementById('exp-payment').value;
    const note = document.getElementById('exp-note').value.trim();

    if (!Number.isFinite(nominal) || nominal <= 0) {
      showFormError(formPengeluaran, 'Nominal pengeluaran harus lebih dari 0.');
      return;
    }
    if (isPakan && (!Number.isFinite(kg) || kg <= 0)) {
      showFormError(formPengeluaran, 'Berat pakan (Kg) wajib diisi lebih dari 0 untuk kategori Pakan.');
      return;
    }
    if (!note) {
      showFormError(formPengeluaran, 'Keterangan pengeluaran wajib diisi.');
      return;
    }
    if (payment !== 'Tunai' && payment !== 'Transfer') {
      showFormError(formPengeluaran, 'Metode pembayaran harus Tunai atau Transfer.');
      return;
    }

    showFormError(formPengeluaran, '');
    const todayISO = toLocalISODate(new Date());

    if (state.isDemo) {
      const nextNum = 1001 + state.transactions.length;
      const qtyLabel = isPakan ? `${formatNumber(kg)} Kg` : '1 Unit';
      state.transactions.unshift({
        id: `TRX-${nextNum}`,
        date: '2026-12-19',
        dateLabel: '19 Des 2026',
        category: cat,
        note,
        qty: qtyLabel,
        nominal: Math.round(nominal),
        payment,
        type: 'Pengeluaran'
      });

      if (isPakan) {
        state.feedStock = Number((state.feedStock + kg).toFixed(2));
        state.stockLogs.unshift({
          date: '19 Des 2026',
          item: 'Pakan Layer',
          activity: 'Pembelian Pakan',
          delta: `+${formatNumber(kg)} Kg`,
          isPositive: true,
          note
        });
      }

      refreshAll();
      closeModal();
      showToast(`Pengeluaran ${cat} ${formatRupiah(nominal)} tersimpan (Mode Demo).`);
      return;
    }

    const submitBtn = formPengeluaran.querySelector('button[type="submit"]');
    isSubmittingModal = true;
    setButtonLoading(submitBtn, true, 'Menyimpan...');

    try {
      const roundedNominal = Math.round(nominal);
      await apiCall('addTransaksi', {
        data: {
          tanggal: todayISO,
          jenis: 'Pengeluaran',
          kategori: cat,
          keterangan: note,
          jumlah: isPakan ? kg : 1,
          satuan: isPakan ? 'Kg' : 'Unit',
          hargaSatuan: isPakan ? Math.round(roundedNominal / kg) : roundedNominal,
          total: roundedNominal,
          metodeBayar: payment
        }
      });

      await loadLiveData({ silent: true });
      isSubmittingModal = false;
      setButtonLoading(submitBtn, false);
      closeModal();
      showToast(`Pengeluaran ${cat} ${formatRupiah(roundedNominal)} berhasil disimpan!`);
    } catch (err) {
      isSubmittingModal = false;
      setButtonLoading(submitBtn, false);
      showFormError(formPengeluaran, err.message || 'Gagal menyimpan pengeluaran.');
      showToast(err.message || 'Gagal menyimpan pengeluaran.');
    }
  });

  const formStok = document.getElementById('form-stok');
  formStok.noValidate = true;
  const stkItem = document.getElementById('stk-item');
  const stkAction = document.getElementById('stk-action');
  const stkQtyInput = document.getElementById('stk-qty');
  const stkNoteInput = document.getElementById('stk-note');
  const stkUnitLabel = document.getElementById('stk-unit-label');

  attachThousandFormatter(stkQtyInput, {
    allowDecimal: () => stkItem.value === 'Pakan' || stkAction.value !== 'Butir'
  });

  const stkItemLabel = formStok.querySelector('label[for="stk-item"]');
  const stkActionLabel = formStok.querySelector('label[for="stk-action"]');
  if (stkItemLabel) stkItemLabel.textContent = 'Aktivitas Stok';
  if (stkActionLabel) stkActionLabel.textContent = 'Satuan';

  stkItem.innerHTML = `
    <option value="Telur">Panen Telur (Masuk)</option>
    <option value="Pakan">Pemakaian Pakan (Keluar)</option>
  `;

  function syncStokFormUI() {
    const isTelur = stkItem.value === 'Telur';
    if (isTelur) {
      stkAction.innerHTML = `
        <option value="Butir">Butir</option>
        <option value="Tray">Tray (90 Butir)</option>
        <option value="Kg">Kg (90 Butir)</option>
      `;
      stkQtyInput.value = formatThousandInputValue(900, false);
      if (!stkNoteInput.value || stkNoteInput.value === 'Pemakaian Pakan Harian') {
        stkNoteInput.value = 'Panen Harian Kandang';
      }
    } else {
      stkAction.innerHTML = `<option value="Kg">Kg</option>`;
      stkQtyInput.value = formatThousandInputValue(68, true);
      if (!stkNoteInput.value || stkNoteInput.value === 'Panen Harian Kandang') {
        stkNoteInput.value = 'Pemakaian Pakan Harian';
      }
    }
    stkUnitLabel.textContent = stkAction.value;
    showFormError(formStok, '');
  }

  stkItem.addEventListener('change', syncStokFormUI);
  stkAction.addEventListener('change', () => {
    stkUnitLabel.textContent = stkAction.value;
    stkQtyInput.value = formatThousandInputValue(stkQtyInput.value, stkAction.value !== 'Butir');
    showFormError(formStok, '');
  });
  syncStokFormUI();

  formStok.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (isSubmittingModal) return;

    const barang = stkItem.value === 'Pakan' ? 'Pakan' : 'Telur';
    const tipe = barang === 'Telur' ? 'Masuk' : 'Keluar';
    const satuan = barang === 'Pakan' ? 'Kg' : stkAction.value;
    const qty = parseInputNumber(stkQtyInput.value);
    const note = stkNoteInput.value.trim();

    if (!Number.isFinite(qty) || qty <= 0) {
      showFormError(formStok, 'Jumlah stok harus lebih dari 0.');
      return;
    }
    if (!note) {
      showFormError(formStok, 'Keterangan update stok wajib diisi.');
      return;
    }

    showFormError(formStok, '');
    const todayISO = toLocalISODate(new Date());

    if (state.isDemo) {
      if (barang === 'Telur') {
        const addedButir = satuan === 'Butir' ? Math.round(qty) : Math.round(qty * 90);
        state.eggStock += addedButir;
        state.stockLogs.unshift({
          date: '19 Des 2026',
          item: 'Telur Puyuh',
          activity: 'Panen Telur',
          delta: `+${formatNumber(addedButir)} Butir`,
          isPositive: true,
          note
        });
      } else {
        state.feedStock = Math.max(0, Number((state.feedStock - qty).toFixed(2)));
        state.stockLogs.unshift({
          date: '19 Des 2026',
          item: 'Pakan Layer',
          activity: 'Pemakaian Pakan',
          delta: `-${formatNumber(qty)} Kg`,
          isPositive: false,
          note
        });
      }
      refreshAll();
      closeModal();
      showToast(`Stok ${barang} berhasil diperbarui (Mode Demo).`);
      return;
    }

    const submitBtn = formStok.querySelector('button[type="submit"]');
    isSubmittingModal = true;
    setButtonLoading(submitBtn, true, 'Menyimpan...');

    try {
      await apiCall('addStok', {
        data: {
          tanggal: todayISO,
          barang,
          tipe,
          jumlah: qty,
          satuan,
          butirPerKg: 90,
          keterangan: note
        }
      });

      await loadLiveData({ silent: true });
      isSubmittingModal = false;
      setButtonLoading(submitBtn, false);
      closeModal();
      showToast(
        barang === 'Telur'
          ? `Panen telur (+${formatNumber(qty)} ${satuan}) berhasil dicatat!`
          : `Pemakaian pakan (-${formatNumber(qty)} Kg) berhasil dicatat!`
      );
    } catch (err) {
      isSubmittingModal = false;
      setButtonLoading(submitBtn, false);
      showFormError(formStok, err.message || 'Gagal memperbarui stok.');
      showToast(err.message || 'Gagal memperbarui stok.');
    }
  });

  function runSelfCheck() {
    const tests = [
      {
        name: 'Konversi Tray Default (2 Tray @ Rp 32.400 = 180 Butir, Rp 64.800)',
        run: () => {
          const r = calculateEggSale({ jumlah: 2, satuan: 'Tray', hargaSatuan: UNIT_DEFAULT_PRICES.Tray });
          return r.valid && r.deductButir === 180 && r.total === 64800;
        }
      },
      {
        name: 'Konversi Kg Default (5 Kg @ default 90 Butir/Kg, Rp 26.500 = 450 Butir, Rp 132.500)',
        run: () => {
          const r = calculateEggSale({ jumlah: 5, satuan: 'Kg', hargaSatuan: UNIT_DEFAULT_PRICES.Kg });
          return r.valid && r.butirPerKg === 90 && r.deductButir === 450 && r.total === 132500;
        }
      },
      {
        name: 'Konversi Kg Custom Valid (4 Kg @ 85 Butir/Kg, Rp 27.000 = 340 Butir, Rp 108.000)',
        run: () => {
          const r = calculateEggSale({ jumlah: 4, satuan: 'Kg', hargaSatuan: 27000, butirPerKg: 85 });
          const invalidLow = calculateEggSale({ jumlah: 4, satuan: 'Kg', hargaSatuan: 27000, butirPerKg: 75 });
          const invalidHigh = calculateEggSale({ jumlah: 4, satuan: 'Kg', hargaSatuan: 27000, butirPerKg: 105 });
          return r.valid && r.deductButir === 340 && r.total === 108000 && !invalidLow.valid && !invalidHigh.valid;
        }
      },
      {
        name: 'Konversi Butir Default (180 Butir @ Rp 370,7 = 180 Butir, Rp 66.726)',
        run: () => {
          const r = calculateEggSale({ jumlah: 180, satuan: 'Butir', hargaSatuan: UNIT_DEFAULT_PRICES.Butir });
          return r.valid && r.deductButir === 180 && r.total === 66726;
        }
      },
      {
        name: 'Perhitungan Desimal & Parser Titik Ribuan ("26.500", "32.400", "370,7", "1.250.000")',
        run: () => {
          const r = calculateEggSale({
            jumlah: parseInputNumber('2,5'),
            satuan: 'Kg',
            hargaSatuan: parseInputNumber('26.500'),
            butirPerKg: 90
          });
          const zeroQty = calculateEggSale({ jumlah: 0, satuan: 'Kg', hargaSatuan: 26500 });
          return (
            r.valid &&
            r.total === 66250 &&
            r.deductButir === 225 &&
            !zeroQty.valid &&
            parseInputNumber('32.400') === 32400 &&
            parseInputNumber('370,7') === 370.7 &&
            parseInputNumber('1.250.000') === 1250000 &&
            formatThousandInputValue(26500) === '26.500' &&
            formatThousandInputValue(370.7) === '370,7'
          );
        }
      }
    ];

    const results = tests.map((t) => {
      let passed = false;
      try {
        passed = Boolean(t.run());
      } catch (_err) {
        passed = false;
      }
      return { test: t.name, passed };
    });

    const passedCount = results.filter((r) => r.passed).length;
    const allPassed = passedCount === results.length;

    console.group(`[PuyuhKu SelfCheck] ${passedCount}/${results.length} pengujian lulus`);
    results.forEach((r) => {
      if (r.passed) {
        console.log(`PASS: ${r.test}`);
      } else {
        console.error(`FAIL: ${r.test}`);
      }
    });
    console.groupEnd();

    return { allPassed, passed: passedCount, total: results.length, results };
  }

  window.runSelfCheck = runSelfCheck;

  function refreshAll() {
    renderDashboard();
    renderSummaryStrips();
    renderTransactionTable();
    renderStockView();
  }

  async function initApp() {
    renderFilterChips();
    runSelfCheck();

    const storedSession = readStoredSession();
    if (storedSession) {
      state.session = storedSession;
      state.isDemo = false;
      state.transactions = [];
      state.stockLogs = [];
      state.summary = { pemasukan: 0, pengeluaran: 0, laba: 0, stokTelur: 0, stokPakan: 0 };
      state.eggStock = 0;
      state.feedStock = 0;

      updateUserHeaderDisplay();
      loginOverlay.classList.add('hidden');
      refreshAll();

      try {
        await loadLiveData({ silent: true });
      } catch (err) {
        if (/login|password|username|unauthorized|autentikasi|tidak terdaftar|akses ditolak/i.test(err && err.message)) {
          clearSession();
          resetToDemoData();
          showLoginError('Sesi berakhir atau password berubah. Silakan masuk kembali.');
          loginOverlay.classList.remove('hidden');
        }
      }
    } else {
      resetToDemoData();
      loginOverlay.classList.remove('hidden');
    }
  }

  initApp();
})();
