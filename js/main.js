// =========================================
// 1. NAVBAR RESPONSIF (MENU HAMBURGER)
// =========================================
const hamburgerBtn = document.getElementById("hamburger-btn");
const navMenu = document.getElementById("nav-menu");

if (hamburgerBtn && navMenu) {
  hamburgerBtn.addEventListener("click", function () {
    navMenu.classList.toggle("active");
  });
}

// =========================================
// 2. TOAST NOTIFIKASI GLOBAL
// =========================================
let toastTimeoutId = null;

function showEduToast(message) {
  let toastEl = document.getElementById("eduspace-toast");
  if (!toastEl) {
    toastEl = document.createElement("div");
    toastEl.id = "eduspace-toast";
    toastEl.className = "eduspace-toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    document.body.appendChild(toastEl);
  }

  toastEl.textContent = message;
  toastEl.classList.add("show");

  if (toastTimeoutId) {
    clearTimeout(toastTimeoutId);
  }

  toastTimeoutId = setTimeout(function () {
    toastEl.classList.remove("show");
  }, 2400);
}

// =========================================
// 3. TAB NAVIGATION & SEARCH KATALOG MODUL
// =========================================
const tabButtons = document.querySelectorAll(".tab-btn");
const courseCards = document.querySelectorAll(".course-card");
const searchInput = document.getElementById("catalog-search");
const emptyCatalogMsg = document.getElementById("empty-catalog-msg");

let activeCategory = "semua";

function filterCatalog() {
  if (courseCards.length === 0) {
    return;
  }

  let keyword = "";
  if (searchInput) {
    keyword = searchInput.value.trim().toLowerCase();
  }

  let visibleCount = 0;

  for (let i = 0; i < courseCards.length; i++) {
    const card = courseCards[i];
    const cardCategory = card.getAttribute("data-category");
    const cardText = card.textContent.toLowerCase();

    const matchCategory =
      activeCategory === "semua" || cardCategory === activeCategory;
    const matchKeyword = keyword === "" || cardText.includes(keyword);

    if (matchCategory && matchKeyword) {
      card.classList.remove("hidden");
      visibleCount = visibleCount + 1;
    } else {
      card.classList.add("hidden");
    }
  }

  if (emptyCatalogMsg) {
    if (visibleCount === 0) {
      emptyCatalogMsg.classList.remove("hidden");
    } else {
      emptyCatalogMsg.classList.add("hidden");
    }
  }
}

if (tabButtons.length > 0) {
  for (let i = 0; i < tabButtons.length; i++) {
    tabButtons[i].addEventListener("click", function () {
      activeCategory = tabButtons[i].getAttribute("data-category");

      for (let j = 0; j < tabButtons.length; j++) {
        tabButtons[j].classList.remove("active");
      }
      tabButtons[i].classList.add("active");

      filterCatalog();
    });
  }
}

if (searchInput) {
  searchInput.addEventListener("input", function () {
    filterCatalog();
  });
}

// =========================================
// 4. DATA MODUL BELAJAR, INDIKATOR PROGRESS & JAWABAN QUIZ
// =========================================
const OPENED_MODULES_KEY = "eduspace_opened_modules_v1";
const TRACKED_MODULES_KEY = "eduspace_tracked_modules_v1";

