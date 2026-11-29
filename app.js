// ============================================================================
// PakarCabai: Aplikasi Web Sistem Pakar Penyakit Tanaman Cabai (Forward Chaining)
// Refactored for intentional AgroClinical UI hierarchy without AI-slop tropes
// ============================================================================

const IMAGES = {
  heroChili: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9EG5YsQun43mtF0tXbVoOn34kLHCrvPmB0KWrwqRnZ8v2KHjyosI03sD2nhBmjDyTda4OmuG8CmTLF6qxQVmDIViIVdxARvFiBv60h7wTJK8SY0xbYraoud2n7AbP4SYO9UsaQdJ7nWrqBg5mrMBYD5vAqar8nmLQiMqgE2rKRyFlpwc9VDf73ZQ4csWamU8mF2VA1IH8xitHuBL3M7qVg9d162cbFcBa9tNHkoo",
  P001: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlKJMZZoRWkOX8H0i5gsOwq8Z4u0Q7XEcc9lprRy6sd32utaH7lm6sRGrGNqv6qsliYvUILQN1FjcTSLd9TZ928DnuyvW5cPAWNwVyCpVcBfbjtazR00wel4K-K8zVUGAcpn2w8HKld_FYcLSZF4sQa2QkHRFFta61CrE5PlPIsQKh-kkJch_MWsj3DuZySQaFNzRVn0v1oi0qZq6tIPzwsabRQsY2XVd8tfoa7ag",
  P002: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLz43tlQiZ75yakI6b4ky6DEueoxl_WvfF_iAbBZKvBTtF4Ar5_e8hX2-0ZtpUZ4VhgHPksjn42yaSMpQ0jd2NNi-QIxZofFfumuC2XUWa5hFjZlmaj4vrCeuhVaxVedxgAkIkms0qgZLZpMQ6c6mSVqQZ_KYbeQuEm2vAraB9ovsNE_QKB8WTj82Y7bIfQ_n3qnQXlwv7fSnS_TIxqIrGW7CUwnRqoBC6_yTTjzs",
  P003: "https://lh3.googleusercontent.com/aida-public/AB6AXuATEbf3r0-LS15KjRaMc0X0bl3JbWw5I4sKUoVIgOcldzlXkOakRrJ9xkzz9w8oHo0wQpwGIPIRyIkmlimL6e0r7xA93mSKTHZQOPsg5ai9buRxguSNfxwfmUg27UmPB2nZc22VOFnIqhZ7Vq8YYRpGdNjXtkUpA1_d5hVT4Ejqhjnz8nf7XJqZizoQ6xEHHYrnSxhhqS9FtsrWg53h5uQiYb5ohyQDgZKsV8n2hWk",
  P004: "https://lh3.googleusercontent.com/aida-public/AB6AXuDV8Phrb0kEVwjE6CB3f5Dv-A6qdXHmVX9wY90XYG5GL_fhwuw48kPAM3WZHGSPOHnxz8RFq9m3paftH9c9IyOOsFu3frvO4zTrOVCX43s5XAhWo4YAcTfYKxa24dPcdULI_1psm0OLyGFeAAG99Q_H4zAaXIJhDXQgGCIByyl7PniZdoB9tbWRKWuT553jW3U4GLW7LJ1NDB0DKSsB94RFnnpHoZtZa46CiCHw2Cs",
  agronomist: "https://lh3.googleusercontent.com/aida-public/AB6AXuAuMoZQJdtNQ36kGIUBj5tpGP8IyUkZWVBAeJaGCw9V1YWjKPVnwX1U10fgkNGdFTf8hqcnqx-0gFRCSE9wraq1Jq3TTShxLba9AYVVhYTwxn18-KhUASUSUsA2OK5HFBXGBDdqc9y9CX3jLytmjdTeDlBh_QTh4OZv4VNBuxLa5VZ5IXLcJ8Hr7dVGOrpE83ddAcjYwUEbQgj_W1FKIOpOJU_WuEnaR6_lqcyDd7g"
};

function escapeHtml(val) {
  return String(val == null ? "" : val)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function makeFallbackSvgDataUri(title, accent = "#15803D") {
  const safeTitle = escapeHtml(title);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220"><rect width="400" height="220" fill="#EEF2F7"/><path d="M200 48v92" stroke="#0B2545" stroke-width="6" stroke-linecap="round"/><ellipse cx="165" cy="90" rx="32" ry="15" fill="${accent}" opacity="0.85"/><ellipse cx="235" cy="82" rx="32" ry="15" fill="${accent}" opacity="0.65"/><text x="200" y="182" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700" fill="#0F172A">${safeTitle}</text></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const DEFAULT_SYMPTOMS = {
  G9: {
    code: "G9",
    part: "Buah",
    branchLabel: "Cabang 1: Pemeriksaan Buah",
    question: "Apakah buah cabai memiliki bercak cokelat kehitaman yang kemudian menjadi lunak?",
    helper: "Periksa permukaan buah cabai yang matang maupun muda.",
    short: "Bercak cokelat kehitaman pada permukaan buah, kemudian menjadi busuk lunak.",
    refImage: IMAGES.P001,
    refCaption: "Referensi Gejala Buah (P001 Antraknosa)",
    yesNext: "G10",
    noNext: "G13"
  },
  G10: {
    code: "G10",
    part: "Buah",
    branchLabel: "Cabang 1: Pemeriksaan Buah",
    question: "Apakah terdapat kumpulan titik hitam di bagian tengah bercak?",
    helper: "Amati bagian tengah bercak lunak pada kulit buah (kelompok spora).",
    short: "Pada bagian tengah bercak terdapat kumpulan titik hitam (kelompok spora).",
    refImage: IMAGES.P001,
    refCaption: "Referensi Gejala Buah (P001 Antraknosa)",
    yesNext: "G11",
    noNext: "FALLBACK:R1"
  },
  G11: {
    code: "G11",
    part: "Buah",
    branchLabel: "Cabang 1: Pemeriksaan Buah",
    question: "Apakah buah cabai terlihat keriput dan mengering?",
    helper: "Bandingkan bentuk buah dengan buah sehat pada tanaman yang sama.",
    short: "Buah keriput dan mengering.",
    refImage: IMAGES.P001,
    refCaption: "Referensi Gejala Buah (P001 Antraknosa)",
    yesNext: "RESULT:P001",
    noNext: "FALLBACK:R1"
  },
  G13: {
    code: "G13",
    part: "Daun",
    branchLabel: "Cabang 2: Pemeriksaan Bercak Daun",
    question: "Apakah pada daun terdapat bercak kecil berbentuk bulat dan kering?",
    helper: "Lihat permukaan atas dan bawah daun secara merata.",
    short: "Bercak kecil berbentuk bulat dan kering.",
    refImage: IMAGES.P002,
    refCaption: "Referensi Gejala Bercak Daun (P002 Cercospora)",
    yesNext: "G14",
    noNext: "G1"
  },
  G14: {
    code: "G14",
    part: "Daun",
    branchLabel: "Cabang 2: Pemeriksaan Bercak Daun",
    question: "Apakah bercak pada daun meluas hingga berdiameter sekitar 0,5 cm?",
    helper: "Ukuran 0,5 cm kira-kira sebesar ujung penghapus pensil.",
    short: "Bercak meluas sampai diameter sekitar 0,5 cm.",
    refImage: IMAGES.P002,
    refCaption: "Referensi Gejala Bercak Daun (P002 Cercospora)",
    yesNext: "G15",
    noNext: "FALLBACK:R2"
  },
  G15: {
    code: "G15",
    part: "Daun",
    branchLabel: "Cabang 2: Pemeriksaan Bercak Daun",
    question: "Apakah pusat bercak berwarna pucat sampai putih dengan warna tepi lebih tua?",
    helper: "Perhatikan kontras warna di tengah bercak dan pinggirannya.",
    short: "Pusat bercak berwarna pucat sampai putih dengan warna tepi lebih tua.",
    refImage: IMAGES.P002,
    refCaption: "Referensi Gejala Bercak Daun (P002 Cercospora)",
    yesNext: "RESULT:P002",
    noNext: "FALLBACK:R2"
  },
  G1: {
    code: "G1",
    part: "Daun",
    branchLabel: "Cabang 3: Pemeriksaan Daun Menguning",
    question: "Apakah sekitar tulang daun menebal berwarna hijau tua dan daun berwarna kuning?",
    helper: "Periksa daun muda di pucuk maupun daun bagian tengah.",
    short: "Sekitar tulang daun menebal berwarna hijau tua dan daun berwarna kuning.",
    refImage: IMAGES.P004,
    refCaption: "Referensi Gejala Daun Kuning (P004 Virus Kuning)",
    yesNext: "G2",
    noNext: "G21"
  },
  G2: {
    code: "G2",
    part: "Daun",
    branchLabel: "Cabang 3: Pemeriksaan Daun Menguning",
    question: "Apakah tulang daun menebal dan daun menggulung ke atas?",
    helper: "Lihat apakah tepi helai daun melengkung ke arah atas.",
    short: "Tulang daun menebal dan daun menggulung ke atas.",
    refImage: IMAGES.P004,
    refCaption: "Referensi Gejala Daun Kuning (P004 Virus Kuning)",
    yesNext: "G3",
    noNext: "FALLBACK:R4"
  },
  G3: {
    code: "G3",
    part: "Daun",
    branchLabel: "Cabang 3: Pemeriksaan Daun Menguning",
    question: "Apakah daun mengecil dan berwarna kuning terang?",
    helper: "Bandingkan ukuran daun baru dengan daun sehat.",
    short: "Daun mengecil dan berwarna kuning terang.",
    refImage: IMAGES.P004,
    refCaption: "Referensi Gejala Daun Kuning (P004 Virus Kuning)",
    yesNext: "RESULT:P004",
    noNext: "FALLBACK:R4"
  },
  G21: {
    code: "G21",
    part: "Daun & Batang",
    branchLabel: "Cabang 4: Pemeriksaan Layu Fusarium",
    question: "Apakah tanaman layu mulai dari daun bagian bawah dan anak tulang daun menguning?",
    helper: "Ciri pembeda Fusarium (P003): daun bawah menguning sebelum layu menyeluruh.",
    short: "Tanaman layu mulai dari daun bagian bawah dan anak tulang daun menguning.",
    refImage: IMAGES.P003,
    refCaption: "Referensi Gejala Layu (P003 Layu Fusarium)",
    yesNext: "G22",
    noNext: "G24"
  },
  G22: {
    code: "G22",
    part: "Akar & Batang",
    branchLabel: "Cabang 4: Pemeriksaan Layu Fusarium",
    question: "Apakah warna jaringan akar dan batang berubah menjadi cokelat?",
    helper: "Amati pangkal batang atau akar jika tanaman dicabut.",
    short: "Warna jaringan akar dan batang menjadi cokelat.",
    refImage: IMAGES.P003,
    refCaption: "Referensi Gejala Layu (P003 Layu Fusarium)",
    yesNext: "G23",
    noNext: "FALLBACK:R3"
  },
  G23: {
    code: "G23",
    part: "Akar & Batang",
    branchLabel: "Cabang 4: Pemeriksaan Layu Fusarium",
    question: "Apakah tempat luka infeksi tertutup hifa berwarna putih seperti kapas?",
    helper: "Cek permukaan luka di pangkal batang atau akar yang lembap.",
    short: "Tempat luka infeksi tertutup hifa berwarna putih seperti kapas.",
    refImage: IMAGES.P003,
    refCaption: "Referensi Gejala Layu (P003 Layu Fusarium)",
    yesNext: "RESULT:P003",
    noNext: "FALLBACK:R3"
  },
  G24: {
    code: "G24",
    part: "Daun",
    branchLabel: "Cabang 5: Pemeriksaan Layu Ralstonia",
    question: "Apakah warna daun tetap hijau tetapi tanaman tampak layu?",
    helper: "Ciri pembeda Ralstonia (P005): tanaman layu mendadak meski daun tetap hijau.",
    short: "Warna daun tetap hijau tetapi tanaman layu.",
    refImage: makeFallbackSvgDataUri("P005: Layu Bakteri Ralstonia", "#0E7490"),
    refCaption: "Ilustrasi Pembeda (P005 Layu Bakteri Ralstonia)",
    yesNext: "G25",
    noNext: "FALLBACK:NONE"
  },
  G25: {
    code: "G25",
    part: "Daun",
    branchLabel: "Cabang 5: Pemeriksaan Layu Ralstonia",
    question: "Apakah gejala layu tampak pada daun-daun yang terletak di bagian bawah?",
    helper: "Amati kelayuan pada lapisan daun bagian bawah tanaman.",
    short: "Gejala layu tampak pada daun-daun yang terletak di bagian bawah.",
    refImage: makeFallbackSvgDataUri("P005: Layu Daun Bagian Bawah", "#0E7490"),
    refCaption: "Ilustrasi Pembeda (P005 Layu Bakteri Ralstonia)",
    yesNext: "G26",
    noNext: "FALLBACK:R5"
  },
  G26: {
    code: "G26",
    part: "Batang & Akar",
    branchLabel: "Cabang 5: Pemeriksaan Layu Ralstonia",
    question: "Apakah jaringan vaskuler (pembuluh) batang bagian bawah dan akar menjadi kecokelatan?",
    helper: "Sayat tipis pangkal batang bawah untuk melihat warna jaringan pembuluh.",
    short: "Jaringan vaskuler batang bagian bawah dan akar menjadi kecokelatan.",
    refImage: makeFallbackSvgDataUri("P005: Vaskuler Batang Kecokelatan", "#B91C1C"),
    refCaption: "Ilustrasi Jaringan Vaskuler (P005 Ralstonia)",
    yesNext: "RESULT:P005",
    noNext: "FALLBACK:R5"
  }
};

const DEFAULT_RULES = [
  { id: "R1", premises: ["G9", "G10", "G11"], diseaseId: "P001", label: "Busuk buah antraknosa" },
  { id: "R2", premises: ["G13", "G14", "G15"], diseaseId: "P002", label: "Bercak daun Cercospora" },
  { id: "R3", premises: ["G21", "G22", "G23"], diseaseId: "P003", label: "Layu Fusarium" },
  { id: "R4", premises: ["G1", "G2", "G3"], diseaseId: "P004", label: "Virus kuning" },
  { id: "R5", premises: ["G24", "G25", "G26"], diseaseId: "P005", label: "Layu bakteri Ralstonia" }
];

const DEFAULT_DISEASES = {
  P001: {
    code: "P001",
    name: "Busuk Buah Antraknosa",
    category: "Penyakit Buah",
    agent: "Colletotrichum spp. dan Gloeosporium spp.",
    ruleId: "R1",
    ruleText: "R1: IF G9 AND G10 AND G11 THEN P001",
    symptoms: ["G9", "G10", "G11"],
    image: IMAGES.P001,
    advice: [
      "Singkirkan dan buang buah yang terinfeksi agar tidak menyebar.",
      "Lakukan sanitasi kebun dan jaga kebersihan area tanam.",
      "Gunakan benih sehat serta rotasi dengan tanaman bukan inang.",
      "Gunakan fungisida hanya sesuai rekomendasi petugas pertanian."
    ]
  },
  P002: {
    code: "P002",
    name: "Bercak Daun Cercospora",
    category: "Penyakit Daun",
    agent: "Cercospora sp. / Cercospora capsici",
    ruleId: "R2",
    ruleText: "R2: IF G13 AND G14 AND G15 THEN P002",
    symptoms: ["G13", "G14", "G15"],
    image: IMAGES.P002,
    advice: [
      "Lakukan sanitasi kebun dan pangkas daun yang terinfeksi berat.",
      "Terapkan rotasi tanaman untuk memutus siklus patogen.",
      "Atur pemeliharaan daun, jarak tanam, dan pengairan lahan.",
      "Konsultasikan ke petugas pertanian apabila bercak meluas."
    ]
  },
  P003: {
    code: "P003",
    name: "Layu Fusarium",
    category: "Layu",
    agent: "Fusarium oxysporum",
    ruleId: "R3",
    ruleText: "R3: IF G21 AND G22 AND G23 THEN P003",
    symptoms: ["G21", "G22", "G23"],
    image: IMAGES.P003,
    advice: [
      "Cabut tanaman sakit agar tidak menular ke tanaman sehat.",
      "Gunakan benih sehat pada penanaman berikutnya.",
      "Perbaiki drainase lahan agar tanah tidak tergenang.",
      "Konsultasikan penanganan lanjutan dengan petugas pertanian."
    ]
  },
  P004: {
    code: "P004",
    name: "Virus Kuning",
    category: "Virus",
    agent: "Gemini virus (istilah pada artikel sumber)",
    ruleId: "R4",
    ruleText: "R4: IF G1 AND G2 AND G3 THEN P004",
    symptoms: ["G1", "G2", "G3"],
    image: IMAGES.P004,
    advice: [
      "Kendalikan serangga vektor penular di sekitar pertanaman.",
      "Gunakan benih sehat sejak tahap persemaian.",
      "Lakukan sanitasi kebun dan bersihkan gulma inang.",
      "Cabut tanaman yang terserang parah agar tidak menjadi sumber penular."
    ]
  },
  P005: {
    code: "P005",
    name: "Layu Bakteri Ralstonia",
    category: "Layu",
    agent: "Ralstonia solanacearum",
    ruleId: "R5",
    ruleText: "R5: IF G24 AND G25 AND G26 THEN P005",
    symptoms: ["G24", "G25", "G26"],
    image: makeFallbackSvgDataUri("P005: Layu Bakteri Ralstonia", "#0E7490"),
    advice: [
      "Cabut tanaman sakit beserta akarnya secara hati-hati.",
      "Lakukan sanitasi alat pertanian dan kebersihan kebun.",
      "Gunakan benih sehat serta perbaiki drainase lahan.",
      "Konfirmasikan gejala pembuluh batang dengan petugas pertanian."
    ]
  }
};

const KB_STORAGE_KEY = "pakarcabai_kb_v1";
const SESSION_KEY = "pakarcabai_admin_session_v1";
const DEMO_ADMIN = { username: "admin", password: "pakarcabai2026", role: "Knowledge Engineer (Demo)" };
let memoryAdminSession = null;

let SYMPTOMS = JSON.parse(JSON.stringify(DEFAULT_SYMPTOMS));
let RULES = JSON.parse(JSON.stringify(DEFAULT_RULES));
let DISEASES = JSON.parse(JSON.stringify(DEFAULT_DISEASES));
let isCustomRules = false;

function loadKnowledgeBase() {
  try {
    const raw = localStorage.getItem(KB_STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed.symptoms) SYMPTOMS = parsed.symptoms;
    if (parsed.rules) RULES = parsed.rules;
    if (parsed.diseases) DISEASES = parsed.diseases;
    isCustomRules = Boolean(parsed.isCustomRules);
  } catch {
    // Fallback to defaults if storage is corrupt or unavailable
  }
}

function saveKnowledgeBase(customRulesFlag) {
  if (typeof customRulesFlag === "boolean") isCustomRules = customRulesFlag;
  try {
    localStorage.setItem(KB_STORAGE_KEY, JSON.stringify({
      symptoms: SYMPTOMS,
      rules: RULES,
      diseases: DISEASES,
      isCustomRules
    }));
  } catch {
    // Ignore storage quota errors
  }
}

function resetKnowledgeBase() {
  SYMPTOMS = JSON.parse(JSON.stringify(DEFAULT_SYMPTOMS));
  RULES = JSON.parse(JSON.stringify(DEFAULT_RULES));
  DISEASES = JSON.parse(JSON.stringify(DEFAULT_DISEASES));
  isCustomRules = false;
  try {
    localStorage.removeItem(KB_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

function getAdminSession() {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : memoryAdminSession;
  } catch {
    return memoryAdminSession;
  }
}

function isAdminLoggedIn() {
  const s = getAdminSession();
  return Boolean(s && s.username === DEMO_ADMIN.username);
}

function loginAdmin(username, password) {
  const u = String(username || "").trim();
  const p = String(password || "");
  if (u === DEMO_ADMIN.username && p === DEMO_ADMIN.password) {
    const session = { username: u, role: DEMO_ADMIN.role, loginAt: formatNowIndonesian() };
    memoryAdminSession = session;
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } catch {
      // Ignore
    }
    return true;
  }
  return false;
}

function logoutAdmin() {
  memoryAdminSession = null;
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Ignore
  }
  if (appState.route === "admin") appState.route = "beranda";
  renderApp();
}

loadKnowledgeBase();

const TEST_SCENARIOS = [
  { id: "TC-01", label: "TC-01: Antraknosa (R1)", steps: [{ code: "G9", ans: true }, { code: "G10", ans: true }, { code: "G11", ans: true }] },
  { id: "TC-02", label: "TC-02: Cercospora (R2)", steps: [{ code: "G9", ans: false }, { code: "G13", ans: true }, { code: "G14", ans: true }, { code: "G15", ans: true }] },
  { id: "TC-03", label: "TC-03: Virus Kuning (R4)", steps: [{ code: "G9", ans: false }, { code: "G13", ans: false }, { code: "G1", ans: true }, { code: "G2", ans: true }, { code: "G3", ans: true }] },
  { id: "TC-04", label: "TC-04: Layu Fusarium (R3)", steps: [{ code: "G9", ans: false }, { code: "G13", ans: false }, { code: "G1", ans: false }, { code: "G21", ans: true }, { code: "G22", ans: true }, { code: "G23", ans: true }] },
  { id: "TC-05", label: "TC-05: Layu Ralstonia (R5)", steps: [{ code: "G9", ans: false }, { code: "G13", ans: false }, { code: "G1", ans: false }, { code: "G21", ans: false }, { code: "G24", ans: true }, { code: "G25", ans: true }, { code: "G26", ans: true }] },
  { id: "TC-06", label: "TC-06: Fakta Belum Lengkap", steps: [{ code: "G9", ans: true }, { code: "G10", ans: true }, { code: "G11", ans: false }] },
  { id: "TC-07", label: "TC-07: Semua Tidak", steps: [{ code: "G9", ans: false }, { code: "G13", ans: false }, { code: "G1", ans: false }, { code: "G21", ans: false }, { code: "G24", ans: false }] }
];

const STORAGE_KEY = "pakarcabai_history_v1";

function getInitialHistory() {
  return [
    {
      id: "SIM-001",
      timestamp: "Simulasi R1 (Contoh Laporan 4.7.1)",
      status: "identified",
      diseaseId: "P001",
      ruleId: "R1",
      factsYes: ["G9", "G10", "G11"],
      answers: [
        { code: "G9", ans: true },
        { code: "G10", ans: true },
        { code: "G11", ans: true }
      ]
    },
    {
      id: "SIM-002",
      timestamp: "Simulasi R2 (Contoh Kasus Daun)",
      status: "identified",
      diseaseId: "P002",
      ruleId: "R2",
      factsYes: ["G13", "G14", "G15"],
      answers: [
        { code: "G9", ans: false },
        { code: "G13", ans: true },
        { code: "G14", ans: true },
        { code: "G15", ans: true }
      ]
    },
    {
      id: "SIM-003",
      timestamp: "Simulasi Parsial (Contoh Laporan 4.7.2)",
      status: "incomplete",
      diseaseId: null,
      ruleId: null,
      factsYes: ["G9", "G10"],
      answers: [
        { code: "G9", ans: true },
        { code: "G10", ans: true },
        { code: "G11", ans: false }
      ]
    }
  ];
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = getInitialHistory();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw);
  } catch {
    return getInitialHistory();
  }
}

