// =========================================
// BAGIAN 1: STUDY TRACKER (LOCALSTORAGE)
// =========================================
const STORAGE_KEY = "eduspace_study_tasks_v1";
const QUEUE_STORAGE_KEY = "eduspace_queued_tasks";

let tasks = [];
let activeFilter = "all";

const todoFormEl = document.getElementById("todo-form");
const todoInputEl = document.getElementById("todo-input");
const todoErrorEl = document.getElementById("todo-error");
const todoListEl = document.getElementById("todo-list");
const taskCounterEl = document.getElementById("task-counter");
const clearCompletedBtnEl = document.getElementById("clear-completed-btn");
const filterPills = document.querySelectorAll(".filter-pill");

function loadTasksFromStorage() {
  try {
    const rawTasks = localStorage.getItem(STORAGE_KEY);
    if (!rawTasks) {
      tasks = [];
      return;
    }
    const parsed = JSON.parse(rawTasks);
    if (Array.isArray(parsed)) {
      tasks = parsed;
    } else {
      tasks = [];
    }
  } catch (err) {
    tasks = [];
    localStorage.removeItem(STORAGE_KEY);
  }
}

function saveTasksToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (err) {
    // Abaikan jika penyimpanan penuh atau diblokir browser
  }
}

function consumeQueuedModuleTasks() {
  try {
    const queuedRaw = localStorage.getItem(QUEUE_STORAGE_KEY);
    if (!queuedRaw) {
      return;
    }

    const queuedTasks = JSON.parse(queuedRaw);
    if (!Array.isArray(queuedTasks) || queuedTasks.length === 0) {
      localStorage.removeItem(QUEUE_STORAGE_KEY);
      return;
    }

    let addedAny = false;
    for (let i = 0; i < queuedTasks.length; i++) {
      const taskText = String(queuedTasks[i] || "").trim();
      if (!taskText) {
        continue;
      }

      const alreadyExists = tasks.some(function (item) {
        return item.text === taskText;
      });

      if (!alreadyExists) {
        tasks.unshift({
          id: Date.now() + "_" + i,
          text: taskText,
          completed: false,
        });
        addedAny = true;
      }
    }

    localStorage.removeItem(QUEUE_STORAGE_KEY);
    if (addedAny) {
      saveTasksToStorage();
    }
  } catch (err) {
    localStorage.removeItem(QUEUE_STORAGE_KEY);
  }
}

function getFilteredTasks() {
  switch (activeFilter) {
    case "active":
      return tasks.filter(function (item) {
        return !item.completed;
      });
    case "completed":
      return tasks.filter(function (item) {
        return item.completed;
      });
    default:
      return tasks;
  }
}

function updateTaskCounter() {
  if (!taskCounterEl) {
    return;
  }
  const activeCount = tasks.filter(function (item) {
    return !item.completed;
  }).length;
  taskCounterEl.textContent = activeCount + " target belum selesai";
}

function renderTasks() {
  if (!todoListEl) {
    return;
  }

  const filtered = getFilteredTasks();
  todoListEl.innerHTML = "";

  if (filtered.length === 0) {
    const emptyEl = document.createElement("p");
    emptyEl.className = "empty-todo";
    if (activeFilter === "active") {
      emptyEl.textContent = "Tidak ada target belajar yang masih aktif.";
    } else if (activeFilter === "completed") {
      emptyEl.textContent = "Belum ada target belajar yang ditandai selesai.";
    } else {
      emptyEl.textContent =
        "Belum ada target belajar. Tambahkan target pertamamu di atas!";
    }
    todoListEl.appendChild(emptyEl);
    updateTaskCounter();
    return;
  }

  for (let i = 0; i < filtered.length; i++) {
    const item = filtered[i];
    const row = document.createElement("div");
    row.className = item.completed ? "todo-item completed" : "todo-item";

    const textSpan = document.createElement("span");
    textSpan.className = "todo-text";
    textSpan.textContent = item.text;
    textSpan.title = "Klik untuk menandai selesai / belum selesai";
    textSpan.addEventListener("click", function () {
      toggleTaskCompleted(item.id);
    });

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-btn";
    delBtn.textContent = "Hapus";
    delBtn.addEventListener("click", function () {
      deleteTaskById(item.id);
    });

    row.appendChild(textSpan);
    row.appendChild(delBtn);
    todoListEl.appendChild(row);
  }

  updateTaskCounter();
}

