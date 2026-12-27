/* ===== SiNilai Data Store & Helpers ===== */
const STORAGE_KEY = 'sinilai_app_data_v1';
const SESSION_KEY = 'sinilai_session_v1';

function isoDaysAgo(days) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

function getTodayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function createSeedData() {
  const classes = ['X IPA 1', 'X IPA 2'];
  const subjects = [
    { id: 'mtk', name: 'Matematika' },
    { id: 'bindo', name: 'Bahasa Indonesia' },
    { id: 'bing', name: 'Bahasa Inggris' },
    { id: 'fis', name: 'Fisika' },
    { id: 'inf', name: 'Informatika' },
  ];

  const students = [
    { id: 's1', nis: '2026001', name: 'Ahmad Fauzan', className: 'X IPA 1', gender: 'L', pin: '1234' },
    { id: 's2', nis: '2026002', name: 'Alya Putri Ramadhani', className: 'X IPA 1', gender: 'P', pin: '1234' },
    { id: 's3', nis: '2026003', name: 'Bagas Pratama', className: 'X IPA 1', gender: 'L', pin: '1234' },
    { id: 's4', nis: '2026004', name: 'Citra Lestari', className: 'X IPA 1', gender: 'P', pin: '1234' },
    { id: 's5', nis: '2026005', name: 'Daffa Rizky Nugraha', className: 'X IPA 1', gender: 'L', pin: '1234' },
    { id: 's6', nis: '2026006', name: 'Nadia Safitri', className: 'X IPA 1', gender: 'P', pin: '1234' },
    { id: 's7', nis: '2026007', name: 'Raka Mahendra', className: 'X IPA 2', gender: 'L', pin: '1234' },
    { id: 's8', nis: '2026008', name: 'Salsabila Az-Zahra', className: 'X IPA 2', gender: 'P', pin: '1234' },
    { id: 's9', nis: '2026009', name: 'Taufik Hidayat', className: 'X IPA 2', gender: 'L', pin: '1234' },
    { id: 's10', nis: '2026010', name: 'Zahra Amelia', className: 'X IPA 2', gender: 'P', pin: '1234' },
  ];

  // Grades structure: grades[studentId][subjectId] = { tugas, kuis, uts, uas, note }
  const grades = {
    s1: {
      mtk: { tugas: 88, kuis: 85, uts: 84, uas: 89, note: 'Pemahaman aljabar sangat baik, pertahankan ketelitian.' },
      bindo: { tugas: 84, kuis: 80, uts: 82, uas: 85, note: 'Aktif berdiskusi dan menyusun teks eksposisi rapi.' },
      bing: { tugas: 90, kuis: 88, uts: 86, uas: 91, note: 'Kemampuan reading dan grammar di atas rata-rata.' },
      fis: { tugas: 78, kuis: 74, uts: 76, uas: 80, note: 'Sudah membaik, perbanyak latihan soal gerak lurus.' },
      inf: { tugas: 92, kuis: 94, uts: 90, uas: 95, note: 'Sangat menonjol dalam logika pemrograman.' },
    },
    s2: {
      mtk: { tugas: 94, kuis: 92, uts: 90, uas: 95, note: 'Konsisten unggul di semua evaluasi.' },
      bindo: { tugas: 92, kuis: 90, uts: 91, uas: 93, note: 'Gaya penulisan sangat terstruktur dan kreatif.' },
      bing: { tugas: 91, kuis: 89, uts: 90, uas: 92, note: 'Speaking lancar dan percaya diri.' },
      fis: { tugas: 88, kuis: 86, uts: 85, uas: 89, note: 'Analisis praktikum rapi dan tepat.' },
      inf: { tugas: 90, kuis: 88, uts: 87, uas: 91, note: 'Cepat memahami konsep algoritma.' },
    },
    s3: {
      mtk: { tugas: 70, kuis: 65, uts: 68, uas: 72, note: 'Perlu pendampingan tambahan pada materi trigonometri.' },
      bindo: { tugas: 78, kuis: 75, uts: 76, uas: 79, note: 'Cukup baik, tingkatkan ketepatan ejaan.' },
      bing: { tugas: 72, kuis: 70, uts: 69, uas: 74, note: 'Perbanyak kosakata dan latihan listening.' },
      fis: { tugas: 68, kuis: 64, uts: 65, uas: 70, note: 'Disarankan mengikuti sesi remedial konsep gaya.' },
      inf: { tugas: 82, kuis: 80, uts: 78, uas: 84, note: 'Antusias saat praktik komputer.' },
    },
    s4: {
      mtk: { tugas: 86, kuis: 82, uts: 80, uas: 85, note: 'Rajin mengerjakan tugas tepat waktu.' },
      bindo: { tugas: 89, kuis: 87, uts: 88, uas: 90, note: 'Presentasi sangat komunikatif.' },
      bing: { tugas: 84, kuis: 80, uts: 82, uas: 86, note: 'Bagus, teruskan latihan menulis paragraf.' },
      fis: { tugas: 80, kuis: 78, uts: 77, uas: 82, note: 'Pemahaman konsep dasar sudah kuat.' },
      inf: { tugas: 86, kuis: 84, uts: 85, uas: 88, note: 'Kolaboratif dalam kerja kelompok.' },
    },
    s5: {
      mtk: { tugas: 76, kuis: 72, uts: 75, uas: 78, note: 'Cukup stabil, perlu teliti pada langkah perhitungan.' },
      bindo: { tugas: 80, kuis: 78, uts: 77, uas: 81, note: 'Baik dalam memahami ide pokok bacaan.' },
      bing: { tugas: 74, kuis: 70, uts: 72, uas: 75, note: 'Tuntas, masih bisa ditingkatkan di semester depan.' },
      fis: { tugas: 72, kuis: 68, uts: 70, uas: 73, note: 'Perlu latihan soal penerapan rumus.' },
      inf: { tugas: 88, kuis: 86, uts: 84, uas: 89, note: 'Kreatif saat membuat desain antarmuka.' },
    },
    s6: {
      mtk: { tugas: 90, kuis: 88, uts: 86, uas: 91, note: 'Sangat tekun dan aktif bertanya.' },
      bindo: { tugas: 88, kuis: 85, uts: 84, uas: 87, note: 'Mampu menyimpulkan teks dengan akurat.' },
      bing: { tugas: 92, kuis: 90, uts: 88, uas: 93, note: 'Sangat baik dalam diskusi bahasa Inggris.' },
      fis: { tugas: 84, kuis: 82, uts: 80, uas: 85, note: 'Peningkatan nilai yang sangat positif.' },
      inf: { tugas: 87, kuis: 85, uts: 84, uas: 88, note: 'Rapi dalam dokumentasi tugas.' },
    },
    s7: {
      mtk: { tugas: 82, kuis: 80, uts: 78, uas: 84, note: 'Progres bagus di paruh kedua semester.' },
      bindo: { tugas: 80, kuis: 78, uts: 79, uas: 82, note: 'Terus tingkatkan keberanian berpendapat.' },
      bing: { tugas: 85, kuis: 82, uts: 81, uas: 86, note: 'Memiliki pelafalan yang jelas.' },
      fis: { tugas: 83, kuis: 80, uts: 79, uas: 84, note: 'Praktikum berjalan dengan sangat baik.' },
      inf: { tugas: 91, kuis: 90, uts: 89, uas: 93, note: 'Menyelesaikan proyek tepat waktu dan kreatif.' },
    },
    s8: {
      mtk: { tugas: 91, kuis: 89, uts: 87, uas: 92, note: 'Ketepatan analisis soal sangat baik.' },
      bindo: { tugas: 93, kuis: 90, uts: 92, uas: 94, note: 'Teladan dalam kerapian tugas.' },
      bing: { tugas: 88, kuis: 86, uts: 85, uas: 89, note: 'Sangat baik, pertahankan.' },
      fis: { tugas: 86, kuis: 84, uts: 83, uas: 87, note: 'Pemahaman materi gelombang sangat baik.' },
      inf: { tugas: 89, kuis: 87, uts: 86, uas: 90, note: 'Mampu membantu teman saat praktikum.' },
    },
    s9: {
      mtk: { tugas: 69, kuis: 66, uts: 68, uas: 71, note: 'Perlu bimbingan khusus sebelum ujian akhir.' },
      bindo: { tugas: 76, kuis: 74, uts: 75, uas: 78, note: 'Cukup baik dalam menyimak materi.' },
      bing: { tugas: 73, kuis: 70, uts: 71, uas: 74, note: 'Terus latih pemahaman teks pendek.' },
      fis: { tugas: 71, kuis: 68, uts: 67, uas: 72, note: 'Perlu mengulang latihan satuan & besaran.' },
      inf: { tugas: 79, kuis: 77, uts: 76, uas: 80, note: 'Cukup baik dalam penggunaan perangkat lunak.' },
    },
    s10: {
      mtk: { tugas: 85, kuis: 83, uts: 82, uas: 87, note: 'Belajar dengan konsisten dan disiplin.' },
      bindo: { tugas: 87, kuis: 84, uts: 85, uas: 88, note: 'Aktif dalam kerja kelompok literasi.' },
      bing: { tugas: 89, kuis: 86, uts: 87, uas: 90, note: 'Menulis esai singkat dengan sangat rapi.' },
      fis: { tugas: 82, kuis: 79, uts: 80, uas: 83, note: 'Bagus, pertahankan semangat belajar.' },
      inf: { tugas: 86, kuis: 84, uts: 83, uas: 87, note: 'Teliti dalam pengujian program.' },
    },
  };

  // Attendance structure: attendance[dateISO][studentId] = { status: 'H'|'S'|'I'|'A', note: '' }
  const attendanceDates = [
    isoDaysAgo(14),
    isoDaysAgo(12),
    isoDaysAgo(10),
    isoDaysAgo(8),
    isoDaysAgo(6),
    isoDaysAgo(4),
    isoDaysAgo(2),
    isoDaysAgo(1),
    getTodayISO(),
  ];

  const attendance = {};
  attendanceDates.forEach((date, idx) => {
    attendance[date] = {};
    students.forEach((st) => {
      attendance[date][st.id] = { status: 'H', note: '' };
    });
    // Add realistic non-Hadir variations
    if (idx === 1) {
      attendance[date].s3 = { status: 'S', note: 'Demam (surat dokter)' };
      attendance[date].s9 = { status: 'I', note: 'Acara keluarga' };
    } else if (idx === 2) {
      attendance[date].s3 = { status: 'A', note: 'Tanpa keterangan' };
      attendance[date].s5 = { status: 'I', note: 'Mengikuti lomba futsal' };
    } else if (idx === 3) {
      attendance[date].s1 = { status: 'I', note: 'Izin kontrol gigi' };
      attendance[date].s9 = { status: 'A', note: 'Tanpa keterangan' };
    } else if (idx === 4) {
      attendance[date].s4 = { status: 'S', note: 'Flu ringan' };
      attendance[date].s7 = { status: 'S', note: 'Kurang enak badan' };
    } else if (idx === 5) {
      attendance[date].s3 = { status: 'S', note: 'Istirahat di rumah' };
      attendance[date].s6 = { status: 'I', note: 'Urusan keluarga' };
    } else if (idx === 6) {
      attendance[date].s9 = { status: 'S', note: 'Demam' };
    } else if (idx === 7) {
      attendance[date].s5 = { status: 'S', note: 'Batuk pilek' };
    } else if (idx === 8) {
      attendance[date].s3 = { status: 'I', note: 'Izin terlambat, ada keperluan keluarga' };
    }
  });

  return {
    settings: {
      schoolName: 'SMA Harapan Nusantara',
      teacherName: 'Bapak Hendra Wijaya, S.Pd.',
      teacherPin: 'admin123',
      academicYear: '2026/2027',
      semester: 'Ganjil',
      kkm: 75,
      weights: { tugas: 25, kuis: 15, uts: 30, uas: 30 },
    },
    classes,
    subjects,
    students,
    grades,
    attendance,
  };
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = createSeedData();
      saveStore(seed);
      return seed;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.settings || !Array.isArray(parsed.students)) {
      const seed = createSeedData();
      saveStore(seed);
      return seed;
    }
    return parsed;
  } catch (e) {
    console.error('Failed to load store:', e);
    return createSeedData();
  }
}