function saveHistory(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors in private browsing
  }
}

function formatNowIndonesian() {
  const d = new Date();
  return d.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }) + " WIB";
}

// ============================================================================
// STATE APLIKASI
// ============================================================================
const appState = {
  route: "beranda",
  consultPhase: "question",
  currentCode: "G9",
  consultHistory: [],
  resultDiseaseId: null,
  resultRuleId: null,
  activeTestLabel: "Manual",
  leftPanelTab: "camera", // camera | reference
  diseaseFilter: "Semua",
  diseaseSearch: "",
  openAdviceId: null,
  historyFilter: "all",
  historySearch: "",
  selectedHistoryId: null,
  activeMethodStep: 1,
  loginError: "",
  adminTab: "overview", // overview | diseases | symptoms | rules
  adminDiseaseCode: "P001",
  adminSymptomCode: "G9",
  adminNotice: ""
};

const cameraState = {
  stream: null,
  isLive: false,
  facingMode: "environment",
  plantPart: "daun", // buah | daun | batang
  error: "",
  capturedImage: null,
  analysis: null
};

function rgbToHsv(r, g, b) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d !== 0) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h = Math.round(h * 60);
    if (h < 0) h += 360;
  }
  const s = max === 0 ? 0 : Math.round((d / max) * 100);
  const v = Math.round(max * 100);
  return { h, s, v };
}

function analyzeRgbaPixels(data, plantPart) {
  let total = 0;
  let green = 0;
  let yellow = 0;
  let dark = 0;
  let pale = 0;
  let red = 0;

  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 128) continue;
    total++;
    const { h, s, v } = rgbToHsv(data[i], data[i + 1], data[i + 2]);
    if (v < 28 || (h < 42 && s >= 20 && v < 52)) {
      dark++;
    } else if (s < 20 && v >= 55 && v <= 95) {
      pale++;
    } else if (h >= 75 && h <= 165 && s >= 22 && v >= 20) {
      green++;
    } else if (h >= 38 && h <= 74 && s >= 28 && v >= 35) {
      yellow++;
    } else if ((h <= 20 || h >= 340) && s >= 35 && v >= 28) {
      red++;
    }
  }

  const denom = total || 1;
  const greenPct = Math.round((green / denom) * 100);
  const yellowPct = Math.round((yellow / denom) * 100);
  const darkPct = Math.round((dark / denom) * 100);
  const palePct = Math.round((pale / denom) * 100);
  const redPct = Math.round((red / denom) * 100);

  let suggestedCode = "G9";
  let suggestedTitle = "Pemeriksaan Buah (Cabang P001 Antraknosa)";
  let reason = "Mulai pemeriksaan dari gejala bercak pada buah cabai (G9).";

  if (plantPart === "buah") {
    suggestedCode = "G9";
    suggestedTitle = "Cabang Buah: Dugaan Awal P001 (Antraknosa)";
    if (darkPct >= 6 || palePct >= 10) {
      reason = `Terdeteksi area gelap/cokelat ${darkPct}% dan pucat ${palePct}% pada foto buah. Arahkan ke pertanyaan G9-G11.`;
    } else {
      reason = "Objek buah cabai dipilih. Arahkan ke pertanyaan gejala buah (G9-G11) untuk memastikan kondisi.";
    }
  } else if (plantPart === "daun") {
    if (yellowPct > darkPct && yellowPct >= 12) {
      suggestedCode = "G1";
      suggestedTitle = "Cabang Daun Kuning: Dugaan Awal P004 (Virus Kuning)";
      reason = `Dominasi warna kuning/klorosis ${yellowPct}% lebih tinggi dari bercak gelap (${darkPct}%). Prioritaskan cek G1-G3.`;
    } else {
      suggestedCode = "G13";
      suggestedTitle = "Cabang Bercak Daun: Dugaan Awal P002 (Cercospora)";
      reason = `Terdeteksi bercak gelap ${darkPct}% dan area pucat/kering ${palePct}% pada foto daun. Prioritaskan cek G13-G15.`;
    }
  } else if (plantPart === "batang") {
    if (yellowPct >= 12) {
      suggestedCode = "G21";
      suggestedTitle = "Cabang Layu: Dugaan Awal P003 (Layu Fusarium)";
      reason = `Terdapat warna kuning ${yellowPct}% pada foto tanaman layu. Prioritaskan cek Layu Fusarium (G21-G23).`;
    } else {
      suggestedCode = "G24";
      suggestedTitle = "Cabang Layu: Dugaan Awal P005 (Layu Ralstonia)";
      reason = `Daun masih didominasi hijau (${greenPct}%) dengan bagian gelap/cokelat (${darkPct}%). Prioritaskan cek Layu Ralstonia (G24-G26).`;
    }
  }

  return {
    totalPixels: total,
    greenPct,
    yellowPct,
    darkPct,
    palePct,
    redPct,
    plantPart,
    suggestedCode,
    suggestedTitle,
    reason
  };
}

function stopCameraStream() {
  if (cameraState.stream) {
    cameraState.stream.getTracks().forEach(t => t.stop());
    cameraState.stream = null;
  }
  cameraState.isLive = false;
}

function attachVideoStreamIfReady() {
  const videoEl = document.getElementById("camera-video");
  if (videoEl && cameraState.stream && videoEl.srcObject !== cameraState.stream) {
    videoEl.srcObject = cameraState.stream;
    videoEl.play().catch(() => {});
  }
}

