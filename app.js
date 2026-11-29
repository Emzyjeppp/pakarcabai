// ============================================================================
// PakarCabai: Aplikasi Web Sistem Pakar Penyakit Tanaman Cabai (Forward Chaining)
// Integrasi Desain UI (AgroClinical Precision) + Logika UX & Simulasi
// ============================================================================

const IMAGES = {
  heroChili: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9EG5YsQun43mtF0tXbVoOn34kLHCrvPmB0KWrwqRnZ8v2KHjyosI03sD2nhBmjDyTda4OmuG8CmTLF6qxQVmDIViIVdxARvFiBv60h7wTJK8SY0xbYraoud2n7AbP4SYO9UsaQdJ7nWrqBg5mrMBYD5vAqar8nmLQiMqgE2rKRyFlpwc9VDf73ZQ4csWamU8mF2VA1IH8xitHuBL3M7qVg9d162cbFcBa9tNHkoo",
  P001: "https://lh3.googleusercontent.com/aida-public/AB6AXuDlKJMZZoRWkOX8H0i5gsOwq8Z4u0Q7XEcc9lprRy6sd32utaH7lm6sRGrGNqv6qsliYvUILQN1FjcTSLd9TZ928DnuyvW5cPAWNwVyCpVcBfbjtazR00wel4K-K8zVUGAcpn2w8HKld_FYcLSZF4sQa2QkHRFFta61CrE5PlPIsQKh-kkJch_MWsj3DuZySQaFNzRVn0v1oi0qZq6tIPzwsabRQsY2XVd8tfoa7ag",
  P002: "https://lh3.googleusercontent.com/aida-public/AB6AXuCLz43tlQiZ75yakI6b4ky6DEueoxl_WvfF_iAbBZKvBTtF4Ar5_e8hX2-0ZtpUZ4VhgHPksjn42yaSMpQ0jd2NNi-QIxZofFfumuC2XUWa5hFjZlmaj4vrCeuhVaxVedxgAkIkms0qgZLZpMQ6c6mSVqQZ_KYbeQuEm2vAraB9ovsNE_QKB8WTj82Y7bIfQ_n3qnQXlwv7fSnS_TIxqIrGW7CUwnRqoBC6_yTTjzs",
  P003: "https://lh3.googleusercontent.com/aida-public/AB6AXuATEbf3r0-LS15KjRaMc0X0bl3JbWw5I4sKUoVIgOcldzlXkOakRrJ9xkzz9w8oHo0wQpwGIPIRyIkmlimL6e0r7xA93mSKTHZQOPsg5ai9buRxguSNfxwfmUg27UmPB2nZc22VOFnIqhZ7Vq8YYRpGdNjXtkUpA1_d5hVT4Ejqhjnz8nf7XJqZizoQ6xEHHYrnSxhhqS9FtsrWg53h5uQiYb5ohyQDgZKsV8n2hWk",
  P004: "https://lh3.googleusercontent.com/aida-public/AB6AXuDV8Phrb0kEVwjE6CB3f5Dv-A6qdXHmVX9wY90XYG5GL_fhwuw48kPAM3WZHGSPOHnxz8RFq9m3paftH9c9IyOOsFu3frvO4zTrOVCX43s5XAhWo4YAcTfYKxa24dPcdULI_1psm0OLyGFeAAG99Q_H4zAaXIJhDXQgGCIByyl7PniZdoB9tbWRKWuT553jW3U4GLW7LJ1NDB0DKSsB94RFnnpHoZtZa46CiCHw2Cs",
  agronomist: "https://lh3.googleusercontent.com/aida-public/AB6AXuAuMoZQJdtNQ36kGIUBj5tpGP8IyUkZWVBAeJaGCw9V1YWjKPVnwX1U10fgkNGdFTf8hqcnqx-0gFRCSE9wraq1Jq3TTShxLba9AYVVhYTwxn18-KhUASUSUsA2OK5HFBXGBDdqc9y9CX3jLytmjdTeDlBh_QTh4OZv4VNBuxLa5VZ5IXLcJ8Hr7dVGOrpE83ddAcjYwUEbQgj_W1FKIOpOJU_WuEnaR6_lqcyDd7g",
  leafMacro: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCyatpZgsT_Esh-CBvnaXK10cJxcg18WIdS-KPDC1v4BCaTmQYJUR4AtP1sdNePY6MtBSu9ef0m_YzOFBIwCtR2FqBJM7ggf0AWnzS1sH4e4ZOA9O-ka2EZjgSMW_oo058FMid-yZrw66YZw4s6PtIdzsEd3ee5eOaaBCNhKllbS1FfWOO5OL_1_zGioYxYlql6w2iwFC6mZ5j1lh7zpI5t5KewiIsb_ff4sGiKaw"
};

function makeFallbackSvgDataUri(title, accent = "#10B981") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220"><rect width="400" height="220" fill="#EDF4FF"/><circle cx="200" cy="95" r="52" fill="#0D1B2A" opacity="0.08"/><path d="M200 50v90" stroke="#0D1B2A" stroke-width="6" stroke-linecap="round"/><ellipse cx="165" cy="92" rx="32" ry="16" fill="${accent}" opacity="0.85"/><ellipse cx="235" cy="84" rx="32" ry="16" fill="${accent}" opacity="0.65"/><text x="200" y="185" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="700" fill="#001D32">${title}</text></svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const SYMPTOMS = {
  G9: {
    code: "G9",
    part: "Buah",
    branchLabel: "Cabang 1 • Pemeriksaan Buah",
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
    branchLabel: "Cabang 1 • Pemeriksaan Buah",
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
    branchLabel: "Cabang 1 • Pemeriksaan Buah",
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
    branchLabel: "Cabang 2 • Pemeriksaan Bercak Daun",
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
    branchLabel: "Cabang 2 • Pemeriksaan Bercak Daun",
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
    branchLabel: "Cabang 2 • Pemeriksaan Bercak Daun",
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
    branchLabel: "Cabang 3 • Pemeriksaan Daun Menguning",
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
    branchLabel: "Cabang 3 • Pemeriksaan Daun Menguning",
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
    branchLabel: "Cabang 3 • Pemeriksaan Daun Menguning",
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
    branchLabel: "Cabang 4 • Pemeriksaan Layu Fusarium",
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
    branchLabel: "Cabang 4 • Pemeriksaan Layu Fusarium",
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
    branchLabel: "Cabang 4 • Pemeriksaan Layu Fusarium",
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
    branchLabel: "Cabang 5 • Pemeriksaan Layu Ralstonia",
    question: "Apakah warna daun tetap hijau tetapi tanaman tampak layu?",
    helper: "Ciri pembeda Ralstonia (P005): tanaman layu mendadak meski daun tetap hijau.",
    short: "Warna daun tetap hijau tetapi tanaman layu.",
    refImage: makeFallbackSvgDataUri("P005 • Layu Bakteri Ralstonia", "#0284C7"),
    refCaption: "Ilustrasi Pembeda (P005 Layu Bakteri Ralstonia)",
    yesNext: "G25",
    noNext: "FALLBACK:NONE"
  },
  G25: {
    code: "G25",
    part: "Daun",
    branchLabel: "Cabang 5 • Pemeriksaan Layu Ralstonia",
    question: "Apakah gejala layu tampak pada daun-daun yang terletak di bagian bawah?",
    helper: "Amati kelayuan pada lapisan daun bagian bawah tanaman.",
    short: "Gejala layu tampak pada daun-daun yang terletak di bagian bawah.",
    refImage: makeFallbackSvgDataUri("P005 • Layu Daun Bagian Bawah", "#0284C7"),
    refCaption: "Ilustrasi Pembeda (P005 Layu Bakteri Ralstonia)",
    yesNext: "G26",
    noNext: "FALLBACK:R5"
  },
  G26: {
    code: "G26",
    part: "Batang & Akar",
    branchLabel: "Cabang 5 • Pemeriksaan Layu Ralstonia",
    question: "Apakah jaringan vaskuler (pembuluh) batang bagian bawah dan akar menjadi kecokelatan?",
    helper: "Sayat tipis pangkal batang bawah untuk melihat warna jaringan pembuluh.",
    short: "Jaringan vaskuler batang bagian bawah dan akar menjadi kecokelatan.",
    refImage: makeFallbackSvgDataUri("P005 • Vaskuler Batang Kecokelatan", "#EF4444"),
    refCaption: "Ilustrasi Jaringan Vaskuler (P005 Ralstonia)",
    yesNext: "RESULT:P005",
    noNext: "FALLBACK:R5"
  }
};