const learningModules = {
  "html-css": {
    category: "Pemrograman",
    title: "Modul 1: HTML5 Semantik & CSS3 Murni",
    summary:
      "HTML5 semantik membantu memperjelas struktur halaman bagi browser dan pengembang, seperti <header>, <nav>, <main>, <section>, dan <footer>. Sementara CSS3 murni menggunakan :root untuk variabel warna/ukuran, CSS Grid untuk tata letak 2 dimensi, dan @media query agar tampilan nyaman di HP maupun laptop.",
    quizPoints: [
      "Konten utama halaman dibungkus dengan tag semantik: <main>.",
      "Penyimpanan CSS Variables global di CSS3 murni: :root.",
      "Aturan CSS untuk responsif HP & laptop: @media.",
      "Pengaturan tata letak baris & kolom 2 dimensi: display: grid.",
    ],
  },
  "js-dom": {
    category: "Pemrograman",
    title: "Modul 2: JavaScript DOM, Array & LocalStorage",
    summary:
      "Vanilla JavaScript menghubungkan logika program dengan elemen HTML melalui DOM Manipulation dan Event Listener. Data seperti daftar soal kuis atau target belajar dapat disimpan di localStorage menggunakan JSON.stringify() dan dibaca kembali dengan JSON.parse().",
    quizPoints: [
      "Fungsi addEventListener('click', ...): menjalankan fungsi saat tombol diklik.",
      "Penyimpanan data permanen di browser: localStorage.",
      "Mengapa pakai JSON.stringify()? Karena localStorage menyimpan data dalam bentuk string.",
      "Menghapus spasi berlebih di awal & akhir teks input: method trim().",
    ],
  },
  arab: {
    category: "Bahasa & Literasi",
    title: "Modul 3: Tata Bahasa Arab Dasar (Nahwu)",
    summary:
      "Dalam kaidah dasar bahasa Arab, setiap kata terbagi menjadi Ism (kata benda/nama), Fi'il (kata kerja), dan Harf (huruf penghubung). Memahami struktur kata membantu membaca teks dengan makna yang tepat.",
    quizPoints: [
      "Tiga pembagian utama kata dalam bahasa Arab: Ism, Fi'il, dan Harf.",
      "Ism menunjukkan nama orang, hewan, tempat, atau benda tanpa terikat waktu.",
      "Fi'il menunjukkan pekerjaan/peristiwa yang berkaitan dengan waktu.",
    ],
  },
  sunda: {
    category: "Bahasa & Literasi",
    title: "Modul 4: Sastra & Undak Usuk Basa Sunda",
    summary:
      "Undak Usuk Basa Sunda mengatur ragam bahasa sesuai situasi dan lawan bicara, seperti Basa Loma (akrab/sebaya) dan Basa Lemes (lebih hormat/sopan). Membiasakan ragam bahasa yang pas melatih komunikasi yang santun.",
    quizPoints: [
      "Ragam bahasa Sunda yang umum dipakai untuk teman sebaya/akrab: Basa Loma.",
      "Ragam bahasa Sunda yang digunakan untuk berbicara sopan/hormat: Basa Lemes.",
    ],
  },
  jaringan: {
    category: "Ekskul & Soft Skill",
    title: "Modul 5: Jaringan Komputer & Router",
    summary:
      "Router bertugas mengatur lalu lintas paket data antar jaringan, membagi bandwidth, serta mengelola jalur koneksi. Setiap pengaturan perlu dicek validitasnya agar tidak terjadi konflik IP atau salah konfigurasi.",
    quizPoints: [
      "Router menghubungkan dan mengarahkan trafik antar jaringan.",
      "Pengecekan input/konfigurasi mencegah kesalahan data atau konflik jaringan.",
    ],
  },
  presentasi: {
    category: "Ekskul & Soft Skill",
    title: "Modul 6: Produktivitas & Presentasi Q&A",
    summary:
      "Belajar efektif dimulai dari memecah materi menjadi target kecil di Study Tracker, menguji ingatan lewat latihan soal, lalu melatih penjelasan alur kerja supaya siap saat sesi tanya jawab.",
    quizPoints: [
      "Validasi form mencegah input kosong atau format yang tidak sesuai.",
      "Mengulang latihan soal membantu memperkuat ingatan sebelum evaluasi akhir.",
    ],
  },
};

function readStringArrayStorage(storageKey) {
  const raw = localStorage.getItem(storageKey);
  if (!raw) {
    return [];
  }
  const parsed = JSON.parse(raw);
  if (Array.isArray(parsed)) {
    return parsed;
  }
  return [];
}

