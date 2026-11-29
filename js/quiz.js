// =========================================
// PAKET SOAL TERARAH PER MODUL (TIDAK ACAK)
// =========================================
const MODULE_QUIZ_PACKAGES = {
  "html-css": {
    label: "🌐 Mod 1: HTML & CSS",
    title: "Modul 1: HTML5 Semantik & CSS3 Murni",
    questions: [
      {
        question:
          "Tag HTML5 manakah yang tepat untuk membungkus konten utama halaman?",
        options: ["<aside>", "<main>", "<header>", "<footer>"],
        correctIndex: 1,
        explanation: "<main> menandai konten utama yang unik pada halaman.",
      },
      {
        question:
          "Di mana variabel CSS global seperti --gold-main paling umum didefinisikan?",
        options: [":root", "@keyframes", "body::after", "input:focus"],
        correctIndex: 0,
        explanation:
          ":root mendefinisikan variabel CSS global agar bisa dipakai di seluruh stylesheet.",
      },
      {
        question:
          "Aturan CSS mana yang dipakai agar tata letak menyesuaikan ukuran layar?",
        options: ["@media", "@import", "@charset", "@supports"],
        correctIndex: 0,
        explanation:
          "@media query menyesuaikan layout grid, jarak, dan menu di berbagai lebar layar.",
      },
      {
        question:
          "Properti CSS mana yang membuat elemen tersusun dalam baris dan kolom terstruktur?",
        options: [
          "display: flex",
          "display: grid",
          "position: sticky",
          "overflow: hidden",
        ],
        correctIndex: 1,
        explanation:
          "display: grid mengatur tata letak dua dimensi (baris dan kolom) secara presisi.",
      },
      {
        question:
          "Tag semantik HTML5 manakah yang paling tepat untuk navigasi utama link halaman?",
        options: ["<nav>", "<section>", "<article>", "<small>"],
        correctIndex: 0,
        explanation: "<nav> khusus menandai blok tautan navigasi utama.",
      },
    ],
  },
  "js-dom": {
    label: "⚡ Mod 2: JS & Storage",
    title: "Modul 2: JavaScript DOM, Array & LocalStorage",
    questions: [
      {
        question:
          "Metode JavaScript mana yang menghapus spasi berlebih di awal dan akhir string?",
        options: ["slice()", "split()", "trim()", "join()"],
        correctIndex: 2,
        explanation:
          "trim() membersihkan spasi kosong di ujung kiri dan kanan teks input.",
      },
      {
        question:
          "Fungsi apa yang mengubah array atau object menjadi teks JSON sebelum disimpan ke localStorage?",
        options: [
          "JSON.parse()",
          "JSON.stringify()",
          "Array.from()",
          "Number()",
        ],
        correctIndex: 1,
        explanation:
          "localStorage menyimpan string, sehingga data diubah dulu dengan JSON.stringify().",
      },
      {
        question:
          "Event listener apa yang menangkap pengiriman form saat tombol submit ditekan?",
        options: ["click", "keydown", "submit", "change"],
        correctIndex: 2,
        explanation:
          "Event 'submit' pada <form> menangkap pengiriman formulir.",
      },
      {
        question: "Apa fungsi utama event.preventDefault() saat form disubmit?",
        options: [
          "Menghapus isi localStorage",
          "Mencegah reload halaman otomatis agar validasi/render ditangani JS",
          "Mengubah warna tombol submit",
          "Menutup tab browser",
        ],
        correctIndex: 1,
        explanation:
          "event.preventDefault() menahan reload bawaan browser saat submit.",
      },
      {
        question:
          "Penyimpanan browser manakah yang datanya tetap ada meski browser ditutup?",
        options: [
          "sessionStorage",
          "localStorage",
          "variabel let sementara",
          "console.log()",
        ],
        correctIndex: 1,
        explanation: "localStorage menyimpan data secara persisten di browser.",
      },
    ],
  },
  arab: {
    label: "🕌 Mod 3: Nahwu Arab",
    title: "Modul 3: Tata Bahasa Arab Dasar (Nahwu)",
    questions: [
      {
        question:
          "Dalam ilmu Nahwu, pembagian kata (kalimah) dalam bahasa Arab terdiri dari?",
        options: [
          "Ism, Fi'il, dan Harf",
          "Mubtada, Khabar, dan Fa'il",
          "Rafa', Nashab, dan Jazm",
          "Madhi, Mudhari', dan Amr",
        ],
        correctIndex: 0,
        explanation:
          "Kalimah dalam Nahwu terbagi menjadi Ism (kata benda/nama), Fi'il (kata kerja), dan Harf (huruf penghubung).",
      },
      {
        question:
          "Dalam jumlah ismiyyah, kata yang berada di awal kalimat nominal disebut?",
        options: ["Khabar", "Mubtada", "Na'at", "Zharaf"],
        correctIndex: 1,
        explanation:
          "Mubtada terletak di awal kalimat nominal dan dijelaskan oleh Khabar.",
      },
      {
        question:
          "Kata kerja yang menunjukkan waktu sekarang atau akan datang disebut?",
        options: ["Fi'il Madhi", "Fi'il Mudhari'", "Fi'il Amr", "Isim Isyarah"],
        correctIndex: 1,
        explanation:
          "Fi'il Mudhari' menunjukkan pekerjaan yang sedang atau akan berlangsung.",
      },
      {
        question:
          "Unsur dalam jumlah fi'liyyah yang melakukan perbuatan disebut?",
        options: ["Fa'il", "Mubtada", "Harf Jar", "Idhafah"],
        correctIndex: 0,
        explanation: "Fa'il adalah isim yang menjadi pelaku dari suatu fi'il.",
      },
      {
        question:
          "Huruf yang masuk ke depan Isim dan menjadikannya majrur disebut?",
        options: ["Harf Jar", "Fi'il Amr", "Mubtada Akhir", "Sifat"],
        correctIndex: 0,
        explanation:
          "Harf Jar (seperti min, ila, fi, 'ala) membuat isim setelahnya majrur.",
      },
    ],
  },
  "bahasa-arab-dasar": {
    label: "📖 Mod 4: Bahasa Arab",
    title: "Modul 4: Bahasa Arab Dasar, Kosakata & Percakapan",
    questions: [
      {
        question: "Apa arti kosakata bahasa Arab 'كِتَابٌ' (Kitābun)?",
        options: ["Buku", "Pena", "Papan tulis", "Meja"],
        correctIndex: 0,
        explanation: "'كِتَابٌ' (Kitābun) artinya buku.",
      },
      {
        question:
          "Kata 'مَدْرَسَةٌ' (Madrasatun) dalam kosakata sehari-hari berarti?",
        options: ["Perpustakaan", "Sekolah", "Asrama", "Kelas"],
        correctIndex: 1,
        explanation: "'مَدْرَسَةٌ' (Madrasatun) berarti sekolah.",
      },
      {
        question:
          "Ungkapan sapaan 'صَبَاحُ الْخَيْرِ' (Sabāhul Khair) paling tepat dijawab dengan?",
        options: [
          "صَبَاحُ النُّورِ (Sabāhun Nūr)",
          "مَسَاءُ الْخَيْرِ (Masā'ul Khair)",
          "شُكْرًا جَزِيلًا (Syukran Jazīlan)",
          "مَعَ السَّلَامَةِ (Ma'as Salāmah)",
        ],
        correctIndex: 0,
        explanation:
          "Balasan sapaan 'صَبَاحُ الْخَيْرِ' (selamat pagi) adalah 'صَبَاحُ النُّورِ'.",
      },
      {
        question: "Apa arti kalimat pendek 'هٰذَا كِتَابٌ' (Hādzā kitābun)?",
        options: [
          "Ini sebuah buku",
          "Itu sebuah pena",
          "Ini ruang kelas",
          "Saya membaca buku",
        ],
        correctIndex: 0,
        explanation: "'هٰذَا' berarti ini dan 'كِتَابٌ' berarti buku.",
      },
      {
        question:
          "Kosakata 'دَفْتَرٌ' (Daftarun) dan 'شُكْرًا' (Syukran) berturut-turut berarti?",
        options: [
          "Buku tulis & Terima kasih",
          "Pena & Maaf",
          "Meja & Permisi",
          "Kelas & Sampai jumpa",
        ],
        correctIndex: 0,
        explanation:
          "'دَفْتَرٌ' berarti buku tulis, sedangkan 'شُكْرًا' berarti terima kasih.",
      },
    ],
  },
  jaringan: {
    label: "🖧 Mod 5: Jaringan",
    title: "Modul 5: Jaringan Komputer & Router",
    questions: [
      {
        question:
          "Apa fungsi utama perangkat router pada jaringan lokal (LAN / WAN)?",
        options: [
          "Meneruskan paket data antar jaringan dan mengatur rute gateway",
          "Mencetak dokumen kertas",
          "Mengganti daya baterai laptop",
          "Menghapus cache browser",
        ],
        correctIndex: 0,
        explanation:
          "Router menghubungkan dan mengarahkan paket data antar jaringan.",
      },
      {
        question:
          "Mengapa pembagian bandwidth per pengguna penting di jaringan bersama?",
        options: [
          "Agar satu perangkat tidak menghabiskan seluruh kapasitas koneksi",
          "Agar kabel jaringan berubah warna",
          "Agar password Wi-Fi hilang",
          "Agar layar monitor makin terang",
        ],
        correctIndex: 0,
        explanation:
          "Pembagian bandwidth menjaga kestabilan koneksi bagi semua pengguna.",
      },
      {
        question: "Apa yang dimaksud dengan gateway pada konfigurasi jaringan?",
        options: [
          "Alamat IP pintu keluar menuju jaringan luar/internet",
          "Nama font pada halaman web",
          "Ukuran resolusi gambar",
          "Folder penyimpanan file HTML",
        ],
        correctIndex: 0,
        explanation:
          "Gateway adalah titik penghubung jaringan lokal ke jaringan lain.",
      },
      {
        question:
          "Saat mengonfigurasi alamat IP atau subnet, langkah paling aman adalah?",
        options: [
          "Memvalidasi format dan memastikan tidak bentrok",
          "Mengabaikan pesan error",
          "Menebak tanpa mengecek",
          "Mencabut kabel saat proses berlangsung",
        ],
        correctIndex: 0,
        explanation:
          "Validasi dan pengecekan konflik IP mencegah gangguan koneksi.",
      },
      {
        question: "Istilah 'latency' pada koneksi jaringan mengacu pada?",
        options: [
          "Waktu tunda pengiriman data dari sumber ke tujuan",
          "Kapasitas penyimpanan hard disk",
          "Jumlah tab yang terbuka",
          "Tingkat kecerahan layar",
        ],
        correctIndex: 0,
        explanation:
          "Latency mengukur jeda waktu respons paket data dalam jaringan.",
      },
    ],
  },
  presentasi: {
    label: "🎯 Mod 6: Presentasi",
    title: "Modul 6: Produktivitas & Presentasi Q&A",
    questions: [
      {
        question:
          "Mengapa target belajar di Study Tracker sebaiknya dipecah menjadi langkah kecil harian?",
        options: [
          "Agar lebih terukur, realistis, dan mudah dievaluasi",
          "Agar tidak perlu dicatat sama sekali",
          "Agar menumpuk di akhir waktu",
          "Agar menyulitkan tim",
        ],
        correctIndex: 0,
        explanation:
          "Target kecil harian memudahkan eksekusi dan pemantauan progres.",
      },
      {
        question:
          "Kalimat pembuka presentasi demo proyek yang jelas dan sopan adalah?",
        options: [
          "Today, I would like to walk you through our project.",
          "Guess what this is.",
          "No questions allowed.",
          "Just read it yourself.",
        ],
        correctIndex: 0,
        explanation:
          "Kalimat tersebut mengarahkan audiens dengan jelas dan profesional.",
      },
      {
        question:
          "Saat mendapat pertanyaan kurang jelas di sesi Q&A, respons terbaik adalah?",
        options: [
          "Meminta klarifikasi bagian yang dimaksud secara sopan lalu menjawab inti",
          "Mengalihkan topik tanpa menjawab",
          "Marah kepada penanya",
          "Menutup presentasi tiba-tiba",
        ],
        correctIndex: 0,
        explanation:
          "Klarifikasi yang sopan menunjukkan kesiapan dan ketelitian saat presentasi.",
      },
      {
        question:
          "Mengapa validasi form penting sebelum data diproses atau disimpan?",
        options: [
          "Mencegah input kosong atau format tidak sesuai merusak logika aplikasi",
          "Membuat halaman berkedip terus",
          "Menghapus semua data pengguna",
          "Mengganti bahasa browser",
        ],
        correctIndex: 0,
        explanation: "Validasi form menjaga kualitas dan keamanan data input.",
      },
      {
        question:
          "Apa arti kata 'consistent' dalam kebiasaan belajar sehari-hari?",
        options: [
          "Dilakukan secara rutin dan teratur dari waktu ke waktu",
          "Dilakukan hanya sekali lalu berhenti",
          "Selalu menunda tanpa jadwal",
          "Menghapus catatan tiap menit",
        ],
        correctIndex: 0,
        explanation: "'Consistent' berarti konsisten dan berkelanjutan.",
      },
    ],
  },
};

