// =========================================================================
// 2. SOUND ENGINE (Web Audio API — works offline on Android & iOS)
// =========================================================================
let soundEnabled = true;
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, duration, type = "sine", delay = 0, vol = 0.08) {
  if (!soundEnabled) return;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    gain.gain.setValueAtTime(vol, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration);
  } catch (e) {}
}

function playSound(kind) {
  if (!soundEnabled) return;
  if (kind === "correct") {
    playTone(523.25, 0.12, "sine", 0, 0.09);
    playTone(659.25, 0.16, "sine", 0.08, 0.09);
  } else if (kind === "wrong") {
    playTone(220, 0.15, "triangle", 0, 0.08);
    playTone(175, 0.2, "triangle", 0.1, 0.08);
  } else if (kind === "win") {
    playTone(523.25, 0.12, "sine", 0, 0.09);
    playTone(659.25, 0.12, "sine", 0.1, 0.09);
    playTone(783.99, 0.15, "sine", 0.2, 0.1);
    playTone(1046.5, 0.28, "sine", 0.32, 0.1);
  } else if (kind === "tap") {
    playTone(440, 0.04, "sine", 0, 0.03);
  }
}

function toggleSound() {
  soundEnabled = !soundEnabled;
  const btn = document.getElementById("soundToggleBtn");
  const icon = document.getElementById("soundIcon");
  if (icon) {
    icon.setAttribute("data-lucide", soundEnabled ? "volume-2" : "volume-x");
    lucide.createIcons();
  }
  if (btn) {
    btn.className = soundEnabled
      ? "w-8 h-8 rounded-full bg-white/10 border border-white/15 text-cyan-200 flex items-center justify-center active:scale-90 transition-transform"
      : "w-8 h-8 rounded-full bg-slate-800 border border-slate-700 text-slate-400 flex items-center justify-center active:scale-90 transition-transform";
  }
  if (soundEnabled) playSound("tap");
  showToast(soundEnabled ? "Ovozlar yoqildi 🔊" : "Ovozlar o'chirildi 🔇", "info");
}
