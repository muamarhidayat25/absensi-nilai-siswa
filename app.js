/* ===== SiNilai Main Application ===== */
const ICONS = {
  grad: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/><path d="m9 16 2 2 4-4"/></svg>`,
  book: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 16v-5"/><path d="M12 16V7"/><path d="M17 16v-3"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.02 1.51 1H21a2 2 0 1 1 0 4h-.09c-.74-.02-1.25.4-1.51 1z"/></svg>`,
  logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
  printer: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  checkCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  award: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  note: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  save: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
};

const state = {
  store: loadStore(),
  session: loadSession(), // { role: 'teacher' } | { role: 'student', studentId } | null
  loginTab: 'student',
  loginError: '',
  sidebarOpen: false,

  // Teacher UI state
  teacherView: 'dashboard', // dashboard | attendance | grades | students | report | settings
  attClass: '',
  attDate: getTodayISO(),
  gradeClass: '',
  gradeSubject: '',
  studentSearch: '',
  studentClassFilter: 'ALL',
  reportClassFilter: 'ALL',

  // Student UI state
  studentView: 'overview', // overview | grades | attendance | pin
  studentAttFilter: 'ALL',
};

// Initialize default filters
function ensureDefaults() {
  const firstClass = state.store.classes[0] || '';
  if (!state.attClass || !state.store.classes.includes(state.attClass)) state.attClass = firstClass;
  if (!state.gradeClass || !state.store.classes.includes(state.gradeClass)) state.gradeClass = firstClass;
  if (!state.gradeSubject || !state.store.subjects.some((s) => s.id === state.gradeSubject)) {
    state.gradeSubject = state.store.subjects[0]?.id || '';
  }
}

function showToast(message, type = 'default') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `${type === 'success' ? ICONS.checkCircle : type === 'danger' ? ICONS.alert : ICONS.check}<span>${escapeHtml(message)}</span>`;
  root.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'all 0.2s ease';
    setTimeout(() => el.remove(), 220);
  }, 2800);
}

function openModal(title, bodyHtml, footerHtml) {
  const root = document.getElementById('modal-root');
  if (!root) return;
  root.innerHTML = `
    <div class="modal-backdrop" id="active-modal-backdrop">
      <div class="modal" role="dialog" aria-modal="true">
        <div class="modal-header">
          <h3 class="modal-title">${escapeHtml(title)}</h3>
          <button type="button" class="btn btn-ghost btn-icon" id="modal-close-btn" aria-label="Tutup">${ICONS.x}</button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        ${footerHtml ? `<div class="modal-footer">${footerHtml}</div>` : ''}
      </div>
    </div>
  `;
  document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
  document.getElementById('active-modal-backdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'active-modal-backdrop') closeModal();
  });
}

function closeModal() {
  const root = document.getElementById('modal-root');
  if (root) root.innerHTML = '';
}

function renderDonutSVG(counts) {
  const total = counts.H + counts.S + counts.I + counts.A;
  const pct = total > 0 ? Math.round((counts.H / total) * 100) : 0;
  const r = 56;
  const c = 2 * Math.PI * r;
  const segments = [
    { key: 'H', label: 'Hadir', value: counts.H, color: '#059669' },
    { key: 'S', label: 'Sakit', value: counts.S, color: '#0284c7' },
    { key: 'I', label: 'Izin', value: counts.I, color: '#d97706' },
    { key: 'A', label: 'Alpha', value: counts.A, color: '#e11d48' },
  ];

  let offset = 0;
  const circles = total > 0
    ? segments
        .filter((s) => s.value > 0)
        .map((s) => {
          const len = (s.value / total) * c;
          const svg = `<circle cx="76" cy="76" r="${r}" fill="none" stroke="${s.color}" stroke-width="18" stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-offset}" transform="rotate(-90 76 76)" />`;
          offset += len;
          return svg;
        })
        .join('')
    : `<circle cx="76" cy="76" r="${r}" fill="none" stroke="#e2e8f0" stroke-width="18" />`;

  return `
    <div class="donut-wrap">
      <svg class="donut-svg" viewBox="0 0 152 152" aria-label="Diagram Kehadiran">
        <circle cx="76" cy="76" r="${r}" fill="none" stroke="#edf1f7" stroke-width="18" />
        ${circles}
        <text x="76" y="72" text-anchor="middle" font-size="26" font-weight="800" fill="#0f172a">${pct}%</text>
        <text x="76" y="92" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b">Kehadiran</text>
      </svg>
      <div class="donut-legend">
        ${segments
          .map(
            (s) => `
          <div class="legend-item">
            <span><span class="legend-dot" style="background:${s.color}"></span>${s.label}</span>
            <strong>${s.value} <span class="text-muted font-medium">(${total > 0 ? Math.round((s.value / total) * 100) : 0}%)</span></strong>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderBarChart(items, kkm = 75) {
  if (!items.length) {
    return `<div class="empty-state"><p>Belum ada data nilai untuk ditampilkan.</p></div>`;
  }
  return `
    <div class="bar-chart">
      ${items
        .map((item) => {
          const val = item.value ?? 0;
          const color =
            item.value === null
              ? '#cbd5e1'
              : val >= 90
              ? '#059669'
              : val >= 82
              ? '#0284c7'
              : val >= kkm
              ? '#4f46e5'
              : '#e11d48';
          return `
          <div class="bar-row">
            <div class="bar-label" title="${escapeHtml(item.label)}">${escapeHtml(item.label)}</div>
            <div class="bar-track">
              <div class="bar-fill" style="width:${Math.min(100, Math.max(0, val))}%;background:${color}"></div>
              <div class="bar-kkm-mark" style="left:${kkm}%" title="KKM ${kkm}"></div>
            </div>
            <div class="bar-value" style="color:${item.value !== null && val < kkm ? '#be123c' : '#0f172a'}">${item.value !== null ? val : '-'}</div>
          </div>
        `;
        })
        .join('')}
      <div class="text-muted" style="font-size:11.5px;margin-top:2px;">
        Garis vertikal menunjukkan batas KKM (<strong>${kkm}</strong>).
      </div>
    </div>
  `;
}

function render() {
  ensureDefaults();
  const app = document.getElementById('app');
  if (!app) return;

  if (!state.session) {
    app.innerHTML = renderAuthPage();
    bindAuthEvents();
    return;
  }

  if (state.session.role === 'student') {
    const student = state.store.students.find((s) => s.id === state.session.studentId);
    if (!student) {
      state.session = null;
      saveSession(null);
      render();
      return;
    }
    app.innerHTML = renderStudentApp(student);
    bindShellEvents();
    bindStudentEvents(student);
    return;
  }

  app.innerHTML = renderTeacherApp();
  bindShellEvents();
  bindTeacherEvents();
}

/* ==================== AUTH PAGE ==================== */
function renderAuthPage() {
  const s = state.store.settings;
  const sampleStudents = state.store.students.slice(0, 4);
  return `
    <div class="auth-page">
      <div class="auth-hero">
        <div class="brand-mark">
          <div class="brand-logo">${ICONS.grad}</div>
          <div>
            <div class="brand-text-title">SiNilai</div>
            <div class="brand-text-sub">${escapeHtml(s.schoolName)}</div>
          </div>
        </div>

        <div class="auth-hero-body">
          <div class="auth-hero-badge">${ICONS.checkCircle} Tahun Ajaran ${escapeHtml(s.academicYear)} &bull; Semester ${escapeHtml(s.semester)}</div>
          <h1>Pantau Absensi &amp; Nilai Siswa dengan Mudah</h1>
          <p>Satu tempat yang rapi dan transparan bagi guru untuk mengelola kehadiran serta nilai, dan bagi siswa untuk memantau perkembangan belajar mereka masing-masing kapan saja.</p>

          <div class="auth-features">
            <div class="auth-feature">
              <div class="auth-feature-icon">${ICONS.user}</div>
              <div>
                <strong>Portal Mandiri Siswa</strong>
                <span>Siswa masuk dengan NIS &amp; PIN pribadi untuk melihat nilai, predikat, catatan guru, dan rekap kehadiran.</span>
              </div>
            </div>
            <div class="auth-feature">
              <div class="auth-feature-icon">${ICONS.calendar}</div>
              <div>
                <strong>Absensi Cepat Harian</strong>
                <span>Pencatatan Hadir, Sakit, Izin, dan Alpha per kelas dengan persentase kehadiran otomatis.</span>
              </div>
            </div>
            <div class="auth-feature">
              <div class="auth-feature-icon">${ICONS.chart}</div>
              <div>
                <strong>Kalkulasi Nilai Otomatis</strong>
                <span>Bobot Tugas, Kuis, UTS, dan UAS terhitung otomatis lengkap dengan KKM, ekspor CSV, dan cetak rapor.</span>
              </div>
            </div>
          </div>
        </div>

        <div class="auth-hero-footer">
          Data tersimpan aman di browser ini &bull; Siap dipakai langsung maupun diintegrasikan ke database cloud.
        </div>
      </div>

      <div class="auth-panel">
        <div class="auth-card">
          <div class="role-tabs" role="tablist">
            <button type="button" class="role-tab ${state.loginTab === 'student' ? 'active' : ''}" data-login-tab="student">
              ${ICONS.user} Portal Siswa
            </button>
            <button type="button" class="role-tab ${state.loginTab === 'teacher' ? 'active' : ''}" data-login-tab="teacher">
              ${ICONS.shield} Panel Guru
            </button>
          </div>

          ${
            state.loginError
              ? `<div class="alert alert-danger mb-4">${ICONS.alert}<span>${escapeHtml(state.loginError)}</span></div>`
              : ''
          }

          ${
            state.loginTab === 'student'
              ? `
            <h2 class="auth-title">Masuk sebagai Siswa</h2>
            <p class="auth-subtitle">Masukkan NIS dan PIN pribadi untuk memantau absensi &amp; nilai Anda.</p>

            <form id="student-login-form" class="flex" style="flex-direction:column;gap:14px;">
              <div class="form-group">
                <label class="form-label" for="login-nis">NIS (Nomor Induk Siswa)</label>
                <div class="input-icon-wrap">
                  ${ICONS.user}
                  <input id="login-nis" type="text" class="form-control" placeholder="Contoh: 2026001" required autocomplete="username" />
                </div>
              </div>
              <div class="form-group">
                <label class="form-label" for="login-student-pin">PIN Siswa</label>
                <div class="input-icon-wrap">
                  ${ICONS.lock}
                  <input id="login-student-pin" type="password" class="form-control" placeholder="Default: 1234" required autocomplete="current-password" />
                </div>
              </div>
              <button type="submit" class="btn btn-primary w-full mt-2" style="padding:11px 16px;">Lihat Nilai &amp; Absensi Saya</button>
            </form>

            <div class="demo-box">
              <div class="demo-box-title">Coba Cepat Akun Siswa Demo (PIN: 1234)</div>
              <div class="demo-chips">
                ${sampleStudents
                  .map(
                    (st) => `
                  <button type="button" class="demo-chip" data-demo-nis="${escapeHtml(st.nis)}" data-demo-pin="${escapeHtml(st.pin)}">
                    ${escapeHtml(st.name.split(' ')[0])} (${escapeHtml(st.className)})
                    <small>NIS: ${escapeHtml(st.nis)}</small>
                  </button>
                `
                  )
                  .join('')}
              </div>
            </div>
          `
              : `
            <h2 class="auth-title">Masuk sebagai Guru</h2>
            <p class="auth-subtitle">Kelola data siswa, absensi harian, input nilai, dan laporan kelas.</p>

            <form id="teacher-login-form" class="flex" style="flex-direction:column;gap:14px;">
              <div class="form-group">
                <label class="form-label" for="login-teacher-pin">Kata Sandi / PIN Guru</label>
                <div class="input-icon-wrap">
                  ${ICONS.lock}
                  <input id="login-teacher-pin" type="password" class="form-control" placeholder="Masukkan kata sandi guru" required />
                </div>
              </div>
              <button type="submit" class="btn btn-primary w-full mt-2" style="padding:11px 16px;">Masuk ke Dashboard Guru</button>
            </form>

            <div class="demo-box">
              <div class="demo-box-title">Akses Demo Guru</div>
              <button type="button" class="demo-chip w-full" id="demo-teacher-btn">
                Isi Otomatis Akun Guru
                <small>Kata sandi default: <strong>admin123</strong> (dapat diubah di Pengaturan)</small>
              </button>
            </div>
          `
          }
        </div>
      </div>
    </div>
  `;
}

function bindAuthEvents() {
  document.querySelectorAll('[data-login-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.loginTab = btn.dataset.loginTab;
      state.loginError = '';
      render();
    });
  });

  document.getElementById('student-login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nis = document.getElementById('login-nis').value.trim();
    const pin = document.getElementById('login-student-pin').value.trim();
    const student = state.store.students.find((st) => st.nis === nis);
    if (!student) {
      state.loginError = `NIS "${nis}" tidak ditemukan. Periksa kembali atau hubungi guru Anda.`;
      render();
      return;
    }
    if (String(student.pin) !== pin) {
      state.loginError = 'PIN yang Anda masukkan salah.';
      render();
      return;
    }
    state.loginError = '';
    state.studentView = 'overview';
    state.session = { role: 'student', studentId: student.id };
    saveSession(state.session);
    showToast(`Selamat datang, ${student.name}!`, 'success');
    render();
  });

  document.querySelectorAll('[data-demo-nis]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nisInput = document.getElementById('login-nis');
      const pinInput = document.getElementById('login-student-pin');
      if (nisInput && pinInput) {
        nisInput.value = btn.dataset.demoNis;
        pinInput.value = btn.dataset.demoPin;
        document.getElementById('student-login-form')?.requestSubmit();
      }
    });
  });

  document.getElementById('teacher-login-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const pin = document.getElementById('login-teacher-pin').value;
    if (pin !== state.store.settings.teacherPin) {
      state.loginError = 'Kata sandi guru tidak sesuai.';
      render();
      return;
    }
    state.loginError = '';
    state.teacherView = 'dashboard';
    state.session = { role: 'teacher' };
    saveSession(state.session);
    showToast('Berhasil masuk ke Panel Guru.', 'success');
    render();
  });

  document.getElementById('demo-teacher-btn')?.addEventListener('click', () => {
    const input = document.getElementById('login-teacher-pin');
    if (input) {
      input.value = state.store.settings.teacherPin;
      document.getElementById('teacher-login-form')?.requestSubmit();
    }
  });
}