function addUniqueToStorageArray(storageKey, value) {
  if (!value) {
    return;
  }
  const list = readStringArrayStorage(storageKey);
  let exists = false;
  for (let i = 0; i < list.length; i++) {
    if (list[i] === value) {
      exists = true;
      break;
    }
  }
  if (!exists) {
    list.push(value);
    localStorage.setItem(storageKey, JSON.stringify(list));
  }
}

function syncModuleProgressBadges() {
  const openedList = readStringArrayStorage(OPENED_MODULES_KEY);
  const trackedList = readStringArrayStorage(TRACKED_MODULES_KEY);

  for (let i = 0; i < courseCards.length; i++) {
    const card = courseCards[i];
    const moduleId = card.getAttribute("data-module-id");
    if (!moduleId) {
      continue;
    }

    let isOpened = false;
    for (let j = 0; j < openedList.length; j++) {
      if (openedList[j] === moduleId) {
        isOpened = true;
        break;
      }
    }

    let isTracked = false;
    for (let j = 0; j < trackedList.length; j++) {
      if (trackedList[j] === moduleId) {
        isTracked = true;
        break;
      }
    }

    card.classList.remove("is-opened", "is-tracked");
    const existingPill = card.querySelector(".module-status-pill");
    if (existingPill) {
      existingPill.remove();
    }

    if (isTracked) {
      card.classList.add("is-opened", "is-tracked");
      const pill = document.createElement("span");
      pill.className = "module-status-pill tracked";
      pill.textContent = "✓ Tercatat di Tracker";
      card.appendChild(pill);
    } else if (isOpened) {
      card.classList.add("is-opened");
      const pill = document.createElement("span");
      pill.className = "module-status-pill";
      pill.textContent = "• Sudah Dibaca";
      card.appendChild(pill);
    }
  }
}

const openModuleButtons = document.querySelectorAll(".open-module-btn");
const moduleReaderEl = document.getElementById("module-reader");
const closeModuleBtnEl = document.getElementById("close-module-btn");
const readerCategoryEl = document.getElementById("reader-category");
const readerTitleEl = document.getElementById("reader-title");
const readerSummaryEl = document.getElementById("reader-summary");
const readerQuizAnswersEl = document.getElementById("reader-quiz-answers");

let activeModuleId = "";