function saveStore(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save store:', e);
  }
}

function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveSession(session) {
  if (!session) {
    localStorage.removeItem(SESSION_KEY);
  } else {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function getInitials(name) {
  return String(name || '?')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');
}

function getAvatarTone(id) {
  const tones = ['', 'avatar-emerald', 'avatar-amber', 'avatar-sky'];
  const num = String(id).split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return tones[num % tones.length];
}

function calcFinalScore(grade, weights) {
  if (!grade) return null;
  const w = weights || { tugas: 25, kuis: 15, uts: 30, uas: 30 };
  const components = [
    { val: grade.tugas, weight: Number(w.tugas) || 0 },
    { val: grade.kuis, weight: Number(w.kuis) || 0 },
    { val: grade.uts, weight: Number(w.uts) || 0 },
    { val: grade.uas, weight: Number(w.uas) || 0 },
  ];
  let totalWeight = 0;
  let weightedSum = 0;
  for (const c of components) {
    if (c.val !== '' && c.val !== null && c.val !== undefined && !Number.isNaN(Number(c.val))) {
      weightedSum += Number(c.val) * c.weight;
      totalWeight += c.weight;
    }
  }
  if (totalWeight === 0) return null;
  return Math.round((weightedSum / totalWeight) * 10) / 10;
}

function getPredikat(score, kkm = 75) {
  if (score === null || score === undefined || Number.isNaN(Number(score))) {
    return { letter: '-', label: 'Belum Ada', cls: 'badge-neutral' };
  }
  if (score >= 90) return { letter: 'A', label: 'Sangat Baik', cls: 'badge-success' };
  if (score >= 82) return { letter: 'B', label: 'Baik', cls: 'badge-info' };
  if (score >= kkm) return { letter: 'C', label: 'Cukup', cls: 'badge-warning' };
  return { letter: 'D', label: 'Perlu Remedial', cls: 'badge-danger' };
}

function getStudentAttendanceSummary(store, studentId) {
  const counts = { H: 0, S: 0, I: 0, A: 0, total: 0 };
  const records = [];
  const dates = Object.keys(store.attendance || {}).sort((a, b) => b.localeCompare(a));
  for (const date of dates) {
    const entry = store.attendance[date]?.[studentId];
    if (entry && entry.status) {
      counts[entry.status] = (counts[entry.status] || 0) + 1;
      counts.total += 1;
      records.push({ date, status: entry.status, note: entry.note || '' });
    }
  }
  const pct = counts.total > 0 ? Math.round((counts.H / counts.total) * 100) : 0;
  return { ...counts, pct, records };
}

function getStudentAverage(store, studentId) {
  const scores = [];
  const studentGrades = store.grades[studentId] || {};
  for (const sub of store.subjects) {
    const na = calcFinalScore(studentGrades[sub.id], store.settings.weights);
    if (na !== null) scores.push(na);
  }
  if (scores.length === 0) return null;
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
  return Math.round(avg * 10) / 10;
}

function getStudentRankInClass(store, student) {
  const classmates = store.students.filter((s) => s.className === student.className);
  const ranked = classmates
    .map((s) => ({ id: s.id, avg: getStudentAverage(store, s.id) ?? -1 }))
    .sort((a, b) => b.avg - a.avg);
  const idx = ranked.findIndex((r) => r.id === student.id);
  return {
    rank: idx >= 0 ? idx + 1 : 0,
    total: classmates.length,
  };
}

function formatDateID(isoDate) {
  if (!isoDate) return '-';
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function formatShortDateID(isoDate) {
  if (!isoDate) return '-';
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function getStatusMeta(status) {
  const map = {
    H: { label: 'Hadir', cls: 'badge-success', color: '#059669' },
    S: { label: 'Sakit', cls: 'badge-info', color: '#0284c7' },
    I: { label: 'Izin', cls: 'badge-warning', color: '#d97706' },
    A: { label: 'Alpha', cls: 'badge-danger', color: '#e11d48' },
  };
  return map[status] || { label: '-', cls: 'badge-neutral', color: '#94a3b8' };
}