// =========================================
// STATE & DOM KUIS
// =========================================
const BEST_SCORE_PREFIX = "eduspace_best_score_mod_";
const QUIZ_HISTORY_KEY = "eduspace_quiz_history_v1";
const TRACKER_STORAGE_KEY = "eduspace_study_tasks_v1";
const SELECTED_MODULE_KEY = "eduspace_selected_quiz_module";
const MAX_HISTORY_ITEMS = 6;

let activeModuleKey = "html-css";
let currentQuestionIndex = 0;
let score = 0;
let isAnswered = false;
let checkTimerId = null;

const moduleButtons = document.querySelectorAll(".quiz-topic-btn");
const activeBadgeEl = document.getElementById("quiz-active-badge");
const heroDescEl = document.getElementById("quiz-hero-desc");
const questionCounterEl = document.getElementById("question-counter");
const bestScoreBadgeEl = document.getElementById("best-score-badge");
const progressFillEl = document.getElementById("progress-fill");
const quizAreaEl = document.getElementById("quiz-area");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const checkingLoaderEl = document.getElementById("checking-loader");
const quizFeedbackEl = document.getElementById("quiz-feedback");
const nextBtnEl = document.getElementById("next-btn");
const resultAreaEl = document.getElementById("result-area");
const finalScoreEl = document.getElementById("final-score");
const scoreDetailEl = document.getElementById("score-detail");
const evaluationMessageEl = document.getElementById("evaluation-message");
const restartBtnEl = document.getElementById("restart-btn");