/* ==================== SHARED SHELL ==================== */
function bindShellEvents() {
  document.getElementById('menu-toggle-btn')?.addEventListener('click', () => {
    state.sidebarOpen = !state.sidebarOpen;
    document.querySelector('.sidebar')?.classList.toggle('open', state.sidebarOpen);
    document.querySelector('.sidebar-backdrop')?.classList.toggle('open', state.sidebarOpen);
  });

  document.querySelector('.sidebar-backdrop')?.addEventListener('click', () => {
    state.sidebarOpen = false;
    document.querySelector('.sidebar')?.classList.remove('open');
    document.querySelector('.sidebar-backdrop')?.classList.remove('open');
  });

  document.getElementById('logout-btn')?.addEventListener('click', () => {
    state.session = null;
    state.sidebarOpen = false;
    saveSession(null);
    render();
  });
}

/* ==================== STUDENT PORTAL ==================== */
function renderStudentApp(student) {
  const s = state.store.settings;
  const viewTitles = {
    overview: 'Ringkasan Belajar Saya',
    grades: 'Detail Nilai per Mata Pelajaran',
    attendance: 'Riwayat Kehadiran',
    pin: 'Keamanan & Ganti PIN',
  };

  let bodyHtml = '';
  if (state.studentView === 'overview') bodyHtml = renderStudentOverview(student);
  else if (state.studentView === 'grades') bodyHtml = renderStudentGrades(student);
  else if (state.studentView === 'attendance') bodyHtml = renderStudentAttendance(student);
  else if (state.studentView === 'pin') bodyHtml = renderStudentPin(student);

  return `
    <div class="app-shell">
      <div class="sidebar-backdrop ${state.sidebarOpen ? 'open' : ''}"></div>
      <aside class="sidebar ${state.sidebarOpen ? 'open' : ''}">
        <div class="sidebar-header">
          <div class="sidebar-brand">
            <div class="brand-logo solid">${ICONS.grad}</div>
            <div>
              <div class="sidebar-brand-name">SiNilai</div>
              <div class="sidebar-brand-sub">Portal Siswa</div>
            </div>
          </div>
        </div>
        <nav class="sidebar-nav">
          <div class="nav-section-label">Menu Siswa</div>
          <button type="button" class="nav-item ${state.studentView === 'overview' ? 'active' : ''}" data-snav="overview">${ICONS.home} Ringkasan</button>
          <button type="button" class="nav-item ${state.studentView === 'grades' ? 'active' : ''}" data-snav="grades">${ICONS.book} Nilai Saya</button>
          <button type="button" class="nav-item ${state.studentView === 'attendance' ? 'active' : ''}" data-snav="attendance">${ICONS.calendar} Riwayat Absensi</button>
          <button type="button" class="nav-item ${state.studentView === 'pin' ? 'active' : ''}" data-snav="pin">${ICONS.lock} Ganti PIN</button>
        </nav>
        <div class="sidebar-footer">
          <div class="user-pill">
            <div class="avatar ${getAvatarTone(student.id)}">${escapeHtml(getInitials(student.name))}</div>
            <div class="user-meta">
              <div class="user-name">${escapeHtml(student.name)}</div>
              <div class="user-role">NIS ${escapeHtml(student.nis)} &bull; ${escapeHtml(student.className)}</div>
            </div>
          </div>
          <button type="button" class="btn btn-secondary w-full btn-sm" id="logout-btn">${ICONS.logout} Keluar</button>
        </div>
      </aside>

      <div class="main-area">
        <header class="topbar">
          <div class="topbar-left">
            <button type="button" class="menu-toggle" id="menu-toggle-btn" aria-label="Menu">${ICONS.menu}</button>
            <div>
              <h1 class="page-title">${escapeHtml(viewTitles[state.studentView] || 'Portal Siswa')}</h1>
              <div class="topbar-meta">${escapeHtml(s.schoolName)} &bull; Semester ${escapeHtml(s.semester)} ${escapeHtml(s.academicYear)}</div>
            </div>
          </div>
          <div class="flex items-center gap-2 no-print">
            ${
              state.session.previewFromTeacher
                ? `<button type="button" class="btn btn-soft btn-sm" id="back-to-teacher-btn">Kembali ke Guru</button>`
                : ''
            }
            <button type="button" class="btn btn-secondary btn-sm" id="print-report-btn">${ICONS.printer} Cetak Rapor</button>
          </div>
        </header>

        <main class="content">
          ${bodyHtml}
        </main>
      </div>
    </div>
  `;
}