function openModule(moduleId) {
  const selectedModule = learningModules[moduleId];
  if (!selectedModule || !moduleReaderEl) {
    return;
  }

  activeModuleId = moduleId;
  addUniqueToStorageArray(OPENED_MODULES_KEY, moduleId);
  syncModuleProgressBadges();

  if (readerCategoryEl) {
    readerCategoryEl.textContent = selectedModule.category;
  }
  if (readerTitleEl) {
    readerTitleEl.textContent = selectedModule.title;
  }
  if (readerSummaryEl) {
    readerSummaryEl.textContent = selectedModule.summary;
  }

  if (readerQuizAnswersEl) {
    readerQuizAnswersEl.innerHTML = "";
    for (let i = 0; i < selectedModule.quizPoints.length; i++) {
      const li = document.createElement("li");
      li.textContent = selectedModule.quizPoints[i];
      readerQuizAnswersEl.appendChild(li);
    }
  }

  moduleReaderEl.classList.remove("hidden");
  moduleReaderEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

if (openModuleButtons.length > 0) {
  for (let i = 0; i < openModuleButtons.length; i++) {
    openModuleButtons[i].addEventListener("click", function () {
      const targetId = openModuleButtons[i].getAttribute("data-module");
      openModule(targetId);
    });
  }
}

if (closeModuleBtnEl && moduleReaderEl) {
  closeModuleBtnEl.addEventListener("click", function () {
    moduleReaderEl.classList.add("hidden");
  });
}

syncModuleProgressBadges();

// =========================================
// 5. CATAT MODUL KE STUDY TRACKER + TOAST
// =========================================
const QUEUE_KEY = "eduspace_queued_tasks";
const trackModuleBtnEl = document.getElementById("track-module-btn");

if (trackModuleBtnEl) {
  trackModuleBtnEl.addEventListener("click", function (event) {
    event.preventDefault();
    const targetUrl = trackModuleBtnEl.getAttribute("href");
    const moduleTitle = readerTitleEl ? readerTitleEl.textContent.trim() : "";

    if (moduleTitle !== "") {
      const taskText = "Pelajari " + moduleTitle;
      const existingQueue = readStringArrayStorage(QUEUE_KEY);

      let alreadyQueued = false;
      for (let i = 0; i < existingQueue.length; i++) {
        if (existingQueue[i] === taskText) {
          alreadyQueued = true;
          break;
        }
      }

      if (!alreadyQueued) {
        existingQueue.push(taskText);
        localStorage.setItem(QUEUE_KEY, JSON.stringify(existingQueue));
      }

      if (activeModuleId !== "") {
        addUniqueToStorageArray(TRACKED_MODULES_KEY, activeModuleId);
        syncModuleProgressBadges();
      }

      showEduToast('Target "' + taskText + '" dicatat ke Study Tracker!');
    } else {
      showEduToast("Membuka Study Tracker...");
    }

    setTimeout(function () {
      if (targetUrl) {
        window.location.href = targetUrl;
      }
    }, 360);
  });
}

// =========================================
// 6. SALIN ALAMAT LOKASI FOOTER + TOAST
// =========================================
const copyAddressBtnEl = document.getElementById("copy-address-btn");
const idnAddressTextEl = document.getElementById("idn-address-text");

if (copyAddressBtnEl && idnAddressTextEl) {
  copyAddressBtnEl.addEventListener("click", function (event) {
    event.preventDefault();
    event.stopPropagation();

    const fullAddress =
      "IDN Boarding School Jonggol — " + idnAddressTextEl.textContent.trim();

    function markAddressCopied() {
      copyAddressBtnEl.textContent = "✓ Alamat Disalin";
      copyAddressBtnEl.classList.add("copied");
      showEduToast("Alamat IDN Boarding School Jonggol berhasil disalin!");

      setTimeout(function () {
        copyAddressBtnEl.textContent = "Salin Alamat";
        copyAddressBtnEl.classList.remove("copied");
      }, 2000);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(fullAddress)
        .then(function () {
          markAddressCopied();
        })
        .catch(function () {
          markAddressCopied();
        });
    } else {
      markAddressCopied();
    }
  });
}

// =========================================
// 7. KONFIGURASI STORAGE & AKUN DEMO BAWAAN
// =========================================
const USERS_KEY = "eduspace_users_v1";
const SESSION_KEY = "eduspace_active_user_v1";

function initDefaultUsers() {
  const existingUsers = localStorage.getItem(USERS_KEY);
  if (!existingUsers) {
    const defaultUsers = [
      {
        fullname: "Althafariq",
        username: "althaf",
        password: "12345",
      },
    ];
    localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers));
  }
}

function getUsers() {
  initDefaultUsers();
  return JSON.parse(localStorage.getItem(USERS_KEY));
}

function getActiveUser() {
  const sessionData = localStorage.getItem(SESSION_KEY);
  if (sessionData) {
    return JSON.parse(sessionData);
  }
  return null;
}

const authGateEl = document.getElementById("auth-gate");
const loginCardEl = document.getElementById("login-card");
const registerCardEl = document.getElementById("register-card");
const navListEl = document.querySelector(".nav-list");

let currentActiveCard = "login";
let isSwappingCard = false;

function getVisibleCardElement() {
  if (registerCardEl && !registerCardEl.classList.contains("hidden")) {
    return registerCardEl;
  }
  return loginCardEl;
}

function triggerCardShake() {
  const activeCard = getVisibleCardElement();
  if (!activeCard) {
    return;
  }
  activeCard.classList.remove("shake-error");
  void activeCard.offsetWidth;
  activeCard.classList.add("shake-error");
}