const RULES = [
  { id: "R1", premises: ["G9", "G10", "G11"], diseaseId: "P001", label: "Busuk buah antraknosa" },
  { id: "R2", premises: ["G13", "G14", "G15"], diseaseId: "P002", label: "Bercak daun Cercospora" },
  { id: "R3", premises: ["G21", "G22", "G23"], diseaseId: "P003", label: "Layu Fusarium" },
  { id: "R4", premises: ["G1", "G2", "G3"], diseaseId: "P004", label: "Virus kuning" },
  { id: "R5", premises: ["G24", "G25", "G26"], diseaseId: "P005", label: "Layu bakteri Ralstonia" }
];

const DISEASES = {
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
    image: makeFallbackSvgDataUri("P005 • Layu Bakteri Ralstonia", "#0284C7"),
    advice: [
      "Cabut tanaman sakit beserta akarnya secara hati-hati.",
      "Lakukan sanitasi alat pertanian dan kebersihan kebun.",
      "Gunakan benih sehat serta perbaiki drainase lahan.",
      "Konfirmasikan gejala pembuluh batang dengan petugas pertanian."
    ]
  }
};

const TEST_SCENARIOS = [
  { id: "TC-01", label: "TC-01 • Antraknosa (R1)", steps: [{ code: "G9", ans: true }, { code: "G10", ans: true }, { code: "G11", ans: true }] },
  { id: "TC-02", label: "TC-02 • Cercospora (R2)", steps: [{ code: "G9", ans: false }, { code: "G13", ans: true }, { code: "G14", ans: true }, { code: "G15", ans: true }] },
  { id: "TC-03", label: "TC-03 • Virus Kuning (R4)", steps: [{ code: "G9", ans: false }, { code: "G13", ans: false }, { code: "G1", ans: true }, { code: "G2", ans: true }, { code: "G3", ans: true }] },
  { id: "TC-04", label: "TC-04 • Layu Fusarium (R3)", steps: [{ code: "G9", ans: false }, { code: "G13", ans: false }, { code: "G1", ans: false }, { code: "G21", ans: true }, { code: "G22", ans: true }, { code: "G23", ans: true }] },
  { id: "TC-05", label: "TC-05 • Layu Ralstonia (R5)", steps: [{ code: "G9", ans: false }, { code: "G13", ans: false }, { code: "G1", ans: false }, { code: "G21", ans: false }, { code: "G24", ans: true }, { code: "G25", ans: true }, { code: "G26", ans: true }] },
  { id: "TC-06", label: "TC-06 • Fakta Belum Lengkap", steps: [{ code: "G9", ans: true }, { code: "G10", ans: true }, { code: "G11", ans: false }] },
  { id: "TC-07", label: "TC-07 • Semua Tidak", steps: [{ code: "G9", ans: false }, { code: "G13", ans: false }, { code: "G1", ans: false }, { code: "G21", ans: false }, { code: "G24", ans: false }] }
];

const STORAGE_KEY = "pakarcabai_history_v1";