function renderStudentOverview(student) {
  const s = state.store.settings;
  const kkm = Number(s.kkm) || 75;
  const att = getStudentAttendanceSummary(state.store, student.id);
  const avg = getStudentAverage(state.store, student.id);
  const pred = getPredikat(avg, kkm);
  const rankInfo = getStudentRankInClass(state.store, student);
  const studentGrades = state.store.grades[student.id] || {};

  const subjectRows = state.store.subjects.map((sub) => {
    const g = studentGrades[sub.id] || {};
    const na = calcFinalScore(g, s.weights);
    return { sub, g, na, pred: getPredikat(na, kkm) };
  });

  const belowKkmCount = subjectRows.filter((r) => r.na !== null && r.na < kkm).length;

  return `
    <div class="student-banner">
      <div class="student-banner-profile">
        <div class="student-banner-avatar">${escapeHtml(getInitials(student.name))}</div>
        <div>
          <h2>${escapeHtml(student.name)}</h2>
          <div class="student-banner-meta">
            <span>NIS: <strong>${escapeHtml(student.nis)}</strong></span>
            <span>Kelas: <strong>${escapeHtml(student.className)}</strong></span>
            <span>Wali/Guru: <strong>${escapeHtml(s.teacherName)}</strong></span>
          </div>
        </div>
      </div>
      <div class="student-banner-actions">
        <button type="button" class="btn btn-white btn-sm" data-snav-inline="grades">${ICONS.book} Lihat Detail Nilai</button>
        <button type="button" class="btn btn-glass btn-sm" data-snav-inline="attendance">${ICONS.calendar} Cek Absensi</button>
      </div>
    </div>

    <div class="kpi-grid mt-4">
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Rata-rata Nilai Akhir</div>
          <div class="kpi-value">${avg !== null ? avg : '-'}</div>
          <div class="kpi-note">Predikat: <strong>${pred.letter} (${pred.label})</strong></div>
        </div>
        <div class="kpi-icon indigo">${ICONS.award}</div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Persentase Kehadiran</div>
          <div class="kpi-value">${att.pct}%</div>
          <div class="kpi-note">${att.H} hadir dari ${att.total} pertemuan</div>
        </div>
        <div class="kpi-icon emerald">${ICONS.calendar}</div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Peringkat di Kelas</div>
          <div class="kpi-value">${rankInfo.rank > 0 ? `#${rankInfo.rank}` : '-'}</div>
          <div class="kpi-note">dari ${rankInfo.total} siswa di ${escapeHtml(student.className)}</div>
        </div>
        <div class="kpi-icon sky">${ICONS.users}</div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Status Ketuntasan</div>
          <div class="kpi-value">${belowKkmCount === 0 ? 'Tuntas' : `${belowKkmCount} Mapel`}</div>
          <div class="kpi-note">${belowKkmCount === 0 ? `Semua mapel ≥ KKM ${kkm}` : `Perlu remedial (< KKM ${kkm})`}</div>
        </div>
        <div class="kpi-icon ${belowKkmCount === 0 ? 'emerald' : 'rose'}">${belowKkmCount === 0 ? ICONS.checkCircle : ICONS.alert}</div>
      </div>
    </div>

    <div class="grid-main-side mt-4">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Grafik Nilai per Mata Pelajaran</h3>
            <p class="card-subtitle">Nilai akhir berbobot: Tugas ${s.weights.tugas}%, Kuis ${s.weights.kuis}%, UTS ${s.weights.uts}%, UAS ${s.weights.uas}%</p>
          </div>
        </div>
        <div class="card-body">
          ${renderBarChart(
            subjectRows.map((r) => ({ label: r.sub.name, value: r.na })),
            kkm
          )}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Ringkasan Kehadiran</h3>
            <p class="card-subtitle">Total ${att.total} hari tercatat</p>
          </div>
        </div>
        <div class="card-body">
          ${renderDonutSVG(att)}
        </div>
      </div>
    </div>

    <div class="card mt-4">
      <div class="card-header">
        <div>
          <h3 class="card-title">Rapor Ringkas Semester ${escapeHtml(s.semester)}</h3>
          <p class="card-subtitle">KKM Sekolah: ${kkm}</p>
        </div>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Mata Pelajaran</th>
              <th class="text-center">Tugas</th>
              <th class="text-center">Kuis</th>
              <th class="text-center">UTS</th>
              <th class="text-center">UAS</th>
              <th class="text-center">Nilai Akhir</th>
              <th class="text-center">Predikat</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            ${subjectRows
              .map(
                ({ sub, g, na, pred: p }) => `
              <tr>
                <td>
                  <div class="font-bold">${escapeHtml(sub.name)}</div>
                  ${g.note ? `<div class="text-muted" style="font-size:12px;">Catatan: ${escapeHtml(g.note)}</div>` : ''}
                </td>
                <td class="text-center">${g.tugas ?? '-'}</td>
                <td class="text-center">${g.kuis ?? '-'}</td>
                <td class="text-center">${g.uts ?? '-'}</td>
                <td class="text-center">${g.uas ?? '-'}</td>
                <td class="text-center font-bold ${na !== null && na < kkm ? 'text-danger' : ''}">${na !== null ? na : '-'}</td>
                <td class="text-center"><span class="badge ${p.cls}">${p.letter}</span></td>
                <td>
                  ${
                    na === null
                      ? `<span class="badge badge-neutral">Belum Dinilai</span>`
                      : na >= kkm
                      ? `<span class="badge badge-success">Tuntas</span>`
                      : `<span class="badge badge-danger">Remedial</span>`
                  }
                </td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="print-only mt-6" style="display:flex;justify-content:flex-end;margin-top:32px;">
      <div style="text-align:center;min-width:220px;">
        <div>Dicetak pada ${formatDateID(getTodayISO())}</div>
        <div style="margin-top:4px;">Guru / Wali Kelas,</div>
        <div style="height:54px;"></div>
        <div style="font-weight:700;text-decoration:underline;">${escapeHtml(s.teacherName)}</div>
      </div>
    </div>
  `;
}

function renderStudentGrades(student) {
  const s = state.store.settings;
  const kkm = Number(s.kkm) || 75;
  const studentGrades = state.store.grades[student.id] || {};

  return `
    <div class="alert alert-info mb-4">
      ${ICONS.note}
      <span>Bobot Nilai Akhir saat ini: <strong>Tugas ${s.weights.tugas}%</strong>, <strong>Kuis ${s.weights.kuis}%</strong>, <strong>UTS ${s.weights.uts}%</strong>, dan <strong>UAS ${s.weights.uas}%</strong>. Batas ketuntasan (KKM): <strong>${kkm}</strong>.</span>
    </div>

    <div class="subject-grid">
      ${state.store.subjects
        .map((sub) => {
          const g = studentGrades[sub.id] || {};
          const na = calcFinalScore(g, s.weights);
          const pred = getPredikat(na, kkm);
          return `
          <div class="subject-card">
            <div class="flex items-center justify-between gap-2">
              <div>
                <div class="font-bold" style="font-size:15.5px;">${escapeHtml(sub.name)}</div>
                <span class="badge ${pred.cls} mt-1">${na !== null ? `Predikat ${pred.letter} • ${pred.label}` : 'Belum Ada Nilai'}</span>
              </div>
              <div class="text-right">
                <div class="text-muted" style="font-size:11px;font-weight:600;">NILAI AKHIR</div>
                <div style="font-size:26px;font-weight:800;line-height:1.1;color:${na !== null && na < kkm ? 'var(--danger)' : 'var(--text)'};">${na !== null ? na : '-'}</div>
              </div>
            </div>

            <div class="subject-scores-grid">
              <div class="subject-score-box"><span>Tugas</span><strong>${g.tugas ?? '-'}</strong></div>
              <div class="subject-score-box"><span>Kuis</span><strong>${g.kuis ?? '-'}</strong></div>
              <div class="subject-score-box"><span>UTS</span><strong>${g.uts ?? '-'}</strong></div>
              <div class="subject-score-box"><span>UAS</span><strong>${g.uas ?? '-'}</strong></div>
            </div>

            ${
              g.note
                ? `<div class="subject-note"><strong>Catatan Guru:</strong> ${escapeHtml(g.note)}</div>`
                : `<div class="text-muted mt-3" style="font-size:12px;">Belum ada catatan khusus dari guru.</div>`
            }
          </div>
        `;
        })
        .join('')}
    </div>
  `;
}

function renderStudentAttendance(student) {
  const att = getStudentAttendanceSummary(state.store, student.id);
  const filtered =
    state.studentAttFilter === 'ALL'
      ? att.records
      : att.records.filter((r) => r.status === state.studentAttFilter);

  return `
    <div class="kpi-grid mb-4">
      <div class="kpi-card">
        <div><div class="kpi-label">Hadir</div><div class="kpi-value text-success">${att.H}</div><div class="kpi-note">${att.pct}% dari total</div></div>
        <div class="kpi-icon emerald">${ICONS.checkCircle}</div>
      </div>
      <div class="kpi-card">
        <div><div class="kpi-label">Sakit</div><div class="kpi-value text-info">${att.S}</div><div class="kpi-note">Hari tercatat</div></div>
        <div class="kpi-icon sky">${ICONS.note}</div>
      </div>
      <div class="kpi-card">
        <div><div class="kpi-label">Izin</div><div class="kpi-value text-warning">${att.I}</div><div class="kpi-note">Hari tercatat</div></div>
        <div class="kpi-icon amber">${ICONS.calendar}</div>
      </div>
      <div class="kpi-card">
        <div><div class="kpi-label">Alpha</div><div class="kpi-value text-danger">${att.A}</div><div class="kpi-note">Tanpa keterangan</div></div>
        <div class="kpi-icon rose">${ICONS.alert}</div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Log Kehadiran Pribadi</h3>
          <p class="card-subtitle">Menampilkan ${filtered.length} dari ${att.records.length} catatan pertemuan</p>
        </div>
        <div class="flex gap-2 items-center">
          <label class="form-label" for="student-att-filter">Status:</label>
          <select id="student-att-filter" class="form-control" style="width:auto;min-width:140px;">
            <option value="ALL" ${state.studentAttFilter === 'ALL' ? 'selected' : ''}>Semua Status</option>
            <option value="H" ${state.studentAttFilter === 'H' ? 'selected' : ''}>Hadir</option>
            <option value="S" ${state.studentAttFilter === 'S' ? 'selected' : ''}>Sakit</option>
            <option value="I" ${state.studentAttFilter === 'I' ? 'selected' : ''}>Izin</option>
            <option value="A" ${state.studentAttFilter === 'A' ? 'selected' : ''}>Alpha</option>
          </select>
        </div>
      </div>
      <div class="table-wrap">
        ${
          filtered.length
            ? `
          <table class="data-table">
            <thead>
              <tr>
                <th>Tanggal</th>
                <th>Status</th>
                <th>Keterangan</th>
              </tr>
            </thead>
            <tbody>
              ${filtered
                .map((r) => {
                  const meta = getStatusMeta(r.status);
                  return `
                  <tr>
                    <td class="font-semibold">${escapeHtml(formatDateID(r.date))}</td>
                    <td><span class="badge ${meta.cls}">${meta.label}</span></td>
                    <td class="text-secondary">${r.note ? escapeHtml(r.note) : '<span class="text-muted">-</span>'}</td>
                  </tr>
                `;
                })
                .join('')}
            </tbody>
          </table>
        `
            : `<div class="empty-state">${ICONS.calendar}<h4>Tidak ada catatan absensi</h4><p>Belum ada data kehadiran untuk filter yang dipilih.</p></div>`
        }
      </div>
    </div>
  `;
}

function renderStudentPin(student) {
  return `
    <div class="card" style="max-width:480px;">
      <div class="card-header">
        <div>
          <h3 class="card-title">Ubah PIN Pribadi</h3>
          <p class="card-subtitle">Gunakan PIN yang mudah Anda ingat dan jangan bagikan kepada teman lain.</p>
        </div>
      </div>
      <div class="card-body">
        <form id="change-pin-form" class="flex" style="flex-direction:column;gap:14px;">
          <div class="form-group">
            <label class="form-label" for="old-pin">PIN Lama</label>
            <input id="old-pin" type="password" class="form-control" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="new-pin">PIN Baru (minimal 4 karakter)</label>
            <input id="new-pin" type="password" class="form-control" minlength="4" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="confirm-pin">Konfirmasi PIN Baru</label>
            <input id="confirm-pin" type="password" class="form-control" minlength="4" required />
          </div>
          <button type="submit" class="btn btn-primary mt-2">${ICONS.save} Simpan PIN Baru</button>
        </form>
      </div>
    </div>
  `;
}

function bindStudentEvents(student) {
  document.querySelectorAll('[data-snav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.studentView = btn.dataset.snav;
      state.sidebarOpen = false;
      render();
    });
  });

  document.querySelectorAll('[data-snav-inline]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.studentView = btn.dataset.snavInline;
      render();
    });
  });

  document.getElementById('print-report-btn')?.addEventListener('click', () => {
    window.print();
  });

  document.getElementById('back-to-teacher-btn')?.addEventListener('click', () => {
    state.session = { role: 'teacher' };
    saveSession(state.session);
    render();
  });

  document.getElementById('student-att-filter')?.addEventListener('change', (e) => {
    state.studentAttFilter = e.target.value;
    render();
  });

  document.getElementById('change-pin-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const oldPin = document.getElementById('old-pin').value.trim();
    const newPin = document.getElementById('new-pin').value.trim();
    const confirmPin = document.getElementById('confirm-pin').value.trim();
    if (String(student.pin) !== oldPin) {
      showToast('PIN lama tidak sesuai.', 'danger');
      return;
    }
    if (newPin !== confirmPin) {
      showToast('Konfirmasi PIN baru tidak cocok.', 'danger');
      return;
    }
    const target = state.store.students.find((s) => s.id === student.id);
    if (target) {
      target.pin = newPin;
      saveStore(state.store);
      showToast('PIN berhasil diperbarui.', 'success');
      e.target.reset();
    }
  });
}