function showGateWithAnim() {
  if (!authGateEl) {
    return;
  }
  authGateEl.classList.remove("hidden", "gate-leaving");

  if (loginCardEl && registerCardEl) {
    if (currentActiveCard === "register") {
      loginCardEl.classList.add("hidden");
      registerCardEl.classList.remove(
        "hidden",
        "card-swap-out-left",
        "card-swap-out-right",
      );
    } else {
      registerCardEl.classList.add("hidden");
      loginCardEl.classList.remove(
        "hidden",
        "card-swap-out-left",
        "card-swap-out-right",
      );
    }
  }
}

function hideGateWithAnim(onDone) {
  if (!authGateEl) {
    if (onDone) {
      onDone();
    }
    return;
  }

  authGateEl.classList.add("gate-leaving");
  setTimeout(function () {
    authGateEl.classList.add("hidden");
    authGateEl.classList.remove("gate-leaving");
    if (onDone) {
      onDone();
    }
  }, 440);
}

function syncAuthState() {
  const activeUser = getActiveUser();

  if (activeUser) {
    if (authGateEl && !authGateEl.classList.contains("hidden")) {
      hideGateWithAnim(function () {
        renderNavbarUser(activeUser);
      });
    } else if (authGateEl) {
      authGateEl.classList.add("hidden");
      renderNavbarUser(activeUser);
    }
  } else {
    renderNavbarUser(null);
    showGateWithAnim();
  }
}

function renderNavbarUser(activeUser) {
  if (!navListEl) {
    return;
  }

  const oldUserBox = navListEl.querySelector(".nav-user-box");
  if (oldUserBox) {
    oldUserBox.remove();
  }

  if (!activeUser) {
    return;
  }

  const userLi = document.createElement("li");
  userLi.className = "nav-user-box";

  const userNameSpan = document.createElement("span");
  userNameSpan.className = "nav-username";
  userNameSpan.textContent = "Halo, " + activeUser.fullname;

  const logoutBtn = document.createElement("button");
  logoutBtn.type = "button";
  logoutBtn.className = "logout-btn";
  logoutBtn.textContent = "Keluar";

  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem(SESSION_KEY);
    syncAuthState();
  });

  userLi.appendChild(userNameSpan);
  userLi.appendChild(logoutBtn);
  navListEl.appendChild(userLi);
}

// =========================================
// 8. PERPINDAHAN ANTAR CARD (LOGIN <-> REGISTER)
// =========================================
function switchAuthCard(targetCard) {
  if (isSwappingCard || currentActiveCard === targetCard) {
    return;
  }
  if (!loginCardEl || !registerCardEl) {
    return;
  }

  isSwappingCard = true;

  if (targetCard === "register") {
    loginCardEl.classList.remove("card-swap-out-left", "card-swap-out-right");
    loginCardEl.classList.add("card-swap-out-left");

    setTimeout(function () {
      loginCardEl.classList.add("hidden");
      loginCardEl.classList.remove("card-swap-out-left");

      registerCardEl.classList.remove(
        "hidden",
        "card-swap-out-left",
        "card-swap-out-right",
      );
      currentActiveCard = "register";
      isSwappingCard = false;
    }, 230);
  } else {
    registerCardEl.classList.remove(
      "card-swap-out-left",
      "card-swap-out-right",
    );
    registerCardEl.classList.add("card-swap-out-right");

    setTimeout(function () {
      registerCardEl.classList.add("hidden");
      registerCardEl.classList.remove("card-swap-out-right");

      loginCardEl.classList.remove(
        "hidden",
        "card-swap-out-left",
        "card-swap-out-right",
      );
      currentActiveCard = "login";
      isSwappingCard = false;
    }, 230);
  }
}

const allAuthTabBtns = document.querySelectorAll(".auth-tab");
for (let i = 0; i < allAuthTabBtns.length; i++) {
  allAuthTabBtns[i].addEventListener("click", function () {
    const targetCard = allAuthTabBtns[i].getAttribute("data-target");
    switchAuthCard(targetCard);
  });
}