function getInitialHistory() {
  return [
    {
      id: "SIM-001",
      timestamp: "Simulasi R1 • Contoh Laporan 4.7.1",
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
      timestamp: "Simulasi R2 • Contoh Kasus Daun",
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
      timestamp: "Simulasi Parsial • Contoh Laporan 4.7.2",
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
  route: "beranda", // beranda | konsultasi | daftar-penyakit | riwayat | tentang-metode
  consultPhase: "question", // question | result | fallback
  currentCode: "G9",
  consultHistory: [],
  resultDiseaseId: null,
  activeTestLabel: "Manual",
  diseaseFilter: "Semua",
  diseaseSearch: "",
  openAdviceId: null,
  historyFilter: "all", // all | identified | incomplete
  historySearch: "",
  selectedHistoryId: null,
  activeMethodStep: 1
};

function navigateTo(route) {
  appState.route = route;
  const mobileNav = document.getElementById("mobile-nav");
  if (mobileNav) mobileNav.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderApp();
}

function startNewConsultation() {
  appState.route = "konsultasi";
  appState.consultPhase = "question";
  appState.currentCode = "G9";
  appState.consultHistory = [];
  appState.resultDiseaseId = null;
  appState.activeTestLabel = "Manual";
  renderApp();
}

function recordSessionToHistory(status, diseaseId) {
  const list = loadHistory();
  const factsYes = appState.consultHistory.filter(x => x.ans).map(x => x.code);
  const newItem = {
    id: "SES-" + String(Date.now()).slice(-5),
    timestamp: formatNowIndonesian(),
    status,
    diseaseId: diseaseId || null,
    ruleId: diseaseId ? DISEASES[diseaseId].ruleId : null,
    factsYes,
    answers: [...appState.consultHistory]
  };
  list.unshift(newItem);
  saveHistory(list);
  appState.selectedHistoryId = newItem.id;
}

function answerQuestion(ans) {
  const sym = SYMPTOMS[appState.currentCode];
  appState.consultHistory.push({ code: appState.currentCode, ans });
  const target = ans ? sym.yesNext : sym.noNext;

  if (target.startsWith("RESULT:")) {
    const disId = target.split(":")[1];
    appState.consultPhase = "result";
    appState.resultDiseaseId = disId;
    recordSessionToHistory("identified", disId);
  } else if (target.startsWith("FALLBACK:")) {
    appState.consultPhase = "fallback";
    appState.resultDiseaseId = null;
    recordSessionToHistory("incomplete", null);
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
// RENDER HALAMAN 1: BERANDA
// ============================================================================
function renderBeranda() {
  const historyList = loadHistory();
  const latest = historyList[0];
  const latestDisease = latest && latest.diseaseId ? DISEASES[latest.diseaseId] : null;

  return `
    <section class="relative w-full overflow-hidden py-10 lg:py-16">
      <div class="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-secondary-fixed/40 blur-3xl"></div>
      <div class="pointer-events-none absolute top-1/2 -left-24 w-80 h-80 rounded-full bg-tertiary-fixed/25 blur-3xl"></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div class="lg:col-span-7 flex flex-col items-start gap-5">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-white shadow-sm border border-outline-variant/30">
              <span class="w-2 h-2 rounded-full bg-status-healthy"></span>
              <span class="font-mono text-xs font-semibold text-secondary uppercase">Sistem Pakar Berbasis Aturan • Forward Chaining</span>
            </div>
            <h1 class="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-text-display tracking-tight leading-tight max-w-2xl">
              Deteksi Awal Penyakit Tanaman Cabai
            </h1>
            <p class="text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
              Sistem pakar berbasis <strong class="text-primary">Forward Chaining</strong> (data-driven) yang memandu pengguna menjawab pertanyaan gejala pada buah, daun, batang, dan akar untuk menghasilkan dugaan awal penyakit secara transparan.
            </p>
            <div class="flex flex-wrap items-center gap-3 pt-1">
              <button type="button" onclick="startNewConsultation()" class="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary-container text-on-primary font-semibold text-sm shadow-md hover:bg-sky-vibrant transition-all">
                <span class="material-symbols-outlined text-[20px]">clinical_notes</span>
                <span>Mulai Konsultasi</span>
              </button>
              <button type="button" onclick="navigateTo('daftar-penyakit')" class="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-surface-white text-primary font-semibold text-sm shadow-sm border border-outline-variant/40 hover:bg-surface-container-low transition-all">
                <span class="material-symbols-outlined text-[20px] text-secondary">menu_book</span>
                <span>Lihat Daftar Penyakit</span>
              </button>
            </div>
            <div class="flex flex-wrap items-center gap-5 pt-2 text-xs font-semibold text-on-surface-variant">
              <span class="inline-flex items-center gap-1.5"><span class="material-symbols-outlined text-[16px] text-status-healthy">check_circle</span> Penalaran Berbasis Fakta</span>
              <span class="inline-flex items-center gap-1.5"><span class="material-symbols-outlined text-[16px] text-secondary">account_tree</span> Pohon Keputusan Terstruktur</span>
              <span class="inline-flex items-center gap-1.5"><span class="material-symbols-outlined text-[16px] text-status-healthy">rule</span> Jejak Aturan Transparan</span>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="bg-surface-white rounded-2xl p-5 shadow-[0_8px_28px_rgba(0,21,42,0.07)] border border-outline-variant/30 space-y-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                  <div class="w-9 h-9 rounded-lg bg-surface-container-low flex items-center justify-center text-secondary">
                    <span class="material-symbols-outlined text-[20px]">hub</span>
                  </div>
                  <div>
                    <div class="font-bold text-sm text-primary">Status Mesin Inferensi</div>
                    <div class="text-xs text-text-muted">Forward Chaining Engine</div>
                  </div>
                </div>
                <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-mono text-[11px] font-bold">SIAP UJI</span>
              </div>

              <div class="relative rounded-xl overflow-hidden h-40 bg-surface-container-low">
                <img src="${IMAGES.heroChili}" onerror="this.src='${makeFallbackSvgDataUri("PakarCabai • Tanaman Cabai")}'" alt="Tanaman cabai merah sehat" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-gradient-to-t from-navy-header/80 via-transparent to-transparent flex items-end justify-between p-3.5 text-white">
                  <span class="text-xs font-semibold">Basis Pengetahuan Simulasi</span>
                  <span class="font-mono text-xs text-tertiary-fixed font-bold">5 Rule Aktif</span>
                </div>
              </div>

              <div class="grid grid-cols-3 gap-2.5">
                <div class="bg-surface-subtle rounded-xl p-3">
                  <div class="text-xl font-extrabold text-primary">5</div>
                  <div class="text-xs font-semibold text-on-surface">Penyakit</div>
                  <div class="font-mono text-[11px] text-secondary">P001–P005</div>
                </div>
                <div class="bg-surface-subtle rounded-xl p-3">
                  <div class="text-xl font-extrabold text-primary">15</div>
                  <div class="text-xs font-semibold text-on-surface">Gejala</div>
                  <div class="font-mono text-[11px] text-secondary">G1–G26</div>
                </div>
                <div class="bg-surface-subtle rounded-xl p-3">
                  <div class="text-xl font-extrabold text-primary">5</div>
                  <div class="text-xs font-semibold text-on-surface">Aturan</div>
                  <div class="font-mono text-[11px] text-secondary">R1–R5</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-6">
      <div>
        <div class="font-mono text-xs font-bold text-secondary uppercase tracking-wider">Akses Cepat Fitur</div>
        <h2 class="text-2xl font-bold text-text-display mt-1">Mulai Langkah Diagnosa Anda</h2>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button type="button" onclick="startNewConsultation()" class="text-left bg-surface-white rounded-2xl p-5 border border-outline-variant/30 shadow-sm hover:shadow-md hover:border-secondary/50 transition-all flex flex-col gap-3">
          <div class="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <span class="material-symbols-outlined">fact_check</span>
          </div>
          <div>
            <h3 class="font-bold text-base text-primary">Tanya-Jawab Gejala</h3>
            <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">Jawab pertanyaan gejala (Ya/Tidak) satu per satu mengikuti pohon keputusan.</p>
          </div>
          <span class="mt-auto font-mono text-xs font-semibold text-secondary">Mulai Wizard</span>
        </button>

        <button type="button" onclick="navigateTo('daftar-penyakit')" class="text-left bg-surface-white rounded-2xl p-5 border border-outline-variant/30 shadow-sm hover:shadow-md hover:border-secondary/50 transition-all flex flex-col gap-3">
          <div class="w-10 h-10 rounded-xl bg-surface-container-low text-secondary flex items-center justify-center">
            <span class="material-symbols-outlined">menu_book</span>
          </div>
          <div>
            <h3 class="font-bold text-base text-primary">Daftar Penyakit (P001–P005)</h3>
            <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">Pelajari agen penyebab, 15 indikator gejala, dan saran penanganan awal.</p>
          </div>
          <span class="mt-auto font-mono text-xs font-semibold text-secondary">5 Katalog</span>
        </button>

        <button type="button" onclick="navigateTo('riwayat')" class="text-left bg-surface-white rounded-2xl p-5 border border-outline-variant/30 shadow-sm hover:shadow-md hover:border-secondary/50 transition-all flex flex-col gap-3">
          <div class="w-10 h-10 rounded-xl bg-surface-subtle text-primary flex items-center justify-center">
            <span class="material-symbols-outlined">history</span>
          </div>
          <div>
            <h3 class="font-bold text-base text-primary">Riwayat Konsultasi</h3>
            <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">Tinjau hasil simulasi dan sesi konsultasi sebelumnya beserta jejak fakta.</p>
          </div>
          <span class="mt-auto font-mono text-xs font-semibold text-secondary">${historyList.length} Sesi Tersimpan</span>
        </button>

        <button type="button" onclick="navigateTo('tentang-metode')" class="text-left bg-surface-white rounded-2xl p-5 border border-outline-variant/30 shadow-sm hover:shadow-md hover:border-secondary/50 transition-all flex flex-col gap-3">
          <div class="w-10 h-10 rounded-xl bg-sky-50 text-sky-vibrant flex items-center justify-center">
            <span class="material-symbols-outlined">schema</span>
          </div>
          <div>
            <h3 class="font-bold text-base text-primary">Knowledge &amp; Metode</h3>
            <p class="text-xs text-on-surface-variant mt-1 leading-relaxed">Lihat sumber pengetahuan (2022–2025), aturan produksi, dan alur Forward Chaining.</p>
          </div>
          <span class="mt-auto font-mono text-xs font-semibold text-secondary">Pelajari Metode</span>
        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2">
        <div class="lg:col-span-7 bg-surface-white rounded-2xl p-5 border border-outline-variant/30 shadow-sm flex flex-col justify-between gap-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2 font-bold text-primary text-sm">
              <span class="material-symbols-outlined text-secondary text-[20px]">assignment</span>
              <span>Ringkasan Sesi Terakhir</span>
            </div>
            <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${latestDisease ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}">
              ${latestDisease ? `Teridentifikasi • ${latestDisease.code}` : "Belum Memenuhi Rule"}
            </span>
          </div>

          ${latestDisease ? `
            <div class="flex flex-col sm:flex-row gap-4 bg-surface-subtle/70 rounded-xl p-4 items-start sm:items-center">
              <img src="${latestDisease.image}" onerror="this.src='${makeFallbackSvgDataUri(latestDisease.name)}'" alt="${latestDisease.name}" class="w-24 h-20 rounded-lg object-cover shrink-0 bg-surface-white" />
              <div class="space-y-1">
                <div class="font-mono text-xs text-text-muted">${latest.ruleId} • ${latest.timestamp}</div>
                <div class="font-bold text-base text-primary">${latestDisease.name} (${latestDisease.agent})</div>
                <p class="text-xs text-on-surface-variant">Fakta terpenuhi: ${latest.factsYes.map(c => c).join(", ")}.</p>
              </div>
            </div>
          ` : `
            <div class="bg-amber-50/70 border border-amber-200 rounded-xl p-4 text-xs text-amber-900">
              Sesi terakhir (${latest ? latest.timestamp : "-"}) belum memenuhi aturan diagnosis. Fakta Ya: ${(latest && latest.factsYes.length) ? latest.factsYes.join(", ") : "kosong"}.
            </div>
          `}

          <div class="flex items-center justify-between">
            <div class="flex flex-wrap gap-1.5">
              ${(latest ? latest.factsYes : []).map(c => `<span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-mono text-xs font-semibold">${c}</span>`).join("")}
            </div>
            <button type="button" onclick="navigateTo('riwayat')" class="text-xs font-bold text-secondary hover:underline">Lihat Detail di Riwayat</button>
          </div>
        </div>

        <div class="lg:col-span-5 bg-amber-50/80 rounded-2xl p-5 border border-amber-200/80 space-y-3">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center">
              <span class="material-symbols-outlined text-[18px]">info</span>
            </div>
            <div>
              <div class="font-mono text-[11px] font-bold text-amber-800 uppercase">Batasan Sistem</div>
              <div class="font-bold text-sm text-primary">Peringatan &amp; Disclaimer</div>
            </div>
          </div>
          <p class="text-xs text-on-surface-variant leading-relaxed">
            <strong>PakarCabai</strong> adalah rancangan alat bantu konsultasi awal berbasis aturan simulasi (5 penyakit dan 15 indikator gejala). Sistem ini belum diuji terhadap sampel lapangan atau divalidasi langsung oleh pakar.
          </p>
          <div class="bg-surface-white/90 rounded-xl p-3 text-xs text-on-surface flex items-start gap-2 border border-amber-200/60">
            <span class="material-symbols-outlined text-secondary text-[18px] shrink-0">verified_user</span>
            <span>Selalu konfirmasikan kondisi tanaman dan tindakan pengendalian dengan petugas pertanian (PPL) setempat.</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// RENDER HALAMAN 2: KONSULTASI (WIZARD + HASIL SCR-03A & SCR-03B)
// ============================================================================
function getCurrentWorkingMemory() {
  return appState.consultHistory.filter(x => x.ans).map(x => x.code);
}

function getCurrentAnswerMap() {
  const m = {};
  for (const item of appState.consultHistory) m[item.code] = item.ans;
  return m;
}

function renderRulesStatusBox() {
  const ansMap = getCurrentAnswerMap();
  return RULES.map(r => {
    const allYes = r.premises.every(p => ansMap[p] === true);
    const anyNo = r.premises.some(p => ansMap[p] === false);
    const someYes = r.premises.some(p => ansMap[p] === true);

    let badge = `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-surface-subtle text-text-muted">Menunggu</span>`;
    let rowBg = "";
    if (allYes) {
      badge = `<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-600 text-white">Terpenuhi</span>`;
      rowBg = "bg-emerald-50/80";
    } else if (anyNo) {
      badge = `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-red-50 text-red-700">Gugur</span>`;
    } else if (someYes) {
      badge = `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800">Sedang Dicek</span>`;
    }

    return `
      <div class="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-outline-variant/30 ${rowBg} text-xs">
        <div>
          <span class="font-mono font-bold text-primary">${r.id}</span>
          <span class="font-mono text-on-surface-variant ml-1.5">${r.premises.join(" AND ")}</span>
        </div>
        ${badge}
      </div>
    `;
  }).join("");
}

function renderKonsultasi() {
  const isResult = appState.consultPhase === "result" || appState.consultPhase === "fallback";
  const sym = SYMPTOMS[appState.currentCode];
  const wm = getCurrentWorkingMemory();
  const stepNum = appState.consultHistory.length + 1;
  const pct = isResult ? 100 : Math.min(92, Math.round((stepNum / 7) * 100));

  // Left Reference Visual Context
  let leftImage = sym ? sym.refImage : IMAGES.heroChili;
  let leftCaption = sym ? sym.refCaption : "Referensi Tanaman Cabai";
  if (appState.consultPhase === "result" && appState.resultDiseaseId) {
    const dis = DISEASES[appState.resultDiseaseId];
    leftImage = dis.image;
    leftCaption = `${dis.code} • ${dis.name}`;
  }

  let rightMainCard = "";
  if (appState.consultPhase === "question") {
    rightMainCard = `
      <div class="bg-surface-white rounded-2xl p-6 shadow-sm border border-outline-variant/40 space-y-5">
        <div class="flex items-center justify-between gap-3">
          <span class="text-xs font-bold text-secondary">${sym.branchLabel}</span>
          <span class="px-2.5 py-1 rounded-full bg-surface-container-low text-primary font-mono text-xs font-bold">${sym.code} • Langkah ke-${stepNum}</span>
        </div>

        <div class="w-full h-2 bg-surface-subtle rounded-full overflow-hidden">
          <div class="h-full bg-secondary rounded-full transition-all duration-300" style="width:${pct}%"></div>
        </div>

        <div class="space-y-3">
          <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-subtle text-primary text-xs font-bold uppercase tracking-wide">
            <span class="material-symbols-outlined text-[15px] text-secondary">visibility</span>
            Bagian Diamati: ${sym.part}
          </div>
          <h2 class="text-xl sm:text-2xl font-bold text-text-display leading-snug">${sym.question}</h2>
          <div class="bg-surface-container-low/70 border-l-4 border-secondary rounded-r-xl p-3.5 text-xs text-on-surface-variant flex items-start gap-2.5">
            <span class="material-symbols-outlined text-secondary text-[18px] shrink-0">info</span>
            <div><strong class="text-primary">Panduan Pengamatan:</strong> ${sym.helper}</div>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button type="button" onclick="answerQuestion(true)" class="py-3.5 px-4 rounded-xl bg-primary-container text-on-primary font-bold text-sm shadow-sm hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2">
            <span class="material-symbols-outlined text-[20px]">check_circle</span>
            <span>YA, Sesuai Gejala</span>
          </button>
          <button type="button" onclick="answerQuestion(false)" class="py-3.5 px-4 rounded-xl bg-surface-subtle text-primary border border-outline-variant/60 font-bold text-sm hover:bg-red-50 hover:text-red-700 hover:border-red-300 transition-colors flex items-center justify-center gap-2">
            <span class="material-symbols-outlined text-[20px]">cancel</span>
            <span>TIDAK</span>
          </button>
        </div>

        <div class="flex items-center justify-between pt-3 border-t border-outline-variant/30 text-xs">
          <button type="button" onclick="goBackQuestion()" class="inline-flex items-center gap-1 font-semibold text-on-surface-variant hover:text-primary">
            <span class="material-symbols-outlined text-[16px]">arrow_back</span> Kembali
          </button>
          <button type="button" onclick="startNewConsultation()" class="inline-flex items-center gap-1 font-semibold text-on-surface-variant hover:text-primary">
            <span class="material-symbols-outlined text-[16px]">refresh</span> Reset Konsultasi
          </button>
        </div>
      </div>
    `;
  } else if (appState.consultPhase === "result") {
    const dis = DISEASES[appState.resultDiseaseId];
    rightMainCard = `
      <div class="bg-surface-white rounded-2xl p-6 shadow-sm border-2 border-emerald-500/40 space-y-5">
        <div class="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-col gap-1">
          <span class="font-mono text-[11px] font-bold text-emerald-800 uppercase tracking-wider">SCR-03A • Hasil Dugaan Diagnosis Awal</span>
          <h2 class="text-2xl font-extrabold text-primary">${dis.code} • ${dis.name}</h2>
          <p class="text-xs text-on-surface-variant">Agen penyebab (rujukan): <em>${dis.agent}</em></p>
        </div>

        <div class="space-y-2">
          <h3 class="text-sm font-bold text-primary">Gejala Pendukung yang Cocok (Working Memory)</h3>
          <ul class="space-y-1.5">
            ${wm.map(code => `
              <li class="flex items-start gap-2.5 text-xs bg-surface-subtle/70 rounded-lg p-2.5 border border-outline-variant/30">
                <span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono font-bold shrink-0">${code}: YA</span>
                <span class="text-on-surface">${SYMPTOMS[code].short}</span>
              </li>
            `).join("")}
          </ul>
        </div>

        <div class="space-y-1.5">
          <h3 class="text-sm font-bold text-primary">Aturan Forward Chaining yang Aktif</h3>
          <div class="bg-navy-header text-tertiary-fixed font-mono text-xs px-3.5 py-2.5 rounded-xl">${dis.ruleText}</div>
        </div>

        <div class="space-y-2">
          <h3 class="text-sm font-bold text-primary">Saran Penanganan Awal</h3>
          <ol class="list-decimal pl-5 space-y-1 text-xs text-on-surface-variant">
            ${dis.advice.map(a => `<li>${a}</li>`).join("")}
          </ol>
        </div>

        <div class="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900">
          <strong>Batasan:</strong> Hasil merupakan dugaan awal dari aturan simulasi dan perlu dikonfirmasi kepada petugas pertanian apabila gejala tidak khas atau kondisi memburuk.
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button type="button" onclick="goBackQuestion()" class="py-3 px-4 rounded-xl bg-surface-subtle text-primary font-bold text-xs hover:bg-surface-container transition-colors">Ubah Jawaban Terakhir</button>
          <button type="button" onclick="startNewConsultation()" class="py-3 px-4 rounded-xl bg-primary-container text-on-primary font-bold text-xs hover:bg-sky-vibrant transition-colors">Konsultasi Ulang</button>
        </div>
      </div>
    `;
  } else {
    rightMainCard = `
      <div class="bg-surface-white rounded-2xl p-6 shadow-sm border-2 border-amber-400/60 space-y-5">
        <div class="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-1">
          <span class="font-mono text-[11px] font-bold text-amber-800 uppercase tracking-wider">SCR-03B • Diagnosis Belum Dapat Ditentukan</span>
          <h2 class="text-xl font-extrabold text-amber-950">Gejala Belum Memenuhi Aturan Diagnosis</h2>
          <p class="text-xs text-amber-900">Sistem tidak memaksakan kesimpulan karena tidak ada aturan (R1–R5) yang seluruh premisnya bernilai Ya.</p>
        </div>

        <div class="space-y-2">
          <h3 class="text-sm font-bold text-primary">Riwayat Jawaban Sesi Ini</h3>
          <ul class="space-y-1.5">
            ${appState.consultHistory.map(item => `
              <li class="flex items-start gap-2.5 text-xs bg-surface-subtle/70 rounded-lg p-2.5 border border-outline-variant/30">
                <span class="px-2 py-0.5 rounded font-mono font-bold shrink-0 ${item.ans ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"}">${item.code}: ${item.ans ? "YA" : "TIDAK"}</span>
                <span class="text-on-surface">${SYMPTOMS[item.code].short}</span>
              </li>
            `).join("")}
          </ul>
        </div>

        <div class="bg-surface-container-low rounded-xl p-3.5 text-xs text-on-surface-variant">
          <strong class="text-primary">Saran Langkah Lanjutan:</strong> Lanjutkan pemeriksaan fisik pada buah, daun, batang, serta akar, atau konsultasikan kondisi tanaman dengan petugas pertanian (PPL).
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button type="button" onclick="goBackQuestion()" class="py-3 px-4 rounded-xl bg-surface-subtle text-primary font-bold text-xs hover:bg-surface-container transition-colors">Ubah Jawaban Terakhir</button>
          <button type="button" onclick="startNewConsultation()" class="py-3 px-4 rounded-xl bg-primary-container text-on-primary font-bold text-xs hover:bg-sky-vibrant transition-colors">Ulangi Konsultasi</button>
        </div>
      </div>
    `;
  }

  return `
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
      <!-- Stepper 2 Tahap Konsultasi -->
      <div class="bg-surface-white rounded-2xl p-4 border border-outline-variant/30 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div class="flex items-center gap-4 sm:gap-8">
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${!isResult ? "bg-primary text-white" : "bg-emerald-100 text-emerald-800"}">
              ${!isResult ? "1" : "Ya"}
            </div>
            <div>
              <div class="font-mono text-[10px] font-bold text-secondary uppercase">Tahap 1</div>
              <div class="text-xs sm:text-sm font-bold text-primary">Tanya-Jawab Gejala</div>
            </div>
          </div>
          <div class="h-0.5 w-8 sm:w-16 ${isResult ? "bg-emerald-500" : "bg-outline-variant/40"}"></div>
          <div class="flex items-center gap-2.5">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${isResult ? "bg-primary text-white" : "bg-surface-subtle text-text-muted"}">2</div>
            <div>
              <div class="font-mono text-[10px] font-bold ${isResult ? "text-secondary" : "text-text-muted"} uppercase">Tahap 2</div>
              <div class="text-xs sm:text-sm font-bold ${isResult ? "text-primary" : "text-text-muted"}">Hasil Diagnosis</div>
            </div>
          </div>
        </div>
        <span class="px-3 py-1 rounded-full bg-surface-subtle font-mono text-xs font-semibold text-primary">Skenario: ${appState.activeTestLabel}</span>
      </div>

      <!-- Quick Demo Scenario Selector -->
      <div class="bg-surface-white rounded-2xl p-4 border border-outline-variant/30 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span class="text-xs font-bold text-primary">Simulasi Cepat Skenario Uji (TC-01 s.d. TC-07):</span>
          <span class="text-[11px] text-text-muted">Klik tombol di bawah untuk menguji langsung tiap rule atau kasus fakta belum lengkap</span>
        </div>
        <div class="flex flex-wrap gap-2">
          ${TEST_SCENARIOS.map(tc => `
            <button type="button" onclick="runScenario('${tc.id}')" class="px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${appState.activeTestLabel === tc.id ? "bg-secondary-fixed text-on-secondary-fixed border-secondary/40" : "bg-surface-subtle text-on-surface-variant border-outline-variant/40 hover:bg-surface-container-low hover:text-primary"}">
              ${tc.label}
            </button>
          `).join("")}
        </div>
      </div>

      <!-- Main 2-Column Consultation Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <!-- Left Column: Referensi Visual Pengamatan & Catatan Pembeda -->
        <div class="lg:col-span-5 space-y-5">
          <div class="bg-surface-white rounded-2xl p-5 border border-outline-variant/30 shadow-sm space-y-4">
            <div class="flex items-center justify-between">
              <span class="font-bold text-sm text-primary flex items-center gap-2">
                <span class="material-symbols-outlined text-secondary text-[18px]">image_search</span>
                Referensi Visual Pengamatan
              </span>
              <span class="font-mono text-[10px] px-2 py-0.5 rounded bg-surface-subtle text-text-muted">PANDUAN LAPANGAN</span>
            </div>
            <div class="rounded-xl overflow-hidden bg-surface-subtle border border-outline-variant/30 h-52">
              <img src="${leftImage}" onerror="this.src='${makeFallbackSvgDataUri(leftCaption)}'" alt="${leftCaption}" class="w-full h-full object-cover" />
            </div>
            <p class="text-xs text-on-surface-variant">
              <strong class="text-primary">${leftCaption}.</strong> Gunakan gambar ini sebagai pembanding visual saat mengamati tanaman cabai (sistem memproses jawaban Ya/Tidak, bukan pemindaian kamera otomatis).
            </p>
          </div>

          <div class="bg-surface-white rounded-2xl p-5 border border-outline-variant/30 shadow-sm space-y-3">
            <div class="flex items-center gap-2 font-bold text-sm text-primary">
              <span class="material-symbols-outlined text-amber-600 text-[18px]">compare_arrows</span>
              <span>Catatan Pembeda Penyakit Layu</span>
            </div>
            <p class="text-xs text-on-surface-variant leading-relaxed">
              Berdasarkan rujukan Supriatin et al. (2022), keluaran <strong>Layu Fusarium (P003)</strong> dan <strong>Layu Bakteri Ralstonia (P005)</strong> perlu dibedakan secara cermat:
            </p>
            <ul class="text-xs text-on-surface-variant space-y-1.5 list-disc pl-4">
              <li><strong class="text-primary">P003 (Fusarium):</strong> Daun bawah layu disertai anak tulang daun menguning (G21) dan ada hifa putih kapas (G23).</li>
              <li><strong class="text-primary">P005 (Ralstonia):</strong> Daun tetap hijau saat tanaman layu (G24) dan vaskuler batang bawah kecokelatan (G26).</li>
            </ul>
          </div>
        </div>

        <!-- Right Column: Wizard Pertanyaan / Hasil + Working Memory -->
        <div class="lg:col-span-7 space-y-5">
          ${rightMainCard}

          <div class="bg-surface-white rounded-2xl p-5 border border-outline-variant/30 shadow-sm space-y-3">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 font-bold text-sm text-primary">
                <span class="material-symbols-outlined text-secondary text-[18px]">memory</span>
                <span>Working Memory &amp; Evaluasi Aturan (Live)</span>
              </div>
              <span class="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-surface-container-low text-primary">
                F = { ${wm.join(", ")} }
              </span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              ${renderRulesStatusBox()}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// RENDER HALAMAN 3: DAFTAR PENYAKIT (P001–P005 SESUAI LAPORAN)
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
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
      <div class="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div class="space-y-2">
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-low text-secondary font-mono text-xs font-bold uppercase">Basis Pengetahuan Agronomi</span>
          <h1 class="text-3xl font-extrabold text-text-display">Katalog Penyakit Tanaman Cabai</h1>
          <p class="text-sm text-on-surface-variant max-w-2xl">Referensi 5 klasifikasi penyakit (Alindi et al., 2023) lengkap dengan 15 indikator gejala terpilih (Nazelliana et al., 2025) dan aturan produksi Forward Chaining.</p>
        </div>
        <div class="flex gap-3 bg-surface-white rounded-2xl p-3.5 border border-outline-variant/30 shadow-sm shrink-0">
          <div class="px-3">
            <div class="font-mono text-[10px] font-bold text-text-muted uppercase">Total Penyakit</div>
            <div class="text-xl font-extrabold text-primary">05</div>
          </div>
          <div class="w-px bg-outline-variant/40"></div>
          <div class="px-3">
            <div class="font-mono text-[10px] font-bold text-text-muted uppercase">Indikator Gejala</div>
            <div class="text-xl font-extrabold text-secondary">15 Gejala</div>
          </div>
        </div>
      </div>

      <!-- Search & Filter Bar -->
      <div class="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <div class="relative flex-1 max-w-md">
          <span class="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted text-[20px]">search</span>
          <input id="disease-search-input" type="text" value="${appState.diseaseSearch}" placeholder="Cari nama penyakit, kode P001–P005, atau gejala..." class="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface-white border border-outline-variant/50 text-sm focus:outline-none focus:border-secondary" />
        </div>
        <div class="flex flex-wrap gap-2">
          ${categories.map(cat => `
            <button type="button" onclick="appState.diseaseFilter='${cat}'; renderApp();" class="px-3.5 py-2 rounded-full text-xs font-bold transition-colors ${appState.diseaseFilter === cat ? "bg-primary text-white" : "bg-surface-white text-on-surface-variant border border-outline-variant/40 hover:bg-surface-container-low"}">${cat}</button>
          `).join("")}
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        ${filtered.map(d => {
          const isOpen = appState.openAdviceId === d.code;
          return `
            <article class="bg-surface-white rounded-2xl border border-outline-variant/40 shadow-sm overflow-hidden flex flex-col">
              <div class="relative h-44 bg-surface-subtle">
                <img src="${d.image}" onerror="this.src='${makeFallbackSvgDataUri(d.code + " • " + d.name)}'" alt="${d.name}" class="w-full h-full object-cover" />
                <div class="absolute inset-0 bg-gradient-to-t from-navy-header/85 via-transparent to-transparent flex flex-col justify-between p-3.5">
                  <div class="flex items-center gap-2">
                    <span class="px-2.5 py-0.5 rounded-full bg-navy-header/90 text-white font-mono text-[11px] font-bold">${d.code}</span>
                    <span class="px-2.5 py-0.5 rounded-full bg-surface-white/95 text-primary text-[11px] font-bold">${d.category}</span>
                  </div>
                  <div class="font-mono text-[11px] text-white/95 font-semibold">Rule ${d.ruleId}: ${d.symptoms.join(" • ")}</div>
                </div>
              </div>
              <div class="p-5 flex-1 flex flex-col gap-3">
                <div>
                  <h2 class="text-lg font-bold text-primary">${d.name}</h2>
                  <p class="text-xs text-text-muted italic">${d.agent}</p>
                </div>
                <div class="space-y-1.5">
                  ${d.symptoms.map(code => `
                    <div class="bg-surface-subtle/80 rounded-lg px-2.5 py-1.5 text-xs text-on-surface">
                      <span class="font-mono font-bold text-secondary">${code}:</span> ${SYMPTOMS[code].short}
                    </div>
                  `).join("")}
                </div>
                <div class="mt-auto pt-2 border-t border-outline-variant/30">
                  <button type="button" onclick="appState.openAdviceId = (appState.openAdviceId === '${d.code}' ? null : '${d.code}'); renderApp();" class="w-full flex items-center justify-between py-2 px-3 rounded-xl bg-surface-container-low/70 text-primary text-xs font-bold hover:bg-surface-container transition-colors">
                    <span>Saran Penanganan Awal</span>
                    <span class="material-symbols-outlined text-[18px]">${isOpen ? "expand_less" : "expand_more"}</span>
                  </button>
                  ${isOpen ? `
                    <ol class="mt-2.5 pl-4 list-decimal space-y-1 text-xs text-on-surface-variant">
                      ${d.advice.map(a => `<li>${a}</li>`).join("")}
                    </ol>
                  ` : ""}
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>

      <!-- Panel Perbandingan Kritis P003 vs P005 -->
      <div class="bg-navy-header text-white rounded-2xl p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div class="font-mono text-xs text-tertiary-fixed uppercase font-bold">Panduan Diagnostik Lapangan</div>
            <h2 class="text-xl font-bold mt-0.5">Panel Perbandingan Kritis: Layu Fusarium (P003) vs Layu Bakteri Ralstonia (P005)</h2>
          </div>
          <span class="px-3 py-1 rounded-full bg-white/10 text-xs font-semibold">Sering Tertukar di Lapangan</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="bg-surface-white text-on-surface rounded-xl p-4 space-y-2.5">
            <div class="flex items-center justify-between">
              <span class="font-bold text-primary">P003 • Layu Fusarium</span>
              <span class="text-xs italic text-text-muted">Fusarium oxysporum</span>
            </div>
            <div class="bg-surface-subtle rounded-lg p-2.5 text-xs"><strong>G21:</strong> Tanaman layu mulai dari daun bagian bawah dan anak tulang daun menguning.</div>
            <div class="bg-surface-subtle rounded-lg p-2.5 text-xs"><strong>G22 &amp; G23:</strong> Jaringan akar/batang cokelat dan luka infeksi tertutup hifa putih seperti kapas.</div>
          </div>
          <div class="bg-surface-white text-on-surface rounded-xl p-4 space-y-2.5">
            <div class="flex items-center justify-between">
              <span class="font-bold text-primary">P005 • Layu Bakteri Ralstonia</span>
              <span class="text-xs italic text-text-muted">Ralstonia solanacearum</span>
            </div>
            <div class="bg-surface-subtle rounded-lg p-2.5 text-xs"><strong>G24:</strong> Warna daun tetap hijau tetapi tanaman layu.</div>
            <div class="bg-surface-subtle rounded-lg p-2.5 text-xs"><strong>G25 &amp; G26:</strong> Layu pada daun bagian bawah serta jaringan vaskuler batang bawah &amp; akar kecokelatan.</div>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// RENDER HALAMAN 4: RIWAYAT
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
    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div class="font-mono text-xs font-bold text-secondary uppercase">Arsip Konsultasi</div>
          <h1 class="text-3xl font-extrabold text-text-display mt-1">Riwayat Simulasi &amp; Konsultasi</h1>
          <p class="text-sm text-on-surface-variant mt-1">Tinjau hasil sesi Forward Chaining yang tersimpan di peramban beserta fakta pendukungnya.</p>
        </div>
        <div class="flex flex-wrap gap-2.5 no-print">
          <button type="button" onclick="localStorage.removeItem('${STORAGE_KEY}'); appState.selectedHistoryId=null; renderApp();" class="px-4 py-2.5 rounded-xl bg-surface-white border border-red-200 text-red-700 text-xs font-bold hover:bg-red-50 transition-colors">Reset ke Data Contoh</button>
          <button type="button" onclick="startNewConsultation()" class="px-4 py-2.5 rounded-xl bg-secondary text-white text-xs font-bold hover:bg-sky-vibrant transition-colors">+ Mulai Konsultasi Baru</button>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="bg-surface-white rounded-2xl p-4 border border-outline-variant/30 shadow-sm">
          <div class="text-xs text-text-muted font-semibold">Total Sesi Tersimpan</div>
          <div class="text-2xl font-extrabold text-primary mt-1">${list.length}</div>
        </div>
        <div class="bg-surface-white rounded-2xl p-4 border border-outline-variant/30 shadow-sm">
          <div class="text-xs text-text-muted font-semibold">Rule Terpenuhi (Simulasi)</div>
          <div class="text-2xl font-extrabold text-emerald-700 mt-1">${identifiedCount}</div>
        </div>
        <div class="bg-surface-white rounded-2xl p-4 border border-outline-variant/30 shadow-sm">
          <div class="text-xs text-text-muted font-semibold">Fakta Belum Lengkap</div>
          <div class="text-2xl font-extrabold text-amber-600 mt-1">${incompleteCount}</div>
        </div>
      </div>

      <div class="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between no-print">
        <div class="flex flex-wrap gap-2">
          <button type="button" onclick="appState.historyFilter='all'; renderApp();" class="px-3.5 py-2 rounded-full text-xs font-bold ${appState.historyFilter === "all" ? "bg-primary text-white" : "bg-surface-white border border-outline-variant/40 text-on-surface-variant"}">Semua Status</button>
          <button type="button" onclick="appState.historyFilter='identified'; renderApp();" class="px-3.5 py-2 rounded-full text-xs font-bold ${appState.historyFilter === "identified" ? "bg-primary text-white" : "bg-surface-white border border-outline-variant/40 text-on-surface-variant"}">Rule Terpenuhi</button>
          <button type="button" onclick="appState.historyFilter='incomplete'; renderApp();" class="px-3.5 py-2 rounded-full text-xs font-bold ${appState.historyFilter === "incomplete" ? "bg-primary text-white" : "bg-surface-white border border-outline-variant/40 text-on-surface-variant"}">Belum Lengkap</button>
        </div>
        <input id="history-search-input" type="text" value="${appState.historySearch}" placeholder="Cari kode penyakit atau gejala..." class="px-3.5 py-2 rounded-xl bg-surface-white border border-outline-variant/50 text-xs w-full md:w-72" />
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div class="lg:col-span-7 space-y-3">
          ${filtered.length === 0 ? `
            <div class="bg-surface-white rounded-2xl p-6 text-center text-sm text-text-muted border border-outline-variant/30">Tidak ada riwayat yang cocok dengan filter.</div>
          ` : filtered.map(item => {
            const dis = item.diseaseId ? DISEASES[item.diseaseId] : null;
            const imgSrc = dis ? dis.image : makeFallbackSvgDataUri("Fakta Belum Lengkap", "#F59E0B");
            const isSel = selected && selected.id === item.id;
            return `
              <div class="bg-surface-white rounded-2xl p-4 border-2 transition-all ${isSel ? "border-secondary shadow-md" : "border-outline-variant/30"} flex flex-col sm:flex-row gap-4 items-start">
                <img src="${imgSrc}" onerror="this.src='${makeFallbackSvgDataUri(dis ? dis.name : "Parsial")}'" alt="${dis ? dis.name : "Belum lengkap"}" class="w-full sm:w-28 h-24 rounded-xl object-cover shrink-0 bg-surface-subtle" />
                <div class="flex-1 w-full space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-[11px] text-text-muted font-mono">${item.timestamp}</span>
                    <div class="flex gap-1.5">
                      <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${dis ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800"}">${dis ? dis.code : "PARSIAL"}</span>
                      <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-surface-subtle text-primary">${item.ruleId ? "Aturan: " + item.ruleId : "Belum Terpenuhi"}</span>
                    </div>
                  </div>
                  <div class="font-bold text-primary">${dis ? `${dis.code} • ${dis.name}` : "Gejala belum memenuhi aturan diagnosis"}</div>
                  <div class="flex flex-wrap gap-1.5">
                    ${item.answers.map(a => `<span class="px-2 py-0.5 rounded bg-surface-subtle font-mono text-[11px] font-semibold ${a.ans ? "text-emerald-800" : "text-red-700"}">${a.code}:${a.ans ? "Ya" : "Tidak"}</span>`).join("")}
                  </div>
                  <div class="flex items-center justify-between pt-1 no-print">
                    <button type="button" onclick="appState.selectedHistoryId='${item.id}'; renderApp();" class="px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-bold">Lihat Detail</button>
                    <button type="button" onclick="const next=loadHistory().filter(x=>x.id!=='${item.id}'); saveHistory(next); renderApp();" class="text-xs font-semibold text-red-600 hover:underline">Hapus</button>
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <div class="lg:col-span-5">
          ${selected ? `
            <div class="bg-surface-white rounded-2xl border border-outline-variant/40 shadow-sm overflow-hidden">
              <div class="${selDis ? "bg-primary-container" : "bg-amber-600"} text-white px-5 py-3.5 flex items-center justify-between">
                <span class="font-bold text-sm">${selDis ? "Ringkasan Hasil Konsultasi" : "Hasil Fakta Belum Lengkap"}</span>
                <span class="font-mono text-xs opacity-90">${selected.id}</span>
              </div>
              <div class="p-5 space-y-4">
                <div class="flex gap-3.5 items-center">
                  <img src="${selDis ? selDis.image : makeFallbackSvgDataUri("Parsial", "#F59E0B")}" onerror="this.src='${makeFallbackSvgDataUri("PakarCabai")}'" alt="Preview hasil" class="w-16 h-16 rounded-xl object-cover bg-surface-subtle shrink-0" />
                  <div>
                    <div class="font-mono text-[11px] text-text-muted">${selected.timestamp}</div>
                    <div class="font-bold text-base text-primary">${selDis ? `${selDis.code} • ${selDis.name}` : "Diagnosis Belum Dapat Ditentukan"}</div>
                    ${selDis ? `<div class="text-xs italic text-text-muted">${selDis.agent}</div>` : ""}
                  </div>
                </div>

                <div class="bg-surface-subtle rounded-xl p-3.5 space-y-2">
                  <div class="font-mono text-[11px] font-bold text-primary uppercase">Bukti Inferensi</div>
                  <div class="font-mono text-xs bg-surface-white px-2.5 py-1.5 rounded border border-outline-variant/30 text-primary">
                    ${selDis ? selDis.ruleText : `Working Memory F = { ${selected.factsYes.join(", ") || "kosong"} }`}
                  </div>
                  <ul class="space-y-1 text-xs">
                    ${selected.answers.map(a => `<li><strong class="font-mono">${a.code} (${a.ans ? "Ya" : "Tidak"}):</strong> ${SYMPTOMS[a.code].short}</li>`).join("")}
                  </ul>
                </div>

                ${selDis ? `
                  <div class="space-y-1.5">
                    <div class="font-bold text-xs text-primary">Saran Penanganan Awal</div>
                    <ol class="list-decimal pl-4 space-y-1 text-xs text-on-surface-variant">
                      ${selDis.advice.map(a => `<li>${a}</li>`).join("")}
                    </ol>
                  </div>
                ` : `
                  <p class="text-xs text-on-surface-variant">Lanjutkan pemeriksaan fisik tanaman cabai atau konsultasikan kondisi lapangan dengan petugas pertanian.</p>
                `}

                <div class="bg-amber-50 border border-amber-200 rounded-xl p-3 text-[11px] text-amber-900">
                  <strong>Disclaimer:</strong> Hasil merupakan dugaan awal dari aturan simulasi dan memerlukan konfirmasi petugas pertanian.
                </div>

                <button type="button" onclick="window.print()" class="w-full py-2.5 rounded-xl bg-surface-subtle text-primary font-bold text-xs hover:bg-surface-container transition-colors no-print">Cetak / Simpan PDF</button>
              </div>
            </div>
          ` : ""}
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// RENDER HALAMAN 5: TENTANG & METODE
// ============================================================================
function renderTentangMetode() {
  const steps = [
    { num: 1, title: "Inisialisasi Working Memory", short: "Mempersiapkan himpunan fakta F = {} saat sesi dimulai.", code: "INIT: F = {}", detail: "Pada awal sesi konsultasi, himpunan fakta F diinisialisasi kosong. Sistem tidak membuat asumsi penyakit sebelum gejala dikonfirmasi." },
    { num: 2, title: "Pencatatan Fakta Ya/Tidak", short: "Jawaban YA memasukkan kode gejala ke dalam Working Memory F.", code: "IF Jawab == YA THEN F = F U {G_i}", detail: "Setiap pertanyaan gejala yang dijawab YA menambahkan kode gejala ke Working Memory F, sedangkan jawaban TIDAK mengarahkan cabang pohon keputusan." },
    { num: 3, title: "Pencocokan Premis Aturan", short: "Inference Engine memeriksa kecocokan fakta terhadap aturan R1–R5.", code: "MATCH: Premis(R_k) subset F", detail: "Karena seluruh aturan memakai operator logika AND, seluruh premis gejala pada suatu rule harus bernilai Ya agar rule aktif." },
    { num: 4, title: "Kesimpulan atau Fakta Belum Lengkap", short: "Menampilkan dugaan penyakit (P001–P005) atau pesan pemeriksaan lanjut.", code: "RETURN P_k OR 'Belum Memenuhi Rule'", detail: "Jika ada satu rule terpenuhi, sistem menampilkan dugaan penyakit beserta alasan dan saran awal; jika tidak, sistem menolak memaksakan diagnosis." }
  ];
  const activeStep = steps.find(s => s.num === appState.activeMethodStep) || steps[0];

  return `
    <section class="bg-navy-header text-white py-12">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div class="lg:col-span-7 space-y-4">
          <span class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 font-mono text-xs font-bold text-tertiary-fixed">METODOLOGI &amp; KNOWLEDGE RESOURCE</span>
          <h1 class="text-3xl sm:text-4xl font-extrabold leading-tight">Tentang PakarCabai &amp; Metode Forward Chaining</h1>
          <p class="text-sm text-white/80 leading-relaxed max-w-2xl">
            PakarCabai dibangun menggunakan pendekatan berbasis aturan dari studi literatur ilmiah tahun 2022–2025 (Supriatin et al., 2022; Alindi et al., 2023; Yasin et al., 2024; Nazelliana et al., 2025) dengan mesin inferensi Forward Chaining.
          </p>
          <div class="grid grid-cols-3 gap-3 max-w-md pt-2">
            <div class="bg-white/10 rounded-xl p-3"><div class="text-2xl font-extrabold text-tertiary-fixed">5</div><div class="text-xs text-white/80">Aturan Produksi</div></div>
            <div class="bg-white/10 rounded-xl p-3"><div class="text-2xl font-extrabold text-tertiary-fixed">15</div><div class="text-xs text-white/80">Gejala Terpilih</div></div>
            <div class="bg-white/10 rounded-xl p-3"><div class="text-2xl font-extrabold text-tertiary-fixed">5</div><div class="text-xs text-white/80">Klasifikasi Penyakit</div></div>
          </div>
        </div>
        <div class="lg:col-span-5">
          <img src="${IMAGES.agronomist}" onerror="this.src='${makeFallbackSvgDataUri("Knowledge Resource PakarCabai")}'" alt="Pengamatan tanaman cabai di lapangan" class="w-full h-60 object-cover rounded-2xl border border-white/15 shadow-lg" />
        </div>
      </div>
    </section>

    <section class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 space-y-8">
      <div class="space-y-4">
        <div>
          <div class="font-mono text-xs font-bold text-secondary uppercase">01 / Mesin Inferensi Data-Driven</div>
          <h2 class="text-2xl font-bold text-text-display mt-1">Cara Kerja Forward Chaining</h2>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${steps.map(s => `
            <button type="button" onclick="appState.activeMethodStep=${s.num}; renderApp();" class="text-left rounded-2xl p-5 border transition-all ${appState.activeMethodStep === s.num ? "bg-surface-container-low border-secondary shadow-sm" : "bg-surface-white border-outline-variant/40 hover:border-secondary/50"}">
              <div class="font-mono text-xs font-bold text-secondary mb-2">0${s.num}</div>
              <div class="font-bold text-sm text-primary mb-1">${s.title}</div>
              <p class="text-xs text-on-surface-variant">${s.short}</p>
            </button>
          `).join("")}
        </div>
        <div class="bg-navy-header text-white rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div class="font-bold text-sm text-tertiary-fixed">Langkah 0${activeStep.num}: ${activeStep.title}</div>
            <p class="text-xs text-white/85 mt-1">${activeStep.detail}</p>
          </div>
          <div class="font-mono text-xs bg-white/10 px-3.5 py-2 rounded-lg shrink-0">${activeStep.code}</div>
        </div>
      </div>

      <div class="space-y-3">
        <div>
          <div class="font-mono text-xs font-bold text-secondary uppercase">02 / Basis Pengetahuan</div>
          <h2 class="text-2xl font-bold text-text-display mt-1">Tabel Aturan Produksi (R1–R5)</h2>
        </div>
        <div class="bg-surface-white rounded-2xl border border-outline-variant/40 overflow-x-auto shadow-sm">
          <table class="w-full text-left text-xs">
            <thead class="bg-navy-header text-white">
              <tr>
                <th class="px-4 py-3">Rule</th>
                <th class="px-4 py-3">Premis Gejala (IF)</th>
                <th class="px-4 py-3">Kode</th>
                <th class="px-4 py-3">Kesimpulan (THEN)</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-outline-variant/30">
              ${RULES.map(r => `
                <tr>
                  <td class="px-4 py-3 font-mono font-bold text-primary">${r.id}</td>
                  <td class="px-4 py-3 font-mono text-secondary">${r.premises.join(" AND ")}</td>
                  <td class="px-4 py-3 font-mono font-bold text-primary">${r.diseaseId}</td>
                  <td class="px-4 py-3 font-semibold text-on-surface">${r.label}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="space-y-3">
        <div>
          <div class="font-mono text-xs font-bold text-secondary uppercase">03 / Sumber Pengetahuan</div>
          <h2 class="text-2xl font-bold text-text-display mt-1">Knowledge Resource (Literatur 2022–2025)</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div class="bg-surface-white rounded-xl p-4 border border-outline-variant/40"><strong>Supriatin et al. (2022)</strong>: Implementasi metode forward chaining untuk mendiagnosa hama dan penyakit tanaman cabai rawit (Seminar Nasional CORISINDO).</div>
          <div class="bg-surface-white rounded-xl p-4 border border-outline-variant/40"><strong>Alindi, Idmayanti, &amp; Lestari (2023)</strong>: Acuan 5 klasifikasi penyakit cabai (JITSI, Vol. 4 No. 2).</div>
          <div class="bg-surface-white rounded-xl p-4 border border-outline-variant/40"><strong>Yasin, Mujiyono, &amp; Rohman (2024)</strong>: Contoh penerapan aturan IF–THEN pada penyakit tanaman cabai (Multimatrix, Vol. 6 No. 1).</div>
          <div class="bg-surface-white rounded-xl p-4 border border-outline-variant/40"><strong>Nazelliana, Nurcahya, &amp; Purwanti (2025)</strong>: Acuan kode dan tabel keputusan 15 indikator gejala terpilih G1–G26 (JNKTI, Vol. 8 No. 6).</div>
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// MAIN RENDER & EVENT BINDINGS
// ============================================================================
function updateActiveNavStyles() {
  document.querySelectorAll("[data-nav]").forEach(btn => {
    const target = btn.getAttribute("data-nav");
    const isBrand = btn.querySelector("span.tracking-tight");
    if (isBrand) return;
    if (target === appState.route) {
      btn.classList.add("bg-secondary-fixed", "text-on-secondary-fixed", "font-bold");
      btn.classList.remove("text-on-surface-variant");
    } else {
      btn.classList.remove("bg-secondary-fixed", "text-on-secondary-fixed", "font-bold");
      btn.classList.add("text-on-surface-variant");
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

  updateActiveNavStyles();

  // Re-bind live search inputs cleanly without losing focus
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