/* ==================== TEACHER PANEL ==================== */
function renderTeacherApp() {
  const s = state.store.settings;
  const viewTitles = {
    dashboard: 'Ringkasan Kelas',
    attendance: 'Absensi Harian',
    grades: 'Input & Kelola Nilai',
    classes: 'Kelola Kelas',
    students: 'Data Siswa',
    report: 'Rekap & Ekspor Laporan',
    settings: 'Pengaturan Sistem',
  };

  let bodyHtml = '';
  if (state.teacherView === 'dashboard') bodyHtml = renderTeacherDashboard();
  else if (state.teacherView === 'attendance') bodyHtml = renderTeacherAttendance();
  else if (state.teacherView === 'grades') bodyHtml = renderTeacherGrades();
  else if (state.teacherView === 'classes') bodyHtml = renderTeacherClasses();
  else if (state.teacherView === 'students') bodyHtml = renderTeacherStudents();
  else if (state.teacherView === 'report') bodyHtml = renderTeacherReport();
  else if (state.teacherView === 'settings') bodyHtml = renderTeacherSettings();

  return `
    <div class="app-shell">
      <div class="sidebar-backdrop ${state.sidebarOpen ? 'open' : ''}"></div>
      <aside class="sidebar ${state.sidebarOpen ? 'open' : ''}">
        <div class="sidebar-header">
          <div class="sidebar-brand">
            <div class="brand-logo solid">${ICONS.grad}</div>
            <div>
              <div class="sidebar-brand-name">SiNilai</div>
              <div class="sidebar-brand-sub">Panel Guru</div>
            </div>
          </div>
        </div>
        <nav class="sidebar-nav">
          <div class="nav-section-label">Utama</div>
          <button type="button" class="nav-item ${state.teacherView === 'dashboard' ? 'active' : ''}" data-tnav="dashboard">${ICONS.home} Ringkasan</button>
          <button type="button" class="nav-item ${state.teacherView === 'attendance' ? 'active' : ''}" data-tnav="attendance">${ICONS.calendar} Absensi Harian</button>
          <button type="button" class="nav-item ${state.teacherView === 'grades' ? 'active' : ''}" data-tnav="grades">${ICONS.book} Input Nilai</button>
          <div class="nav-section-label">Manajemen</div>
          <button type="button" class="nav-item ${state.teacherView === 'classes' ? 'active' : ''}" data-tnav="classes">${ICONS.grad} Kelola Kelas</button>
          <button type="button" class="nav-item ${state.teacherView === 'students' ? 'active' : ''}" data-tnav="students">${ICONS.users} Data Siswa</button>
          <button type="button" class="nav-item ${state.teacherView === 'report' ? 'active' : ''}" data-tnav="report">${ICONS.chart} Rekap &amp; Laporan</button>
          <button type="button" class="nav-item ${state.teacherView === 'settings' ? 'active' : ''}" data-tnav="settings">${ICONS.settings} Pengaturan</button>
        </nav>
        <div class="sidebar-footer">
          <div class="user-pill">
            <div class="avatar">${escapeHtml(getInitials(s.teacherName))}</div>
            <div class="user-meta">
              <div class="user-name">${escapeHtml(s.teacherName)}</div>
              <div class="user-role">${escapeHtml(s.schoolName)}</div>
            </div>
          </div>
          <button type="button" class="btn btn-secondary w-full btn-sm" id="logout-btn">${ICONS.logout} Keluar</button>
        </div>
      </aside>

      <div class="main-area">
        <header class="topbar">
          <div class="topbar-left">
            <button type="button" class="menu-toggle" id="menu-toggle-btn" aria-label="Menu">${ICONS.menu}</button>
            <div>
              <h1 class="page-title">${escapeHtml(viewTitles[state.teacherView] || 'Panel Guru')}</h1>
              <div class="topbar-meta">${escapeHtml(s.schoolName)} &bull; Semester ${escapeHtml(s.semester)} ${escapeHtml(s.academicYear)}</div>
            </div>
          </div>
          <div class="flex items-center gap-2 no-print">
            <button type="button" class="btn btn-soft btn-sm" data-tnav-inline="attendance">${ICONS.calendar} Absen Hari Ini</button>
          </div>
        </header>
        <main class="content">
          ${bodyHtml}
        </main>
      </div>
    </div>
  `;
}

