// =========================================================================
// 4. UI HELPERS
// =========================================================================
function showToast(msg, type = "info") {
  const container = document.getElementById("toastContainer");
  const colors = {
    success: "bg-emerald-600 text-white border-emerald-500",
    error: "bg-rose-600 text-white border-rose-500",
    warning: "bg-amber-500 text-slate-950 border-amber-400",
    info: "bg-slate-800 text-white border-slate-700"
  };
  const el = document.createElement("div");
  el.className = `px-4 py-3 rounded-2xl shadow-lg border text-xs sm:text-sm font-semibold text-center animate-pop ${colors[type] || colors.info}`;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s";
    setTimeout(() => el.remove(), 260);
  }, 2300);
}

function showFloatingScore(delta) {
  const container = document.getElementById("floatingScoreContainer");
  if (!container) return;
  const el = document.createElement("div");
  el.className = `text-xs font-extrabold animate-float-score ${delta >= 0 ? "text-emerald-400" : "text-rose-400"}`;
  el.textContent = delta >= 0 ? `+${delta}` : `${delta}`;
  container.appendChild(el);
  setTimeout(() => el.remove(), 950);
}

function openModal(htmlContent) {
  const overlay = document.getElementById("modalOverlay");
  document.getElementById("modalBody").innerHTML = htmlContent;
  overlay.classList.remove("hidden");
  overlay.classList.add("flex");
  lucide.createIcons();
}

function closeModal() {
  const overlay = document.getElementById("modalOverlay");
  overlay.classList.add("hidden");
  overlay.classList.remove("flex");
}

document.getElementById("modalOverlay").addEventListener("click", (e) => {
  if (e.target.id === "modalOverlay") closeModal();
});

function triggerConfetti() {
  if (typeof confetti === "function") {
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.65 } });
  }
}

function updateHeaderPoints() {
  const el = document.getElementById("pointsDisplay");
  if (el) el.textContent = state.points;
}

function updateChrome() {
  const header = document.getElementById("appHeader");
  const bottomNav = document.getElementById("appBottomNav");
  const container = document.getElementById("appContainer");

  if (!currentUser) {
    header.classList.add("hidden");
    bottomNav.classList.add("hidden");
    container.classList.remove("pb-safe");
    return;
  }

  header.classList.remove("hidden");
  bottomNav.classList.remove("hidden");
  container.classList.add("pb-safe");

  const backBtn = document.getElementById("headerBackBtn");
  const logo = document.getElementById("headerLogo");
  const title = document.getElementById("headerTitle");
  const sub = document.getElementById("headerSubtitle");

  if (state.activeView === "section") {
    const sec = SECTIONS.find(s => s.id === state.activeSectionId);
    backBtn.classList.remove("hidden");
    logo.classList.add("hidden");
    title.textContent = `${sec.id}-bo'lim`;
    sub.textContent = sec.level;
  } else if (state.activeView === "bonus") {
    const pack = BONUS_PACKS.find(b => b.id === state.activeBonusId);
    backBtn.classList.remove("hidden");
    logo.classList.add("hidden");
    title.textContent = pack ? pack.title : "Maxsus to'plam";
    sub.textContent = "Qulflangan savol-javoblar";
  } else {
    backBtn.classList.add("hidden");
    logo.classList.remove("hidden");
    title.textContent = "React Uz";
    sub.textContent = getUserRank().label;
  }

  if (state.activeView === "wheel") {
    backBtn.classList.remove("hidden");
    logo.classList.add("hidden");
    title.textContent = "Yangi yil Barabani";
    sub.textContent = "10 ta maxsus sektor";
  } else if (state.activeView === "author") {
    backBtn.classList.remove("hidden");
    logo.classList.add("hidden");
    title.textContent = "Sayt Muallifi";
    sub.textContent = "Yaratuvchi ma'lumotlari";
  }

  ["home", "wheel", "qa_hub", "author", "profile"].forEach(id => {
    const isActive = (state.activeView === id) || (id === "home" && state.activeView === "section") || (id === "qa_hub" && state.activeView === "bonus");
    const btn = document.getElementById(`nav-${id}`);
    if (btn) {
      btn.className = `flex flex-col items-center justify-center gap-0.5 text-[10px] active:scale-95 transition-transform ${
        isActive ? "text-cyan-600 font-bold" : "text-slate-400 font-semibold"
      }`;
    }
    const dbtn = document.getElementById(`dnav-${id}`);
    if (dbtn) {
      dbtn.className = `px-3 py-1.5 rounded-lg text-xs transition-all ${
        isActive ? "bg-cyan-500/25 text-cyan-200 font-bold" : "text-slate-300 hover:text-white font-semibold"
      }`;
    }
  });
}