// =========================================
// 9. ISI AKUN DEMO CEPAT
// =========================================
const fillDemoBtn = document.getElementById("fill-demo-btn");
if (fillDemoBtn) {
  fillDemoBtn.addEventListener("click", function () {
    const userInput = document.getElementById("login-username");
    const passInput = document.getElementById("login-password");
    if (userInput && passInput) {
      userInput.value = "althaf";
      passInput.value = "12345";
    }
  });
}

// =========================================
// 10. SUBMIT LOGIN & REGISTER
// =========================================
const loginFormEl = document.getElementById("login-form");
if (loginFormEl) {
  loginFormEl.addEventListener("submit", function (event) {
    event.preventDefault();

    const usernameVal = document
      .getElementById("login-username")
      .value.trim()
      .toLowerCase();
    const passwordVal = document.getElementById("login-password").value.trim();
    const statusEl = document.getElementById("login-status");

    if (usernameVal === "" || passwordVal === "") {
      statusEl.textContent = "Username dan password wajib diisi!";
      statusEl.className = "form-status status-error";
      triggerCardShake();
      return;
    }

    const users = getUsers();
    let matchedUser = null;

    for (let i = 0; i < users.length; i++) {
      if (
        users[i].username.toLowerCase() === usernameVal &&
        users[i].password === passwordVal
      ) {
        matchedUser = users[i];
        break;
      }
    }

    if (!matchedUser) {
      statusEl.textContent =
        "Username atau password salah. Coba lagi atau pakai akun demo.";
      statusEl.className = "form-status status-error";
      triggerCardShake();
      return;
    }

    localStorage.setItem(SESSION_KEY, JSON.stringify(matchedUser));
    statusEl.textContent = "Akses diterima! Membuka portal...";
    statusEl.className = "form-status status-success";

    setTimeout(function () {
      statusEl.textContent = "";
      loginFormEl.reset();
      syncAuthState();
    }, 400);
  });
}

const registerFormEl = document.getElementById("register-form");
if (registerFormEl) {
  registerFormEl.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullnameVal = document.getElementById("reg-fullname").value.trim();
    const usernameVal = document
      .getElementById("reg-username")
      .value.trim()
      .toLowerCase();
    const passwordVal = document.getElementById("reg-password").value.trim();
    const statusEl = document.getElementById("register-status");

    if (fullnameVal === "" || usernameVal === "" || passwordVal === "") {
      statusEl.textContent = "Semua kolom pendaftaran wajib diisi!";
      statusEl.className = "form-status status-error";
      triggerCardShake();
      return;
    }

    if (usernameVal.includes(" ")) {
      statusEl.textContent = "Username tidak boleh mengandung spasi.";
      statusEl.className = "form-status status-error";
      triggerCardShake();
      return;
    }

    if (passwordVal.length < 4) {
      statusEl.textContent = "Password minimal 4 karakter.";
      statusEl.className = "form-status status-error";
      triggerCardShake();
      return;
    }

    const users = getUsers();
    for (let i = 0; i < users.length; i++) {
      if (users[i].username.toLowerCase() === usernameVal) {
        statusEl.textContent = "Username sudah terdaftar, pilih username lain.";
        statusEl.className = "form-status status-error";
        triggerCardShake();
        return;
      }
    }

    const newUser = {
      fullname: fullnameVal,
      username: usernameVal,
      password: passwordVal,
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));

    statusEl.textContent = "Akun dibuat! Membuka portal...";
    statusEl.className = "form-status status-success";

    setTimeout(function () {
      statusEl.textContent = "";
      registerFormEl.reset();
      syncAuthState();
    }, 400);
  });
}

// Awal buka halaman
if (getActiveUser()) {
  if (authGateEl) {
    authGateEl.classList.add("hidden");
  }
  renderNavbarUser(getActiveUser());
} else {
  showGateWithAnim();
}