async function startCameraStream() {
  cameraState.error = "";
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    cameraState.error = "Peramban tidak mendukung akses kamera langsung. Gunakan tombol Unggah Foto di bawah.";
    renderApp();
    return;
  }
  stopCameraStream();
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: cameraState.facingMode },
        width: { ideal: 1280 },
        height: { ideal: 720 }
      },
      audio: false
    });
    cameraState.stream = stream;
    cameraState.isLive = true;
    renderApp();
  } catch (err) {
    cameraState.isLive = false;
    if (err && (err.name === "NotAllowedError" || err.name === "PermissionDeniedError")) {
      cameraState.error = "Izin kamera ditolak. Izinkan akses kamera di browser atau gunakan Unggah Foto.";
    } else if (err && err.name === "NotFoundError") {
      cameraState.error = "Perangkat kamera tidak ditemukan. Gunakan tombol Unggah Foto untuk menganalisis gambar.";
    } else {
      cameraState.error = "Kamera gagal dibuka di lingkungan ini. Gunakan Unggah Foto sebagai alternatif.";
    }
    renderApp();
  }
}

function switchCameraFacing() {
  cameraState.facingMode = cameraState.facingMode === "environment" ? "user" : "environment";
  if (cameraState.isLive) startCameraStream();
}

function processVisualSource(sourceEl, srcWidth, srcHeight) {
  const sampleCanvas = document.createElement("canvas");
  const sampleSize = 160;
  sampleCanvas.width = sampleSize;
  sampleCanvas.height = sampleSize;
  const sCtx = sampleCanvas.getContext("2d", { willReadFrequently: true });
  sCtx.drawImage(sourceEl, 0, 0, sampleSize, sampleSize);
  const imgData = sCtx.getImageData(0, 0, sampleSize, sampleSize).data;
  cameraState.analysis = analyzeRgbaPixels(imgData, cameraState.plantPart);

  const thumbCanvas = document.createElement("canvas");
  const maxW = 360;
  const scale = srcWidth > 0 ? Math.min(1, maxW / srcWidth) : 1;
  thumbCanvas.width = Math.max(120, Math.round((srcWidth || 360) * scale));
  thumbCanvas.height = Math.max(90, Math.round((srcHeight || 240) * scale));
  const tCtx = thumbCanvas.getContext("2d");
  tCtx.drawImage(sourceEl, 0, 0, thumbCanvas.width, thumbCanvas.height);
  cameraState.capturedImage = thumbCanvas.toDataURL("image/jpeg", 0.72);
}

function captureFromCamera() {
  const videoEl = document.getElementById("camera-video");
  if (!videoEl || !videoEl.videoWidth) {
    cameraState.error = "Video kamera belum siap. Tunggu sebentar lalu coba ambil foto lagi.";
    renderApp();
    return;
  }
  processVisualSource(videoEl, videoEl.videoWidth, videoEl.videoHeight);
  stopCameraStream();
  cameraState.error = "";
  renderApp();
}