const historyListEl = document.getElementById("quiz-history-list");
const clearHistoryBtnEl = document.getElementById("clear-history-btn");
const smartTrackerBtnEl = document.getElementById("smart-tracker-btn");

function getCurrentPackage() {
  switch (activeModuleKey) {
    case "js-dom":
      return MODULE_QUIZ_PACKAGES["js-dom"];
    case "arab":
      return MODULE_QUIZ_PACKAGES.arab;
    case "bahasa-arab-dasar":
      return MODULE_QUIZ_PACKAGES["bahasa-arab-dasar"];
    case "jaringan":
      return MODULE_QUIZ_PACKAGES.jaringan;
    case "presentasi":
      return MODULE_QUIZ_PACKAGES.presentasi;
    default:
      return MODULE_QUIZ_PACKAGES["html-css"];
  }
}

function getCurrentQuestions() {
  return getCurrentPackage().questions;
}

function syncModuleHeaderAndTabs() {
  const pkg = getCurrentPackage();

  if (activeBadgeEl) {
    activeBadgeEl.textContent = "✦ Paket Soal Siap Uji • " + pkg.title + " ✦";
  }

  if (heroDescEl) {
    heroDescEl.textContent =
      "Soal tersusun berurutan sesuai " +
      pkg.title +
      " (tidak acak). Jawab satu per satu lalu lihat skor serta evaluasimu.";
  }

  for (let i = 0; i < moduleButtons.length; i++) {
    const btnMod = moduleButtons[i].getAttribute("data-module");
    if (btnMod === activeModuleKey) {
      moduleButtons[i].classList.add("active");
    } else {
      moduleButtons[i].classList.remove("active");
    }
  }
}