function toggleTaskCompleted(taskId) {
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i].id === taskId) {
      tasks[i].completed = !tasks[i].completed;
      break;
    }
  }
  saveTasksToStorage();
  renderTasks();
}

function deleteTaskById(taskId) {
  tasks = tasks.filter(function (item) {
    return item.id !== taskId;
  });
  saveTasksToStorage();
  renderTasks();
}

if (todoFormEl) {
  todoFormEl.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!todoInputEl) {
      return;
    }

    const cleanedText = todoInputEl.value.trim();
    if (!cleanedText) {
      if (todoErrorEl) {
        todoErrorEl.textContent = "Target belajar tidak boleh kosong.";
      }
      return;
    }

    if (todoErrorEl) {
      todoErrorEl.textContent = "";
    }

    tasks.unshift({
      id: String(Date.now()),
      text: cleanedText,
      completed: false,
    });

    todoInputEl.value = "";
    saveTasksToStorage();
    renderTasks();
  });
}

if (clearCompletedBtnEl) {
  clearCompletedBtnEl.addEventListener("click", function () {
    tasks = tasks.filter(function (item) {
      return !item.completed;
    });
    saveTasksToStorage();
    renderTasks();
  });
}

for (let i = 0; i < filterPills.length; i++) {
  filterPills[i].addEventListener("click", function () {
    const nextFilter = filterPills[i].getAttribute("data-filter");
    if (!nextFilter) {
      return;
    }
    activeFilter = nextFilter;

    for (let j = 0; j < filterPills.length; j++) {
      filterPills[j].classList.remove("active");
    }
    filterPills[i].classList.add("active");
    renderTasks();
  });
}

loadTasksFromStorage();
consumeQueuedModuleTasks();
renderTasks();

// =========================================
// SMART TARGET KE STUDY TRACKER DARI HASIL KUIS
// =========================================
const smartTrackerBtnEl = document.getElementById("smart-tracker-btn");
const TRACKER_QUEUE_KEY = "eduspace_queued_tasks";

function buildSmartStudyTargetFromHistory() {
  const history = readQuizHistory();
  if (history.length === 0) {
    return "Selesaikan 1 sesi Mini Quiz & evaluasi hasilnya";
  }

  const latest = history[0];
  let cleanTopicName = "IT & Web";
  switch (latest.topic) {
    case "islam":
      cleanTopicName = "Agama Islam";
      break;
    case "english":
      cleanTopicName = "Bahasa Inggris";
      break;
    default:
      cleanTopicName = "IT & Web";
      break;
  }

  const numericScore = Number(latest.score) || 0;
  if (numericScore < 70) {
    return (
      "Review materi " +
      cleanTopicName +
      " & ulangi Mini Quiz (Skor sebelumnya: " +
      numericScore +
      ")"
    );
  }

  return (
    "Latihan lanjutan & catat poin penting " +
    cleanTopicName +
    " (Skor: " +
    numericScore +
    ")"
  );
}

if (smartTrackerBtnEl) {
  smartTrackerBtnEl.addEventListener("click", function (event) {
    event.preventDefault();
    const destinationUrl =
      smartTrackerBtnEl.getAttribute("href") || "tracker.html";
    const smartTask = buildSmartStudyTargetFromHistory();

    try {
      const existingRaw = localStorage.getItem(TRACKER_QUEUE_KEY);
      const existingQueue = existingRaw ? JSON.parse(existingRaw) : [];
      const safeQueue = Array.isArray(existingQueue) ? existingQueue : [];

      if (!safeQueue.includes(smartTask)) {
        safeQueue.push(smartTask);
        localStorage.setItem(TRACKER_QUEUE_KEY, JSON.stringify(safeQueue));
      }
    } catch (err) {
      localStorage.setItem(TRACKER_QUEUE_KEY, JSON.stringify([smartTask]));
    }

    window.location.href = destinationUrl;
  });
}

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