function handleSpecimenUpload(event) {
  const file = event.target && event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const img = new Image();
    img.onload = () => {
      processVisualSource(img, img.naturalWidth, img.naturalHeight);
      stopCameraStream();
      cameraState.error = "";
      renderApp();
    };
    img.onerror = () => {
      cameraState.error = "File gambar tidak dapat dibaca. Pilih gambar JPG atau PNG.";
      renderApp();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function applyCameraBranchRecommendation() {
  if (!cameraState.analysis) return;
  appState.route = "konsultasi";
  appState.consultPhase = "question";
  appState.currentCode = cameraState.analysis.suggestedCode;
  appState.consultHistory = [];
  appState.resultDiseaseId = null;
  appState.activeTestLabel = "Kamera (" + cameraState.analysis.suggestedCode + ")";
  renderApp();
}

function startCameraConsultation() {
  appState.route = "konsultasi";
  appState.consultPhase = "question";
  appState.currentCode = "G9";
  appState.consultHistory = [];
  appState.resultDiseaseId = null;
  appState.activeTestLabel = "Manual";
  appState.leftPanelTab = "camera";
  renderApp();
}

function getInitialSymptomCode() {
  if (isCustomRules && RULES.length && RULES[0].premises.length) {
    return RULES[0].premises[0];
  }
  return "G9";
}

function evaluateCustomRuleTransition(history) {
  const ansMap = {};
  for (const item of history) ansMap[item.code] = item.ans;

  for (const r of RULES) {
    if (r.premises.length && r.premises.every(p => ansMap[p] === true)) {
      return `RESULT:${r.diseaseId}:${r.id}`;
    }
  }
  for (const r of RULES) {
    const failed = r.premises.some(p => ansMap[p] === false);
    if (!failed) {
      const nextCode = r.premises.find(p => ansMap[p] === undefined && SYMPTOMS[p]);
      if (nextCode) return nextCode;
    }
  }
  return "FALLBACK:CUSTOM";
}

function navigateTo(route) {
  if (route !== "konsultasi") stopCameraStream();
  if (route === "admin" && !isAdminLoggedIn()) {
    appState.route = "login";
    appState.loginError = "Silakan masuk sebagai Admin terlebih dahulu.";
  } else {
    appState.route = route;
  }
  const mobileNav = document.getElementById("mobile-nav");
  if (mobileNav) mobileNav.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderApp();
}

function startNewConsultation() {
  stopCameraStream();
  appState.route = "konsultasi";
  appState.consultPhase = "question";
  appState.currentCode = getInitialSymptomCode();
  appState.consultHistory = [];
  appState.resultDiseaseId = null;
  appState.resultRuleId = null;
  appState.activeTestLabel = "Manual";
  renderApp();
}

function recordSessionToHistory(status, diseaseId, ruleId) {
  const list = loadHistory();
  const factsYes = appState.consultHistory.filter(x => x.ans).map(x => x.code);
  const disObj = diseaseId ? DISEASES[diseaseId] : null;
  const newItem = {
    id: "SES-" + String(Date.now()).slice(-5),
    timestamp: formatNowIndonesian(),
    status,
    diseaseId: diseaseId || null,
    ruleId: ruleId || (disObj ? disObj.ruleId : null),
    factsYes,
    answers: [...appState.consultHistory],
    specimenImage: cameraState.capturedImage || null
  };
  list.unshift(newItem);
  if (list.length > 15) list.length = 15;
  saveHistory(list);
  appState.selectedHistoryId = newItem.id;
}

function answerQuestion(ans) {
  const sym = SYMPTOMS[appState.currentCode];
  appState.consultHistory.push({ code: appState.currentCode, ans });
  const target = isCustomRules
    ? evaluateCustomRuleTransition(appState.consultHistory)
    : (ans ? sym.yesNext : sym.noNext);

  if (target.startsWith("RESULT:")) {
    const parts = target.split(":");
    const disId = parts[1];
    const rId = parts[2] || (DISEASES[disId] ? DISEASES[disId].ruleId : null);
    appState.consultPhase = "result";
    appState.resultDiseaseId = disId;
    appState.resultRuleId = rId;
    recordSessionToHistory("identified", disId, rId);
  } else if (target.startsWith("FALLBACK:")) {
    appState.consultPhase = "fallback";
    appState.resultDiseaseId = null;
    appState.resultRuleId = null;
    recordSessionToHistory("incomplete", null, null);
  } else {
    appState.consultPhase = "question";
    appState.currentCode = target;
  }
  renderApp();
}

function goBackQuestion() {
  if (appState.consultHistory.length === 0) {
    navigateTo("beranda");
    return;
  }
  const prev = appState.consultHistory.pop();
  appState.consultPhase = "question";
  appState.currentCode = prev.code;
  appState.resultDiseaseId = null;
  renderApp();
}

function runScenario(tcId) {
  const tc = TEST_SCENARIOS.find(t => t.id === tcId);
  if (!tc) return;
  appState.route = "konsultasi";
  appState.consultHistory = [];
  appState.resultDiseaseId = null;
  appState.activeTestLabel = tc.id;

  let nextTarget = "G9";
  for (const step of tc.steps) {
    const sym = SYMPTOMS[step.code];
    appState.consultHistory.push({ code: step.code, ans: step.ans });
    nextTarget = step.ans ? sym.yesNext : sym.noNext;
  }

  if (nextTarget.startsWith("RESULT:")) {
    const disId = nextTarget.split(":")[1];
    appState.consultPhase = "result";
    appState.resultDiseaseId = disId;
    recordSessionToHistory("identified", disId);
  } else if (nextTarget.startsWith("FALLBACK:")) {
    appState.consultPhase = "fallback";
    appState.resultDiseaseId = null;
    recordSessionToHistory("incomplete", null);
  } else {
    appState.consultPhase = "question";
    appState.currentCode = nextTarget;
  }
  renderApp();
}

// ============================================================================
// HALAMAN 1: BERANDA (Open Editorial Layout, No Blobs, No Nested Card Hell)
// ============================================================================
function renderBeranda() {
  const historyList = loadHistory();
  const latest = historyList[0];
  const latestDisease = latest && latest.diseaseId ? DISEASES[latest.diseaseId] : null;

  return `
    <section class="bg-surface border-b border-line py-12 lg:py-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div class="lg:col-span-7 space-y-5">
          <div class="font-mono text-xs font-semibold text-accent uppercase tracking-wider">
            Sistem Pakar Berbasis Aturan • Forward Chaining
          </div>
          <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink tracking-tight leading-[1.12]">
            Deteksi Awal Penyakit Tanaman Cabai
          </h1>
          <p class="text-base text-ink-secondary max-w-xl leading-relaxed">
            Panduan tanya-jawab gejala pada buah, daun, batang, dan akar untuk mengidentifikasi dugaan awal penyakit tanaman cabai beserta alasan aturan yang memenuhinya.
          </p>
          <div class="flex flex-wrap items-center gap-3 pt-1">
            <button type="button" onclick="startNewConsultation()" class="ui-transition inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-brand text-white font-semibold text-sm hover:bg-brand-hover">
              <span class="material-symbols-outlined text-[18px]">clinical_notes</span>
              <span>Mulai Konsultasi</span>
            </button>
            <button type="button" onclick="startCameraConsultation()" class="ui-transition inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-surface text-ink border border-line font-semibold text-sm hover:bg-surface-muted">
              <span class="material-symbols-outlined text-[18px] text-accent">photo_camera</span>
              <span>Deteksi Kamera Cabai</span>
            </button>
            <button type="button" onclick="navigateTo('daftar-penyakit')" class="ui-transition inline-flex items-center gap-2 px-4 py-3 rounded-lg text-ink-secondary font-semibold text-sm hover:text-ink">
              <span>Daftar Penyakit</span>
            </button>
          </div>
        </div>

        <div class="lg:col-span-5 bg-canvas rounded-xl border border-line overflow-hidden">
          <div class="h-44 bg-surface-muted">
            <img src="${IMAGES.heroChili}" onerror="this.src='${makeFallbackSvgDataUri("PakarCabai: Tanaman Cabai")}'" alt="Tanaman cabai merah" class="w-full h-full object-cover" />
          </div>
          <div class="grid grid-cols-3 divide-x divide-line text-center py-4 bg-surface">
            <div class="px-2">
              <div class="text-2xl font-extrabold text-ink">5</div>
              <div class="text-xs font-semibold text-ink-secondary">Penyakit</div>
              <div class="font-mono text-[11px] text-ink-muted">P001-P005</div>
            </div>
            <div class="px-2">
              <div class="text-2xl font-extrabold text-ink">15</div>
              <div class="text-xs font-semibold text-ink-secondary">Gejala</div>
              <div class="font-mono text-[11px] text-ink-muted">G1-G26</div>
            </div>
            <div class="px-2">
              <div class="text-2xl font-extrabold text-ink">5</div>
              <div class="text-xs font-semibold text-ink-secondary">Aturan</div>
              <div class="font-mono text-[11px] text-ink-muted">R1-R5</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div>
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-4 border-b border-line">
          <div>
            <div class="font-mono text-xs font-semibold text-accent uppercase tracking-wider">Alur Fitur</div>
            <h2 class="text-2xl font-bold text-ink mt-1">Navigasi Utama Sistem</h2>
          </div>
          <span class="text-xs text-ink-muted">Pilih fitur sesuai kebutuhan konsultasi atau referensi</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-line bg-surface rounded-xl border border-line mt-5">
          <button type="button" onclick="startNewConsultation()" class="ui-transition text-left p-5 hover:bg-surface-muted/60 flex flex-col justify-between gap-4">
            <div class="space-y-2">
              <span class="font-mono text-xs font-bold text-accent">01</span>
              <h3 class="font-bold text-base text-ink">Tanya-Jawab Gejala</h3>
              <p class="text-xs text-ink-secondary leading-relaxed">Pertanyaan biner Ya atau Tidak satu per satu mengikuti pohon keputusan.</p>
            </div>
            <span class="font-mono text-xs font-semibold text-brand">Mulai Wizard</span>
          </button>

          <button type="button" onclick="navigateTo('daftar-penyakit')" class="ui-transition text-left p-5 hover:bg-surface-muted/60 flex flex-col justify-between gap-4">
            <div class="space-y-2">
              <span class="font-mono text-xs font-bold text-accent">02</span>
              <h3 class="font-bold text-base text-ink">Daftar Penyakit</h3>
              <p class="text-xs text-ink-secondary leading-relaxed">Katalog 5 penyakit cabai, agen penyebab, 15 indikator gejala, dan saran awal.</p>
            </div>
            <span class="font-mono text-xs font-semibold text-brand">5 Katalog</span>
          </button>

          <button type="button" onclick="navigateTo('riwayat')" class="ui-transition text-left p-5 hover:bg-surface-muted/60 flex flex-col justify-between gap-4">
            <div class="space-y-2">
              <span class="font-mono text-xs font-bold text-accent">03</span>
              <h3 class="font-bold text-base text-ink">Riwayat Konsultasi</h3>
              <p class="text-xs text-ink-secondary leading-relaxed">Tinjau kembali hasil sesi sebelumnya beserta bukti fakta dan aturan aktif.</p>
            </div>
            <span class="font-mono text-xs font-semibold text-brand">${historyList.length} Sesi Tersimpan</span>
          </button>

          <button type="button" onclick="navigateTo('tentang-metode')" class="ui-transition text-left p-5 hover:bg-surface-muted/60 flex flex-col justify-between gap-4">
            <div class="space-y-2">
              <span class="font-mono text-xs font-bold text-accent">04</span>
              <h3 class="font-bold text-base text-ink">Knowledge &amp; Metode</h3>
              <p class="text-xs text-ink-secondary leading-relaxed">Pelajari rujukan literatur 2022-2025, tabel aturan R1-R5, dan mesin inferensi.</p>
            </div>
            <span class="font-mono text-xs font-semibold text-brand">Detail Metode</span>
          </button>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2 border-t border-line">
        <div class="lg:col-span-7 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-base font-bold text-ink">Ringkasan Sesi Terakhir</h2>
            <span class="font-mono text-xs font-semibold ${latestDisease ? "text-leaf" : "text-warn"}">
              ${latestDisease ? `Teridentifikasi: ${latestDisease.code}` : "Belum Memenuhi Rule"}
            </span>
          </div>

          ${latestDisease ? `
            <div class="flex flex-col sm:flex-row gap-4 items-start sm:items-center py-2">
              <img src="${latestDisease.image}" onerror="this.src='${makeFallbackSvgDataUri(latestDisease.name)}'" alt="${latestDisease.name}" class="w-28 h-20 rounded-lg object-cover shrink-0 bg-surface-muted border border-line" />
              <div class="space-y-1">
                <div class="font-mono text-xs text-ink-muted">${latest.ruleId} • ${latest.timestamp}</div>
                <div class="font-bold text-base text-ink">${latestDisease.name} (${latestDisease.agent})</div>
                <p class="text-xs text-ink-secondary">Fakta terpenuhi: ${latest.factsYes.join(", ")}</p>
              </div>
            </div>
          ` : `
            <p class="text-sm text-ink-secondary">
              Sesi terakhir (${latest ? latest.timestamp : "-"}) belum memenuhi aturan diagnosis. Fakta Ya: ${(latest && latest.factsYes.length) ? latest.factsYes.join(", ") : "kosong"}.
            </p>
          `}

          <div>
            <button type="button" onclick="navigateTo('riwayat')" class="text-xs font-bold text-accent hover:underline">Buka Detail di Riwayat</button>
          </div>
        </div>

        <div class="lg:col-span-5 border-l-4 border-warn-line bg-warn-tint px-5 py-4 rounded-r-xl space-y-2">
          <div class="font-mono text-xs font-bold text-warn uppercase">Batasan Sistem</div>
          <p class="text-xs text-ink-secondary leading-relaxed">
            <strong>PakarCabai</strong> adalah rancangan alat bantu konsultasi awal berbasis aturan simulasi (5 penyakit dan 15 indikator gejala). Sistem ini belum diuji terhadap sampel lapangan atau divalidasi langsung oleh pakar.
          </p>
          <p class="text-xs text-ink font-medium">
            Konfirmasikan hasil dengan petugas pertanian lapangan (PPL) sebelum melakukan tindakan pengendalian.
          </p>
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// HALAMAN 2: KONSULTASI (WIZARD + HASIL SCR-03A & SCR-03B)
// ============================================================================
function getCurrentWorkingMemory() {
  return appState.consultHistory.filter(x => x.ans).map(x => x.code);
}

function getCurrentAnswerMap() {
  const m = {};
  for (const item of appState.consultHistory) m[item.code] = item.ans;
  return m;
}

function renderRulesStatusRows() {
  const ansMap = getCurrentAnswerMap();
  return RULES.map(r => {
    const allYes = r.premises.every(p => ansMap[p] === true);
    const anyNo = r.premises.some(p => ansMap[p] === false);
    const someYes = r.premises.some(p => ansMap[p] === true);

    let statusText = "Menunggu";
    let statusClass = "text-ink-muted";
    if (allYes) {
      statusText = "Terpenuhi";
      statusClass = "text-leaf font-bold";
    } else if (anyNo) {
      statusText = "Gugur";
      statusClass = "text-warn";
    } else if (someYes) {
      statusText = "Sedang Dicek";
      statusClass = "text-accent font-semibold";
    }

    return `
      <tr class="${allYes ? "bg-leaf-tint" : ""}">
        <td class="py-2 pr-3 font-mono font-bold text-ink">${r.id}</td>
        <td class="py-2 pr-3 font-mono text-ink-secondary">${r.premises.join(" AND ")}</td>
        <td class="py-2 text-right text-xs ${statusClass}">${statusText}</td>
      </tr>
    `;
  }).join("");
}

function renderCameraLeftContent() {
  const parts = [
    { id: "daun", label: "Daun Cabai" },
    { id: "buah", label: "Buah Cabai" },
    { id: "batang", label: "Batang / Layu" }
  ];

  const a = cameraState.analysis;

  let viewportHtml = "";
  if (cameraState.isLive) {
    viewportHtml = `
      <div class="relative h-56 bg-ink overflow-hidden">
        <video id="camera-video" autoplay playsinline muted class="w-full h-full object-cover"></video>
        <div class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-ink/80 text-white font-mono text-[11px]">KAMERA AKTIF</div>
      </div>
    `;
  } else if (cameraState.capturedImage) {
    viewportHtml = `
      <div class="relative h-56 bg-surface-muted overflow-hidden">
        <img src="${cameraState.capturedImage}" alt="Foto spesimen cabai" class="w-full h-full object-cover" />
      </div>
    `;
  } else {
    viewportHtml = `
      <div class="h-44 bg-surface-muted flex flex-col items-center justify-center text-center px-5 gap-2">
        <span class="material-symbols-outlined text-[32px] text-ink-muted">photo_camera</span>
        <div class="text-xs font-semibold text-ink">Arahkan kamera ke buah, daun, atau batang cabai</div>
      </div>
    `;
  }

  const analysisHtml = a ? `
    <div class="pt-4 border-t border-line space-y-3">
      <div class="flex items-center justify-between">
        <span class="font-mono text-[11px] font-bold text-accent uppercase">Hasil Pra-Pemeriksaan Piksel (HSV)</span>
        <span class="font-mono text-[11px] text-ink-muted">Sampel ${a.totalPixels} px</span>
      </div>

      <div class="space-y-2 text-xs">
        <div>
          <div class="flex justify-between mb-1"><span class="text-ink-secondary">Hijau Sehat</span><span class="font-mono font-bold text-ink">${a.greenPct}%</span></div>
          <div class="h-1.5 bg-surface-muted rounded-full overflow-hidden"><div class="h-full bg-leaf" style="width:${a.greenPct}%"></div></div>
        </div>
        <div>
          <div class="flex justify-between mb-1"><span class="text-ink-secondary">Kuning / Klorosis</span><span class="font-mono font-bold text-ink">${a.yellowPct}%</span></div>
          <div class="h-1.5 bg-surface-muted rounded-full overflow-hidden"><div class="h-full bg-amber-500" style="width:${a.yellowPct}%"></div></div>
        </div>
        <div>
          <div class="flex justify-between mb-1"><span class="text-ink-secondary">Bercak Gelap / Cokelat</span><span class="font-mono font-bold text-ink">${a.darkPct}%</span></div>
          <div class="h-1.5 bg-surface-muted rounded-full overflow-hidden"><div class="h-full bg-warn" style="width:${a.darkPct}%"></div></div>
        </div>
        <div>
          <div class="flex justify-between mb-1"><span class="text-ink-secondary">Area Pucat / Kering</span><span class="font-mono font-bold text-ink">${a.palePct}%</span></div>
          <div class="h-1.5 bg-surface-muted rounded-full overflow-hidden"><div class="h-full bg-slate-400" style="width:${a.palePct}%"></div></div>
        </div>
      </div>

      <div class="border-l-2 border-accent pl-3 py-1 space-y-1">
        <div class="font-bold text-xs text-ink">${a.suggestedTitle}</div>
        <p class="text-xs text-ink-secondary leading-relaxed">${a.reason}</p>
      </div>

      <button type="button" onclick="applyCameraBranchRecommendation()" class="ui-transition w-full py-2.5 px-3 rounded-lg bg-brand text-white text-xs font-bold hover:bg-brand-hover">
        Mulai Pertanyaan dari ${a.suggestedCode}
      </button>

      <p class="text-[11px] text-ink-muted leading-relaxed">
        Analisis warna piksel hanya membantu memilih cabang pertanyaan awal; kesimpulan akhir tetap ditentukan oleh aturan Forward Chaining.
      </p>
    </div>
  ` : "";

  return `
    ${viewportHtml}
    <div class="p-4 space-y-4">
      <div class="space-y-1.5">
        <div class="text-[11px] font-bold text-ink-muted uppercase">Objek yang Difoto</div>
        <div class="grid grid-cols-3 gap-1.5">
          ${parts.map(p => `
            <button type="button" onclick="cameraState.plantPart='${p.id}'; if(cameraState.capturedImage){ const im=document.createElement('img'); im.onload=()=>{processVisualSource(im,im.naturalWidth,im.naturalHeight); renderApp();}; im.src=cameraState.capturedImage; } else { renderApp(); }" class="ui-transition py-1.5 px-2 rounded-md text-xs font-semibold border ${cameraState.plantPart === p.id ? "bg-brand text-white border-brand" : "bg-surface text-ink-secondary border-line hover:bg-surface-muted"}">${p.label}</button>
          `).join("")}
        </div>
      </div>

      ${cameraState.error ? `
        <div class="border-l-2 border-warn-line bg-warn-tint px-3 py-2 text-xs text-warn">${cameraState.error}</div>
      ` : ""}

      <div class="flex flex-wrap gap-2">
        ${!cameraState.isLive ? `
          <button type="button" onclick="startCameraStream()" class="ui-transition flex-1 py-2 px-3 rounded-lg bg-brand text-white text-xs font-bold hover:bg-brand-hover inline-flex items-center justify-center gap-1.5">
            <span class="material-symbols-outlined text-[16px]">videocam</span>
            <span>Buka Kamera</span>
          </button>
        ` : `
          <button type="button" onclick="captureFromCamera()" class="ui-transition flex-1 py-2 px-3 rounded-lg bg-leaf text-white text-xs font-bold hover:bg-emerald-700 inline-flex items-center justify-center gap-1.5">
            <span class="material-symbols-outlined text-[16px]">photo_camera</span>
            <span>Ambil Foto &amp; Analisis</span>
          </button>
          <button type="button" onclick="switchCameraFacing()" class="ui-transition py-2 px-3 rounded-lg bg-surface border border-line text-ink text-xs font-semibold hover:bg-surface-muted" title="Ganti Kamera Depan/Belakang">Putar</button>
          <button type="button" onclick="stopCameraStream(); renderApp();" class="ui-transition py-2 px-3 rounded-lg bg-surface border border-line text-warn text-xs font-semibold hover:bg-warn-tint">Tutup</button>
        `}

        <label class="ui-transition flex-1 py-2 px-3 rounded-lg bg-surface border border-line text-ink text-xs font-bold hover:bg-surface-muted inline-flex items-center justify-center gap-1.5 cursor-pointer">
          <span class="material-symbols-outlined text-[16px]">upload_file</span>
          <span>Unggah Foto</span>
          <input type="file" accept="image/*" capture="environment" onchange="handleSpecimenUpload(event)" class="hidden" />
        </label>
      </div>

      ${cameraState.capturedImage ? `
        <div class="flex justify-end">
          <button type="button" onclick="cameraState.capturedImage=null; cameraState.analysis=null; renderApp();" class="text-[11px] font-semibold text-ink-muted hover:text-warn">Hapus Foto Spesimen</button>
        </div>
      ` : ""}

      ${analysisHtml}
    </div>
  `;
}

function renderKonsultasi() {
  const isResult = appState.consultPhase === "result" || appState.consultPhase === "fallback";
  const sym = SYMPTOMS[appState.currentCode];
  const wm = getCurrentWorkingMemory();
  const stepNum = appState.consultHistory.length + 1;
  const pct = isResult ? 100 : Math.min(92, Math.round((stepNum / 7) * 100));

  let leftImage = sym ? sym.refImage : IMAGES.heroChili;
  let leftCaption = sym ? sym.refCaption : "Referensi Tanaman Cabai";
  if (appState.consultPhase === "result" && appState.resultDiseaseId) {
    const dis = DISEASES[appState.resultDiseaseId];
    leftImage = dis.image;
    leftCaption = `${dis.code}: ${dis.name}`;
  }

  let rightMainBlock = "";
  if (appState.consultPhase === "question") {
    rightMainBlock = `
      <div class="bg-surface rounded-xl border border-line p-6 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-bold text-accent">${sym.branchLabel}</span>
          <span class="font-mono text-xs font-semibold text-ink-muted">${sym.code} • Langkah ke-${stepNum}</span>
        </div>

        <div class="w-full h-1.5 bg-surface-muted rounded-full overflow-hidden">
          <div class="h-full bg-accent rounded-full ui-transition" style="width:${pct}%"></div>
        </div>

        <div class="space-y-3">
          <div class="font-mono text-xs font-bold text-ink-muted uppercase tracking-wide">
            Bagian Diamati: ${sym.part}
          </div>
          <h2 class="text-xl sm:text-2xl font-bold text-ink leading-snug">${sym.question}</h2>
          <p class="border-l-2 border-accent pl-3.5 py-0.5 text-xs text-ink-secondary">
            <strong class="text-ink">Panduan pengamatan:</strong> ${sym.helper}
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button type="button" onclick="answerQuestion(true)" class="ui-transition py-3.5 px-4 rounded-lg bg-brand text-white font-bold text-sm hover:bg-leaf flex items-center justify-center gap-2">
            <span class="material-symbols-outlined text-[18px]">check</span>
            <span>YA, Sesuai Gejala</span>
          </button>
          <button type="button" onclick="answerQuestion(false)" class="ui-transition py-3.5 px-4 rounded-lg bg-surface text-ink border border-line font-bold text-sm hover:bg-warn-tint hover:text-warn hover:border-warn-line flex items-center justify-center gap-2">
            <span class="material-symbols-outlined text-[18px]">close</span>
            <span>TIDAK</span>
          </button>
        </div>

        <div class="flex items-center justify-between pt-3 border-t border-line text-xs">
          <button type="button" onclick="goBackQuestion()" class="font-semibold text-ink-secondary hover:text-ink">Kembali</button>
          <button type="button" onclick="startNewConsultation()" class="font-semibold text-ink-secondary hover:text-ink">Reset Konsultasi</button>
        </div>
      </div>
    `;
  } else if (appState.consultPhase === "result") {
    const dis = DISEASES[appState.resultDiseaseId];
    rightMainBlock = `
      <div class="bg-surface rounded-xl border border-line overflow-hidden">
        <div class="bg-leaf-tint border-b border-line px-6 py-4 space-y-1">
          <span class="font-mono text-xs font-bold text-leaf uppercase">SCR-03A • Hasil Dugaan Diagnosis Awal</span>
          <h2 class="text-2xl font-extrabold text-ink">${dis.code}: ${dis.name}</h2>
          <p class="text-xs text-ink-secondary">Agen penyebab (rujukan): <em>${dis.agent}</em></p>
        </div>

        <div class="p-6 space-y-5">
          <div>
            <h3 class="text-sm font-bold text-ink mb-2">Gejala Pendukung yang Cocok (Working Memory)</h3>
            <ul class="divide-y divide-line border-t border-b border-line">
              ${wm.map(code => `
                <li class="py-2.5 flex items-start gap-3 text-xs">
                  <span class="font-mono font-bold text-leaf shrink-0">${code}: YA</span>
                  <span class="text-ink-secondary">${SYMPTOMS[code].short}</span>
                </li>
              `).join("")}
            </ul>
          </div>

          <div>
            <h3 class="text-sm font-bold text-ink mb-1.5">Aturan Forward Chaining yang Aktif</h3>
            <div class="bg-brand text-white font-mono text-xs px-3.5 py-2.5 rounded-lg">${dis.ruleText}</div>
          </div>

          <div>
            <h3 class="text-sm font-bold text-ink mb-1.5">Saran Penanganan Awal</h3>
            <ol class="list-decimal pl-5 space-y-1 text-xs text-ink-secondary">
              ${dis.advice.map(a => `<li>${a}</li>`).join("")}
            </ol>
          </div>

          <div class="border-l-4 border-warn-line bg-warn-tint px-4 py-3 text-xs text-warn">
            <strong>Batasan:</strong> Hasil merupakan dugaan awal dari aturan simulasi dan perlu dikonfirmasi kepada petugas pertanian apabila gejala tidak khas atau kondisi memburuk.
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button type="button" onclick="goBackQuestion()" class="ui-transition py-2.5 px-4 rounded-lg bg-surface border border-line text-ink font-bold text-xs hover:bg-surface-muted">Ubah Jawaban Terakhir</button>
            <button type="button" onclick="startNewConsultation()" class="ui-transition py-2.5 px-4 rounded-lg bg-brand text-white font-bold text-xs hover:bg-brand-hover">Konsultasi Ulang</button>
          </div>
        </div>
      </div>
    `;
  } else {
    rightMainBlock = `
      <div class="bg-surface rounded-xl border border-line overflow-hidden">
        <div class="bg-warn-tint border-b border-warn-line px-6 py-4 space-y-1">
          <span class="font-mono text-xs font-bold text-warn uppercase">SCR-03B • Diagnosis Belum Dapat Ditentukan</span>
          <h2 class="text-xl font-extrabold text-ink">Gejala Belum Memenuhi Aturan Diagnosis</h2>
          <p class="text-xs text-ink-secondary">Sistem tidak memaksakan kesimpulan karena tidak ada aturan (R1-R5) yang seluruh premisnya bernilai Ya.</p>
        </div>

        <div class="p-6 space-y-5">
          <div>
            <h3 class="text-sm font-bold text-ink mb-2">Riwayat Jawaban Sesi Ini</h3>
            <ul class="divide-y divide-line border-t border-b border-line">
              ${appState.consultHistory.map(item => `
                <li class="py-2.5 flex items-start gap-3 text-xs">
                  <span class="font-mono font-bold shrink-0 ${item.ans ? "text-leaf" : "text-warn"}">${item.code}: ${item.ans ? "YA" : "TIDAK"}</span>
                  <span class="text-ink-secondary">${SYMPTOMS[item.code].short}</span>
                </li>
              `).join("")}
            </ul>
          </div>

          <p class="text-xs text-ink-secondary leading-relaxed">
            <strong class="text-ink">Saran langkah lanjutan:</strong> Lanjutkan pemeriksaan fisik pada buah, daun, batang, serta akar, atau konsultasikan kondisi tanaman dengan petugas pertanian (PPL).
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button type="button" onclick="goBackQuestion()" class="ui-transition py-2.5 px-4 rounded-lg bg-surface border border-line text-ink font-bold text-xs hover:bg-surface-muted">Ubah Jawaban Terakhir</button>
            <button type="button" onclick="startNewConsultation()" class="ui-transition py-2.5 px-4 rounded-lg bg-brand text-white font-bold text-xs hover:bg-brand-hover">Ulangi Konsultasi</button>
          </div>
        </div>
      </div>
    `;
  }

  return `
    <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <!-- Stepper + Quick Test Selector -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-line">
        <div class="flex items-center gap-6 text-xs">
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-full flex items-center justify-center font-bold ${!isResult ? "bg-brand text-white" : "bg-leaf text-white"}">1</span>
            <span class="${!isResult ? "font-bold text-ink" : "font-semibold text-ink-secondary"}">Tanya-Jawab Gejala</span>
          </div>
          <span class="text-line">/</span>
          <div class="flex items-center gap-2">
            <span class="w-6 h-6 rounded-full flex items-center justify-center font-bold ${isResult ? "bg-brand text-white" : "bg-surface-muted text-ink-muted"}">2</span>
            <span class="${isResult ? "font-bold text-ink" : "font-medium text-ink-muted"}">Hasil Diagnosis</span>
          </div>
        </div>
        <div class="font-mono text-xs text-ink-muted">Skenario aktif: <strong class="text-ink">${appState.activeTestLabel}</strong></div>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <span class="text-xs font-semibold text-ink-muted mr-1">Uji cepat:</span>
        ${TEST_SCENARIOS.map(tc => `
          <button type="button" onclick="runScenario('${tc.id}')" class="ui-transition px-2.5 py-1 rounded-md text-xs font-semibold border ${appState.activeTestLabel === tc.id ? "bg-brand text-white border-brand" : "bg-surface text-ink-secondary border-line hover:bg-surface-muted"}">
            ${tc.label}
          </button>
        `).join("")}
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div class="lg:col-span-5 space-y-6">
          <div class="bg-surface rounded-xl border border-line overflow-hidden">
            <div class="grid grid-cols-2 border-b border-line text-xs font-bold">
              <button type="button" onclick="appState.leftPanelTab='camera'; renderApp();" class="ui-transition py-2.5 px-3 text-center ${appState.leftPanelTab === "camera" ? "bg-brand text-white" : "bg-surface text-ink-secondary hover:bg-surface-muted"}">
                Kamera / Foto Cabai
              </button>
              <button type="button" onclick="stopCameraStream(); appState.leftPanelTab='reference'; renderApp();" class="ui-transition py-2.5 px-3 text-center ${appState.leftPanelTab === "reference" ? "bg-brand text-white" : "bg-surface text-ink-secondary hover:bg-surface-muted"}">
                Referensi Gejala
              </button>
            </div>

            ${appState.leftPanelTab === "camera" ? renderCameraLeftContent() : `
              <div class="h-52 bg-surface-muted">
                <img src="${leftImage}" onerror="this.src='${makeFallbackSvgDataUri(leftCaption)}'" alt="${leftCaption}" class="w-full h-full object-cover" />
              </div>
              <div class="p-4 space-y-1">
                <div class="font-mono text-[11px] font-semibold text-accent uppercase">Referensi Pengamatan</div>
                <div class="font-bold text-sm text-ink">${leftCaption}</div>
                <p class="text-xs text-ink-secondary">Pembanding visual saat mengamati tanaman cabai di lapangan.</p>
              </div>
            `}
          </div>

          <div class="space-y-2 border-t border-line pt-4">
            <div class="font-bold text-xs text-ink uppercase tracking-wide">Pembeda Penyakit Layu</div>
            <p class="text-xs text-ink-secondary leading-relaxed">
              Rujukan Supriatin et al. (2022) mencatat <strong>Layu Fusarium (P003)</strong> dan <strong>Layu Ralstonia (P005)</strong> perlu dibedakan pada daun bawah menguning + hifa putih kapas (P003) versus daun tetap hijau saat layu + vaskuler cokelat (P005).
            </p>
          </div>
        </div>

        <div class="lg:col-span-7 space-y-6">
          ${rightMainBlock}

          <div class="bg-surface rounded-xl border border-line p-5 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="font-bold text-sm text-ink">Working Memory &amp; Evaluasi Aturan</span>
              <span class="font-mono text-xs font-bold text-accent">F = { ${wm.join(", ")} }</span>
            </div>
            <table class="w-full text-xs">
              <tbody class="divide-y divide-line">
                ${renderRulesStatusRows()}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// HALAMAN 3: DAFTAR PENYAKIT (P001-P005 SESUAI LAPORAN)
// ============================================================================
function renderDaftarPenyakit() {
  const categories = ["Semua", "Penyakit Buah", "Penyakit Daun", "Layu", "Virus"];
  const q = appState.diseaseSearch.trim().toLowerCase();
  const filtered = Object.values(DISEASES).filter(d => {
    const matchCat = appState.diseaseFilter === "Semua" || d.category === appState.diseaseFilter;
    const symText = d.symptoms.map(c => c + " " + SYMPTOMS[c].short).join(" ").toLowerCase();
    const matchSearch = !q || d.name.toLowerCase().includes(q) || d.code.toLowerCase().includes(q) || d.agent.toLowerCase().includes(q) || symText.includes(q);
    return matchCat && matchSearch;
  });

  return `
    <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-line">
        <div class="space-y-1.5">
          <div class="font-mono text-xs font-semibold text-accent uppercase tracking-wider">Basis Pengetahuan Agronomi</div>
          <h1 class="text-3xl font-extrabold text-ink">Katalog Penyakit Tanaman Cabai</h1>
          <p class="text-sm text-ink-secondary max-w-2xl">Referensi 5 klasifikasi penyakit (Alindi et al., 2023) dan 15 indikator gejala terpilih (Nazelliana et al., 2025).</p>
        </div>
        <div class="font-mono text-xs font-semibold text-ink-muted shrink-0">5 Penyakit • 15 Indikator Gejala</div>
      </div>

      <div class="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div class="relative flex-1 max-w-md">
          <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted text-[18px]">search</span>
          <input id="disease-search-input" type="text" value="${appState.diseaseSearch}" placeholder="Cari nama penyakit, kode P001-P005, atau gejala..." class="w-full pl-9 pr-4 py-2 rounded-lg bg-surface border border-line text-sm text-ink" />
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${categories.map(cat => `
            <button type="button" onclick="appState.diseaseFilter='${cat}'; renderApp();" class="ui-transition px-3.5 py-2 rounded-lg text-xs font-semibold ${appState.diseaseFilter === cat ? "bg-brand text-white" : "bg-surface text-ink-secondary border border-line hover:bg-surface-muted"}">${cat}</button>
          `).join("")}
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${filtered.map(d => {
          const isOpen = appState.openAdviceId === d.code;
          return `
            <article class="bg-surface rounded-xl border border-line overflow-hidden flex flex-col">
              <div class="h-44 bg-surface-muted relative">
                <img src="${d.image}" onerror="this.src='${makeFallbackSvgDataUri(d.code + ": " + d.name)}'" alt="${d.name}" class="w-full h-full object-cover" />
              </div>
              <div class="p-5 flex-1 flex flex-col gap-3">
                <div class="flex items-center justify-between text-xs font-mono">
                  <span class="font-bold text-accent">${d.code} • ${d.ruleId}</span>
                  <span class="text-ink-muted">${d.category}</span>
                </div>
                <div>
                  <h2 class="text-lg font-bold text-ink">${d.name}</h2>
                  <p class="text-xs text-ink-muted italic">${d.agent}</p>
                </div>
                <ul class="divide-y divide-line border-t border-b border-line text-xs text-ink-secondary">
                  ${d.symptoms.map(code => `
                    <li class="py-2"><strong class="font-mono text-ink">${code}:</strong> ${SYMPTOMS[code].short}</li>
                  `).join("")}
                </ul>
                <div class="mt-auto pt-1">
                  <button type="button" onclick="appState.openAdviceId = (appState.openAdviceId === '${d.code}' ? null : '${d.code}'); renderApp();" class="ui-transition w-full flex items-center justify-between py-2 text-xs font-bold text-brand hover:text-accent">
                    <span>Saran Penanganan Awal</span>
                    <span class="material-symbols-outlined text-[18px]">${isOpen ? "expand_less" : "expand_more"}</span>
                  </button>
                  ${isOpen ? `
                    <ol class="mt-2 pl-4 list-decimal space-y-1 text-xs text-ink-secondary border-t border-line pt-2.5">
                      ${d.advice.map(a => `<li>${a}</li>`).join("")}
                    </ol>
                  ` : ""}
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>

      <!-- Panel Perbandingan Kritis P003 vs P005 (Flat 2-Column Band) -->
      <div class="bg-brand text-white rounded-xl p-6 sm:p-8 space-y-5">
        <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/15 pb-4">
          <div>
            <div class="font-mono text-xs text-accent-tint uppercase font-semibold">Panduan Diagnostik Lapangan</div>
            <h2 class="text-xl font-bold mt-1">Perbandingan Kritis: Layu Fusarium (P003) vs Layu Bakteri Ralstonia (P005)</h2>
          </div>
          <span class="font-mono text-xs text-white/75">Rujukan: Supriatin et al. (2022)</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/15">
          <div class="space-y-2.5">
            <div class="flex items-baseline justify-between">
              <h3 class="font-bold text-base">P003: Layu Fusarium</h3>
              <span class="text-xs italic text-white/75">Fusarium oxysporum</span>
            </div>
            <ul class="space-y-1.5 text-xs text-white/90">
              <li><strong>G21:</strong> Tanaman layu mulai dari daun bagian bawah dan anak tulang daun menguning.</li>
              <li><strong>G22:</strong> Warna jaringan akar dan batang menjadi cokelat.</li>
              <li><strong>G23:</strong> Tempat luka infeksi tertutup hifa berwarna putih seperti kapas.</li>
            </ul>
          </div>
          <div class="pt-5 md:pt-0 md:pl-8 space-y-2.5">
            <div class="flex items-baseline justify-between">
              <h3 class="font-bold text-base">P005: Layu Bakteri Ralstonia</h3>
              <span class="text-xs italic text-white/75">Ralstonia solanacearum</span>
            </div>
            <ul class="space-y-1.5 text-xs text-white/90">
              <li><strong>G24:</strong> Warna daun tetap hijau tetapi tanaman layu.</li>
              <li><strong>G25:</strong> Gejala layu tampak pada daun-daun yang terletak di bagian bawah.</li>
              <li><strong>G26:</strong> Jaringan vaskuler batang bagian bawah dan akar menjadi kecokelatan.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// HALAMAN 4: RIWAYAT
// ============================================================================
function renderRiwayat() {
  const list = loadHistory();
  const identifiedCount = list.filter(x => x.status === "identified").length;
  const incompleteCount = list.filter(x => x.status === "incomplete").length;

  const q = appState.historySearch.trim().toLowerCase();
  const filtered = list.filter(item => {
    const matchStatus = appState.historyFilter === "all" || item.status === appState.historyFilter;
    const dis = item.diseaseId ? DISEASES[item.diseaseId] : null;
    const hay = `${item.id} ${item.timestamp} ${dis ? dis.code + " " + dis.name : "belum memenuhi"} ${item.factsYes.join(" ")}`.toLowerCase();
    return matchStatus && (!q || hay.includes(q));
  });

  const selected = filtered.find(x => x.id === appState.selectedHistoryId) || filtered[0] || null;
  const selDis = selected && selected.diseaseId ? DISEASES[selected.diseaseId] : null;

  return `
    <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-line">
        <div>
          <div class="font-mono text-xs font-semibold text-accent uppercase">Arsip Konsultasi</div>
          <h1 class="text-3xl font-extrabold text-ink mt-1">Riwayat Simulasi &amp; Konsultasi</h1>
          <p class="text-sm text-ink-secondary mt-1">Tinjau hasil sesi Forward Chaining yang tersimpan di peramban beserta bukti faktanya.</p>
        </div>
        <div class="flex flex-wrap gap-2 no-print">
          <button type="button" onclick="localStorage.removeItem('${STORAGE_KEY}'); appState.selectedHistoryId=null; renderApp();" class="ui-transition px-3.5 py-2 rounded-lg bg-surface border border-line text-warn text-xs font-bold hover:bg-warn-tint">Reset Data Contoh</button>
          <button type="button" onclick="startNewConsultation()" class="ui-transition px-4 py-2 rounded-lg bg-brand text-white text-xs font-bold hover:bg-brand-hover">Konsultasi Baru</button>
        </div>
      </div>

      <div class="grid grid-cols-3 divide-x divide-line bg-surface rounded-xl border border-line py-3.5 text-center">
        <div>
          <div class="text-xl font-extrabold text-ink">${list.length}</div>
          <div class="text-xs text-ink-muted">Total Sesi</div>
        </div>
        <div>
          <div class="text-xl font-extrabold text-leaf">${identifiedCount}</div>
          <div class="text-xs text-ink-muted">Rule Terpenuhi</div>
        </div>
        <div>
          <div class="text-xl font-extrabold text-warn">${incompleteCount}</div>
          <div class="text-xs text-ink-muted">Belum Lengkap</div>
        </div>
      </div>

      <div class="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between no-print">
        <div class="flex flex-wrap gap-1.5">
          <button type="button" onclick="appState.historyFilter='all'; renderApp();" class="ui-transition px-3.5 py-1.5 rounded-lg text-xs font-semibold ${appState.historyFilter === "all" ? "bg-brand text-white" : "bg-surface border border-line text-ink-secondary"}">Semua Status</button>
          <button type="button" onclick="appState.historyFilter='identified'; renderApp();" class="ui-transition px-3.5 py-1.5 rounded-lg text-xs font-semibold ${appState.historyFilter === "identified" ? "bg-brand text-white" : "bg-surface border border-line text-ink-secondary"}">Rule Terpenuhi</button>
          <button type="button" onclick="appState.historyFilter='incomplete'; renderApp();" class="ui-transition px-3.5 py-1.5 rounded-lg text-xs font-semibold ${appState.historyFilter === "incomplete" ? "bg-brand text-white" : "bg-surface border border-line text-ink-secondary"}">Belum Lengkap</button>
        </div>
        <input id="history-search-input" type="text" value="${appState.historySearch}" placeholder="Cari kode penyakit atau gejala..." class="px-3.5 py-2 rounded-lg bg-surface border border-line text-xs text-ink w-full md:w-72" />
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-7 bg-surface rounded-xl border border-line divide-y divide-line">
          ${filtered.length === 0 ? `
            <div class="p-6 text-center text-sm text-ink-muted">Tidak ada riwayat yang cocok dengan filter.</div>
          ` : filtered.map(item => {
            const dis = item.diseaseId ? DISEASES[item.diseaseId] : null;
            const imgSrc = item.specimenImage || (dis ? dis.image : makeFallbackSvgDataUri("Fakta Belum Lengkap", "#9A3412"));
            const isSel = selected && selected.id === item.id;
            return `
              <div class="p-4 flex flex-col sm:flex-row gap-4 items-start ${isSel ? "bg-surface-muted/70" : ""}">
                <img src="${imgSrc}" onerror="this.src='${makeFallbackSvgDataUri(dis ? dis.name : "Parsial")}'" alt="${dis ? dis.name : "Belum lengkap"}" class="w-full sm:w-24 h-20 rounded-lg object-cover shrink-0 bg-surface-muted border border-line" />
                <div class="flex-1 w-full space-y-1.5">
                  <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span class="text-ink-muted font-mono">${item.timestamp}</span>
                    <span class="font-mono font-bold ${dis ? "text-leaf" : "text-warn"}">${dis ? `${dis.code} • ${item.ruleId}` : "PARSIAL"}</span>
                  </div>
                  <div class="font-bold text-ink">${dis ? `${dis.code}: ${dis.name}` : "Gejala belum memenuhi aturan diagnosis"}</div>
                  <div class="font-mono text-[11px] text-ink-secondary">
                    ${item.answers.map(a => `${a.code}:${a.ans ? "Ya" : "Tidak"}`).join("  |  ")}
                  </div>
                  <div class="flex items-center gap-4 pt-1 no-print text-xs">
                    <button type="button" onclick="appState.selectedHistoryId='${item.id}'; renderApp();" class="font-bold text-brand hover:underline">Lihat Detail</button>
                    <button type="button" onclick="const next=loadHistory().filter(x=>x.id!=='${item.id}'); saveHistory(next); renderApp();" class="font-semibold text-warn hover:underline">Hapus</button>
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="lg:col-span-5">
          ${selected ? `
            <div class="bg-surface rounded-xl border border-line overflow-hidden">
              <div class="px-5 py-3.5 border-b border-line flex items-center justify-between ${selDis ? "bg-leaf-tint" : "bg-warn-tint"}">
                <span class="font-bold text-sm text-ink">${selDis ? "Ringkasan Hasil Konsultasi" : "Hasil Fakta Belum Lengkap"}</span>
                <span class="font-mono text-xs text-ink-muted">${selected.id}</span>
              </div>
              <div class="p-5 space-y-4">
                <div class="flex gap-3.5 items-center">
                  <img src="${selected.specimenImage || (selDis ? selDis.image : makeFallbackSvgDataUri("Parsial", "#9A3412"))}" onerror="this.src='${makeFallbackSvgDataUri("PakarCabai")}'" alt="Preview hasil" class="w-16 h-16 rounded-lg object-cover bg-surface-muted border border-line shrink-0" />
                  <div>
                    <div class="font-mono text-[11px] text-ink-muted">${selected.timestamp}</div>
                    <div class="font-bold text-base text-ink">${selDis ? `${selDis.code}: ${selDis.name}` : "Diagnosis Belum Dapat Ditentukan"}</div>
                    ${selDis ? `<div class="text-xs italic text-ink-muted">${selDis.agent}</div>` : ""}
                  </div>
                </div>

                <div class="border-t border-line pt-3 space-y-2">
                  <div class="font-mono text-[11px] font-bold text-accent uppercase">Bukti Inferensi</div>
                  <div class="font-mono text-xs bg-surface-muted px-3 py-2 rounded-lg text-ink">
                    ${selDis ? selDis.ruleText : `Working Memory F = { ${selected.factsYes.join(", ") || "kosong"} }`}
                  </div>
                  <ul class="space-y-1 text-xs text-ink-secondary">
                    ${selected.answers.map(a => `<li><strong class="font-mono text-ink">${a.code} (${a.ans ? "Ya" : "Tidak"}):</strong> ${SYMPTOMS[a.code].short}</li>`).join("")}
                  </ul>
                </div>

                ${selDis ? `
                  <div class="border-t border-line pt-3 space-y-1.5">
                    <div class="font-bold text-xs text-ink">Saran Penanganan Awal</div>
                    <ol class="list-decimal pl-4 space-y-1 text-xs text-ink-secondary">
                      ${selDis.advice.map(a => `<li>${a}</li>`).join("")}
                    </ol>
                  </div>
                ` : `
                  <p class="text-xs text-ink-secondary border-t border-line pt-3">Lanjutkan pemeriksaan fisik tanaman cabai atau konsultasikan kondisi lapangan dengan petugas pertanian.</p>
                `}

                <p class="border-l-2 border-warn-line pl-3 text-[11px] text-warn">
                  <strong>Disclaimer:</strong> Hasil merupakan dugaan awal dari aturan simulasi dan memerlukan konfirmasi petugas pertanian.
                </p>

                <button type="button" onclick="window.print()" class="ui-transition w-full py-2.5 rounded-lg bg-surface border border-line text-ink font-bold text-xs hover:bg-surface-muted no-print">Cetak / Simpan PDF</button>
              </div>
            </div>
          ` : ""}
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// HALAMAN 5: TENTANG & METODE
// ============================================================================
function renderTentangMetode() {
  const steps = [
    { num: 1, title: "Inisialisasi Working Memory", short: "Mempersiapkan himpunan fakta F = {} saat sesi dimulai.", code: "INIT: F = {}", detail: "Pada awal sesi konsultasi, himpunan fakta F diinisialisasi kosong. Sistem tidak membuat asumsi penyakit sebelum gejala dikonfirmasi." },
    { num: 2, title: "Pencatatan Fakta Ya/Tidak", short: "Jawaban YA memasukkan kode gejala ke dalam Working Memory F.", code: "IF Jawab == YA THEN F = F U {G_i}", detail: "Setiap pertanyaan gejala yang dijawab YA menambahkan kode gejala ke Working Memory F, sedangkan jawaban TIDAK mengarahkan cabang pohon keputusan." },
    { num: 3, title: "Pencocokan Premis Aturan", short: "Inference Engine memeriksa kecocokan fakta terhadap aturan R1-R5.", code: "MATCH: Premis(R_k) subset F", detail: "Karena seluruh aturan memakai operator logika AND, seluruh premis gejala pada suatu rule harus bernilai Ya agar rule aktif." },
    { num: 4, title: "Kesimpulan atau Fakta Belum Lengkap", short: "Menampilkan dugaan penyakit (P001-P005) atau pesan pemeriksaan lanjut.", code: "RETURN P_k OR 'Belum Memenuhi Rule'", detail: "Jika ada satu rule terpenuhi, sistem menampilkan dugaan penyakit beserta alasan dan saran awal; jika tidak, sistem menolak memaksakan diagnosis." }
  ];
  const activeStep = steps.find(s => s.num === appState.activeMethodStep) || steps[0];

  return `
    <section class="bg-brand text-white py-12">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-7 space-y-4">
          <div class="font-mono text-xs font-bold text-accent-tint uppercase tracking-wider">Metodologi &amp; Knowledge Resource</div>
          <h1 class="text-3xl sm:text-4xl font-extrabold leading-tight">Tentang PakarCabai &amp; Metode Forward Chaining</h1>
          <p class="text-sm text-white/85 leading-relaxed max-w-2xl">
            PakarCabai dibangun menggunakan pendekatan berbasis aturan dari studi literatur ilmiah tahun 2022-2025 (Supriatin et al., 2022; Alindi et al., 2023; Yasin et al., 2024; Nazelliana et al., 2025) dengan mesin inferensi Forward Chaining.
          </p>
          <div class="flex flex-wrap gap-6 pt-2 text-xs">
            <div><strong class="block text-2xl font-extrabold">5</strong><span class="text-white/75">Aturan Produksi</span></div>
            <div><strong class="block text-2xl font-extrabold">15</strong><span class="text-white/75">Gejala Terpilih</span></div>
            <div><strong class="block text-2xl font-extrabold">5</strong><span class="text-white/75">Klasifikasi Penyakit</span></div>
          </div>
        </div>
        <div class="lg:col-span-5">
          <img src="${IMAGES.agronomist}" onerror="this.src='${makeFallbackSvgDataUri("Knowledge Resource PakarCabai")}'" alt="Pengamatan tanaman cabai di lapangan" class="w-full h-60 object-cover rounded-xl border border-white/15" />
        </div>
      </div>
    </section>

    <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div class="space-y-4">
        <div>
          <div class="font-mono text-xs font-semibold text-accent uppercase">01 / Mesin Inferensi Data-Driven</div>
          <h2 class="text-2xl font-bold text-ink mt-1">Cara Kerja Forward Chaining</h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line bg-surface rounded-xl border border-line">
          ${steps.map(s => `
            <button type="button" onclick="appState.activeMethodStep=${s.num}; renderApp();" class="ui-transition text-left p-5 ${appState.activeMethodStep === s.num ? "bg-surface-muted" : "hover:bg-surface-muted/50"}">
              <div class="font-mono text-xs font-bold text-accent mb-1.5">0${s.num}</div>
              <div class="font-bold text-sm text-ink mb-1">${s.title}</div>
              <p class="text-xs text-ink-secondary">${s.short}</p>
            </button>
          `).join("")}
        </div>

        <div class="bg-brand text-white rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="font-bold text-sm text-accent-tint">Langkah 0${activeStep.num}: ${activeStep.title}</div>
            <p class="text-xs text-white/85 mt-1">${activeStep.detail}</p>
          </div>
          <div class="font-mono text-xs bg-white/10 px-3.5 py-2 rounded-lg shrink-0">${activeStep.code}</div>
        </div>
      </div>

      <div class="space-y-3">
        <div>
          <div class="font-mono text-xs font-semibold text-accent uppercase">02 / Basis Pengetahuan</div>
          <h2 class="text-2xl font-bold text-ink mt-1">Tabel Aturan Produksi (R1-R5)</h2>
        </div>
        <div class="bg-surface rounded-xl border border-line overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-brand text-white">
              <tr>
                <th class="px-4 py-3">Rule</th>
                <th class="px-4 py-3">Premis Gejala (IF)</th>
                <th class="px-4 py-3">Kode</th>
                <th class="px-4 py-3">Kesimpulan (THEN)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-line">
              ${RULES.map(r => `
                <tr>
                  <td class="px-4 py-3 font-mono font-bold text-ink">${r.id}</td>
                  <td class="px-4 py-3 font-mono text-accent">${r.premises.join(" AND ")}</td>
                  <td class="px-4 py-3 font-mono font-bold text-ink">${r.diseaseId}</td>
                  <td class="px-4 py-3 font-semibold text-ink-secondary">${r.label}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="space-y-3">
        <div>
          <div class="font-mono text-xs font-semibold text-accent uppercase">03 / Sumber Pengetahuan</div>
          <h2 class="text-2xl font-bold text-ink mt-1">Knowledge Resource (Literatur 2022-2025)</h2>
        </div>
        <div class="bg-surface rounded-xl border border-line divide-y divide-line text-xs text-ink-secondary">
          <div class="p-4"><strong class="text-ink">Supriatin et al. (2022)</strong> - Implementasi metode forward chaining untuk mendiagnosa hama dan penyakit tanaman cabai rawit (Seminar Nasional CORISINDO).</div>
          <div class="p-4"><strong class="text-ink">Alindi, Idmayanti, &amp; Lestari (2023)</strong> - Acuan 5 klasifikasi penyakit cabai (JITSI, Vol. 4 No. 2).</div>
          <div class="p-4"><strong class="text-ink">Yasin, Mujiyono, &amp; Rohman (2024)</strong> - Contoh penerapan aturan IF-THEN pada penyakit tanaman cabai (Multimatrix, Vol. 6 No. 1).</div>
          <div class="p-4"><strong class="text-ink">Nazelliana, Nurcahya, &amp; Purwanti (2025)</strong> - Acuan kode dan tabel keputusan 15 indikator gejala terpilih G1-G26 (JNKTI, Vol. 8 No. 6).</div>
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// HALAMAN 6: LOGIN ADMIN (MODE DEMO LOKAL GITHUB PAGES)
// ============================================================================
function handleLoginSubmit(event) {
  if (event) event.preventDefault();
  const uEl = document.getElementById("login-username");
  const pEl = document.getElementById("login-password");
  const u = uEl ? uEl.value : "";
  const p = pEl ? pEl.value : "";
  if (loginAdmin(u, p)) {
    appState.loginError = "";
    appState.adminNotice = "";
    appState.route = "admin";
    renderApp();
  } else {
    appState.loginError = "Username atau kata sandi salah. Gunakan akun demo di bawah.";
    renderApp();
  }
}

function fillDemoCredentials() {
  const uEl = document.getElementById("login-username");
  const pEl = document.getElementById("login-password");
  if (uEl) uEl.value = DEMO_ADMIN.username;
  if (pEl) pEl.value = DEMO_ADMIN.password;
}

function renderLogin() {
  return `
    <section class="max-w-md mx-auto px-4 sm:px-6 py-14">
      <div class="bg-surface rounded-xl border border-line overflow-hidden">
        <div class="px-6 py-5 border-b border-line space-y-1">
          <div class="font-mono text-xs font-bold text-accent uppercase">Akses Knowledge Engineer</div>
          <h1 class="text-2xl font-extrabold text-ink">Masuk Panel Admin</h1>
          <p class="text-xs text-ink-secondary">Kelola basis pengetahuan penyakit, pertanyaan gejala, aturan Forward Chaining, dan log riwayat.</p>
        </div>

        <form onsubmit="handleLoginSubmit(event)" class="p-6 space-y-4">
          ${appState.loginError ? `
            <div class="border-l-2 border-warn-line bg-warn-tint px-3 py-2 text-xs text-warn">${escapeHtml(appState.loginError)}</div>
          ` : ""}

          <div class="space-y-1.5">
            <label for="login-username" class="block text-xs font-bold text-ink">Username</label>
            <input id="login-username" type="text" required autocomplete="username" placeholder="Masukkan username" class="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-line text-sm text-ink" />
          </div>

          <div class="space-y-1.5">
            <label for="login-password" class="block text-xs font-bold text-ink">Kata Sandi</label>
            <input id="login-password" type="password" required autocomplete="current-password" placeholder="Masukkan kata sandi" class="w-full px-3.5 py-2.5 rounded-lg bg-surface border border-line text-sm text-ink" />
          </div>

          <button type="submit" class="ui-transition w-full py-2.5 px-4 rounded-lg bg-brand text-white text-sm font-bold hover:bg-brand-hover">
            Masuk sebagai Admin
          </button>

          <div class="pt-3 border-t border-line space-y-2">
            <div class="flex items-center justify-between text-xs">
              <span class="font-semibold text-ink-secondary">Akun Demo Lokal:</span>
              <button type="button" onclick="fillDemoCredentials()" class="font-bold text-accent hover:underline">Isi Otomatis</button>
            </div>
            <div class="font-mono text-xs bg-surface-muted px-3 py-2 rounded-lg text-ink">
              User: <strong>${DEMO_ADMIN.username}</strong> | Sandi: <strong>${DEMO_ADMIN.password}</strong>
            </div>
            <p class="text-[11px] text-ink-muted leading-relaxed">
              Mode Demo GitHub Pages: sesi disimpan secara lokal di peramban (sessionStorage) tanpa server backend.
            </p>
          </div>
        </form>
      </div>
    </section>
  `;
}

// ============================================================================
// HALAMAN 7: PANEL ADMIN (KNOWLEDGE ENGINEER & LOG KONSULTASI)
// ============================================================================
function adminSaveDisease(event) {
  if (event) event.preventDefault();
  const code = appState.adminDiseaseCode;
  const dis = DISEASES[code];
  if (!dis) return;
  const nameEl = document.getElementById("adm-dis-name");
  const catEl = document.getElementById("adm-dis-cat");
  const agentEl = document.getElementById("adm-dis-agent");
  const adviceEl = document.getElementById("adm-dis-advice");

  if (nameEl && nameEl.value.trim()) dis.name = nameEl.value.trim();
  if (catEl && catEl.value.trim()) dis.category = catEl.value.trim();
  if (agentEl && agentEl.value.trim()) dis.agent = agentEl.value.trim();
  if (adviceEl) {
    const lines = adviceEl.value.split("\n").map(s => s.trim()).filter(Boolean);
    if (lines.length) dis.advice = lines;
  }
  saveKnowledgeBase();
  appState.adminNotice = `Data penyakit ${code} berhasil diperbarui.`;
  renderApp();
}

function adminSaveSymptom(event) {
  if (event) event.preventDefault();
  const code = appState.adminSymptomCode;
  const sym = SYMPTOMS[code];
  if (!sym) return;
  const partEl = document.getElementById("adm-sym-part");
  const qEl = document.getElementById("adm-sym-q");
  const hEl = document.getElementById("adm-sym-h");
  const sEl = document.getElementById("adm-sym-s");

  if (partEl && partEl.value.trim()) sym.part = partEl.value.trim();
  if (qEl && qEl.value.trim()) sym.question = qEl.value.trim();
  if (hEl && hEl.value.trim()) sym.helper = hEl.value.trim();
  if (sEl && sEl.value.trim()) sym.short = sEl.value.trim();
  saveKnowledgeBase();
  appState.adminNotice = `Pertanyaan gejala ${code} berhasil diperbarui.`;
  renderApp();
}

function adminUpdateRule(ruleId) {
  const rule = RULES.find(r => r.id === ruleId);
  if (!rule) return;
  const premEl = document.getElementById(`adm-rule-prem-${ruleId}`);
  const disEl = document.getElementById(`adm-rule-dis-${ruleId}`);
  if (!premEl || !disEl) return;

  const parsed = premEl.value.split(",").map(s => s.trim().toUpperCase()).filter(c => Boolean(SYMPTOMS[c]));
  if (!parsed.length) {
    appState.adminNotice = `Gagal memperbarui ${ruleId}: masukkan minimal 1 kode gejala yang valid (misal G9, G10, G11).`;
    renderApp();
    return;
  }
  rule.premises = parsed;
  rule.diseaseId = disEl.value;
  if (DISEASES[rule.diseaseId]) {
    rule.label = DISEASES[rule.diseaseId].name;
    DISEASES[rule.diseaseId].ruleText = `${rule.id}: IF ${parsed.join(" AND ")} THEN ${rule.diseaseId}`;
    DISEASES[rule.diseaseId].symptoms = [...parsed];
  }
  saveKnowledgeBase(true);
  appState.adminNotice = `Aturan ${ruleId} diperbarui dan aktif pada mesin inferensi.`;
  renderApp();
}

function adminAddRule(event) {
  if (event) event.preventDefault();
  const idEl = document.getElementById("adm-new-rule-id");
  const premEl = document.getElementById("adm-new-rule-prem");
  const disEl = document.getElementById("adm-new-rule-dis");
  if (!idEl || !premEl || !disEl) return;

  const newId = idEl.value.trim().toUpperCase() || `R${RULES.length + 1}`;
  if (RULES.some(r => r.id === newId)) {
    appState.adminNotice = `Kode rule ${newId} sudah ada.`;
    renderApp();
    return;
  }
  const parsed = premEl.value.split(",").map(s => s.trim().toUpperCase()).filter(c => Boolean(SYMPTOMS[c]));
  if (!parsed.length) {
    appState.adminNotice = "Masukkan minimal 1 kode gejala valid (G1-G26).";
    renderApp();
    return;
  }
  const diseaseId = disEl.value;
  RULES.push({
    id: newId,
    premises: parsed,
    diseaseId,
    label: DISEASES[diseaseId] ? DISEASES[diseaseId].name : diseaseId
  });
  saveKnowledgeBase(true);
  appState.adminNotice = `Aturan baru ${newId} berhasil ditambahkan.`;
  renderApp();
}

function adminDeleteRule(ruleId) {
  if (RULES.length <= 1) {
    appState.adminNotice = "Minimal harus tersisa 1 aturan aktif.";
    renderApp();
    return;
  }
  RULES = RULES.filter(r => r.id !== ruleId);
  saveKnowledgeBase(true);
  appState.adminNotice = `Aturan ${ruleId} dihapus.`;
  renderApp();
}

function adminResetKb() {
  resetKnowledgeBase();
  appState.adminNotice = "Basis pengetahuan dikembalikan ke konfigurasi default laporan.";
  renderApp();
}

function buildHistoryCsvString(list) {
  const header = ["ID", "Waktu", "Status", "Kode_Penyakit", "Rule", "Fakta_Ya"];
  const rows = list.map(item => [
    item.id,
    `"${String(item.timestamp || "").replace(/"/g, '""')}"`,
    item.status,
    item.diseaseId || "-",
    item.ruleId || "-",
    `"${(item.factsYes || []).join(" ")}"`
  ].join(","));
  return [header.join(","), ...rows].join("\n");
}

function triggerDownload(filename, content, mimeType) {
  if (typeof Blob === "undefined" || typeof URL === "undefined" || !URL.createObjectURL) return;
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function exportHistoryJson() {
  const list = loadHistory().map(({ specimenImage, ...rest }) => rest);
  triggerDownload("pakarcabai-riwayat.json", JSON.stringify(list, null, 2), "application/json");
}

function exportHistoryCsv() {
  const csv = buildHistoryCsvString(loadHistory());
  triggerDownload("pakarcabai-riwayat.csv", csv, "text/csv;charset=utf-8");
}

function renderAdmin() {
  if (!isAdminLoggedIn()) return renderLogin();
  const session = getAdminSession();
  const historyList = loadHistory();
  const totalSessions = historyList.length;
  const identifiedList = historyList.filter(x => x.status === "identified");
  const incompleteCount = historyList.filter(x => x.status === "incomplete").length;

  const counts = {};
  Object.keys(DISEASES).forEach(code => { counts[code] = 0; });
  identifiedList.forEach(item => {
    if (item.diseaseId) counts[item.diseaseId] = (counts[item.diseaseId] || 0) + 1;
  });
  let topDisease = "-";
  let topCount = 0;
  Object.entries(counts).forEach(([code, cnt]) => {
    if (cnt > topCount) {
      topCount = cnt;
      topDisease = `${code} (${cnt})`;
    }
  });

  const tabs = [
    { id: "overview", label: "Ringkasan & Log" },
    { id: "diseases", label: "Penyakit & Saran" },
    { id: "symptoms", label: "15 Pertanyaan Gejala" },
    { id: "rules", label: "Aturan Forward Chaining" }
  ];

  let tabBody = "";
  if (appState.adminTab === "overview") {
    tabBody = `
      <div class="space-y-6">
        <div class="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line bg-surface rounded-xl border border-line py-4 text-center">
          <div class="px-3 py-1">
            <div class="text-2xl font-extrabold text-ink">${totalSessions}</div>
            <div class="text-xs text-ink-muted">Total Sesi</div>
          </div>
          <div class="px-3 py-1">
            <div class="text-2xl font-extrabold text-leaf">${identifiedList.length}</div>
            <div class="text-xs text-ink-muted">Rule Terpenuhi</div>
          </div>
          <div class="px-3 py-1">
            <div class="text-2xl font-extrabold text-warn">${incompleteCount}</div>
            <div class="text-xs text-ink-muted">Belum Lengkap</div>
          </div>
          <div class="px-3 py-1">
            <div class="text-xl font-extrabold text-accent">${escapeHtml(topDisease)}</div>
            <div class="text-xs text-ink-muted">Dugaan Terbanyak</div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-5 bg-surface rounded-xl border border-line p-5 space-y-3">
            <div class="font-bold text-sm text-ink">Distribusi Dugaan Penyakit</div>
            <div class="space-y-2.5 text-xs">
              ${Object.values(DISEASES).map(d => {
                const c = counts[d.code] || 0;
                const pct = totalSessions ? Math.round((c / totalSessions) * 100) : 0;
                return `
                  <div>
                    <div class="flex justify-between mb-1">
                      <span class="text-ink-secondary">${escapeHtml(d.code)}: ${escapeHtml(d.name)}</span>
                      <span class="font-mono font-bold text-ink">${c} (${pct}%)</span>
                    </div>
                    <div class="h-1.5 bg-surface-muted rounded-full overflow-hidden"><div class="h-full bg-brand" style="width:${pct}%"></div></div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <div class="lg:col-span-7 bg-surface rounded-xl border border-line overflow-hidden">
            <div class="px-5 py-3.5 border-b border-line flex flex-wrap items-center justify-between gap-2">
              <span class="font-bold text-sm text-ink">Log Konsultasi Tersimpan</span>
              <div class="flex flex-wrap gap-2">
                <button type="button" onclick="exportHistoryCsv()" class="ui-transition px-3 py-1.5 rounded-lg bg-surface border border-line text-xs font-bold text-ink hover:bg-surface-muted">Export CSV</button>
                <button type="button" onclick="exportHistoryJson()" class="ui-transition px-3 py-1.5 rounded-lg bg-surface border border-line text-xs font-bold text-ink hover:bg-surface-muted">Export JSON</button>
              </div>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="bg-surface-muted text-ink-secondary">
                  <tr>
                    <th class="px-4 py-2.5">ID / Waktu</th>
                    <th class="px-4 py-2.5">Hasil</th>
                    <th class="px-4 py-2.5">Fakta Ya</th>
                    <th class="px-4 py-2.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-line">
                  ${historyList.map(item => `
                    <tr>
                      <td class="px-4 py-2.5">
                        <div class="font-mono font-bold text-ink">${escapeHtml(item.id)}</div>
                        <div class="text-[11px] text-ink-muted">${escapeHtml(item.timestamp)}</div>
                      </td>
                      <td class="px-4 py-2.5 font-semibold ${item.diseaseId ? "text-leaf" : "text-warn"}">
                        ${item.diseaseId ? escapeHtml(item.diseaseId + " (" + (item.ruleId || "-") + ")") : "Belum Lengkap"}
                      </td>
                      <td class="px-4 py-2.5 font-mono text-ink-secondary">${escapeHtml((item.factsYes || []).join(", ") || "-")}</td>
                      <td class="px-4 py-2.5 text-right">
                        <button type="button" onclick="const next=loadHistory().filter(x=>x.id!=='${item.id}'); saveHistory(next); renderApp();" class="text-warn font-semibold hover:underline">Hapus</button>
                      </td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (appState.adminTab === "diseases") {
    const dis = DISEASES[appState.adminDiseaseCode] || Object.values(DISEASES)[0];
    tabBody = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-4 bg-surface rounded-xl border border-line divide-y divide-line">
          ${Object.values(DISEASES).map(d => `
            <button type="button" onclick="appState.adminDiseaseCode='${d.code}'; appState.adminNotice=''; renderApp();" class="ui-transition w-full text-left px-4 py-3 ${dis.code === d.code ? "bg-surface-muted font-bold text-ink" : "text-ink-secondary hover:bg-surface-muted/50"}">
              <div class="font-mono text-xs text-accent">${escapeHtml(d.code)}</div>
              <div class="text-sm">${escapeHtml(d.name)}</div>
            </button>
          `).join("")}
        </div>

        <form onsubmit="adminSaveDisease(event)" class="lg:col-span-8 bg-surface rounded-xl border border-line p-6 space-y-4">
          <div class="font-mono text-xs font-bold text-accent uppercase">Edit Data Penyakit ${escapeHtml(dis.code)}</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="space-y-1">
              <label for="adm-dis-name" class="block text-xs font-bold text-ink">Nama Penyakit</label>
              <input id="adm-dis-name" type="text" value="${escapeHtml(dis.name)}" class="w-full px-3 py-2 rounded-lg bg-surface border border-line text-sm text-ink" />
            </div>
            <div class="space-y-1">
              <label for="adm-dis-cat" class="block text-xs font-bold text-ink">Kategori</label>
              <input id="adm-dis-cat" type="text" value="${escapeHtml(dis.category)}" class="w-full px-3 py-2 rounded-lg bg-surface border border-line text-sm text-ink" />
            </div>
          </div>
          <div class="space-y-1">
            <label for="adm-dis-agent" class="block text-xs font-bold text-ink">Agen Penyebab (Rujukan)</label>
            <input id="adm-dis-agent" type="text" value="${escapeHtml(dis.agent)}" class="w-full px-3 py-2 rounded-lg bg-surface border border-line text-sm text-ink" />
          </div>
          <div class="space-y-1">
            <label for="adm-dis-advice" class="block text-xs font-bold text-ink">Saran Penanganan Awal (1 baris per poin)</label>
            <textarea id="adm-dis-advice" rows="4" class="w-full px-3 py-2 rounded-lg bg-surface border border-line text-xs text-ink">${escapeHtml(dis.advice.join("\n"))}</textarea>
          </div>
          <button type="submit" class="ui-transition px-5 py-2.5 rounded-lg bg-brand text-white text-xs font-bold hover:bg-brand-hover">Simpan Perubahan Penyakit</button>
        </form>
      </div>
    `;
  } else if (appState.adminTab === "symptoms") {
    const sym = SYMPTOMS[appState.adminSymptomCode] || Object.values(SYMPTOMS)[0];
    tabBody = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-4 bg-surface rounded-xl border border-line divide-y divide-line max-h-[480px] overflow-y-auto">
          ${Object.values(SYMPTOMS).map(s => `
            <button type="button" onclick="appState.adminSymptomCode='${s.code}'; appState.adminNotice=''; renderApp();" class="ui-transition w-full text-left px-4 py-2.5 ${sym.code === s.code ? "bg-surface-muted font-bold text-ink" : "text-ink-secondary hover:bg-surface-muted/50"}">
              <div class="flex justify-between text-xs font-mono"><span class="text-accent">${escapeHtml(s.code)}</span><span class="text-ink-muted">${escapeHtml(s.part)}</span></div>
              <div class="text-xs truncate">${escapeHtml(s.short)}</div>
            </button>
          `).join("")}
        </div>

        <form onsubmit="adminSaveSymptom(event)" class="lg:col-span-8 bg-surface rounded-xl border border-line p-6 space-y-4">
          <div class="font-mono text-xs font-bold text-accent uppercase">Edit Indikator Gejala ${escapeHtml(sym.code)}</div>
          <div class="space-y-1">
            <label for="adm-sym-part" class="block text-xs font-bold text-ink">Bagian Tanaman yang Diamati</label>
            <input id="adm-sym-part" type="text" value="${escapeHtml(sym.part)}" class="w-full px-3 py-2 rounded-lg bg-surface border border-line text-sm text-ink" />
          </div>
          <div class="space-y-1">
            <label for="adm-sym-q" class="block text-xs font-bold text-ink">Kalimat Pertanyaan di Layar Konsultasi</label>
            <textarea id="adm-sym-q" rows="2" class="w-full px-3 py-2 rounded-lg bg-surface border border-line text-sm text-ink">${escapeHtml(sym.question)}</textarea>
          </div>
          <div class="space-y-1">
            <label for="adm-sym-h" class="block text-xs font-bold text-ink">Panduan Pengamatan (Helper Text)</label>
            <textarea id="adm-sym-h" rows="2" class="w-full px-3 py-2 rounded-lg bg-surface border border-line text-xs text-ink">${escapeHtml(sym.helper)}</textarea>
          </div>
          <div class="space-y-1">
            <label for="adm-sym-s" class="block text-xs font-bold text-ink">Ringkasan Gejala (Untuk Daftar &amp; Hasil)</label>
            <input id="adm-sym-s" type="text" value="${escapeHtml(sym.short)}" class="w-full px-3 py-2 rounded-lg bg-surface border border-line text-xs text-ink" />
          </div>
          <button type="submit" class="ui-transition px-5 py-2.5 rounded-lg bg-brand text-white text-xs font-bold hover:bg-brand-hover">Simpan Perubahan Gejala</button>
        </form>
      </div>
    `;
  } else {
    tabBody = `
      <div class="space-y-6">
        <div class="bg-surface rounded-xl border border-line overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead class="bg-brand text-white">
              <tr>
                <th class="px-4 py-3">Rule</th>
                <th class="px-4 py-3">Premis Kode Gejala (pisahkan koma)</th>
                <th class="px-4 py-3">Target Penyakit (THEN)</th>
                <th class="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-line">
              ${RULES.map(r => `
                <tr>
                  <td class="px-4 py-3 font-mono font-bold text-ink">${escapeHtml(r.id)}</td>
                  <td class="px-4 py-3">
                    <input id="adm-rule-prem-${escapeHtml(r.id)}" type="text" value="${escapeHtml(r.premises.join(", "))}" class="w-full min-w-[180px] px-2.5 py-1.5 rounded bg-surface border border-line font-mono text-xs text-ink" />
                  </td>
                  <td class="px-4 py-3">
                    <select id="adm-rule-dis-${escapeHtml(r.id)}" class="px-2.5 py-1.5 rounded bg-surface border border-line text-xs text-ink">
                      ${Object.values(DISEASES).map(d => `<option value="${escapeHtml(d.code)}" ${r.diseaseId === d.code ? "selected" : ""}>${escapeHtml(d.code)}: ${escapeHtml(d.name)}</option>`).join("")}
                    </select>
                  </td>
                  <td class="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                    <button type="button" onclick="adminUpdateRule('${escapeHtml(r.id)}')" class="px-3 py-1.5 rounded bg-brand text-white font-bold">Simpan</button>
                    <button type="button" onclick="adminDeleteRule('${escapeHtml(r.id)}')" class="px-2.5 py-1.5 rounded border border-line text-warn font-semibold hover:bg-warn-tint">Hapus</button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <form onsubmit="adminAddRule(event)" class="bg-surface rounded-xl border border-line p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div class="md:col-span-2 space-y-1">
            <label for="adm-new-rule-id" class="block text-xs font-bold text-ink">Kode Rule</label>
            <input id="adm-new-rule-id" type="text" value="R${RULES.length + 1}" class="w-full px-3 py-2 rounded-lg bg-surface border border-line font-mono text-xs text-ink" />
          </div>
          <div class="md:col-span-5 space-y-1">
            <label for="adm-new-rule-prem" class="block text-xs font-bold text-ink">Premis Gejala (misal: G9, G10)</label>
            <input id="adm-new-rule-prem" type="text" placeholder="G9, G10, G11" class="w-full px-3 py-2 rounded-lg bg-surface border border-line font-mono text-xs text-ink" />
          </div>
          <div class="md:col-span-3 space-y-1">
            <label for="adm-new-rule-dis" class="block text-xs font-bold text-ink">Target Penyakit</label>
            <select id="adm-new-rule-dis" class="w-full px-3 py-2 rounded-lg bg-surface border border-line text-xs text-ink">
              ${Object.values(DISEASES).map(d => `<option value="${escapeHtml(d.code)}">${escapeHtml(d.code)}: ${escapeHtml(d.name)}</option>`).join("")}
            </select>
          </div>
          <div class="md:col-span-2">
            <button type="submit" class="ui-transition w-full py-2 px-3 rounded-lg bg-brand text-white text-xs font-bold hover:bg-brand-hover">Tambah Rule</button>
          </div>
        </form>
      </div>
    `;
  }

  return `
    <section class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-line">
        <div>
          <div class="font-mono text-xs font-semibold text-accent uppercase">Panel Admin • ${escapeHtml(session.role)}</div>
          <h1 class="text-3xl font-extrabold text-ink mt-1">Manajemen Basis Pengetahuan &amp; Log</h1>
          <p class="text-xs text-ink-secondary mt-1">Perubahan tersimpan secara lokal di peramban dan langsung diterapkan ke halaman Konsultasi serta Daftar Penyakit.</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" onclick="adminResetKb()" class="ui-transition px-3.5 py-2 rounded-lg bg-surface border border-line text-xs font-bold text-warn hover:bg-warn-tint">Reset Default Laporan</button>
          <button type="button" onclick="logoutAdmin()" class="ui-transition px-3.5 py-2 rounded-lg bg-brand text-white text-xs font-bold hover:bg-brand-hover">Keluar Admin</button>
        </div>
      </div>

      ${appState.adminNotice ? `
        <div class="border-l-4 border-leaf bg-leaf-tint px-4 py-3 text-xs font-semibold text-ink">${escapeHtml(appState.adminNotice)}</div>
      ` : ""}

      <div class="flex flex-wrap gap-1.5 border-b border-line pb-3">
        ${tabs.map(t => `
          <button type="button" onclick="appState.adminTab='${t.id}'; appState.adminNotice=''; renderApp();" class="ui-transition px-3.5 py-2 rounded-lg text-xs font-bold ${appState.adminTab === t.id ? "bg-brand text-white" : "bg-surface border border-line text-ink-secondary hover:bg-surface-muted"}">${t.label}</button>
        `).join("")}
      </div>

      ${tabBody}
    </section>
  `;
}

// ============================================================================
// MAIN RENDER & EVENT BINDINGS
// ============================================================================
function renderAuthHeader() {
  const slot = document.getElementById("auth-header-slot");
  const admDesk = document.getElementById("nav-admin-desktop");
  const admMob = document.getElementById("nav-admin-mobile");
  const loggedIn = isAdminLoggedIn();

  if (admDesk) admDesk.classList.toggle("hidden", !loggedIn);
  if (admMob) admMob.classList.toggle("hidden", !loggedIn);

  if (!slot) return;
  if (loggedIn) {
    slot.innerHTML = `
      <span class="hidden sm:inline-block font-mono text-xs font-semibold text-leaf">Admin (Demo)</span>
      <button type="button" onclick="logoutAdmin()" class="ui-transition px-3 py-1.5 rounded-lg border border-line bg-surface text-xs font-bold text-ink hover:bg-surface-muted">Keluar</button>
    `;
  } else {
    slot.innerHTML = `
      <button type="button" onclick="navigateTo('login')" class="ui-transition inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-line bg-surface text-xs font-bold text-ink hover:bg-surface-muted">
        <span class="material-symbols-outlined text-[16px]">login</span>
        <span>Masuk Admin</span>
      </button>
    `;
  }
}

function updateActiveNavStyles() {
  document.querySelectorAll("[data-nav]").forEach(btn => {
    const target = btn.getAttribute("data-nav");
    const isBrand = btn.querySelector("span.tracking-tight");
    if (isBrand) return;
    if (target === appState.route) {
      btn.classList.add("bg-brand", "text-white");
      btn.classList.remove("text-ink-secondary", "hover:bg-surface-muted");
    } else {
      btn.classList.remove("bg-brand", "text-white");
      btn.classList.add("text-ink-secondary", "hover:bg-surface-muted");
    }
  });
}

function renderApp() {
  const root = document.getElementById("app-root");
  if (appState.route === "beranda") root.innerHTML = renderBeranda();
  else if (appState.route === "konsultasi") root.innerHTML = renderKonsultasi();
  else if (appState.route === "daftar-penyakit") root.innerHTML = renderDaftarPenyakit();
  else if (appState.route === "riwayat") root.innerHTML = renderRiwayat();
  else if (appState.route === "tentang-metode") root.innerHTML = renderTentangMetode();
  else if (appState.route === "login") root.innerHTML = renderLogin();
  else if (appState.route === "admin") root.innerHTML = renderAdmin();

  renderAuthHeader();
  updateActiveNavStyles();
  attachVideoStreamIfReady();

  const disSearch = document.getElementById("disease-search-input");
  if (disSearch) {
    disSearch.addEventListener("input", e => {
      appState.diseaseSearch = e.target.value;
      const pos = e.target.selectionStart;
      renderApp();
      const nextEl = document.getElementById("disease-search-input");
      if (nextEl) {
        nextEl.focus();
        nextEl.setSelectionRange(pos, pos);
      }
    });
  }

  const histSearch = document.getElementById("history-search-input");
  if (histSearch) {
    histSearch.addEventListener("input", e => {
      appState.historySearch = e.target.value;
      const pos = e.target.selectionStart;
      renderApp();
      const nextEl = document.getElementById("history-search-input");
      if (nextEl) {
        nextEl.focus();
        nextEl.setSelectionRange(pos, pos);
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-nav]").forEach(btn => {
    btn.addEventListener("click", () => navigateTo(btn.getAttribute("data-nav")));
  });

  const mobileBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener("click", () => mobileNav.classList.toggle("hidden"));
  }

  renderApp();
});