function renderTeacherDashboard() {
  const s = state.store.settings;
  const kkm = Number(s.kkm) || 75;
  const students = state.store.students;

  // Overall average
  const avgs = students.map((st) => getStudentAverage(state.store, st.id)).filter((v) => v !== null);
  const overallAvg = avgs.length ? Math.round((avgs.reduce((a, b) => a + b, 0) / avgs.length) * 10) / 10 : 0;

  // Today's attendance
  const todayMap = state.store.attendance[getTodayISO()] || {};
  const todayCounts = { H: 0, S: 0, I: 0, A: 0 };
  students.forEach((st) => {
    const status = todayMap[st.id]?.status;
    if (status && todayCounts[status] !== undefined) todayCounts[status]++;
  });
  const todayRecorded = todayCounts.H + todayCounts.S + todayCounts.I + todayCounts.A;
  const todayPct = todayRecorded ? Math.round((todayCounts.H / todayRecorded) * 100) : 0;

  // Total attendance across all dates
  const totalCounts = { H: 0, S: 0, I: 0, A: 0 };
  Object.values(state.store.attendance).forEach((day) => {
    Object.values(day || {}).forEach((entry) => {
      if (entry?.status && totalCounts[entry.status] !== undefined) totalCounts[entry.status]++;
    });
  });

  // Average per subject
  const subjectAverages = state.store.subjects.map((sub) => {
    const vals = students
      .map((st) => calcFinalScore(state.store.grades[st.id]?.[sub.id], s.weights))
      .filter((v) => v !== null);
    const mean = vals.length ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10 : null;
    return { label: sub.name, value: mean };
  });

  // Students needing attention (avg < kkm or alpha >= 2)
  const attentionList = students
    .map((st) => {
      const avg = getStudentAverage(state.store, st.id);
      const att = getStudentAttendanceSummary(state.store, st.id);
      const belowSubs = state.store.subjects.filter((sub) => {
        const na = calcFinalScore(state.store.grades[st.id]?.[sub.id], s.weights);
        return na !== null && na < kkm;
      });
      return { st, avg, att, belowSubs };
    })
    .filter((item) => item.belowSubs.length > 0 || item.att.A > 0)
    .sort((a, b) => (a.avg ?? 999) - (b.avg ?? 999));

  return `
    <div class="kpi-grid">
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Total Siswa</div>
          <div class="kpi-value">${students.length}</div>
          <div class="kpi-note">${state.store.classes.length} kelas aktif</div>
        </div>
        <div class="kpi-icon indigo">${ICONS.users}</div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Rata-rata Nilai</div>
          <div class="kpi-value">${overallAvg || '-'}</div>
          <div class="kpi-note">KKM: ${kkm} &bull; ${state.store.subjects.length} mapel</div>
        </div>
        <div class="kpi-icon sky">${ICONS.award}</div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Kehadiran Hari Ini</div>
          <div class="kpi-value">${todayRecorded ? `${todayPct}%` : '-'}</div>
          <div class="kpi-note">${todayRecorded ? `${todayCounts.H}/${todayRecorded} siswa hadir` : 'Belum diabsen hari ini'}</div>
        </div>
        <div class="kpi-icon emerald">${ICONS.calendar}</div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Perlu Perhatian</div>
          <div class="kpi-value">${attentionList.length}</div>
          <div class="kpi-note">Di bawah KKM atau ada Alpha</div>
        </div>
        <div class="kpi-icon ${attentionList.length ? 'rose' : 'emerald'}">${attentionList.length ? ICONS.alert : ICONS.checkCircle}</div>
      </div>
    </div>

    <div class="grid-main-side mt-4">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Rata-rata Nilai per Mata Pelajaran</h3>
            <p class="card-subtitle">Seluruh siswa aktif (${students.length} siswa)</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-tnav-inline="grades">Kelola Nilai</button>
        </div>
        <div class="card-body">
          ${renderBarChart(subjectAverages, kkm)}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Akumulasi Kehadiran</h3>
            <p class="card-subtitle">${Object.keys(state.store.attendance).length} tanggal pertemuan</p>
          </div>
        </div>
        <div class="card-body">
          ${renderDonutSVG(totalCounts)}
        </div>
      </div>
    </div>

    <div class="card mt-4">
      <div class="card-header">
        <div>
          <h3 class="card-title">Siswa yang Perlu Perhatian</h3>
          <p class="card-subtitle">Siswa dengan nilai di bawah KKM (${kkm}) atau riwayat Alpha</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" data-tnav-inline="report">Lihat Rekap Lengkap</button>
      </div>
      <div class="card-body">
        ${
          attentionList.length
            ? `
          <div class="attention-list">
            ${attentionList
              .slice(0, 6)
              .map(
                ({ st, avg, att, belowSubs }) => `
              <div class="attention-item">
                <div class="student-cell">
                  <div class="avatar ${getAvatarTone(st.id)}">${escapeHtml(getInitials(st.name))}</div>
                  <div>
                    <div class="student-name">${escapeHtml(st.name)}</div>
                    <div class="student-nis">${escapeHtml(st.className)} &bull; Rata-rata: <strong>${avg ?? '-'}</strong></div>
                  </div>
                </div>
                <div class="flex items-center gap-2" style="flex-wrap:wrap;justify-content:flex-end;">
                  ${belowSubs.length ? `<span class="badge badge-danger">${belowSubs.length} Mapel &lt; KKM</span>` : ''}
                  ${att.A > 0 ? `<span class="badge badge-warning">${att.A} Alpha</span>` : ''}
                  <button type="button" class="btn btn-ghost btn-sm" data-preview-student="${escapeHtml(st.id)}">${ICONS.eye} Pratinjau</button>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        `
            : `<div class="empty-state">${ICONS.checkCircle}<h4>Semua siswa dalam kondisi baik</h4><p>Tidak ada siswa dengan nilai di bawah KKM atau catatan Alpha.</p></div>`
        }
      </div>
    </div>
  `;
}

function renderTeacherAttendance() {
  const classStudents = state.store.students.filter((st) => st.className === state.attClass);
  const dayData = state.store.attendance[state.attDate] || {};
  const counts = { H: 0, S: 0, I: 0, A: 0 };
  classStudents.forEach((st) => {
    const status = dayData[st.id]?.status;
    if (status && counts[status] !== undefined) counts[status]++;
  });

  return `
    <div class="card mb-4">
      <div class="card-body">
        <div class="toolbar">
          <div class="toolbar-filters">
            <div class="form-group">
              <label class="form-label" for="att-class-select">Pilih Kelas</label>
              <select id="att-class-select" class="form-control">
                ${state.store.classes.map((c) => `<option value="${escapeHtml(c)}" ${c === state.attClass ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label" for="att-date-input">Tanggal</label>
              <input id="att-date-input" type="date" class="form-control" value="${escapeHtml(state.attDate)}" />
            </div>
          </div>
          <div class="toolbar-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-quick-add-class>${ICONS.plus} Tambah Kelas</button>
            <button type="button" class="btn btn-soft btn-sm" id="mark-all-present-btn">${ICONS.check} Tandai Semua Hadir</button>
            <button type="button" class="btn btn-primary btn-sm" id="save-attendance-btn">${ICONS.save} Simpan Absensi</button>
          </div>
        </div>
        <div class="flex gap-2 mt-4" style="flex-wrap:wrap;">
          <span class="badge badge-success">Hadir: ${counts.H}</span>
          <span class="badge badge-info">Sakit: ${counts.S}</span>
          <span class="badge badge-warning">Izin: ${counts.I}</span>
          <span class="badge badge-danger">Alpha: ${counts.A}</span>
          <span class="badge badge-neutral">Total Siswa: ${classStudents.length}</span>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Daftar Hadir Kelas ${escapeHtml(state.attClass)}</h3>
          <p class="card-subtitle">${escapeHtml(formatDateID(state.attDate))}</p>
        </div>
      </div>
      <div class="table-wrap">
        ${
          classStudents.length
            ? `
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:48px;">No</th>
                <th>Siswa</th>
                <th style="width:220px;">Status Kehadiran</th>
                <th>Keterangan (Opsional)</th>
                <th class="text-right">Rekap %</th>
              </tr>
            </thead>
            <tbody>
              ${classStudents
                .map((st, idx) => {
                  const rec = dayData[st.id] || { status: '', note: '' };
                  const summary = getStudentAttendanceSummary(state.store, st.id);
                  return `
                  <tr data-att-row="${escapeHtml(st.id)}">
                    <td class="text-muted font-semibold">${idx + 1}</td>
                    <td>
                      <div class="student-cell">
                        <div class="avatar ${getAvatarTone(st.id)}">${escapeHtml(getInitials(st.name))}</div>
                        <div>
                          <div class="student-name">${escapeHtml(st.name)}</div>
                          <div class="student-nis">NIS ${escapeHtml(st.nis)}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div class="att-group" role="group" aria-label="Status ${escapeHtml(st.name)}">
                        ${['H', 'S', 'I', 'A']
                          .map(
                            (code) => `
                          <button type="button" class="att-btn ${rec.status === code ? `active-${code}` : ''}" data-att-student="${escapeHtml(st.id)}" data-att-status="${code}" title="${getStatusMeta(code).label}">${code}</button>
                        `
                          )
                          .join('')}
                      </div>
                    </td>
                    <td>
                      <input type="text" class="form-control" style="padding:7px 10px;font-size:13px;" placeholder="Catatan (misal: surat dokter)" value="${escapeHtml(rec.note || '')}" data-att-note="${escapeHtml(st.id)}" />
                    </td>
                    <td class="text-right">
                      <strong class="${summary.pct < 80 ? 'text-danger' : 'text-success'}">${summary.pct}%</strong>
                    </td>
                  </tr>
                `;
                })
                .join('')}
            </tbody>
          </table>
        `
            : `<div class="empty-state">${ICONS.users}<h4>Belum ada siswa di kelas ini</h4><p>Tambahkan siswa terlebih dahulu di menu Data Siswa.</p></div>`
        }
      </div>
    </div>
  `;
}

function renderTeacherGrades() {
  const s = state.store.settings;
  const kkm = Number(s.kkm) || 75;
  const w = s.weights;
  const classStudents = state.store.students.filter((st) => st.className === state.gradeClass);
  const currentSubject = state.store.subjects.find((sub) => sub.id === state.gradeSubject);

  return `
    <div class="card mb-4">
      <div class="card-body">
        <div class="toolbar">
          <div class="toolbar-filters">
            <div class="form-group">
              <label class="form-label" for="grade-class-select">Pilih Kelas</label>
              <select id="grade-class-select" class="form-control">
                ${state.store.classes.map((c) => `<option value="${escapeHtml(c)}" ${c === state.gradeClass ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group" style="min-width:200px;">
              <label class="form-label" for="grade-subject-select">Mata Pelajaran</label>
              <select id="grade-subject-select" class="form-control">
                ${state.store.subjects.map((sub) => `<option value="${escapeHtml(sub.id)}" ${sub.id === state.gradeSubject ? 'selected' : ''}>${escapeHtml(sub.name)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="toolbar-actions">
            <span class="badge badge-primary">Bobot: T ${w.tugas}% &bull; K ${w.kuis}% &bull; UTS ${w.uts}% &bull; UAS ${w.uas}%</span>
            <button type="button" class="btn btn-secondary btn-sm" data-quick-add-class>${ICONS.plus} Tambah Kelas</button>
            <button type="button" class="btn btn-primary btn-sm" id="save-grades-btn">${ICONS.save} Simpan Nilai</button>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Nilai ${escapeHtml(currentSubject?.name || '')} — ${escapeHtml(state.gradeClass)}</h3>
          <p class="card-subtitle">Rentang nilai 0–100. Nilai di bawah KKM (${kkm}) otomatis ditandai merah.</p>
        </div>
      </div>
      <div class="table-wrap">
        ${
          classStudents.length
            ? `
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:44px;">No</th>
                <th>Siswa</th>
                <th class="text-center">Tugas<br><small class="text-muted">(${w.tugas}%)</small></th>
                <th class="text-center">Kuis<br><small class="text-muted">(${w.kuis}%)</small></th>
                <th class="text-center">UTS<br><small class="text-muted">(${w.uts}%)</small></th>
                <th class="text-center">UAS<br><small class="text-muted">(${w.uas}%)</small></th>
                <th class="text-center">Nilai Akhir</th>
                <th class="text-center">Predikat</th>
                <th class="text-right">Catatan</th>
              </tr>
            </thead>
            <tbody>
              ${classStudents
                .map((st, idx) => {
                  const g = state.store.grades[st.id]?.[state.gradeSubject] || {};
                  const na = calcFinalScore(g, w);
                  const pred = getPredikat(na, kkm);
                  return `
                  <tr data-grade-row="${escapeHtml(st.id)}">
                    <td class="text-muted font-semibold">${idx + 1}</td>
                    <td>
                      <div class="student-name">${escapeHtml(st.name)}</div>
                      <div class="student-nis">NIS ${escapeHtml(st.nis)}</div>
                    </td>
                    ${['tugas', 'kuis', 'uts', 'uas']
                      .map((field) => {
                        const val = g[field] ?? '';
                        const below = val !== '' && Number(val) < kkm;
                        return `
                        <td class="text-center">
                          <input type="number" min="0" max="100" step="1" class="score-input ${below ? 'below-kkm' : ''}" value="${escapeHtml(val)}" data-grade-student="${escapeHtml(st.id)}" data-grade-field="${field}" />
                        </td>
                      `;
                      })
                      .join('')}
                    <td class="text-center">
                      <strong id="na-${escapeHtml(st.id)}" class="${na !== null && na < kkm ? 'text-danger' : ''}" style="font-size:15px;">${na !== null ? na : '-'}</strong>
                    </td>
                    <td class="text-center">
                      <span id="pred-${escapeHtml(st.id)}" class="badge ${pred.cls}">${pred.letter}</span>
                    </td>
                    <td class="text-right">
                      <button type="button" class="btn btn-ghost btn-sm" data-note-student="${escapeHtml(st.id)}" title="${escapeHtml(g.note || 'Tambah catatan')}">
                        ${ICONS.note} ${g.note ? 'Ubah' : 'Catatan'}
                      </button>
                    </td>
                  </tr>
                `;
                })
                .join('')}
            </tbody>
          </table>
        `
            : `<div class="empty-state">${ICONS.users}<h4>Tidak ada siswa</h4><p>Tambahkan siswa pada kelas ${escapeHtml(state.gradeClass)} terlebih dahulu.</p></div>`
        }
      </div>
    </div>
  `;
}

function renderTeacherClasses() {
  const s = state.store.settings;
  const kkm = Number(s.kkm) || 75;
  const classes = state.store.classes;
  const totalStudents = state.store.students.length;
  const avgPerClass = classes.length ? (totalStudents / classes.length).toFixed(1) : '0';

  return `
    <div class="kpi-grid mb-4" style="grid-template-columns:repeat(3,minmax(0,1fr));">
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Total Kelas</div>
          <div class="kpi-value">${classes.length}</div>
          <div class="kpi-note">Kelas aktif semester ini</div>
        </div>
        <div class="kpi-icon indigo">${ICONS.grad}</div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Total Siswa</div>
          <div class="kpi-value">${totalStudents}</div>
          <div class="kpi-note">Terdaftar di semua kelas</div>
        </div>
        <div class="kpi-icon sky">${ICONS.users}</div>
      </div>
      <div class="kpi-card">
        <div>
          <div class="kpi-label">Rata-rata per Kelas</div>
          <div class="kpi-value">${avgPerClass}</div>
          <div class="kpi-note">Siswa per rombel</div>
        </div>
        <div class="kpi-icon emerald">${ICONS.chart}</div>
      </div>
    </div>

    <div class="card mb-4">
      <div class="card-body">
        <form id="classes-page-add-form" class="toolbar">
          <div class="form-group" style="flex:1;min-width:240px;">
            <label class="form-label" for="classes-new-name">Tambah Kelas Baru</label>
            <input id="classes-new-name" type="text" class="form-control" placeholder="Contoh: X IPA 3, XI IPS 1, atau VII A" required />
          </div>
          <div class="toolbar-actions">
            <button type="submit" class="btn btn-primary">${ICONS.plus} Tambah Kelas</button>
          </div>
        </form>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Daftar Kelas (${classes.length})</h3>
          <p class="card-subtitle">Kelola nama kelas, lihat jumlah siswa, dan pantau performa tiap kelas</p>
        </div>
      </div>
      <div class="table-wrap">
        ${
          classes.length
            ? `
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:48px;">No</th>
                <th>Nama Kelas</th>
                <th class="text-center">Jumlah Siswa</th>
                <th class="text-center">Rata-rata Nilai</th>
                <th class="text-center">% Kehadiran</th>
                <th class="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${classes
                .map((cls, idx) => {
                  const classStudents = state.store.students.filter((st) => st.className === cls);
                  const avgs = classStudents
                    .map((st) => getStudentAverage(state.store, st.id))
                    .filter((v) => v !== null);
                  const clsAvg = avgs.length
                    ? Math.round((avgs.reduce((a, b) => a + b, 0) / avgs.length) * 10) / 10
                    : null;
                  const attPcts = classStudents
                    .map((st) => getStudentAttendanceSummary(state.store, st.id))
                    .filter((a) => a.total > 0)
                    .map((a) => a.pct);
                  const clsAtt = attPcts.length
                    ? Math.round(attPcts.reduce((a, b) => a + b, 0) / attPcts.length)
                    : null;
                  return `
                  <tr>
                    <td class="text-muted font-semibold">${idx + 1}</td>
                    <td>
                      <div class="student-cell">
                        <div class="avatar ${getAvatarTone(cls)}">${escapeHtml(getInitials(cls))}</div>
                        <div class="student-name">${escapeHtml(cls)}</div>
                      </div>
                    </td>
                    <td class="text-center"><span class="badge badge-neutral">${classStudents.length} Siswa</span></td>
                    <td class="text-center font-bold ${clsAvg !== null && clsAvg < kkm ? 'text-danger' : ''}">${clsAvg !== null ? clsAvg : '-'}</td>
                    <td class="text-center font-semibold ${clsAtt !== null && clsAtt < 80 ? 'text-danger' : 'text-success'}">${clsAtt !== null ? `${clsAtt}%` : '-'}</td>
                    <td class="text-right nowrap">
                      <button type="button" class="btn btn-soft btn-sm" data-view-class-students="${escapeHtml(cls)}">${ICONS.users} Siswa</button>
                      <button type="button" class="btn btn-ghost btn-icon" data-edit-class="${escapeHtml(cls)}" title="Ganti nama kelas">${ICONS.edit}</button>
                      <button type="button" class="btn btn-ghost btn-icon text-danger" data-delete-class="${escapeHtml(cls)}" title="Hapus kelas">${ICONS.trash}</button>
                    </td>
                  </tr>
                `;
                })
                .join('')}
            </tbody>
          </table>
        `
            : `<div class="empty-state">${ICONS.grad}<h4>Belum ada kelas</h4><p>Tambahkan kelas pertama Anda menggunakan form di atas.</p></div>`
        }
      </div>
    </div>
  `;
}

function renderTeacherStudents() {
  const q = state.studentSearch.trim().toLowerCase();
  const filtered = state.store.students.filter((st) => {
    const matchClass = state.studentClassFilter === 'ALL' || st.className === state.studentClassFilter;
    const matchSearch =
      !q || st.name.toLowerCase().includes(q) || st.nis.toLowerCase().includes(q);
    return matchClass && matchSearch;
  });

  return `
    <div class="card mb-4">
      <div class="card-body">
        <div class="toolbar">
          <div class="toolbar-filters">
            <div class="form-group" style="min-width:240px;">
              <label class="form-label" for="student-search-input">Cari Siswa</label>
              <div class="input-icon-wrap">
                ${ICONS.search}
                <input id="student-search-input" type="text" class="form-control" placeholder="Cari nama atau NIS..." value="${escapeHtml(state.studentSearch)}" />
              </div>
            </div>
            <div class="form-group">
              <label class="form-label" for="student-class-filter">Filter Kelas</label>
              <select id="student-class-filter" class="form-control">
                <option value="ALL" ${state.studentClassFilter === 'ALL' ? 'selected' : ''}>Semua Kelas</option>
                ${state.store.classes.map((c) => `<option value="${escapeHtml(c)}" ${c === state.studentClassFilter ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="toolbar-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-quick-add-class>${ICONS.plus} Tambah Kelas</button>
            <button type="button" class="btn btn-primary btn-sm" id="add-student-btn">${ICONS.plus} Tambah Siswa</button>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Daftar Siswa (${filtered.length})</h3>
          <p class="card-subtitle">Siswa masuk ke portal menggunakan NIS dan PIN masing-masing</p>
        </div>
      </div>
      <div class="table-wrap">
        ${
          filtered.length
            ? `
          <table class="data-table">
            <thead>
              <tr>
                <th>Siswa</th>
                <th>NIS</th>
                <th>Kelas</th>
                <th class="text-center">L/P</th>
                <th class="text-center">Rata-rata</th>
                <th class="text-center">Kehadiran</th>
                <th class="text-center">PIN Portal</th>
                <th class="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              ${filtered
                .map((st) => {
                  const avg = getStudentAverage(state.store, st.id);
                  const att = getStudentAttendanceSummary(state.store, st.id);
                  return `
                  <tr>
                    <td>
                      <div class="student-cell">
                        <div class="avatar ${getAvatarTone(st.id)}">${escapeHtml(getInitials(st.name))}</div>
                        <div class="student-name">${escapeHtml(st.name)}</div>
                      </div>
                    </td>
                    <td class="font-semibold">${escapeHtml(st.nis)}</td>
                    <td><span class="badge badge-neutral">${escapeHtml(st.className)}</span></td>
                    <td class="text-center">${escapeHtml(st.gender)}</td>
                    <td class="text-center font-bold">${avg ?? '-'}</td>
                    <td class="text-center font-semibold ${att.pct < 80 ? 'text-danger' : 'text-success'}">${att.pct}%</td>
                    <td class="text-center"><code style="background:#f1f5f9;padding:3px 7px;border-radius:6px;font-size:12px;">${escapeHtml(st.pin)}</code></td>
                    <td class="text-right nowrap">
                      <button type="button" class="btn btn-ghost btn-icon" data-preview-student="${escapeHtml(st.id)}" title="Lihat sebagai siswa">${ICONS.eye}</button>
                      <button type="button" class="btn btn-ghost btn-icon" data-edit-student="${escapeHtml(st.id)}" title="Edit siswa">${ICONS.edit}</button>
                      <button type="button" class="btn btn-ghost btn-icon text-danger" data-delete-student="${escapeHtml(st.id)}" title="Hapus siswa">${ICONS.trash}</button>
                    </td>
                  </tr>
                `;
                })
                .join('')}
            </tbody>
          </table>
        `
            : `<div class="empty-state">${ICONS.users}<h4>Data siswa tidak ditemukan</h4><p>Coba ubah kata kunci pencarian atau tambah siswa baru.</p></div>`
        }
      </div>
    </div>
  `;
}

function renderTeacherReport() {
  const s = state.store.settings;
  const kkm = Number(s.kkm) || 75;
  const filtered = state.store.students.filter(
    (st) => state.reportClassFilter === 'ALL' || st.className === state.reportClassFilter
  );

  return `
    <div class="card mb-4 no-print">
      <div class="card-body">
        <div class="toolbar">
          <div class="toolbar-filters">
            <div class="form-group">
              <label class="form-label" for="report-class-filter">Filter Kelas</label>
              <select id="report-class-filter" class="form-control">
                <option value="ALL" ${state.reportClassFilter === 'ALL' ? 'selected' : ''}>Semua Kelas</option>
                ${state.store.classes.map((c) => `<option value="${escapeHtml(c)}" ${c === state.reportClassFilter ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
              </select>
            </div>
          </div>
          <div class="toolbar-actions">
            <button type="button" class="btn btn-secondary btn-sm" id="print-rekap-btn">${ICONS.printer} Cetak Rekap</button>
            <button type="button" class="btn btn-success btn-sm" id="export-csv-btn">${ICONS.download} Ekspor CSV (Excel)</button>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div>
          <h3 class="card-title">Rekap Nilai &amp; Kehadiran — ${escapeHtml(s.schoolName)}</h3>
          <p class="card-subtitle">Semester ${escapeHtml(s.semester)} ${escapeHtml(s.academicYear)} &bull; KKM ${kkm}</p>
        </div>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>NIS</th>
              <th>Nama Siswa</th>
              <th>Kelas</th>
              ${state.store.subjects.map((sub) => `<th class="text-center">${escapeHtml(sub.name.split(' ')[0])}</th>`).join('')}
              <th class="text-center">Rata-rata</th>
              <th class="text-center">H/S/I/A</th>
              <th class="text-center">% Hadir</th>
            </tr>
          </thead>
          <tbody>
            ${filtered
              .map((st) => {
                const avg = getStudentAverage(state.store, st.id);
                const att = getStudentAttendanceSummary(state.store, st.id);
                return `
                <tr>
                  <td class="text-muted font-semibold">${escapeHtml(st.nis)}</td>
                  <td class="font-bold">${escapeHtml(st.name)}</td>
                  <td>${escapeHtml(st.className)}</td>
                  ${state.store.subjects
                    .map((sub) => {
                      const na = calcFinalScore(state.store.grades[st.id]?.[sub.id], s.weights);
                      return `<td class="text-center ${na !== null && na < kkm ? 'text-danger font-bold' : ''}">${na !== null ? na : '-'}</td>`;
                    })
                    .join('')}
                  <td class="text-center font-bold">${avg ?? '-'}</td>
                  <td class="text-center nowrap">${att.H}/${att.S}/${att.I}/${att.A}</td>
                  <td class="text-center font-bold ${att.pct < 80 ? 'text-danger' : 'text-success'}">${att.pct}%</td>
                </tr>
              `;
              })
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderTeacherSettings() {
  const s = state.store.settings;
  const w = s.weights;
  return `
    <div class="grid-2">
      <div class="card">
        <div class="card-header">
          <div>
            <h3 class="card-title">Identitas Sekolah &amp; Penilaian</h3>
            <p class="card-subtitle">Berlaku untuk seluruh perhitungan nilai &amp; cetak rapor</p>
          </div>
        </div>
        <div class="card-body">
          <form id="settings-form" class="flex" style="flex-direction:column;gap:14px;">
            <div class="form-group">
              <label class="form-label" for="set-school">Nama Sekolah</label>
              <input id="set-school" type="text" class="form-control" value="${escapeHtml(s.schoolName)}" required />
            </div>
            <div class="form-group">
              <label class="form-label" for="set-teacher">Nama Guru / Wali Kelas</label>
              <input id="set-teacher" type="text" class="form-control" value="${escapeHtml(s.teacherName)}" required />
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label" for="set-year">Tahun Ajaran</label>
                <input id="set-year" type="text" class="form-control" value="${escapeHtml(s.academicYear)}" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="set-semester">Semester</label>
                <select id="set-semester" class="form-control">
                  <option value="Ganjil" ${s.semester === 'Ganjil' ? 'selected' : ''}>Ganjil</option>
                  <option value="Genap" ${s.semester === 'Genap' ? 'selected' : ''}>Genap</option>
                </select>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label" for="set-kkm">Nilai KKM</label>
                <input id="set-kkm" type="number" min="0" max="100" class="form-control" value="${escapeHtml(s.kkm)}" required />
              </div>
              <div class="form-group">
                <label class="form-label" for="set-pin">Kata Sandi Panel Guru</label>
                <input id="set-pin" type="text" class="form-control" value="${escapeHtml(s.teacherPin)}" required />
              </div>
            </div>

            <div style="border-top:1px solid var(--border);padding-top:12px;">
              <div class="form-label mb-2">Bobot Nilai Akhir (Total harus 100%)</div>
              <div class="form-row" style="grid-template-columns:repeat(4,1fr);gap:10px;">
                <div class="form-group"><label class="form-label">Tugas %</label><input id="w-tugas" type="number" min="0" max="100" class="form-control" value="${w.tugas}" required /></div>
                <div class="form-group"><label class="form-label">Kuis %</label><input id="w-kuis" type="number" min="0" max="100" class="form-control" value="${w.kuis}" required /></div>
                <div class="form-group"><label class="form-label">UTS %</label><input id="w-uts" type="number" min="0" max="100" class="form-control" value="${w.uts}" required /></div>
                <div class="form-group"><label class="form-label">UAS %</label><input id="w-uas" type="number" min="0" max="100" class="form-control" value="${w.uas}" required /></div>
              </div>
            </div>

            <button type="submit" class="btn btn-primary mt-2">${ICONS.save} Simpan Pengaturan</button>
          </form>
        </div>
      </div>

      <div class="flex" style="flex-direction:column;gap:18px;">
        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Kelola Kelas &amp; Mata Pelajaran</h3>
              <p class="card-subtitle">Tambah kelas atau mata pelajaran baru</p>
            </div>
          </div>
          <div class="card-body">
            <div class="form-label mb-2">Daftar Kelas</div>
            <div class="flex gap-2 mb-3" style="flex-wrap:wrap;">
              ${state.store.classes.map((c) => `<span class="badge badge-neutral" style="gap:6px;padding-right:6px;">${escapeHtml(c)} <button type="button" class="btn btn-ghost btn-icon" style="padding:1px;border-radius:4px;" data-edit-class="${escapeHtml(c)}" title="Edit kelas">${ICONS.edit}</button><button type="button" class="btn btn-ghost btn-icon text-danger" style="padding:1px;border-radius:4px;" data-delete-class="${escapeHtml(c)}" title="Hapus kelas">${ICONS.trash}</button></span>`).join('')}
            </div>
            <form id="add-class-form" class="flex gap-2 mb-4">
              <input id="new-class-input" type="text" class="form-control" placeholder="Nama kelas baru (mis. X IPA 3)" required />
              <button type="submit" class="btn btn-soft btn-sm">${ICONS.plus} Tambah</button>
            </form>

            <div class="form-label mb-2">Daftar Mata Pelajaran</div>
            <div class="flex gap-2 mb-3" style="flex-wrap:wrap;">
              ${state.store.subjects.map((sub) => `<span class="badge badge-primary">${escapeHtml(sub.name)}</span>`).join('')}
            </div>
            <form id="add-subject-form" class="flex gap-2">
              <input id="new-subject-input" type="text" class="form-control" placeholder="Nama mapel baru (mis. Kimia)" required />
              <button type="submit" class="btn btn-soft btn-sm">${ICONS.plus} Tambah</button>
            </form>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h3 class="card-title">Backup &amp; Reset Data</h3>
              <p class="card-subtitle">Simpan cadangan file JSON atau kembalikan data demo</p>
            </div>
          </div>
          <div class="card-body flex" style="flex-direction:column;gap:10px;">
            <button type="button" class="btn btn-secondary w-full" id="backup-json-btn">${ICONS.download} Unduh Backup Data (JSON)</button>
            <label class="btn btn-secondary w-full" style="cursor:pointer;">
              ${ICONS.upload} Pulihkan dari File JSON
              <input type="file" id="restore-json-input" accept="application/json" class="hidden" />
            </label>
            <button type="button" class="btn btn-danger w-full" id="reset-demo-btn">${ICONS.refresh} Reset ke Data Demo Awal</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function bindTeacherEvents() {
  document.querySelectorAll('[data-tnav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.teacherView = btn.dataset.tnav;
      state.sidebarOpen = false;
      render();
    });
  });

  document.querySelectorAll('[data-tnav-inline]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.teacherView = btn.dataset.tnavInline;
      render();
    });
  });

  // Preview student portal
  document.querySelectorAll('[data-preview-student]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.studentView = 'overview';
      state.session = {
        role: 'student',
        studentId: btn.dataset.previewStudent,
        previewFromTeacher: true,
      };
      saveSession(state.session);
      render();
    });
  });

  // Attendance events
  document.getElementById('att-class-select')?.addEventListener('change', (e) => {
    state.attClass = e.target.value;
    render();
  });
  document.getElementById('att-date-input')?.addEventListener('change', (e) => {
    state.attDate = e.target.value;
    render();
  });
  document.querySelectorAll('[data-att-status]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sid = btn.dataset.attStudent;
      const status = btn.dataset.attStatus;
      if (!state.store.attendance[state.attDate]) state.store.attendance[state.attDate] = {};
      const existing = state.store.attendance[state.attDate][sid] || { note: '' };
      state.store.attendance[state.attDate][sid] = { ...existing, status };
      render();
    });
  });
  document.querySelectorAll('[data-att-note]').forEach((input) => {
    input.addEventListener('input', () => {
      const sid = input.dataset.attNote;
      if (!state.store.attendance[state.attDate]) state.store.attendance[state.attDate] = {};
      const existing = state.store.attendance[state.attDate][sid] || { status: 'H' };
      state.store.attendance[state.attDate][sid] = { ...existing, note: input.value };
    });
  });
  document.getElementById('mark-all-present-btn')?.addEventListener('click', () => {
    if (!state.store.attendance[state.attDate]) state.store.attendance[state.attDate] = {};
    state.store.students
      .filter((st) => st.className === state.attClass)
      .forEach((st) => {
        const existing = state.store.attendance[state.attDate][st.id] || { note: '' };
        state.store.attendance[state.attDate][st.id] = { ...existing, status: 'H' };
      });
    saveStore(state.store);
    showToast(`Semua siswa kelas ${state.attClass} ditandai Hadir.`, 'success');
    render();
  });
  document.getElementById('save-attendance-btn')?.addEventListener('click', () => {
    saveStore(state.store);
    showToast(`Absensi ${formatShortDateID(state.attDate)} berhasil disimpan.`, 'success');
    render();
  });

  // Grade events
  document.getElementById('grade-class-select')?.addEventListener('change', (e) => {
    state.gradeClass = e.target.value;
    render();
  });
  document.getElementById('grade-subject-select')?.addEventListener('change', (e) => {
    state.gradeSubject = e.target.value;
    render();
  });
  document.querySelectorAll('[data-grade-field]').forEach((input) => {
    input.addEventListener('input', () => {
      const sid = input.dataset.gradeStudent;
      const field = input.dataset.gradeField;
      let val = input.value;
      if (val !== '') {
        val = Math.max(0, Math.min(100, Number(val)));
      }
      if (!state.store.grades[sid]) state.store.grades[sid] = {};
      if (!state.store.grades[sid][state.gradeSubject]) state.store.grades[sid][state.gradeSubject] = {};
      state.store.grades[sid][state.gradeSubject][field] = val === '' ? '' : val;

      const kkm = Number(state.store.settings.kkm) || 75;
      input.classList.toggle('below-kkm', val !== '' && Number(val) < kkm);

      const na = calcFinalScore(state.store.grades[sid][state.gradeSubject], state.store.settings.weights);
      const pred = getPredikat(na, kkm);
      const naEl = document.getElementById(`na-${sid}`);
      const predEl = document.getElementById(`pred-${sid}`);
      if (naEl) {
        naEl.textContent = na !== null ? na : '-';
        naEl.className = na !== null && na < kkm ? 'text-danger' : '';
      }
      if (predEl) {
        predEl.textContent = pred.letter;
        predEl.className = `badge ${pred.cls}`;
      }
    });
  });
  document.getElementById('save-grades-btn')?.addEventListener('click', () => {
    saveStore(state.store);
    showToast('Nilai berhasil disimpan.', 'success');
  });
  document.querySelectorAll('[data-note-student]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sid = btn.dataset.noteStudent;
      const st = state.store.students.find((x) => x.id === sid);
      const sub = state.store.subjects.find((x) => x.id === state.gradeSubject);
      const current = state.store.grades[sid]?.[state.gradeSubject]?.note || '';
      openModal(
        `Catatan Guru — ${st?.name || ''}`,
        `
          <div class="text-muted" style="font-size:13px;">Mata Pelajaran: <strong>${escapeHtml(sub?.name || '')}</strong></div>
          <div class="form-group">
            <label class="form-label" for="modal-note-text">Catatan Perkembangan Siswa</label>
            <textarea id="modal-note-text" class="form-control" rows="4" placeholder="Tulis apresiasi atau saran perbaikan untuk siswa...">${escapeHtml(current)}</textarea>
          </div>
        `,
        `
          <button type="button" class="btn btn-secondary" id="modal-cancel-btn">Batal</button>
          <button type="button" class="btn btn-primary" id="modal-save-note-btn">Simpan Catatan</button>
        `
      );
      document.getElementById('modal-cancel-btn')?.addEventListener('click', closeModal);
      document.getElementById('modal-save-note-btn')?.addEventListener('click', () => {
        if (!state.store.grades[sid]) state.store.grades[sid] = {};
        if (!state.store.grades[sid][state.gradeSubject]) state.store.grades[sid][state.gradeSubject] = {};
        state.store.grades[sid][state.gradeSubject].note = document.getElementById('modal-note-text').value.trim();
        saveStore(state.store);
        closeModal();
        showToast('Catatan guru disimpan.', 'success');
        render();
      });
    });
  });

  // Class management events
  document.querySelectorAll('[data-quick-add-class]').forEach((btn) => {
    btn.addEventListener('click', () => openClassModal(null));
  });
  document.getElementById('classes-page-add-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('classes-new-name');
    const name = input.value.trim();
    if (!addClassByName(name)) return;
    input.value = '';
    render();
  });
  document.querySelectorAll('[data-view-class-students]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.studentClassFilter = btn.dataset.viewClassStudents;
      state.teacherView = 'students';
      render();
    });
  });
  document.querySelectorAll('[data-edit-class]').forEach((btn) => {
    btn.addEventListener('click', () => openClassModal(btn.dataset.editClass));
  });
  document.querySelectorAll('[data-delete-class]').forEach((btn) => {
    btn.addEventListener('click', () => deleteClassByName(btn.dataset.deleteClass));
  });

  // Student CRUD
  document.getElementById('student-search-input')?.addEventListener('input', (e) => {
    state.studentSearch = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const input = document.getElementById('student-search-input');
    if (input) {
      input.focus();
      input.setSelectionRange(pos, pos);
    }
  });
  document.getElementById('student-class-filter')?.addEventListener('change', (e) => {
    state.studentClassFilter = e.target.value;
    render();
  });
  document.getElementById('add-student-btn')?.addEventListener('click', () => openStudentModal(null));
  document.querySelectorAll('[data-edit-student]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const st = state.store.students.find((x) => x.id === btn.dataset.editStudent);
      if (st) openStudentModal(st);
    });
  });
  document.querySelectorAll('[data-delete-student]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sid = btn.dataset.deleteStudent;
      const st = state.store.students.find((x) => x.id === sid);
      if (!st) return;
      if (confirm(`Hapus siswa "${st.name}" beserta seluruh data absensi & nilainya?`)) {
        state.store.students = state.store.students.filter((x) => x.id !== sid);
        delete state.store.grades[sid];
        Object.keys(state.store.attendance).forEach((date) => {
          delete state.store.attendance[date][sid];
        });
        saveStore(state.store);
        showToast(`Siswa "${st.name}" berhasil dihapus.`, 'success');
        render();
      }
    });
  });

  // Report events
  document.getElementById('report-class-filter')?.addEventListener('change', (e) => {
    state.reportClassFilter = e.target.value;
    render();
  });
  document.getElementById('print-rekap-btn')?.addEventListener('click', () => window.print());
  document.getElementById('export-csv-btn')?.addEventListener('click', exportReportCSV);

  // Settings events
  document.getElementById('settings-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const wTugas = Number(document.getElementById('w-tugas').value);
    const wKuis = Number(document.getElementById('w-kuis').value);
    const wUts = Number(document.getElementById('w-uts').value);
    const wUas = Number(document.getElementById('w-uas').value);
    if (wTugas + wKuis + wUts + wUas !== 100) {
      showToast('Total bobot nilai harus tepat 100%.', 'danger');
      return;
    }
    state.store.settings = {
      schoolName: document.getElementById('set-school').value.trim(),
      teacherName: document.getElementById('set-teacher').value.trim(),
      academicYear: document.getElementById('set-year').value.trim(),
      semester: document.getElementById('set-semester').value,
      kkm: Number(document.getElementById('set-kkm').value) || 75,
      teacherPin: document.getElementById('set-pin').value.trim(),
      weights: { tugas: wTugas, kuis: wKuis, uts: wUts, uas: wUas },
    };
    saveStore(state.store);
    showToast('Pengaturan berhasil disimpan.', 'success');
    render();
  });

  document.getElementById('add-class-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('new-class-input').value.trim();
    if (!addClassByName(name)) return;
    render();
  });

  document.getElementById('add-subject-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('new-subject-input').value.trim();
    if (!name) return;
    const id = name.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 8) + '_' + Date.now().toString(36).slice(-3);
    state.store.subjects.push({ id, name });
    saveStore(state.store);
    showToast(`Mata pelajaran "${name}" ditambahkan.`, 'success');
    render();
  });

  document.getElementById('backup-json-btn')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state.store, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `backup-sinilai-${getTodayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup JSON berhasil diunduh.', 'success');
  });

  document.getElementById('restore-json-input')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed.settings || !Array.isArray(parsed.students)) throw new Error('Format tidak valid');
        state.store = parsed;
        saveStore(state.store);
        showToast('Data berhasil dipulihkan dari backup.', 'success');
        render();
      } catch {
        showToast('File backup tidak valid.', 'danger');
      }
    };
    reader.readAsText(file);
  });

  document.getElementById('reset-demo-btn')?.addEventListener('click', () => {
    if (confirm('Kembalikan seluruh data ke data demo awal? Perubahan yang belum di-backup akan hilang.')) {
      state.store = createSeedData();
      saveStore(state.store);
      showToast('Data demo berhasil dipulihkan.', 'success');
      render();
    }
  });
}

function addClassByName(rawName) {
  const name = String(rawName || '').trim();
  if (!name) {
    showToast('Nama kelas tidak boleh kosong.', 'warning');
    return false;
  }
  const exists = state.store.classes.some((c) => c.toLowerCase() === name.toLowerCase());
  if (exists) {
    showToast(`Kelas "${name}" sudah ada.`, 'warning');
    return false;
  }
  state.store.classes.push(name);
  saveStore(state.store);
  showToast(`Kelas "${name}" berhasil ditambahkan.`, 'success');
  return true;
}

function renameClassByName(oldName, rawNewName) {
  const newName = String(rawNewName || '').trim();
  if (!newName) {
    showToast('Nama kelas tidak boleh kosong.', 'warning');
    return false;
  }
  const dup = state.store.classes.some(
    (c) => c !== oldName && c.toLowerCase() === newName.toLowerCase()
  );
  if (dup) {
    showToast(`Kelas "${newName}" sudah digunakan.`, 'danger');
    return false;
  }
  state.store.classes = state.store.classes.map((c) => (c === oldName ? newName : c));
  state.store.students.forEach((st) => {
    if (st.className === oldName) st.className = newName;
  });
  if (state.attClass === oldName) state.attClass = newName;
  if (state.gradeClass === oldName) state.gradeClass = newName;
  if (state.studentClassFilter === oldName) state.studentClassFilter = newName;
  if (state.reportClassFilter === oldName) state.reportClassFilter = newName;
  saveStore(state.store);
  showToast(`Kelas "${oldName}" diubah menjadi "${newName}".`, 'success');
  return true;
}

function deleteClassByName(className) {
  const count = state.store.students.filter((st) => st.className === className).length;
  if (count > 0) {
    showToast(
      `Tidak dapat menghapus "${className}" karena masih ada ${count} siswa di dalamnya.`,
      'warning'
    );
    return;
  }
  if (state.store.classes.length <= 1) {
    showToast('Minimal harus ada 1 kelas tersisa.', 'warning');
    return;
  }
  if (!confirm(`Hapus kelas "${className}"?`)) return;
  state.store.classes = state.store.classes.filter((c) => c !== className);
  const fallback = state.store.classes[0] || '';
  if (state.attClass === className) state.attClass = fallback;
  if (state.gradeClass === className) state.gradeClass = fallback;
  if (state.studentClassFilter === className) state.studentClassFilter = 'ALL';
  if (state.reportClassFilter === className) state.reportClassFilter = 'ALL';
  saveStore(state.store);
  showToast(`Kelas "${className}" berhasil dihapus.`, 'success');
  render();
}

function openClassModal(oldName) {
  const isEdit = Boolean(oldName);
  openModal(
    isEdit ? `Ganti Nama Kelas` : 'Tambah Kelas Baru',
    `
      <form id="class-modal-form" class="flex" style="flex-direction:column;gap:12px;">
        <div class="form-group">
          <label class="form-label" for="cm-name">Nama Kelas</label>
          <input id="cm-name" type="text" class="form-control" value="${escapeHtml(oldName || '')}" placeholder="Contoh: X IPA 3 atau XI IPS 1" required autofocus />
        </div>
        ${
          isEdit
            ? `<div class="text-muted" style="font-size:12.5px;">Semua siswa di kelas <strong>${escapeHtml(oldName)}</strong> akan otomatis dipindahkan ke nama kelas baru.</div>`
            : `<div class="text-muted" style="font-size:12.5px;">Setelah ditambahkan, kelas akan langsung tersedia di Absensi Harian, Input Nilai, dan Data Siswa.</div>`
        }
      </form>
    `,
    `
      <button type="button" class="btn btn-secondary" id="modal-cancel-btn">Batal</button>
      <button type="button" class="btn btn-primary" id="modal-save-class-btn">${isEdit ? 'Simpan Perubahan' : 'Tambah Kelas'}</button>
    `
  );
  const submitClass = () => {
    const name = document.getElementById('cm-name')?.value || '';
    const ok = isEdit ? renameClassByName(oldName, name) : addClassByName(name);
    if (!ok) return;
    if (!isEdit) {
      const trimmed = name.trim();
      if (state.teacherView === 'attendance') state.attClass = trimmed;
      if (state.teacherView === 'grades') state.gradeClass = trimmed;
      if (state.teacherView === 'students') state.studentClassFilter = trimmed;
    }
    closeModal();
    render();
  };
  document.getElementById('modal-cancel-btn')?.addEventListener('click', closeModal);
  document.getElementById('modal-save-class-btn')?.addEventListener('click', submitClass);
  document.getElementById('class-modal-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    submitClass();
  });
}

function openStudentModal(student) {
  const isEdit = Boolean(student);
  openModal(
    isEdit ? 'Edit Data Siswa' : 'Tambah Siswa Baru',
    `
      <form id="student-modal-form" class="flex" style="flex-direction:column;gap:14px;">
        <div class="form-group">
          <label class="form-label" for="sm-name">Nama Lengkap</label>
          <input id="sm-name" type="text" class="form-control" value="${escapeHtml(student?.name || '')}" required />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="sm-nis">NIS</label>
            <input id="sm-nis" type="text" class="form-control" value="${escapeHtml(student?.nis || '')}" placeholder="Contoh: 2026011" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="sm-pin">PIN Portal Siswa</label>
            <input id="sm-pin" type="text" class="form-control" value="${escapeHtml(student?.pin || '1234')}" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label" for="sm-class">Kelas</label>
            <select id="sm-class" class="form-control">
              ${state.store.classes.map((c) => `<option value="${escapeHtml(c)}" ${c === (student?.className || state.store.classes[0]) ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label class="form-label" for="sm-gender">Jenis Kelamin</label>
            <select id="sm-gender" class="form-control">
              <option value="L" ${student?.gender === 'L' ? 'selected' : ''}>Laki-laki (L)</option>
              <option value="P" ${student?.gender === 'P' ? 'selected' : ''}>Perempuan (P)</option>
            </select>
          </div>
        </div>
      </form>
    `,
    `
      <button type="button" class="btn btn-secondary" id="modal-cancel-btn">Batal</button>
      <button type="button" class="btn btn-primary" id="modal-save-student-btn">${isEdit ? 'Simpan Perubahan' : 'Tambah Siswa'}</button>
    `
  );

  document.getElementById('modal-cancel-btn')?.addEventListener('click', closeModal);
  document.getElementById('modal-save-student-btn')?.addEventListener('click', () => {
    const name = document.getElementById('sm-name').value.trim();
    const nis = document.getElementById('sm-nis').value.trim();
    const pin = document.getElementById('sm-pin').value.trim();
    const className = document.getElementById('sm-class').value;
    const gender = document.getElementById('sm-gender').value;
    if (!name || !nis || !pin) {
      showToast('Lengkapi nama, NIS, dan PIN siswa.', 'warning');
      return;
    }
    const dup = state.store.students.find((s) => s.nis === nis && s.id !== student?.id);
    if (dup) {
      showToast(`NIS "${nis}" sudah digunakan oleh ${dup.name}.`, 'danger');
      return;
    }
    if (isEdit) {
      Object.assign(student, { name, nis, pin, className, gender });
      showToast('Data siswa berhasil diperbarui.', 'success');
    } else {
      const id = 's_' + Date.now().toString(36);
      state.store.students.push({ id, name, nis, pin, className, gender });
      showToast(`Siswa "${name}" berhasil ditambahkan.`, 'success');
    }
    saveStore(state.store);
    closeModal();
    render();
  });
}

