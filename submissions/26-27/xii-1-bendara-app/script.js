(() => {
  "use strict";

  const STORAGE_KEY = "26_27_xii_1_pencatatan_kas_kelas_v1";
  const WEEK_LABELS = ["M1", "M2", "M3", "M4"];

  function getDefaultData() {
    return {
      settings: {
        className: "XII-1",
        batch: "26/27",
        period: "Maret 2026",
        weeklyFee: 10000,
        activeWeek: 2,
        merchantName: "KAS KELAS XII-1",
        nmid: "ID102600001201",
        customQrisDataUrl: "",
        pin: "1234",
      },
      students: [
        { id: "s1", absen: 1, name: "Aditya Pratama", weeks: ["paid", "paid", "paid", "unpaid"], note: "" },
        { id: "s2", absen: 2, name: "Aisyah Putri Rahma", weeks: ["paid", "paid", "paid", "paid"], note: "Lunas 1 bulan" },
        { id: "s3", absen: 3, name: "Bagas Mahendra", weeks: ["paid", "paid", "pending", "unpaid"], note: "Menunggu validasi M3" },
        { id: "s4", absen: 4, name: "Citra Lestari", weeks: ["paid", "paid", "paid", "unpaid"], note: "" },
        { id: "s5", absen: 5, name: "Dimas Saputra", weeks: ["paid", "paid", "unpaid", "unpaid"], note: "" },
        { id: "s6", absen: 6, name: "Eka Nur Hidayah", weeks: ["paid", "paid", "paid", "unpaid"], note: "" },
        { id: "s7", absen: 7, name: "Fajar Kurniawan", weeks: ["paid", "unpaid", "unpaid", "unpaid"], note: "Janji bayar Jumat" },
        { id: "s8", absen: 8, name: "Gita Maharani", weeks: ["paid", "paid", "paid", "paid"], note: "Lunas 1 bulan" },
        { id: "s9", absen: 9, name: "Hafiz Ramadhan", weeks: ["paid", "paid", "pending", "unpaid"], note: "Cek bukti QRIS" },
        { id: "s10", absen: 10, name: "Intan Permata", weeks: ["paid", "paid", "paid", "unpaid"], note: "" },
        { id: "s11", absen: 11, name: "Jihan Amalia", weeks: ["paid", "paid", "paid", "unpaid"], note: "" },
        { id: "s12", absen: 12, name: "Kevin Sanjaya", weeks: ["paid", "paid", "unpaid", "unpaid"], note: "" },
        { id: "s13", absen: 13, name: "Laila Azzahra", weeks: ["paid", "paid", "paid", "unpaid"], note: "" },
        { id: "s14", absen: 14, name: "Muhammad Rizki", weeks: ["paid", "paid", "paid", "paid"], note: "Lunas via QRIS" },
        { id: "s15", absen: 15, name: "Nabila Syifa", weeks: ["paid", "paid", "paid", "unpaid"], note: "" },
        { id: "s16", absen: 16, name: "Oktavia Sari", weeks: ["paid", "paid", "unpaid", "unpaid"], note: "" },
        { id: "s17", absen: 17, name: "Putra Wijaya", weeks: ["paid", "paid", "paid", "unpaid"], note: "" },
        { id: "s18", absen: 18, name: "Rani Puspita", weeks: ["paid", "paid", "paid", "unpaid"], note: "" },
        { id: "s19", absen: 19, name: "Satria Nugroho", weeks: ["paid", "unpaid", "unpaid", "unpaid"], note: "Izin sakit M2" },
        { id: "s20", absen: 20, name: "Tiara Kusuma", weeks: ["paid", "paid", "paid", "unpaid"], note: "" },
      ],
      transactions: [
        { id: "t1", date: "2026-03-01", type: "in", category: "Saldo Awal", desc: "Sisa kas bulan Februari 2026", amount: 150000, source: "Manual Bendahara" },
        { id: "t2", date: "2026-03-04", type: "in", category: "Iuran Kas", desc: "Rekap kas Minggu 1 (20 siswa)", amount: 200000, source: "Validasi Siswa" },
        { id: "t3", date: "2026-03-06", type: "out", category: "Perlengkapan Kelas", desc: "Beli spidol papan tulis & penghapus", amount: 38000, source: "Manual Bendahara" },
        { id: "t4", date: "2026-03-11", type: "in", category: "Iuran Kas", desc: "Rekap kas Minggu 2 (18 siswa)", amount: 180000, source: "Validasi Siswa" },
        { id: "t5", date: "2026-03-13", type: "out", category: "Kebersihan", desc: "Sapu ijuk, pel lantai & cairan pewangi", amount: 62000, source: "Manual Bendahara" },
        { id: "t6", date: "2026-03-17", type: "in", category: "Iuran Kas", desc: "Rekap kas Minggu 3 (13 siswa)", amount: 130000, source: "Validasi Siswa" },
        { id: "t7", date: "2026-03-18", type: "out", category: "Fotokopi & Tugas", desc: "Fotokopi lembar latihan Uprak", amount: 45000, source: "Manual Bendahara" },
        { id: "t8", date: "2026-03-19", type: "in", category: "Iuran Kas", desc: "Bayar di muka Minggu 4 (3 siswa)", amount: 30000, source: "Validasi Siswa" },
      ],
      submissions: [
        {
          id: "sub1",
          studentId: "s3",
          studentName: "Bagas Mahendra",
          weeks: [2],
          amount: 10000,
          method: "QRIS",
          ref: "Ref DANA #88412",
          date: "2026-03-20",
          status: "pending",
        },
        {
          id: "sub2",
          studentId: "s9",
          studentName: "Hafiz Ramadhan",
          weeks: [2],
          amount: 10000,
          method: "QRIS",
          ref: "GoPay 09:42",
          date: "2026-03-20",
          status: "pending",
        },
        {
          id: "sub3",
          studentId: "s14",
          studentName: "Muhammad Rizki",
          weeks: [3],
          amount: 10000,
          method: "QRIS",
          ref: "BRI Mobile",
          date: "2026-03-19",
          status: "approved",
        },
      ],
    };
  }

  let state = loadState();
  let isBendahara = false;
  let activeTab = "ringkasan";
  let studentFilter = "all";
  let studentSearch = "";
  let ledgerFilter = "all";
  let ledgerSearch = "";
  let editingNoteStudentId = null;
  let pendingConfirmCallback = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultData();
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.settings || !Array.isArray(parsed.students) || !Array.isArray(parsed.transactions)) {
        return getDefaultData();
      }
      if (!Array.isArray(parsed.submissions)) parsed.submissions = [];
      return parsed;
    } catch {
      return getDefaultData();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast("Penyimpanan penuh. Kurangi ukuran gambar QRIS.", "error");
    }
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatRupiah(num) {
    const val = Math.round(Number(num) || 0);
    return "Rp " + val.toLocaleString("id-ID");
  }

  function formatDateID(iso) {
    if (!iso) return "-";
    const parts = iso.split("-");
    if (parts.length !== 3) return iso;
    const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
    const m = months[Number(parts[1]) - 1] || parts[1];
    return `${Number(parts[2])} ${m} ${parts[0]}`;
  }

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function genId(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  function getTotals() {
    let income = 0;
    let expense = 0;
    let incomeCount = 0;
    let expenseCount = 0;
    for (const tx of state.transactions) {
      const amt = Number(tx.amount) || 0;
      if (tx.type === "in") {
        income += amt;
        incomeCount += 1;
      } else {
        expense += amt;
        expenseCount += 1;
      }
    }
    return {
      income,
      expense,
      balance: income - expense,
      incomeCount,
      expenseCount,
    };
  }

  function getPendingSubmissions() {
    return state.submissions.filter((s) => s.status === "pending");
  }

  /* ---------- DETERMINISTIC PIXEL QRIS SVG GENERATOR ---------- */
  function hashSeed(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return () => {
      h ^= h << 13;
      h ^= h >>> 17;
      h ^= h << 5;
      return (h >>> 0) / 4294967296;
    };
  }

  function drawFinder(grid, r, c) {
    for (let y = 0; y < 7; y++) {
      for (let x = 0; x < 7; x++) {
        const edge = y === 0 || y === 6 || x === 0 || x === 6;
        const inner = y >= 2 && y <= 4 && x >= 2 && x <= 4;
        grid[r + y][c + x] = edge || inner ? 1 : 0;
      }
    }
  }

  function generateQrMatrix(text) {
    const size = 25;
    const grid = Array.from({ length: size }, () => Array(size).fill(-1));
    drawFinder(grid, 0, 0);
    drawFinder(grid, 0, size - 7);
    drawFinder(grid, size - 7, 0);

    // Separators
    for (let i = 0; i < 8; i++) {
      if (grid[7][i] === -1) grid[7][i] = 0;
      if (grid[i][7] === -1) grid[i][7] = 0;
      if (grid[7][size - 1 - i] === -1) grid[7][size - 1 - i] = 0;
      if (grid[i][size - 8] === -1) grid[i][size - 8] = 0;
      if (grid[size - 8][i] === -1) grid[size - 8][i] = 0;
      if (grid[size - 1 - i][7] === -1) grid[size - 1 - i][7] = 0;
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      grid[6][i] = i % 2 === 0 ? 1 : 0;
      grid[i][6] = i % 2 === 0 ? 1 : 0;
    }

    // Alignment pattern
    for (let y = -2; y <= 2; y++) {
      for (let x = -2; x <= 2; x++) {
        const edge = Math.abs(x) === 2 || Math.abs(y) === 2;
        const center = x === 0 && y === 0;
        grid[size - 7 + y][size - 7 + x] = edge || center ? 1 : 0;
      }
    }

    const rand = hashSeed(text);
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c] === -1) {
          grid[r][c] = rand() > 0.48 ? 1 : 0;
        }
      }
    }
    return grid;
  }

  function buildQrSvg(text) {
    const matrix = generateQrMatrix(text);
    const size = matrix.length;
    let rects = "";
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (matrix[r][c] === 1) {
          rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="#182032"/>`;
        }
      }
    }
    return `<svg viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" role="img" aria-label="Kode QRIS kelas">${rects}</svg>`;
  }

  /* ---------- RENDERING ---------- */
  function renderAll() {
    renderHeaderAndRole();
    renderHeroAndKpi();
    renderQueue();
    renderRecentTx();
    renderWeeklyChart();
    renderQrisAreas();
    renderStudentTable();
    renderPaymentFormSelect();
    renderSubmissionHistory();
    renderLedgerTable();
  }

  function renderHeaderAndRole() {
    const s = state.settings;
    document.getElementById("brandText").textContent = `Kas ${s.className}`;
    document.title = `Pencatatan Kas Kelas — ${s.className}`;

    const roleBtn = document.getElementById("roleToggleBtn");
    const banner = document.getElementById("bendaharaBanner");
    const pendingCount = getPendingSubmissions().length;

    if (isBendahara) {
      roleBtn.textContent = "Bendahara Aktif";
      roleBtn.classList.add("is-admin");
      banner.hidden = false;
      document.getElementById("bendaharaBannerText").textContent =
        pendingCount > 0
          ? `Ada ${pendingCount} pengajuan pembayaran siswa menunggu validasi.`
          : "Mode Bendahara aktif. Semua perubahan tersimpan otomatis.";
    } else {
      roleBtn.textContent = "Mode Bendahara";
      roleBtn.classList.remove("is-admin");
      banner.hidden = true;
    }

    document.getElementById("ringkasanAddTxBtn").hidden = !isBendahara;
    document.getElementById("addStudentBtn").hidden = !isBendahara;
    document.getElementById("addIncomeBtn").hidden = !isBendahara;
    document.getElementById("addExpenseBtn").hidden = !isBendahara;
    document.getElementById("editQrisBtn").hidden = !isBendahara;

    document.querySelectorAll(".col-tx-action").forEach((el) => {
      el.hidden = !isBendahara;
    });

    document.getElementById("siswaDesc").textContent = isBendahara
      ? "Mode Bendahara: klik kotak M1–M4 untuk mencentang status lunas secara langsung."
      : "Pantau status pembayaran per minggu. Klik \"Bayar\" untuk mengisi form konfirmasi.";

    document.getElementById("studentModeHint").textContent = isBendahara
      ? "Klik kotak minggu untuk ubah status"
      : "Ubah ceklist tersedia di Mode Bendahara";
  }

  function renderHeroAndKpi() {
    const s = state.settings;
    const totals = getTotals();
    const totalStudents = state.students.length;
    const wk = Math.min(Math.max(0, Number(s.activeWeek) || 0), 3);
    let wkPaid = 0;
    let wkPending = 0;
    for (const st of state.students) {
      if (st.weeks[wk] === "paid") wkPaid += 1;
      else if (st.weeks[wk] === "pending") wkPending += 1;
    }
    const allPending = getPendingSubmissions().length;

    document.getElementById("heroMeta").textContent =
      `Kelas ${s.className} · Angkatan ${s.batch} · ${s.period} · Iuran ${formatRupiah(s.weeklyFee)}/minggu`;
    document.getElementById("totalBalance").textContent = formatRupiah(totals.balance);
    document.getElementById("heroSubtitle").textContent =
      `Saldo kas tersedia dari ${totalStudents} siswa terdaftar`;

    document.getElementById("kpiIncome").textContent = formatRupiah(totals.income);
    document.getElementById("kpiIncomeCount").textContent = `${totals.incomeCount} transaksi masuk`;
    document.getElementById("kpiExpense").textContent = formatRupiah(totals.expense);
    document.getElementById("kpiExpenseCount").textContent = `${totals.expenseCount} transaksi keluar`;
    document.getElementById("kpiWeekPaid").textContent = `${wkPaid}/${totalStudents} Lunas (${WEEK_LABELS[wk]})`;
    document.getElementById("kpiWeekPending").textContent = `${wkPending} menunggu validasi`;

    const secBtn = document.getElementById("heroSecondaryBtn");
    secBtn.hidden = !isBendahara;
    document.getElementById("heroPendingCount").textContent = String(allPending);
  }

  function renderQueue() {
    const sec = document.getElementById("queueSection");
    const list = document.getElementById("queueList");
    const pending = getPendingSubmissions();
    const notice = document.getElementById("studentPendingNotice");

    if (!isBendahara) {
      sec.hidden = true;
      notice.textContent = pending.length > 0
        ? `${pending.length} pengajuan pembayaran menunggu validasi bendahara.`
        : "";
      return;
    }

    notice.textContent = "";
    sec.hidden = false;
    document.getElementById("queueCountTag").textContent = `${pending.length} Menunggu`;

    if (pending.length === 0) {
      list.innerHTML = `<p class="muted" style="font-size:0.8rem;">Tidak ada pengajuan pembayaran yang menunggu validasi.</p>`;
      return;
    }

    list.innerHTML = pending
      .map((sub) => {
        const wkText = sub.weeks.map((w) => WEEK_LABELS[w]).join(", ");
        const refText = sub.ref ? ` · ${escapeHtml(sub.ref)}` : "";
        return `
          <div class="queue-item">
            <div class="queue-item-info">
              <span class="queue-item-title">${escapeHtml(sub.studentName)} — ${formatRupiah(sub.amount)}</span>
              <span class="queue-item-meta">${escapeHtml(wkText)} · ${escapeHtml(sub.method)} · ${formatDateID(sub.date)}${refText}</span>
            </div>
            <div class="queue-item-actions">
              <button type="button" class="btn btn-small btn-in" data-approve="${escapeHtml(sub.id)}">Setujui</button>
              <button type="button" class="btn btn-small btn-out" data-reject="${escapeHtml(sub.id)}">Tolak</button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderRecentTx() {
    const body = document.getElementById("recentTxBody");
    const sorted = [...state.transactions].sort((a, b) => (b.date || "").localeCompare(a.date || "")).slice(0, 6);
    if (sorted.length === 0) {
      body.innerHTML = `<tr><td colspan="4" class="table-empty">Belum ada transaksi kas.</td></tr>`;
      return;
    }
    body.innerHTML = sorted
      .map((tx) => {
        const isIn = tx.type === "in";
        return `
          <tr>
            <td class="tabular" style="white-space:nowrap;">${formatDateID(tx.date)}</td>
            <td>${escapeHtml(tx.desc)}</td>
            <td><span class="type-label ${isIn ? "type-in" : "type-out"}">${isIn ? "Masuk" : "Keluar"}</span></td>
            <td class="text-right tabular ${isIn ? "text-in" : "text-out"}" style="white-space:nowrap;font-weight:700;">
              ${isIn ? "+" : "-"}${formatRupiah(tx.amount)}
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function renderWeeklyChart() {
    document.getElementById("chartPeriodLabel").textContent = state.settings.period;
    const container = document.getElementById("weeklyChart");
    const total = Math.max(1, state.students.length);

    container.innerHTML = WEEK_LABELS.map((label, idx) => {
      let paid = 0;
      let pending = 0;
      for (const st of state.students) {
        if (st.weeks[idx] === "paid") paid += 1;
        else if (st.weeks[idx] === "pending") pending += 1;
      }
      const paidPct = Math.round((paid / total) * 100);
      const pendingPct = Math.round((pending / total) * 100);
      return `
        <div class="chart-col">
          <div class="chart-bar-wrap" role="img" aria-label="${label}: ${paid} lunas, ${pending} menunggu dari ${state.students.length} siswa">
            ${paid > 0 ? `<div class="chart-seg chart-seg-paid" style="height:${paidPct}%"></div>` : ""}
            ${pending > 0 ? `<div class="chart-seg chart-seg-pending" style="height:${pendingPct}%"></div>` : ""}
          </div>
          <div class="chart-meta">
            <strong>${label}</strong>
            <span class="muted tabular">${paid}/${state.students.length} lunas</span>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderQrisAreas() {
    const s = state.settings;
    const payload = `QRIS|${s.nmid}|${s.merchantName}|${s.weeklyFee}|${s.className}`;
    const qrisHtml = s.customQrisDataUrl
      ? `<img src="${escapeHtml(s.customQrisDataUrl)}" alt="QRIS ${escapeHtml(s.merchantName)}" />`
      : buildQrSvg(payload);

    document.getElementById("miniQrisPreview").innerHTML = qrisHtml;
    document.getElementById("miniMerchant").textContent = s.merchantName;
    document.getElementById("miniNmid").textContent = `NMID: ${s.nmid}`;
    document.getElementById("miniAmount").textContent = `${formatRupiah(s.weeklyFee)} / minggu`;

    document.getElementById("qrisMerchantName").textContent = s.merchantName;
    document.getElementById("qrisNmidText").textContent = `NMID: ${s.nmid}`;
    document.getElementById("qrisCodeContainer").innerHTML = qrisHtml;
    document.getElementById("qrisAmountText").textContent = formatRupiah(s.weeklyFee);
    document.getElementById("formPeriodLabel").textContent = s.period;
  }

  function getStudentStatusSummary(st) {
    const wk = Math.min(Math.max(0, Number(state.settings.activeWeek) || 0), 3);
    if (st.weeks.includes("pending")) return "menunggu";
    if (st.weeks[wk] === "paid") return "lunas";
    return "belum";
  }

  function renderStudentTable() {
    const body = document.getElementById("studentTableBody");
    const q = studentSearch.trim().toLowerCase();
    const fee = Number(state.settings.weeklyFee) || 10000;

    const filtered = state.students
      .slice()
      .sort((a, b) => a.absen - b.absen)
      .filter((st) => {
        const matchSearch =
          !q ||
          st.name.toLowerCase().includes(q) ||
          String(st.absen).includes(q) ||
          (st.note || "").toLowerCase().includes(q);
        if (!matchSearch) return false;
        if (studentFilter === "all") return true;
        return getStudentStatusSummary(st) === studentFilter;
      });

    if (filtered.length === 0) {
      body.innerHTML = `<tr><td colspan="9" class="table-empty">Tidak ada siswa yang sesuai pencarian atau filter.</td></tr>`;
      return;
    }

    body.innerHTML = filtered
      .map((st) => {
        const paidCount = st.weeks.filter((w) => w === "paid").length;
        const weekCells = st.weeks
          .map((status, idx) => {
            const cls =
              status === "paid" ? "is-paid" : status === "pending" ? "is-pending" : "is-unpaid";
            const sym = status === "paid" ? "✓" : status === "pending" ? "?" : "–";
            const title =
              status === "paid" ? "Lunas" : status === "pending" ? "Menunggu validasi" : "Belum bayar";

            if (isBendahara) {
              return `<td class="text-center">
                <button type="button" class="check-cell ${cls}" data-toggle-student="${escapeHtml(st.id)}" data-toggle-week="${idx}" title="${WEEK_LABELS[idx]}: ${title} (klik untuk ubah)" aria-label="${escapeHtml(st.name)} ${WEEK_LABELS[idx]} ${title}">${sym}</button>
              </td>`;
            }
            return `<td class="text-center"><span class="check-cell ${cls}" title="${WEEK_LABELS[idx]}: ${title}" aria-label="${title}">${sym}</span></td>`;
          })
          .join("");

        const noteText = st.note ? escapeHtml(st.note) : (isBendahara ? "+ Catatan" : "—");
        const noteCell = isBendahara
          ? `<button type="button" class="row-note-btn" data-edit-note="${escapeHtml(st.id)}">${noteText}</button>`
          : `<span class="muted">${noteText}</span>`;

        const actionCell = isBendahara
          ? `<div class="row-actions">
               <button type="button" class="btn btn-small btn-danger-outline" data-delete-student="${escapeHtml(st.id)}">Hapus</button>
             </div>`
          : `<button type="button" class="btn btn-small" data-pay-student="${escapeHtml(st.id)}">Bayar</button>`;

        return `
          <tr>
            <td class="tabular">${String(st.absen).padStart(2, "0")}</td>
            <td style="font-weight:600;white-space:nowrap;">${escapeHtml(st.name)}</td>
            ${weekCells}
            <td class="text-right tabular" style="white-space:nowrap;font-weight:600;">${formatRupiah(paidCount * fee)}</td>
            <td>${noteCell}</td>
            <td class="text-right">${actionCell}</td>
          </tr>
        `;
      })
      .join("");
  }

  function renderPaymentFormSelect(preselectStudentId) {
    const sel = document.getElementById("payStudent");
    const prev = preselectStudentId || sel.value;
    const sorted = state.students.slice().sort((a, b) => a.absen - b.absen);
    sel.innerHTML = sorted
      .map((st) => `<option value="${escapeHtml(st.id)}">${String(st.absen).padStart(2, "0")}. ${escapeHtml(st.name)}</option>`)
      .join("");
    if (prev && sorted.some((s) => s.id === prev)) {
      sel.value = prev;
    }
    syncPaymentWeekCheckboxes();
  }

  function syncPaymentWeekCheckboxes() {
    const studentId = document.getElementById("payStudent").value;
    const st = state.students.find((s) => s.id === studentId);
    const fee = Number(state.settings.weeklyFee) || 10000;
    const checkboxes = document.querySelectorAll('input[name="payWeeks"]');
    let checkedCount = 0;

    checkboxes.forEach((cb) => {
      const idx = Number(cb.value);
      const chip = cb.closest(".week-chip");
      const status = st ? st.weeks[idx] : "unpaid";
      if (status === "paid" || status === "pending") {
        cb.checked = false;
        cb.disabled = true;
        chip.classList.add("is-disabled");
        chip.classList.remove("is-selected");
        chip.title = status === "paid" ? "Sudah lunas" : "Sedang menunggu validasi";
      } else {
        cb.disabled = false;
        chip.classList.remove("is-disabled");
        chip.title = "Belum dibayar";
        if (cb.checked) {
          checkedCount += 1;
          chip.classList.add("is-selected");
        } else {
          chip.classList.remove("is-selected");
        }
      }
    });

    const amountInput = document.getElementById("payAmount");
    const hint = document.getElementById("payWeeksHint");
    if (checkedCount > 0) {
      amountInput.value = String(checkedCount * fee);
      hint.textContent = `${checkedCount} minggu dipilih · Estimasi ${formatRupiah(checkedCount * fee)}.`;
    } else if (st && st.weeks.every((w) => w === "paid")) {
      amountInput.value = String(fee);
      hint.textContent = "Semua minggu bulan ini sudah lunas.";
    } else {
      amountInput.value = String(fee);
      hint.textContent = "Pilih minimal 1 minggu yang belum lunas.";
    }
  }

  function renderSubmissionHistory() {
    const list = document.getElementById("submissionHistoryList");
    const items = state.submissions.slice(0, 5);
    if (items.length === 0) {
      list.innerHTML = `<p class="muted" style="font-size:0.76rem;">Belum ada riwayat pengajuan pembayaran.</p>`;
      return;
    }
    list.innerHTML = items
      .map((sub) => {
        const wkText = sub.weeks.map((w) => WEEK_LABELS[w]).join(", ");
        const statusLabel =
          sub.status === "approved" ? "Disetujui" : sub.status === "rejected" ? "Ditolak" : "Menunggu";
        const statusClass =
          sub.status === "approved" ? "sub-approved" : sub.status === "rejected" ? "sub-rejected" : "sub-pending";
        return `
          <div class="sub-item">
            <div class="sub-item-left">
              <strong>${escapeHtml(sub.studentName)} (${escapeHtml(wkText)})</strong>
              <span class="muted tabular">${formatRupiah(sub.amount)} · ${escapeHtml(sub.method)} · ${formatDateID(sub.date)}</span>
            </div>
            <span class="sub-item-status ${statusClass}">${statusLabel}</span>
          </div>
        `;
      })
      .join("");
  }

  function renderLedgerTable() {
    const totals = getTotals();
    document.getElementById("ledgerIncome").textContent = formatRupiah(totals.income);
    document.getElementById("ledgerExpense").textContent = formatRupiah(totals.expense);
    document.getElementById("ledgerBalance").textContent = formatRupiah(totals.balance);

    const body = document.getElementById("ledgerTableBody");
    const q = ledgerSearch.trim().toLowerCase();
    const filtered = state.transactions
      .slice()
      .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
      .filter((tx) => {
        if (ledgerFilter !== "all" && tx.type !== ledgerFilter) return false;
        if (!q) return true;
        return (
          (tx.desc || "").toLowerCase().includes(q) ||
          (tx.category || "").toLowerCase().includes(q) ||
          (tx.source || "").toLowerCase().includes(q)
        );
      });

    const colSpan = isBendahara ? 7 : 6;
    if (filtered.length === 0) {
      body.innerHTML = `<tr><td colspan="${colSpan}" class="table-empty">Tidak ada transaksi sesuai filter.</td></tr>`;
      return;
    }

    body.innerHTML = filtered
      .map((tx) => {
        const isIn = tx.type === "in";
        const actionTd = isBendahara
          ? `<td class="text-right"><button type="button" class="btn btn-small btn-danger-outline" data-delete-tx="${escapeHtml(tx.id)}">Hapus</button></td>`
          : "";
        return `
          <tr>
            <td class="tabular" style="white-space:nowrap;">${formatDateID(tx.date)}</td>
            <td><span class="type-label ${isIn ? "type-in" : "type-out"}">${isIn ? "Pemasukan" : "Pengeluaran"}</span></td>
            <td style="white-space:nowrap;">${escapeHtml(tx.category)}</td>
            <td>${escapeHtml(tx.desc)}</td>
            <td class="muted" style="white-space:nowrap;">${escapeHtml(tx.source || "Bendahara")}</td>
            <td class="text-right tabular ${isIn ? "text-in" : "text-out"}" style="white-space:nowrap;font-weight:700;">
              ${isIn ? "+" : "-"}${formatRupiah(tx.amount)}
            </td>
            ${actionTd}
          </tr>
        `;
      })
      .join("");
  }

  /* ---------- NAVIGATION & MODALS ---------- */
  function switchTab(tabName) {
    activeTab = tabName;
    document.querySelectorAll(".nav-tab").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.panel === tabName);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = false;
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  }

  function askConfirm(title, text, onConfirm) {
    document.getElementById("confirmModalTitle").textContent = title;
    document.getElementById("confirmModalText").textContent = text;
    pendingConfirmCallback = onConfirm;
    openModal("confirmModal");
  }

  function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    const el = document.createElement("div");
    el.className = `toast ${type === "success" ? "toast-success" : type === "error" ? "toast-error" : ""}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      setTimeout(() => el.remove(), 180);
    }, 2800);
  }

  /* ---------- ACTIONS ---------- */
  function approveSubmission(subId) {
    const sub = state.submissions.find((s) => s.id === subId);
    if (!sub || sub.status !== "pending") return;

    sub.status = "approved";
    const st = state.students.find((s) => s.id === sub.studentId);
    if (st) {
      for (const w of sub.weeks) {
        st.weeks[w] = "paid";
      }
    }
    const wkText = sub.weeks.map((w) => WEEK_LABELS[w]).join(", ");
    state.transactions.unshift({
      id: genId("tx"),
      date: todayISO(),
      type: "in",
      category: "Iuran Kas",
      desc: `Kas ${sub.studentName} (${wkText}) via ${sub.method}`,
      amount: Number(sub.amount) || 0,
      source: "Validasi Siswa",
    });

    saveState();
    renderAll();
    showToast(`Pembayaran ${sub.studentName} disetujui & masuk Buku Kas.`, "success");
  }

  function rejectSubmission(subId) {
    const sub = state.submissions.find((s) => s.id === subId);
    if (!sub || sub.status !== "pending") return;

    sub.status = "rejected";
    const st = state.students.find((s) => s.id === sub.studentId);
    if (st) {
      for (const w of sub.weeks) {
        if (st.weeks[w] === "pending") {
          st.weeks[w] = "unpaid";
        }
      }
    }
    saveState();
    renderAll();
    showToast(`Pengajuan ${sub.studentName} ditolak.`, "error");
  }

  function toggleStudentWeek(studentId, weekIdx) {
    if (!isBendahara) return;
    const st = state.students.find((s) => s.id === studentId);
    if (!st) return;

    const current = st.weeks[weekIdx];
    const fee = Number(state.settings.weeklyFee) || 10000;

    if (current === "paid") {
      st.weeks[weekIdx] = "unpaid";
      showToast(`${st.name} (${WEEK_LABELS[weekIdx]}) diubah menjadi Belum Bayar.`);
    } else {
      st.weeks[weekIdx] = "paid";
      // Also resolve matching pending submission if any
      for (const sub of state.submissions) {
        if (sub.status === "pending" && sub.studentId === studentId && sub.weeks.includes(weekIdx)) {
          sub.status = "approved";
        }
      }
      state.transactions.unshift({
        id: genId("tx"),
        date: todayISO(),
        type: "in",
        category: "Iuran Kas",
        desc: `Ceklist kas ${st.name} (${WEEK_LABELS[weekIdx]})`,
        amount: fee,
        source: "Ceklist Bendahara",
      });
      showToast(`${st.name} (${WEEK_LABELS[weekIdx]}) ditandai Lunas (+${formatRupiah(fee)}).`, "success");
    }

    saveState();
    renderAll();
  }

  function downloadQrisPng() {
    const s = state.settings;
    const canvas = document.createElement("canvas");
    canvas.width = 600;
    canvas.height = 720;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 600, 720);
    ctx.strokeStyle = "#182032";
    ctx.lineWidth = 8;
    ctx.strokeRect(20, 20, 560, 680);

    ctx.fillStyle = "#0071E3";
    ctx.font = "bold 36px monospace";
    ctx.textAlign = "center";
    ctx.fillText("QRIS KAS KELAS", 300, 86);

    ctx.fillStyle = "#182032";
    ctx.font = "bold 26px monospace";
    ctx.fillText(s.merchantName, 300, 132);

    ctx.fillStyle = "#596275";
    ctx.font = "18px monospace";
    ctx.fillText(`NMID: ${s.nmid}`, 300, 162);

    const drawFooterAndSave = () => {
      ctx.fillStyle = "#e6f1fc";
      ctx.fillRect(70, 595, 460, 68);
      ctx.strokeStyle = "#182032";
      ctx.lineWidth = 4;
      ctx.strokeRect(70, 595, 460, 68);
      ctx.fillStyle = "#182032";
      ctx.font = "bold 22px monospace";
      ctx.fillText(`Iuran: ${formatRupiah(s.weeklyFee)} / minggu`, 300, 637);

      const link = document.createElement("a");
      link.download = `qris-kas-${s.className.toLowerCase().replace(/\s+/g, "-")}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      showToast("QRIS berhasil diunduh sebagai PNG.", "success");
    };

    if (s.customQrisDataUrl) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 110, 190, 380, 380);
        drawFooterAndSave();
      };
      img.onerror = () => {
        showToast("Gagal merender gambar QRIS kustom.", "error");
      };
      img.src = s.customQrisDataUrl;
    } else {
      const payload = `QRIS|${s.nmid}|${s.merchantName}|${s.weeklyFee}|${s.className}`;
      const matrix = generateQrMatrix(payload);
      const cell = 380 / matrix.length;
      ctx.fillStyle = "#182032";
      for (let r = 0; r < matrix.length; r++) {
        for (let c = 0; c < matrix.length; c++) {
          if (matrix[r][c] === 1) {
            ctx.fillRect(110 + c * cell, 190 + r * cell, Math.ceil(cell), Math.ceil(cell));
          }
        }
      }
      drawFooterAndSave();
    }
  }

  function exportCsv(filename, headers, rows) {
    const csvCell = (val) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const lines = [
      headers.map(csvCell).join(","),
      ...rows.map((r) => r.map(csvCell).join(",")),
    ];
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 500);
    showToast(`File ${filename} berhasil diunduh.`, "success");
  }

  function openSettingsModal() {
    const s = state.settings;
    document.getElementById("setClassName").value = s.className;
    document.getElementById("setPeriod").value = s.period;
    document.getElementById("setWeeklyFee").value = String(s.weeklyFee);
    document.getElementById("setActiveWeek").value = String(s.activeWeek);
    document.getElementById("setMerchant").value = s.merchantName;
    document.getElementById("setNmid").value = s.nmid;
    document.getElementById("setNewPin").value = "";
    document.getElementById("setQrisUpload").value = "";
    document.getElementById("settingsError").hidden = true;
    document.getElementById("qrisUploadStatus").textContent = s.customQrisDataUrl
      ? "Menggunakan gambar QRIS unggahan sendiri."
      : "Saat ini memakai QRIS pixel bawaan.";
    document.getElementById("clearCustomQrisBtn").hidden = !s.customQrisDataUrl;
    openModal("settingsModal");
  }

  function openTxModal(defaultType) {
    document.getElementById("txType").value = defaultType || "in";
    document.getElementById("txDate").value = todayISO();
    document.getElementById("txCategory").value = defaultType === "out" ? "Perlengkapan Kelas" : "Iuran Kas";
    document.getElementById("txAmount").value = "";
    document.getElementById("txDesc").value = "";
    document.getElementById("txError").hidden = true;
    document.getElementById("txModalTitle").textContent =
      defaultType === "out" ? "Catat Pengeluaran Kas" : "Catat Pemasukan Kas";
    openModal("txModal");
  }

  /* ---------- EVENT LISTENERS ---------- */
  document.getElementById("brandBtn").addEventListener("click", () => switchTab("ringkasan"));

  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.goto));
  });

  document.getElementById("heroPrimaryBtn").addEventListener("click", () => switchTab("qris"));
  document.getElementById("heroSecondaryBtn").addEventListener("click", () => {
    switchTab("ringkasan");
    document.getElementById("queueSection").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.getElementById("roleToggleBtn").addEventListener("click", () => {
    if (isBendahara) {
      openSettingsModal();
    } else {
      document.getElementById("pinInput").value = "";
      document.getElementById("pinError").hidden = true;
      openModal("pinModal");
      setTimeout(() => document.getElementById("pinInput").focus(), 40);
    }
  });

  document.getElementById("logoutRoleBtn").addEventListener("click", () => {
    isBendahara = false;
    renderAll();
    showToast("Keluar dari Mode Bendahara.");
  });

  document.getElementById("openSettingsBtn").addEventListener("click", openSettingsModal);
  document.getElementById("editQrisBtn").addEventListener("click", openSettingsModal);

  document.getElementById("ringkasanAddTxBtn").addEventListener("click", () => openTxModal("out"));
  document.getElementById("addIncomeBtn").addEventListener("click", () => openTxModal("in"));
  document.getElementById("addExpenseBtn").addEventListener("click", () => openTxModal("out"));

  document.getElementById("addStudentBtn").addEventListener("click", () => {
    const nextAbsen = state.students.reduce((m, s) => Math.max(m, s.absen), 0) + 1;
    document.getElementById("stuAbsen").value = String(nextAbsen);
    document.getElementById("stuName").value = "";
    document.getElementById("stuNote").value = "";
    document.getElementById("studentError").hidden = true;
    openModal("studentModal");
  });

  // Modal close handlers
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll(".modal-backdrop").forEach((bd) => {
    bd.addEventListener("click", (e) => {
      if (e.target === bd) bd.hidden = true;
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop:not([hidden])").forEach((bd) => {
        bd.hidden = true;
      });
    }
  });

  document.getElementById("confirmModalOkBtn").addEventListener("click", () => {
    closeModal("confirmModal");
    if (typeof pendingConfirmCallback === "function") {
      const fn = pendingConfirmCallback;
      pendingConfirmCallback = null;
      fn();
    }
  });

  // PIN login
  document.getElementById("pinForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const val = document.getElementById("pinInput").value.trim();
    const err = document.getElementById("pinError");
    if (val !== String(state.settings.pin)) {
      err.textContent = "PIN tidak sesuai. Gunakan PIN demo 1234 jika belum diubah.";
      err.hidden = false;
      return;
    }
    err.hidden = true;
    isBendahara = true;
    closeModal("pinModal");
    renderAll();
    showToast("Mode Bendahara aktif.", "success");
  });

  // Queue approve / reject
  document.getElementById("queueList").addEventListener("click", (e) => {
    const appBtn = e.target.closest("[data-approve]");
    const rejBtn = e.target.closest("[data-reject]");
    if (appBtn) approveSubmission(appBtn.dataset.approve);
    if (rejBtn) rejectSubmission(rejBtn.dataset.reject);
  });

  // Student search & filters
  document.getElementById("studentSearch").addEventListener("input", (e) => {
    studentSearch = e.target.value;
    renderStudentTable();
  });

  document.querySelectorAll("[data-sfilter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      studentFilter = btn.dataset.sfilter;
      document.querySelectorAll("[data-sfilter]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderStudentTable();
    });
  });

  // Student table delegated clicks
  document.getElementById("studentTableBody").addEventListener("click", (e) => {
    const toggleBtn = e.target.closest("[data-toggle-student]");
    if (toggleBtn) {
      toggleStudentWeek(toggleBtn.dataset.toggleStudent, Number(toggleBtn.dataset.toggleWeek));
      return;
    }
    const payBtn = e.target.closest("[data-pay-student]");
    if (payBtn) {
      const stuId = payBtn.dataset.payStudent;
      switchTab("qris");
      renderPaymentFormSelect(stuId);
      // Pre-check the first unpaid week
      const st = state.students.find((s) => s.id === stuId);
      if (st) {
        const firstUnpaid = st.weeks.indexOf("unpaid");
        if (firstUnpaid !== -1) {
          const cb = document.querySelector(`input[name="payWeeks"][value="${firstUnpaid}"]`);
          if (cb && !cb.disabled) cb.checked = true;
          syncPaymentWeekCheckboxes();
        }
      }
      return;
    }
    const noteBtn = e.target.closest("[data-edit-note]");
    if (noteBtn) {
      const stu = state.students.find((s) => s.id === noteBtn.dataset.editNote);
      if (!stu) return;
      editingNoteStudentId = stu.id;
      document.getElementById("noteStudentLabel").textContent = `${stu.absen}. ${stu.name}`;
      document.getElementById("noteInput").value = stu.note || "";
      openModal("noteModal");
      return;
    }
    const delBtn = e.target.closest("[data-delete-student]");
    if (delBtn) {
      const stu = state.students.find((s) => s.id === delBtn.dataset.deleteStudent);
      if (!stu) return;
      askConfirm("Hapus Siswa", `Hapus ${stu.name} dari daftar kas kelas?`, () => {
        state.students = state.students.filter((s) => s.id !== stu.id);
        state.submissions = state.submissions.filter((sub) => sub.studentId !== stu.id);
        saveState();
        renderAll();
        showToast(`${stu.name} dihapus dari daftar.`);
      });
    }
  });

  // Payment confirmation form
  document.getElementById("payStudent").addEventListener("change", () => syncPaymentWeekCheckboxes());
  document.getElementById("payWeeksPicker").addEventListener("change", () => syncPaymentWeekCheckboxes());

  document.getElementById("confirmPaymentForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("payFormError");
    const studentId = document.getElementById("payStudent").value;
    const st = state.students.find((s) => s.id === studentId);
    const chosenWeeks = Array.from(document.querySelectorAll('input[name="payWeeks"]:checked')).map((c) => Number(c.value));
    const amount = Number(document.getElementById("payAmount").value);
    const method = document.getElementById("payMethod").value;
    const ref = document.getElementById("payRef").value.trim();

    if (!st) {
      err.textContent = "Pilih nama siswa terlebih dahulu.";
      err.hidden = false;
      return;
    }
    if (chosenWeeks.length === 0) {
      err.textContent = "Pilih minimal satu minggu pembayaran yang belum lunas.";
      err.hidden = false;
      return;
    }
    if (!Number.isFinite(amount) || amount < 500) {
      err.textContent = "Masukkan nominal pembayaran yang valid.";
      err.hidden = false;
      return;
    }

    err.hidden = true;
    for (const w of chosenWeeks) {
      st.weeks[w] = "pending";
    }
    state.submissions.unshift({
      id: genId("sub"),
      studentId: st.id,
      studentName: st.name,
      weeks: chosenWeeks,
      amount,
      method,
      ref,
      date: todayISO(),
      status: "pending",
    });

    document.getElementById("payRef").value = "";
    saveState();
    renderAll();
    showToast("Konfirmasi terkirim. Menunggu validasi bendahara.", "success");
  });

  // QRIS actions
  document.getElementById("downloadQrisBtn").addEventListener("click", downloadQrisPng);
  document.getElementById("copyNmidBtn").addEventListener("click", () => {
    const nmid = state.settings.nmid;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(nmid).then(
        () => showToast(`NMID ${nmid} disalin.`, "success"),
        () => showToast(`NMID: ${nmid}`)
      );
    } else {
      showToast(`NMID: ${nmid}`);
    }
  });

  // Ledger search, filter & delete
  document.getElementById("ledgerSearch").addEventListener("input", (e) => {
    ledgerSearch = e.target.value;
    renderLedgerTable();
  });

  document.querySelectorAll("[data-tfilter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      ledgerFilter = btn.dataset.tfilter;
      document.querySelectorAll("[data-tfilter]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderLedgerTable();
    });
  });

  document.getElementById("ledgerTableBody").addEventListener("click", (e) => {
    const delBtn = e.target.closest("[data-delete-tx]");
    if (!delBtn) return;
    const tx = state.transactions.find((t) => t.id === delBtn.dataset.deleteTx);
    if (!tx) return;
    askConfirm("Hapus Transaksi", `Hapus "${tx.desc}" (${formatRupiah(tx.amount)}) dari buku kas?`, () => {
      state.transactions = state.transactions.filter((t) => t.id !== tx.id);
      saveState();
      renderAll();
      showToast("Transaksi dihapus dari buku kas.");
    });
  });

  // Add transaction
  document.getElementById("txForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("txError");
    const type = document.getElementById("txType").value;
    const date = document.getElementById("txDate").value || todayISO();
    const category = document.getElementById("txCategory").value.trim() || "Umum";
    const amount = Number(document.getElementById("txAmount").value);
    const desc = document.getElementById("txDesc").value.trim();

    if (!desc) {
      err.textContent = "Keterangan transaksi wajib diisi.";
      err.hidden = false;
      return;
    }
    if (!Number.isFinite(amount) || amount < 500) {
      err.textContent = "Nominal minimal Rp 500.";
      err.hidden = false;
      return;
    }

    err.hidden = true;
    state.transactions.unshift({
      id: genId("tx"),
      date,
      type,
      category,
      desc,
      amount,
      source: "Manual Bendahara",
    });

    saveState();
    closeModal("txModal");
    renderAll();
    showToast("Transaksi berhasil dicatat.", "success");
  });

  // Add student
  document.getElementById("studentForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("studentError");
    const absen = Number(document.getElementById("stuAbsen").value);
    const name = document.getElementById("stuName").value.trim();
    const note = document.getElementById("stuNote").value.trim();

    if (!Number.isInteger(absen) || absen < 1 || !name) {
      err.textContent = "No. absen dan nama lengkap wajib diisi.";
      err.hidden = false;
      return;
    }
    err.hidden = true;
    state.students.push({
      id: genId("s"),
      absen,
      name,
      weeks: ["unpaid", "unpaid", "unpaid", "unpaid"],
      note,
    });
    saveState();
    closeModal("studentModal");
    renderAll();
    showToast(`${name} ditambahkan ke daftar siswa.`, "success");
  });

  // Edit note
  document.getElementById("noteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const st = state.students.find((s) => s.id === editingNoteStudentId);
    if (st) {
      st.note = document.getElementById("noteInput").value.trim();
      saveState();
      renderStudentTable();
      showToast("Catatan siswa disimpan.", "success");
    }
    closeModal("noteModal");
  });

  // Upload custom QRIS image (resized via Canvas so it stays light in localStorage)
  document.getElementById("setQrisUpload").addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const statusEl = document.getElementById("qrisUploadStatus");
    if (file.size > 1500000) {
      statusEl.textContent = "Ukuran gambar terlalu besar (maks 1,5 MB).";
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 420;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        state.settings.customQrisDataUrl = canvas.toDataURL("image/jpeg", 0.85);
        statusEl.textContent = `Gambar "${file.name}" siap disimpan.`;
        document.getElementById("clearCustomQrisBtn").hidden = false;
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("clearCustomQrisBtn").addEventListener("click", () => {
    state.settings.customQrisDataUrl = "";
    document.getElementById("setQrisUpload").value = "";
    document.getElementById("qrisUploadStatus").textContent = "Kembali memakai QRIS pixel bawaan.";
    document.getElementById("clearCustomQrisBtn").hidden = true;
  });

  // Save settings
  document.getElementById("settingsForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const err = document.getElementById("settingsError");
    const className = document.getElementById("setClassName").value.trim();
    const period = document.getElementById("setPeriod").value.trim();
    const weeklyFee = Number(document.getElementById("setWeeklyFee").value);
    const activeWeek = Number(document.getElementById("setActiveWeek").value);
    const merchantName = document.getElementById("setMerchant").value.trim();
    const nmid = document.getElementById("setNmid").value.trim();
    const newPin = document.getElementById("setNewPin").value.trim();

    if (!className || !period || !merchantName || !nmid || weeklyFee < 1000) {
      err.textContent = "Lengkapi semua data kelas dengan benar.";
      err.hidden = false;
      return;
    }
    if (newPin && (newPin.length < 4 || !/^\d+$/.test(newPin))) {
      err.textContent = "PIN baru harus berupa 4–8 digit angka.";
      err.hidden = false;
      return;
    }

    err.hidden = true;
    state.settings.className = className;
    state.settings.period = period;
    state.settings.weeklyFee = weeklyFee;
    state.settings.activeWeek = activeWeek;
    state.settings.merchantName = merchantName;
    state.settings.nmid = nmid;
    if (newPin) state.settings.pin = newPin;

    saveState();
    closeModal("settingsModal");
    renderAll();
    showToast("Pengaturan kelas & QRIS disimpan.", "success");
  });

  document.getElementById("resetDataBtn").addEventListener("click", () => {
    askConfirm(
      "Reset Data Contoh",
      "Semua perubahan di browser ini akan dikembalikan ke data awal contoh kelas XII-1. Lanjutkan?",
      () => {
        state = getDefaultData();
        saveState();
        closeModal("settingsModal");
        renderAll();
        showToast("Data berhasil dikembalikan ke contoh awal.", "success");
      }
    );
  });

  // CSV Exports
  document.getElementById("exportStudentsBtn").addEventListener("click", () => {
    const fee = Number(state.settings.weeklyFee) || 10000;
    const rows = state.students
      .slice()
      .sort((a, b) => a.absen - b.absen)
      .map((st) => {
        const paidCount = st.weeks.filter((w) => w === "paid").length;
        return [
          st.absen,
          st.name,
          ...st.weeks.map((w) => (w === "paid" ? "Lunas" : w === "pending" ? "Menunggu" : "Belum")),
          paidCount * fee,
          st.note || "",
        ];
      });
    exportCsv(
      `kas-siswa-${state.settings.className.toLowerCase().replace(/\s+/g, "-")}.csv`,
      ["No", "Nama Siswa", "M1", "M2", "M3", "M4", "Total Terbayar", "Catatan"],
      rows
    );
  });

  document.getElementById("exportLedgerBtn").addEventListener("click", () => {
    const rows = state.transactions
      .slice()
      .sort((a, b) => (a.date || "").localeCompare(b.date || ""))
      .map((tx) => [tx.date, tx.type === "in" ? "Pemasukan" : "Pengeluaran", tx.category, tx.desc, tx.source, tx.amount]);
    exportCsv(
      `buku-kas-${state.settings.className.toLowerCase().replace(/\s+/g, "-")}.csv`,
      ["Tanggal", "Jenis", "Kategori", "Keterangan", "Sumber", "Nominal"],
      rows
    );
  });

  // Boot
  renderAll();
})();