function getBestScore(modKey) {
  try {
    const raw = localStorage.getItem(BEST_SCORE_PREFIX + modKey);
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  } catch (err) {
    return 0;
  }
}

function saveBestScore(modKey, newScore) {
  const prevBest = getBestScore(modKey);
  const bestToSave = newScore > prevBest ? newScore : prevBest;
  try {
    localStorage.setItem(BEST_SCORE_PREFIX + modKey, String(bestToSave));
  } catch (err) {
    // Abaikan jika penyimpanan diblokir
  }
  updateBestScoreBadge();
}

function updateBestScoreBadge() {
  if (!bestScoreBadgeEl) {
    return;
  }
  bestScoreBadgeEl.textContent =
    "Skor Terbaik: " + getBestScore(activeModuleKey);
}

function formatCurrentTimeShort() {
  const now = new Date();
  const jam = String(now.getHours()).padStart(2, "0");
  const menit = String(now.getMinutes()).padStart(2, "0");
  return jam + ":" + menit;
}

function readQuizHistory() {
  try {
    const raw = localStorage.getItem(QUIZ_HISTORY_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function saveQuizHistoryEntry(finalPoints) {
  const pkg = getCurrentPackage();
  const history = readQuizHistory();

  const newEntry = {
    moduleKey: activeModuleKey,
    topicLabel: pkg.label,
    score: finalPoints,
    correct: score,
    total: pkg.questions.length,
    time: formatCurrentTimeShort(),
  };

  history.unshift(newEntry);
  if (history.length > MAX_HISTORY_ITEMS) {
    history.length = MAX_HISTORY_ITEMS;
  }

  try {
    localStorage.setItem(QUIZ_HISTORY_KEY, JSON.stringify(history));
  } catch (err) {
    // Abaikan jika penyimpanan diblokir
  }
  renderQuizHistory();
}

function renderQuizHistory() {
  if (!historyListEl) {
    return;
  }

  const history = readQuizHistory();
  historyListEl.innerHTML = "";

  if (history.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.className = "quiz-history-empty";
    emptyMsg.id = "quiz-history-empty";
    emptyMsg.textContent =
      "Belum ada riwayat kuis. Selesaikan minimal 1 kuis untuk melihat hasilnya di sini.";
    historyListEl.appendChild(emptyMsg);
    return;
  }

  for (let i = 0; i < history.length; i++) {
    const entry = history[i];
    const row = document.createElement("div");
    row.className = "quiz-history-item";

    const leftBox = document.createElement("div");
    leftBox.className = "quiz-history-meta";

    const topicSpan = document.createElement("span");
    topicSpan.className = "history-topic-badge";
    topicSpan.textContent = entry.topicLabel || "Paket Modul";

    const detailSpan = document.createElement("span");
    detailSpan.className = "history-detail-text";
    detailSpan.textContent =
      "Benar " +
      entry.correct +
      " dari " +
      entry.total +
      " soal • Jam " +
      (entry.time || "--:--");

    leftBox.appendChild(topicSpan);
    leftBox.appendChild(detailSpan);

    const scoreSpan = document.createElement("span");
    scoreSpan.className = "history-score-pill";
    scoreSpan.textContent = "Skor " + entry.score;

    row.appendChild(leftBox);
    row.appendChild(scoreSpan);
    historyListEl.appendChild(row);
  }
}

function clearTimersAndAnim() {
  if (checkTimerId !== null) {
    clearTimeout(checkTimerId);
    checkTimerId = null;
  }
  if (checkingLoaderEl) {
    checkingLoaderEl.classList.add("hidden");
  }
  if (quizAreaEl) {
    quizAreaEl.classList.remove(
      "anim-correct",
      "anim-wrong",
      "slide-out",
      "slide-in",
    );
  }
}

function renderQuestion() {
  clearTimersAndAnim();
  syncModuleHeaderAndTabs();

  const questions = getCurrentQuestions();
  const currentQ = questions[currentQuestionIndex];
  isAnswered = false;

  if (questionCounterEl) {
    questionCounterEl.textContent =
      "Soal " + (currentQuestionIndex + 1) + " dari " + questions.length;
  }

  if (progressFillEl) {
    const percent = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressFillEl.style.width = percent + "%";
  }

  if (questionTextEl) {
    questionTextEl.textContent = currentQ.question;
  }

  if (quizFeedbackEl) {
    quizFeedbackEl.textContent = "";
    quizFeedbackEl.className = "feedback-text";
  }

  if (nextBtnEl) {
    nextBtnEl.disabled = true;
    nextBtnEl.textContent =
      currentQuestionIndex === questions.length - 1
        ? "Lihat Hasil Evaluasi"
        : "Soal Berikutnya";
  }

  if (optionsContainerEl) {
    optionsContainerEl.innerHTML = "";
    for (let i = 0; i < currentQ.options.length; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.textContent = currentQ.options[i];
      btn.addEventListener("click", function () {
        handleSelectOption(i, btn);
      });
      optionsContainerEl.appendChild(btn);
    }
  }
}

function handleSelectOption(selectedIndex, clickedBtn) {
  if (isAnswered) {
    return;
  }
  isAnswered = true;

  const questions = getCurrentQuestions();
  const currentQ = questions[currentQuestionIndex];
  const allOptionBtns = optionsContainerEl
    ? optionsContainerEl.querySelectorAll(".option-btn")
    : [];

  for (let i = 0; i < allOptionBtns.length; i++) {
    allOptionBtns[i].disabled = true;
  }

  if (clickedBtn) {
    clickedBtn.classList.add("selected");
  }

  if (checkingLoaderEl) {
    checkingLoaderEl.classList.remove("hidden");
  }

  checkTimerId = setTimeout(function () {
    if (checkingLoaderEl) {
      checkingLoaderEl.classList.add("hidden");
    }

    const isCorrect = selectedIndex === currentQ.correctIndex;
    if (isCorrect) {
      score = score + 1;
      if (clickedBtn) {
        clickedBtn.classList.add("correct");
      }
      if (quizFeedbackEl) {
        quizFeedbackEl.textContent = "Benar! " + currentQ.explanation;
        quizFeedbackEl.className = "feedback-text feedback-correct";
      }
      if (quizAreaEl) {
        quizAreaEl.classList.add("anim-correct");
      }
      if (
        window.EduQuizSound &&
        typeof window.EduQuizSound.playCorrect === "function"
      ) {
        window.EduQuizSound.playCorrect();
      }
    } else {
      if (clickedBtn) {
        clickedBtn.classList.add("wrong");
      }
      if (allOptionBtns[currentQ.correctIndex]) {
        allOptionBtns[currentQ.correctIndex].classList.add("correct");
      }
      if (quizFeedbackEl) {
        quizFeedbackEl.textContent = "Kurang tepat. " + currentQ.explanation;
        quizFeedbackEl.className = "feedback-text feedback-wrong";
      }
      if (quizAreaEl) {
        quizAreaEl.classList.add("anim-wrong");
      }
      if (
        window.EduQuizSound &&
        typeof window.EduQuizSound.playWrong === "function"
      ) {
        window.EduQuizSound.playWrong();
      }
    }

    if (nextBtnEl) {
      nextBtnEl.disabled = false;
    }
  }, 450);
}

function showResult() {
  clearTimersAndAnim();
  const questions = getCurrentQuestions();
  const finalPoints = Math.round((score / questions.length) * 100);

  if (quizAreaEl) {
    quizAreaEl.classList.add("hidden");
  }
  if (resultAreaEl) {
    resultAreaEl.classList.remove("hidden");
    resultAreaEl.classList.add("anim-pop");
  }

  if (finalScoreEl) {
    finalScoreEl.textContent = String(finalPoints);
  }
  if (scoreDetailEl) {
    scoreDetailEl.textContent =
      "Benar " + score + " dari " + questions.length + " soal";
  }

  if (evaluationMessageEl) {
    if (finalPoints >= 90) {
      evaluationMessageEl.textContent =
        "Mantap! Pemahamanmu pada paket soal modul ini sudah sangat kuat.";
    } else if (finalPoints >= 70) {
      evaluationMessageEl.textContent =
        "Bagus! Tinggal poles sedikit lagi supaya makin mantap.";
    } else {
      evaluationMessageEl.textContent =
        "Tetap semangat! Review ringkasan modul lalu coba lagi.";
    }
  }

  saveBestScore(activeModuleKey, finalPoints);
  saveQuizHistoryEntry(finalPoints);

  if (
    window.EduQuizSound &&
    typeof window.EduQuizSound.playComplete === "function"
  ) {
    window.EduQuizSound.playComplete();
  }
}

function resetQuizSession() {
  currentQuestionIndex = 0;
  score = 0;
  isAnswered = false;
  if (resultAreaEl) {
    resultAreaEl.classList.add("hidden");
  }
  if (quizAreaEl) {
    quizAreaEl.classList.remove("hidden");
  }
  updateBestScoreBadge();
  renderQuestion();
}

function applySelectedModuleFromIndex() {
  try {
    const raw = localStorage.getItem(SELECTED_MODULE_KEY);
    if (!raw) {
      return;
    }

    const parsed = JSON.parse(raw);
    localStorage.removeItem(SELECTED_MODULE_KEY);

    if (!parsed || typeof parsed !== "object") {
      return;
    }

    const candidateKey = String(parsed.moduleKey || "");
    if (MODULE_QUIZ_PACKAGES[candidateKey]) {
      activeModuleKey = candidateKey;
    } else {
      switch (parsed.topic) {
        case "arabic":
          activeModuleKey = "bahasa-arab-dasar";
          break;
        case "islam":
          activeModuleKey = "arab";
          break;
        case "english":
          activeModuleKey = "presentasi";
          break;
        default:
          activeModuleKey = "html-css";
          break;
      }
    }

    currentQuestionIndex = 0;
    score = 0;
    isAnswered = false;
  } catch (err) {
    localStorage.removeItem(SELECTED_MODULE_KEY);
  }
}

function buildSmartStudyTargetFromHistory() {
  const history = readQuizHistory();
  if (history.length === 0) {
    return "Selesaikan paket soal " + getCurrentPackage().title;
  }

  const latest = history[0];
  const labelText = latest.topicLabel || getCurrentPackage().label;
  const numericScore = Number(latest.score) || 0;

  if (numericScore < 70) {
    return (
      "Review " +
      labelText +
      " & ulangi soal (Skor sebelumnya: " +
      numericScore +
      ")"
    );
  }

  return (
    "Latihan lanjutan & catat poin penting " +
    labelText +
    " (Skor: " +
    numericScore +
    ")"
  );
}

function appendSmartTargetDirectlyToTracker(targetText) {
  let existingTasks = [];
  try {
    const raw = localStorage.getItem(TRACKER_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    existingTasks = Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    existingTasks = [];
  }

  const alreadyTopItem =
    existingTasks.length > 0 && existingTasks[0].text === targetText;

  if (!alreadyTopItem) {
    existingTasks.unshift({
      id: "quiz_" + Date.now(),
      text: targetText,
      completed: false,
    });
  }

  try {
    localStorage.setItem(TRACKER_STORAGE_KEY, JSON.stringify(existingTasks));
  } catch (err) {
    // Abaikan jika penyimpanan diblokir
  }
}

if (nextBtnEl) {
  nextBtnEl.addEventListener("click", function () {
    const questions = getCurrentQuestions();
    if (currentQuestionIndex < questions.length - 1) {
      currentQuestionIndex = currentQuestionIndex + 1;
      renderQuestion();
    } else {
      showResult();
    }
  });
}

if (restartBtnEl) {
  restartBtnEl.addEventListener("click", function () {
    resetQuizSession();
  });
}

for (let i = 0; i < moduleButtons.length; i++) {
  moduleButtons[i].addEventListener("click", function () {
    const chosenMod = moduleButtons[i].getAttribute("data-module");
    if (
      !chosenMod ||
      !MODULE_QUIZ_PACKAGES[chosenMod] ||
      chosenMod === activeModuleKey
    ) {
      return;
    }
    activeModuleKey = chosenMod;
    resetQuizSession();
  });
}

if (clearHistoryBtnEl) {
  clearHistoryBtnEl.addEventListener("click", function () {
    try {
      localStorage.removeItem(QUIZ_HISTORY_KEY);
    } catch (err) {
      // Abaikan jika penyimpanan diblokir
    }
    renderQuizHistory();
  });
}

if (smartTrackerBtnEl) {
  smartTrackerBtnEl.addEventListener("click", function (event) {
    event.preventDefault();
    const destinationUrl =
      smartTrackerBtnEl.getAttribute("href") || "tracker.html";
    const smartTask = buildSmartStudyTargetFromHistory();
    appendSmartTargetDirectlyToTracker(smartTask);
    window.location.href = destinationUrl;
  });
}

applySelectedModuleFromIndex();
updateBestScoreBadge();
renderQuizHistory();
renderQuestion();

// =========================================
// FLOATING PILL NAVBAR (LOGO ONLY ON SCROLL + CLICK TO EXPAND)
// =========================================
(function () {
  const SCROLL_THRESHOLD = 70;
  let isExpandedByClick = false;
  let ticking = false;

  function findTargetHeader() {
    return (
      document.querySelector("header.navbar") ||
      document.querySelector("header")
    );
  }

  function injectFloatingPillStyles() {
    if (document.getElementById("eduspace-floating-pill-style")) {
      return;
    }

    const styleEl = document.createElement("style");
    styleEl.id = "eduspace-floating-pill-style";
    styleEl.textContent = `
      .eduspace-pill-host {
        position: fixed;
        top: 16px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 950;
        width: min(1140px, calc(100% - 28px));
        border-radius: 22px;
        background: rgba(13, 18, 28, 0.76);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        border: 1px solid rgba(229, 184, 75, 0.28);
        box-shadow: 0 14px 34px rgba(0, 0, 0, 0.45);
        transition:
          width 0.36s cubic-bezier(0.22, 1, 0.36, 1),
          border-radius 0.36s cubic-bezier(0.22, 1, 0.36, 1),
          background 0.3s ease,
          border-color 0.3s ease,
          box-shadow 0.36s cubic-bezier(0.22, 1, 0.36, 1);
      }

      /* Mode Logo Saja saat di-scroll & belum diklik */
      .eduspace-pill-host.is-logo-pill {
        width: auto;
        max-width: calc(100vw - 24px);
        border-radius: 999px;
        background: rgba(15, 20, 32, 0.9);
        backdrop-filter: blur(22px) saturate(150%);
        -webkit-backdrop-filter: blur(22px) saturate(150%);
        border-color: rgba(229, 184, 75, 0.52);
        box-shadow:
          0 16px 38px rgba(0, 0, 0, 0.65),
          0 0 26px rgba(229, 184, 75, 0.22);
        cursor: pointer;
      }

      .eduspace-pill-host.is-logo-pill .nav-container {
        width: auto;
        min-height: 52px;
        padding: 6px 14px;
        gap: 0;
        justify-content: center;
      }

      .eduspace-pill-host.is-logo-pill .brand-text,
      .eduspace-pill-host.is-logo-pill .nav-menu,
      .eduspace-pill-host.is-logo-pill .hamburger {
        display: none !important;
      }

      .eduspace-pill-host.is-logo-pill .brand-mark {
        width: 30px;
        height: 30px;
        transition: transform 0.25s ease;
      }

      .eduspace-pill-host.is-logo-pill:hover .brand-mark {
        transform: scale(1.08);
      }

      /* Mode Mekar / Pill Menu saat logo pill diklik */
      .eduspace-pill-host.is-logo-pill.is-expanded {
        border-radius: 999px;
        cursor: default;
      }

      .eduspace-pill-host.is-logo-pill.is-expanded .nav-container {
        gap: 12px;
        padding: 6px 16px;
      }

      .eduspace-pill-host.is-logo-pill.is-expanded .nav-menu {
        display: flex !important;
        align-items: center;
        position: static;
        width: auto;
        background: transparent;
        border: none;
        padding: 0;
      }

      .eduspace-pill-host.is-logo-pill.is-expanded .nav-list {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 4px;
      }

      .eduspace-pill-host.is-logo-pill.is-expanded .nav-link {
        padding: 6px 12px;
        font-size: 0.84rem;
        border-radius: 999px;
        white-space: nowrap;
      }

      @media (max-width: 720px) {
        .eduspace-pill-host.is-logo-pill.is-expanded .nav-list {
          gap: 2px;
        }

        .eduspace-pill-host.is-logo-pill.is-expanded .nav-link {
          padding: 6px 9px;
          font-size: 0.78rem;
        }
      }
    `;
    document.head.appendChild(styleEl);
  }

  function syncPillState(headerEl) {
    const scrollY =
      window.scrollY ||
      window.pageYOffset ||
      document.documentElement.scrollTop ||
      0;

    if (scrollY > SCROLL_THRESHOLD) {
      headerEl.classList.add("is-logo-pill");
      if (isExpandedByClick) {
        headerEl.classList.add("is-expanded");
      } else {
        headerEl.classList.remove("is-expanded");
      }
    } else {
      isExpandedByClick = false;
      headerEl.classList.remove("is-logo-pill", "is-expanded");
    }

    ticking = false;
  }

  function initFloatingPill() {
    const headerEl = findTargetHeader();
    if (!headerEl) {
      return;
    }

    injectFloatingPillStyles();
    headerEl.classList.add("eduspace-pill-host");
    syncPillState(headerEl);

    headerEl.addEventListener("click", function (event) {
      if (!headerEl.classList.contains("is-logo-pill")) {
        return;
      }

      const clickedNavLink = event.target.closest("a.nav-link");
      if (clickedNavLink) {
        return;
      }

      event.preventDefault();
      isExpandedByClick = !isExpandedByClick;
      syncPillState(headerEl);
    });

    document.addEventListener("click", function (event) {
      if (!isExpandedByClick) {
        return;
      }
      if (!headerEl.contains(event.target)) {
        isExpandedByClick = false;
        syncPillState(headerEl);
      }
    });

    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(function () {
            syncPillState(headerEl);
          });
        }
      },
      { passive: true },
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFloatingPill);
  } else {
    initFloatingPill();
  }
})();

(function () {
  const bankSoal = {
    agama: [
      {
        pertanyaan: "Berapa jumlah rukun Islam?",
        pilihan: ["3", "4", "5", "6"],
        jawaban: 2,
      },
      {
        pertanyaan: "Salat wajib sehari semalam berjumlah berapa rakaat?",
        pilihan: ["15 rakaat", "17 rakaat", "19 rakaat", "20 rakaat"],
        jawaban: 1,
      },
      {
        pertanyaan: "Membasuh muka termasuk rukun dari ibadah apa?",
        pilihan: ["Puasa", "Wudhu", "Zakat", "Haji"],
        jawaban: 1,
      },
      {
        pertanyaan: "Sikap menghormati orang tua dan guru disebut?",
        pilihan: ["Adab", "Ghibah", "Riya", "Takabur"],
        jawaban: 0,
      },
    ],
    matematika: [
      {
        pertanyaan: "Hasil dari 12 + 8 × 2 adalah...",
        pilihan: ["24", "28", "40", "32"],
        jawaban: 1,
      },
      {
        pertanyaan: "Jika x + 7 = 15, maka nilai x adalah...",
        pilihan: ["6", "7", "8", "9"],
        jawaban: 2,
      },
      {
        pertanyaan: "Hasil dari 9² (9 pangkat 2) adalah...",
        pilihan: ["18", "27", "81", "92"],
        jawaban: 2,
      },
      {
        pertanyaan: "Angka berikutnya pada pola 2, 4, 8, 16, ... adalah...",
        pilihan: ["20", "24", "30", "32"],
        jawaban: 3,
      },
    ],
  };

  const DURASI_MS = 5000;
  let topikAktif = "agama";
  let indeksSoal = 0;
  let skor = 0;
  let sudahJawab = false;
  let waktuMulai = 0;
  let intervalTimer = null;

  const topicButtons = document.querySelectorAll(".quiz-topic-btn");
  const progressEl = document.getElementById("quiz-progress");
  const scoreEl = document.getElementById("quiz-score");
  const questionEl = document.getElementById("quiz-question");
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const nextBtn = document.getElementById("next-btn");
  const restartBtn = document.getElementById("restart-btn");
  const timerBarEl = document.getElementById("quiz-timer-bar");

  if (!questionEl || !optionsEl || !timerBarEl) {
    return;
  }

  function hentikanTimer() {
    if (intervalTimer !== null) {
      clearInterval(intervalTimer);
      intervalTimer = null;
    }
  }

  function warnaDariPersen(persen) {
    if (persen > 50) {
      return "#22c55e";
    } else if (persen > 20) {
      return "#3b6e3c";
    } else {
      return "#090b0f";
    }
  }

  function mulaiTimerLimaDetik() {
    hentikanTimer();
    waktuMulai = Date.now();
    timerBarEl.style.width = "100%";
    timerBarEl.style.backgroundColor = "#22c55e";

    intervalTimer = setInterval(function () {
      const lewat = Date.now() - waktuMulai;
      const sisa = Math.max(0, DURASI_MS - lewat);
      const persen = (sisa / DURASI_MS) * 100;

      // Menyusut dari kanan ke kiri karena posisi bar menempel di kanan (right: 0)
      timerBarEl.style.width = persen + "%";
      timerBarEl.style.backgroundColor = warnaDariPersen(persen);

      if (sisa <= 0) {
        hentikanTimer();
        if (!sudahJawab) {
          sudahJawab = true;
          kunciPilihan();
          feedbackEl.textContent = "Waktu 5 detik habis!";
        }
      }
    }, 50);
  }

  function kunciPilihan() {
    const daftarSoal = bankSoal[topikAktif];
    const soal = daftarSoal[indeksSoal];
    const semuaTombol = optionsEl.querySelectorAll("button");

    for (let i = 0; i < semuaTombol.length; i++) {
      semuaTombol[i].disabled = true;
      if (i === soal.jawaban) {
        semuaTombol[i].classList.add("correct");
      }
    }
  }

  function tampilkanSoal() {
    const daftarSoal = bankSoal[topikAktif];
    const soal = daftarSoal[indeksSoal];
    sudahJawab = false;
    feedbackEl.textContent = "";

    progressEl.textContent =
      "Soal " + (indeksSoal + 1) + " dari " + daftarSoal.length;
    scoreEl.textContent = "Skor: " + skor;
    questionEl.textContent = soal.pertanyaan;
    optionsEl.innerHTML = "";

    for (let i = 0; i < soal.pilihan.length; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option-btn";
      btn.textContent = soal.pilihan[i];

      btn.addEventListener("click", function () {
        if (sudahJawab) {
          return;
        }
        sudahJawab = true;
        hentikanTimer();
        kunciPilihan();

        if (i === soal.jawaban) {
          skor = skor + 10;
          scoreEl.textContent = "Skor: " + skor;
          btn.classList.add("correct");
          feedbackEl.textContent = "Benar! +10 poin.";
        } else {
          btn.classList.add("wrong");
          feedbackEl.textContent =
            "Kurang tepat. Jawaban benar: " + soal.pilihan[soal.jawaban];
        }
      });

      optionsEl.appendChild(btn);
    }

    mulaiTimerLimaDetik();
  }

  function lanjutSoal() {
    const daftarSoal = bankSoal[topikAktif];
    if (indeksSoal + 1 < daftarSoal.length) {
      indeksSoal = indeksSoal + 1;
      tampilkanSoal();
    } else {
      hentikanTimer();
      timerBarEl.style.width = "0%";
      questionEl.textContent =
        "Quiz Selesai! Skor akhir kamu: " +
        skor +
        " dari " +
        daftarSoal.length * 10;
      optionsEl.innerHTML = "";
      feedbackEl.textContent = "Klik Ulangi Quiz untuk mencoba lagi.";
    }
  }

  function resetQuiz() {
    indeksSoal = 0;
    skor = 0;
    tampilkanSoal();
  }

  for (let i = 0; i < topicButtons.length; i++) {
    topicButtons[i].addEventListener("click", function () {
      for (let j = 0; j < topicButtons.length; j++) {
        topicButtons[j].classList.remove("active");
      }
      topicButtons[i].classList.add("active");
      topikAktif = topicButtons[i].getAttribute("data-topic") || "agama";
      resetQuiz();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", lanjutSoal);
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", resetQuiz);
  }

  tampilkanSoal();
})();