// =========================================
// 11. PARALLAX & HORIZONTAL SCROLL
// =========================================
function initScrollEffects() {
  if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  const heroContent = document.querySelector(".hero-content");
  const heroBadge = document.querySelector(".hero .badge");

  if (heroContent) {
    heroContent.classList.add("parallax-layer");
    gsap.to(heroContent, {
      y: 70,
      opacity: 0.72,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }

  if (heroBadge) {
    heroBadge.classList.add("parallax-layer");
    gsap.to(heroBadge, {
      y: -24,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }

  const catalogSection = document.querySelector(".horizontal-scroll-section");
  const catalogGrid = document.getElementById("catalog-grid");

  if (catalogSection && catalogGrid && window.innerWidth > 768) {
    catalogSection.classList.add("horizontal-scroll-active");

    function getScrollAmount() {
      const trackWidth = catalogGrid.scrollWidth;
      const containerWidth = catalogGrid.parentElement.clientWidth;
      if (trackWidth > containerWidth) {
        return trackWidth - containerWidth;
      }
      return 0;
    }

    gsap.to(catalogGrid, {
      x: function () {
        return -getScrollAmount();
      },
      ease: "none",
      scrollTrigger: {
        trigger: catalogSection,
        start: "top 18%",
        end: function () {
          const amount = getScrollAmount();
          if (amount > 400) {
            return "+=" + amount;
          }
          return "+=400";
        },
        scrub: 1,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });
  }
}

window.addEventListener("load", function () {
  initScrollEffects();
  if (typeof ScrollTrigger !== "undefined") {
    ScrollTrigger.refresh();
  }
});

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
  if (document.getElementById("eduspace-corner-timer")) return;
  const KEY = "eduspace_focus_timer_state_v1";

  const style = document.createElement("style");
  style.textContent = `
    @keyframes eduspaceTickPop {
      0% { transform: scale(0.86) translateY(3px); filter: brightness(1.45); }
      55% { transform: scale(1.08) translateY(-1px); filter: brightness(1.2); }
      100% { transform: scale(1) translateY(0); filter: brightness(1); }
    }
    .eduspace-tick-anim { animation: eduspaceTickPop 0.26s cubic-bezier(0.22, 1, 0.36, 1); }
    #eduspace-corner-timer {
      position: fixed;
      left: clamp(12px, 2.5vw, 24px);
      bottom: clamp(12px, 2.5vw, 24px);
      z-index: 9985;
      display: none;
      align-items: center;
      gap: 10px;
      padding: clamp(9px, 1.4vw, 13px) clamp(14px, 2vw, 20px);
      border-radius: 18px;
      background: linear-gradient(145deg, rgba(18, 24, 36, 0.92), rgba(10, 14, 22, 0.96));
      border: 1px solid rgba(255, 226, 138, 0.45);
      backdrop-filter: blur(12px);
      box-shadow: 0 14px 34px rgba(0, 0, 0, 0.55), 0 0 22px rgba(229, 184, 75, 0.2);
    }
    #eduspace-corner-digits {
      display: inline-block;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: clamp(1.45rem, 3.2vw, 2.25rem);
      font-weight: 900;
      line-height: 1;
      color: #ffe28a;
      text-shadow: 0 0 18px rgba(229, 184, 75, 0.45);
    }
    #eduspace-shared-done-modal {
      position: fixed;
      inset: 0;
      z-index: 10050;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: rgba(7, 10, 17, 0.72);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
    }
    #eduspace-shared-done-modal.active { display: flex; }
  `;
  document.head.appendChild(style);

  const box = document.createElement("div");
  box.id = "eduspace-corner-timer";
  box.innerHTML = `<span style="font-size:0.75rem;font-weight:700;text-transform:uppercase;color:#cbd5e1;">Fokus</span><span id="eduspace-corner-digits">25:00</span>`;
  document.body.appendChild(box);

  const modal = document.createElement("div");
  modal.id = "eduspace-shared-done-modal";
  modal.innerHTML = `
    <div style="width:min(520px,100%);padding:32px;border-radius:24px;text-align:center;background:rgba(15,20,31,0.96);border:1px solid rgba(255,226,138,0.5);box-shadow:0 28px 70px rgba(0,0,0,0.75);">
      <div style="font-size:0.75rem;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;color:#ffe28a;margin-bottom:10px;">✦ Waktu Habis ✦</div>
      <h2 style="color:#fff;font-size:1.8rem;margin-bottom:12px;">Sesi Belajar Selesai!</h2>
      <p style="color:#ffe28a;font-size:1.05rem;line-height:1.6;margin-bottom:22px;">“Konsistensi kecil yang lo jaga hari ini adalah pondasi besar buat hasil luar biasa di depan.”</p>
      <button type="button" id="eduspace-shared-close" style="padding:10px 22px;border-radius:999px;border:none;font-weight:800;cursor:pointer;background:linear-gradient(135deg,#ffe28a,#e5b84b);color:#11151d;">Oke, Mengerti</button>
    </div>
  `;
  document.body.appendChild(modal);

  document
    .getElementById("eduspace-shared-close")
    .addEventListener("click", function () {
      modal.classList.remove("active");
    });

  const digitsEl = document.getElementById("eduspace-corner-digits");
  let prevStr = "";

  function updateSharedTimer() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) {
        box.style.display = "none";
        return;
      }
      const st = JSON.parse(raw);
      if (st && st.isRunning && st.endTime) {
        const left = Math.max(0, Math.ceil((st.endTime - Date.now()) / 1000));
        if (left > 0) {
          const m = String(Math.floor(left / 60)).padStart(2, "0");
          const s = String(left % 60).padStart(2, "0");
          const str = m + ":" + s;
          box.style.display = "inline-flex";
          if (str !== prevStr) {
            prevStr = str;
            digitsEl.textContent = str;
            digitsEl.classList.remove("eduspace-tick-anim");
            void digitsEl.offsetWidth;
            digitsEl.classList.add("eduspace-tick-anim");
          }
          return;
        }
        st.isRunning = false;
        st.endTime = null;
        st.remainingSeconds = 0;
        st.completedPendingAck = true;
        localStorage.setItem(KEY, JSON.stringify(st));
      }

      box.style.display = "none";
      if (st && st.completedPendingAck) {
        st.completedPendingAck = false;
        localStorage.setItem(KEY, JSON.stringify(st));
        modal.classList.add("active");
      }
    } catch (e) {
      box.style.display = "none";
    }
  }

  updateSharedTimer();
  setInterval(updateSharedTimer, 250);
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) updateSharedTimer();
  });
})();

// Toggle lihat/sembunyikan password di form login & register
(function () {
  const toggleButtons = document.querySelectorAll(".password-toggle-btn");

  for (let i = 0; i < toggleButtons.length; i++) {
    toggleButtons[i].addEventListener("click", function () {
      const targetId = toggleButtons[i].getAttribute("data-toggle-password");
      const inputEl = document.getElementById(targetId);

      if (!inputEl) {
        return;
      }

      if (inputEl.type === "password") {
        inputEl.type = "text";
        toggleButtons[i].textContent = "Tutup";
      } else {
        inputEl.type = "password";
        toggleButtons[i].textContent = "Lihat";
      }
    });
  }
})();

document.addEventListener("click", function (event) {
  const toggleBtn = event.target.closest(".password-toggle-btn");
  if (!toggleBtn) {
    return;
  }

  const targetId = toggleBtn.getAttribute("data-toggle-password");
  if (!targetId) {
    return;
  }

  const passwordInput = document.getElementById(targetId);
  if (!passwordInput) {
    return;
  }

  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  toggleBtn.textContent = isHidden ? "Tutup" : "Lihat";
});