function exportReportCSV() {
  const s = state.store.settings;
  const filtered = state.store.students.filter(
    (st) => state.reportClassFilter === 'ALL' || st.className === state.reportClassFilter
  );
  const headers = [
    'NIS',
    'Nama Siswa',
    'Kelas',
    ...state.store.subjects.map((sub) => sub.name),
    'Rata-rata',
    'Hadir',
    'Sakit',
    'Izin',
    'Alpha',
    'Persentase Hadir (%)',
  ];
  const rows = filtered.map((st) => {
    const avg = getStudentAverage(state.store, st.id) ?? '';
    const att = getStudentAttendanceSummary(state.store, st.id);
    return [
      st.nis,
      st.name,
      st.className,
      ...state.store.subjects.map((sub) => calcFinalScore(state.store.grades[st.id]?.[sub.id], s.weights) ?? ''),
      avg,
      att.H,
      att.S,
      att.I,
      att.A,
      att.pct,
    ];
  });
  const csvCell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [headers.map(csvCell).join(','), ...rows.map((r) => r.map(csvCell).join(','))].join('\r\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `rekap-nilai-${state.reportClassFilter.replace(/\s+/g, '_')}-${getTodayISO()}.csv`;
  a.click();
  URL.revokeObjectURL(url);
  showToast('Rekap CSV berhasil diunduh.', 'success');
}

// Start application
render();
