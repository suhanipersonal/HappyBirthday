/**
 * LUXURIOUS SOOTHING GLOSSY & CLAYMORPHIC BIRTHDAY EXPERIENCE
 * Special Edition for SOBI • 2nd December
 */

// ========================================================
// 1. SOOTHING INSTRUMENTAL AUDIO & FADE-IN SOUND MANAGER
// ========================================================
class SoothingSoundManager {
  constructor() {
    this.ctx = null;
    this.isMuted = true;
    this.bgmPlaying = false;
    this.melodyTimer = null;
    this.fadeTimer = null;
    this.customAudio = document.getElementById('customBgAudio');
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playMusicBoxNote(freq, duration = 1.2, gainLevel = 0.09) {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);

      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);
      osc2.detune.setValueAtTime(3, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1600, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + duration);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(gainLevel, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      const subGain = this.ctx.createGain();
      subGain.gain.setValueAtTime(0.22, now);

      osc1.connect(gain);
      osc2.connect(subGain);
      subGain.connect(gain);
      gain.connect(filter);
      filter.connect(this.ctx.destination);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration);
      osc2.stop(now + duration);
    } catch (e) {}
  }

  playPop() {
    this.playMusicBoxNote(587.33, 0.25, 0.1);
  }

  playChime() {
    this.playMusicBoxNote(783.99, 0.85, 0.1);
    setTimeout(() => this.playMusicBoxNote(1046.50, 1.0, 0.09), 90);
  }

  playClick() {
    this.playMusicBoxNote(440.00, 0.16, 0.07);
  }

  playSwitch() {
    this.playMusicBoxNote(329.63, 0.35, 0.12);
    setTimeout(() => this.playMusicBoxNote(659.25, 0.55, 0.12), 70);
  }

  playBlow() {
    if (this.isMuted) return;
    try {
      this.init();
      if (!this.ctx) return;
      const bufferSize = this.ctx.sampleRate * 0.42;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.45;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, this.ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(75, this.ctx.currentTime + 0.42);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.18, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.42);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start();
    } catch (e) {}
  }

  playFanfare() {
    const notes = [
      { f: 523.25, d: 0 },
      { f: 659.25, d: 120 },
      { f: 783.99, d: 240 },
      { f: 1046.50, d: 370 }
    ];
    notes.forEach(n => {
      setTimeout(() => this.playMusicBoxNote(n.f, 1.3, 0.11), n.d);
    });
  }

  startBgmIfMuted() {
    if (this.isMuted) {
      return this.toggleBgm();
    }
    return true;
  }

  toggleBgm() {
    this.init();
    this.isMuted = !this.isMuted;

    if (!this.isMuted) {
      if (this.customAudio && this.customAudio.getAttribute('src')) {
        this.customAudio.volume = 0.25;
        const playPromise = this.customAudio.play();
        if (playPromise !== undefined) {
          playPromise.then(() => {
            this.bgmPlaying = true;
            this.fadeInCustomAudio(0.55);
          }).catch((err) => {
            // Only fall back to synthesized lullaby if file failed to load (not if autoplay was blocked)
            if (!err || err.name !== 'NotAllowedError') {
              this.startSoothingLullaby();
            }
          });
          return true;
        }
      }
      this.startSoothingLullaby();
      return true;
    } else {
      this.stopBgm();
      return false;
    }
  }

  fadeInCustomAudio(targetVol) {
    if (!this.customAudio) return;
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    let vol = Math.max(0.18, this.customAudio.volume || 0.18);
    this.customAudio.volume = vol;
    this.fadeTimer = setInterval(() => {
      if (this.isMuted || !this.bgmPlaying) {
        clearInterval(this.fadeTimer);
        return;
      }
      vol = Math.min(targetVol, vol + 0.05);
      this.customAudio.volume = vol;
      if (vol >= targetVol) clearInterval(this.fadeTimer);
    }, 60);
  }

  startSoothingLullaby() {
    if (this.bgmPlaying) return;
    this.bgmPlaying = true;

    const arrangement = [
      { m: 293.66, b: 196.00, d: 460 },
      { m: 293.66, b: null,   d: 340 },
      { m: 329.63, b: 246.94, d: 680 },
      { m: 293.66, b: null,   d: 680 },
      { m: 392.00, b: 196.00, d: 720 },
      { m: 369.99, b: 293.66, d: 1350 },
      { m: 293.66, b: 146.83, d: 460 },
      { m: 293.66, b: null,   d: 340 },
      { m: 329.63, b: 220.00, d: 680 },
      { m: 293.66, b: null,   d: 680 },
      { m: 440.00, b: 293.66, d: 720 },
      { m: 392.00, b: 196.00, d: 1350 },
      { m: 293.66, b: 196.00, d: 460 },
      { m: 293.66, b: null,   d: 340 },
      { m: 587.33, b: 246.94, d: 680 },
      { m: 493.88, b: 196.00, d: 680 },
      { m: 392.00, b: 261.63, d: 720 },
      { m: 369.99, b: 220.00, d: 720 },
      { m: 329.63, b: 196.00, d: 1250 },
      { m: 523.25, b: 261.63, d: 460 },
      { m: 523.25, b: null,   d: 340 },
      { m: 493.88, b: 196.00, d: 680 },
      { m: 392.00, b: 246.94, d: 680 },
      { m: 440.00, b: 293.66, d: 780 },
      { m: 392.00, b: 196.00, d: 1650 }
    ];

    let noteIdx = 0;
    const playStep = () => {
      if (!this.bgmPlaying || this.isMuted) return;
      const cur = arrangement[noteIdx];
      if (cur.m) this.playMusicBoxNote(cur.m, cur.d / 1000 + 0.65, 0.1);
      if (cur.b) this.playMusicBoxNote(cur.b, cur.d / 1000 + 1.0, 0.07);
      noteIdx = (noteIdx + 1) % arrangement.length;
      this.melodyTimer = setTimeout(playStep, cur.d + 80);
    };

    playStep();
  }

  stopBgm() {
    this.bgmPlaying = false;
    if (this.melodyTimer) clearTimeout(this.melodyTimer);
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    if (this.customAudio) this.customAudio.pause();
  }
}

const sound = new SoothingSoundManager();

// ========================================================
// 2. AMBIENT CANVAS PARTICLES & CONFETTI
// ========================================================
class SmoothParticleEngine {
  constructor() {
    this.ambientCanvas = document.getElementById('ambientCanvas');
    this.confettiCanvas = document.getElementById('confettiCanvas');
    this.aCtx = this.ambientCanvas ? this.ambientCanvas.getContext('2d') : null;
    this.cCtx = this.confettiCanvas ? this.confettiCanvas.getContext('2d') : null;

    this.ambientStars = [];
    this.confettiParticles = [];

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.initAmbient();
    this.loop();
  }

  resize() {
    if (this.ambientCanvas && this.confettiCanvas) {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.ambientCanvas.width = this.width;
      this.ambientCanvas.height = this.height;
      this.confettiCanvas.width = this.width;
      this.confettiCanvas.height = this.height;
    }
  }

  initAmbient() {
    this.ambientStars = [];
    const count = Math.min(50, Math.floor(this.width / 24));
    for (let i = 0; i < count; i++) {
      this.ambientStars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 2.6 + 1.2,
        speedX: (Math.random() - 0.5) * 0.28,
        speedY: -Math.random() * 0.3 - 0.08,
        phase: Math.random() * Math.PI * 2,
        color: ['#ffb7c5', '#ffd1dc', '#ffe4e9', '#fffdfa', '#ffd700', '#e8d7ff'][Math.floor(Math.random() * 6)]
      });
    }
  }

  spawnConfetti(count = 65) {
    const colors = ['#f0567d', '#ff85a2', '#ffd700', '#ffaa80', '#d8b4e2', '#ffffff', '#5fd3a0'];
    for (let i = 0; i < count; i++) {
      this.confettiParticles.push({
        x: this.width * 0.5 + (Math.random() - 0.5) * 220,
        y: this.height * 0.42,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 1.2) * 13,
        size: Math.random() * 8 + 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 9,
        gravity: 0.28,
        alpha: 1,
        shape: Math.random() > 0.4 ? 'rect' : 'circle'
      });
    }
  }

  spawnLanternLights(burstCount = 5) {
    const colors = ['#ffd700', '#ffb7c5', '#ffdf78', '#ffe4e9', '#ffffff', '#ff9ebb'];
    for (let b = 0; b < burstCount; b++) {
      setTimeout(() => {
        const originX = this.width * 0.2 + Math.random() * (this.width * 0.6);
        const originY = this.height * 0.22 + Math.random() * (this.height * 0.35);
        for (let i = 0; i < 42; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = Math.random() * 7 + 2.5;
          this.confettiParticles.push({
            x: originX,
            y: originY,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: Math.random() * 4.5 + 2.5,
            color: colors[Math.floor(Math.random() * colors.length)],
            rotation: 0,
            vRot: 0,
            gravity: 0.14,
            alpha: 1,
            shape: 'circle'
          });
        }
        sound.playChime();
      }, b * 360);
    }
  }

  loop() {
    const now = Date.now() * 0.002;

    if (this.aCtx) {
      this.aCtx.clearRect(0, 0, this.width, this.height);
      this.ambientStars.forEach(s => {
        s.x += s.speedX;
        s.y += s.speedY;
        if (s.x < 0) s.x = this.width;
        if (s.x > this.width) s.x = 0;
        if (s.y < 0) s.y = this.height;
        if (s.y > this.height) s.y = 0;

        const alpha = 0.3 + 0.45 * (0.5 + 0.5 * Math.sin(now + s.phase));
        this.aCtx.save();
        this.aCtx.globalAlpha = alpha;
        this.aCtx.fillStyle = s.color;
        this.aCtx.beginPath();
        this.aCtx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        this.aCtx.fill();
        this.aCtx.restore();
      });
    }

    if (this.cCtx) {
      this.cCtx.clearRect(0, 0, this.width, this.height);
      for (let i = this.confettiParticles.length - 1; i >= 0; i--) {
        const cp = this.confettiParticles[i];
        cp.x += cp.vx;
        cp.y += cp.vy;
        cp.vy += cp.gravity;
        cp.rotation += cp.vRot;
        cp.alpha -= 0.008;

        if (cp.alpha <= 0 || cp.y > this.height + 20) {
          this.confettiParticles.splice(i, 1);
          continue;
        }

        this.cCtx.save();
        this.cCtx.globalAlpha = Math.max(0, cp.alpha);
        this.cCtx.translate(cp.x, cp.y);
        this.cCtx.rotate((cp.rotation * Math.PI) / 180);
        this.cCtx.fillStyle = cp.color;

        if (cp.shape === 'rect') {
          this.cCtx.fillRect(-cp.size / 2, -cp.size / 2, cp.size, cp.size * 0.6);
        } else {
          this.cCtx.beginPath();
          this.cCtx.arc(0, 0, cp.size / 2, 0, Math.PI * 2);
          this.cCtx.fill();
        }
        this.cCtx.restore();
      }
    }

    requestAnimationFrame(() => this.loop());
  }
}

let particleEngine = null;

// ========================================================
// 3. INTERACTIVE NIGHT SKY CONSTELLATION ("S O B I")
// ========================================================
class SobiSkyConstellation {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.lanterns = [];
    this.stars = [];
    this.litCount = 0;
    this.maxLit = 8;
    this.completed = false;
    this.hintEl = document.getElementById('constellationHint');
    this.badgeEl = document.getElementById('skyCompleteMsg');

    // Normalized constellation nodes spelling S O B I gently across sky
    this.constellationNodes = [
      // 'S'
      { x: 0.16, y: 0.34 }, { x: 0.12, y: 0.44 }, { x: 0.18, y: 0.56 }, { x: 0.12, y: 0.66 },
      // 'O'
      { x: 0.34, y: 0.36 }, { x: 0.42, y: 0.36 }, { x: 0.42, y: 0.64 }, { x: 0.34, y: 0.64 },
      // 'B'
      { x: 0.56, y: 0.34 }, { x: 0.56, y: 0.66 }, { x: 0.65, y: 0.42 }, { x: 0.65, y: 0.58 },
      // 'I'
      { x: 0.82, y: 0.34 }, { x: 0.82, y: 0.66 }
    ];

    this.constellationEdges = [
      [0, 1], [1, 2], [2, 3],           // S
      [4, 5], [5, 6], [6, 7], [7, 4],   // O
      [8, 9], [8, 10], [10, 8], [8, 11], [11, 9], // B
      [12, 13]                          // I
    ];

    if (this.canvas) {
      this.resize();
      window.addEventListener('resize', () => this.resize());
      this.initBgStars();
      this.canvas.addEventListener('pointerdown', (e) => this.handleTap(e));
      this.loop();
    }
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    this.w = rect.width || 600;
    this.h = rect.height || 290;
    this.canvas.width = this.w;
    this.canvas.height = this.h;
  }

  initBgStars() {
    this.stars = [];
    for (let i = 0; i < 65; i++) {
      this.stars.push({
        x: Math.random(),
        y: Math.random(),
        r: Math.random() * 1.5 + 0.5,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  handleTap(e) {
    if (!this.canvas) return;
    this.resize();
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Launch warm glowing lantern from tap point
    this.lanterns.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -(Math.random() * 0.7 + 0.65),
      scale: Math.random() * 0.35 + 0.8,
      alpha: 1,
      swayPhase: Math.random() * Math.PI * 2
    });

    sound.playChime();

    if (this.litCount < this.maxLit) {
      this.litCount++;
      if (this.hintEl) {
        this.hintEl.textContent =
          this.litCount < this.maxLit
            ? `Tap inside the sky to release lanterns & light the stars... (${this.litCount} / ${this.maxLit} stars lit)`
            : `All stars are glowing for Sobi! Keep launching lanterns anytime ✨`;
      }

      if (this.litCount >= this.maxLit && !this.completed) {
        this.completed = true;
        sound.playFanfare();
        if (this.badgeEl) this.badgeEl.classList.add('visible');
        if (particleEngine) particleEngine.spawnLanternLights(4);
      }
    }
  }

  reset() {
    this.litCount = 0;
    this.completed = false;
    this.lanterns = [];
    if (this.hintEl) {
      this.hintEl.textContent = `Tap anywhere inside the sky below to release lanterns and light up the stars... (0 / ${this.maxLit} stars lit)`;
    }
    if (this.badgeEl) this.badgeEl.classList.remove('visible');
  }

  loop() {
    if (!this.ctx) return;
    const t = Date.now() * 0.002;
    this.ctx.clearRect(0, 0, this.w, this.h);

    // 1. Twinkling background stars
    this.stars.forEach(s => {
      const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t + s.phase));
      this.ctx.fillStyle = `rgba(255, 245, 250, ${a})`;
      this.ctx.beginPath();
      this.ctx.arc(s.x * this.w, s.y * this.h, s.r, 0, Math.PI * 2);
      this.ctx.fill();
    });

    // 2. Constellation progress & edges
    const progress = this.litCount / this.maxLit;
    const unlockedNodes = Math.floor(progress * this.constellationNodes.length);

    if (unlockedNodes > 1) {
      this.ctx.save();
      this.ctx.strokeStyle = `rgba(255, 223, 120, ${0.22 + progress * 0.45})`;
      this.ctx.lineWidth = 1.6;
      this.ctx.setLineDash([5, 5]);
      this.constellationEdges.forEach(([a, b]) => {
        if (a < unlockedNodes && b < unlockedNodes) {
          const nA = this.constellationNodes[a];
          const nB = this.constellationNodes[b];
          this.ctx.beginPath();
          this.ctx.moveTo(nA.x * this.w, nA.y * this.h);
          this.ctx.lineTo(nB.x * this.w, nB.y * this.h);
          this.ctx.stroke();
        }
      });
      this.ctx.restore();
    }

    // 3. Draw constellation stars
    this.constellationNodes.forEach((n, idx) => {
      const isLit = idx < unlockedNodes;
      const sx = n.x * this.w;
      const sy = n.y * this.h;
      this.ctx.save();
      if (isLit) {
        const glow = this.ctx.createRadialGradient(sx, sy, 1, sx, sy, 14);
        glow.addColorStop(0, 'rgba(255, 235, 140, 0.95)');
        glow.addColorStop(0.5, 'rgba(255, 158, 187, 0.45)');
        glow.addColorStop(1, 'rgba(255, 158, 187, 0)');
        this.ctx.fillStyle = glow;
        this.ctx.beginPath();
        this.ctx.arc(sx, sy, 14, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.fillStyle = '#fff9d6';
        this.ctx.beginPath();
        this.ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
        this.ctx.fill();
      } else {
        this.ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
        this.ctx.beginPath();
        this.ctx.arc(sx, sy, 1.8, 0, Math.PI * 2);
        this.ctx.fill();
      }
      this.ctx.restore();
    });

    // 4. Floating Sky Lanterns
    for (let i = this.lanterns.length - 1; i >= 0; i--) {
      const l = this.lanterns[i];
      l.x += l.vx + Math.sin(t + l.swayPhase) * 0.25;
      l.y += l.vy;
      if (l.y < 30) l.alpha -= 0.015;

      if (l.alpha <= 0 || l.y < -30) {
        this.lanterns.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0, l.alpha);
      this.ctx.translate(l.x, l.y);
      this.ctx.scale(l.scale, l.scale);

      // Warm lantern aura
      const aura = this.ctx.createRadialGradient(0, 0, 2, 0, 0, 24);
      aura.addColorStop(0, 'rgba(255, 220, 120, 0.85)');
      aura.addColorStop(0.6, 'rgba(255, 133, 162, 0.3)');
      aura.addColorStop(1, 'rgba(255, 133, 162, 0)');
      this.ctx.fillStyle = aura;
      this.ctx.beginPath();
      this.ctx.arc(0, 0, 24, 0, Math.PI * 2);
      this.ctx.fill();

      // Lantern body
      this.ctx.fillStyle = '#ffb36b';
      this.ctx.beginPath();
      this.ctx.roundRect(-8, -11, 16, 20, 5);
      this.ctx.fill();

      this.ctx.fillStyle = '#fff5cc';
      this.ctx.beginPath();
      this.ctx.arc(0, 2, 4.5, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.restore();
    }

    requestAnimationFrame(() => this.loop());
  }
}

let skyConstellation = null;

// ========================================================
// 4. MAIN INTERACTIVE FLOW
// ========================================================
document.addEventListener('DOMContentLoaded', () => {
  particleEngine = new SmoothParticleEngine();
  skyConstellation = new SobiSkyConstellation('sobiSkyCanvas');

  // --------------------------------------------------------
  // Top Nav Audio & Sparkle Controls
  // --------------------------------------------------------
  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const sparkleToggleBtn = document.getElementById('sparkleToggleBtn');
  const magicCursor = document.getElementById('magicCursor');
  let sparkleEnabled = true;

  function syncMusicButtonUI(isPlaying) {
    if (!musicToggleBtn) return;
    const label = musicToggleBtn.querySelector('.btn-label');
    if (isPlaying) {
      musicToggleBtn.classList.add('active');
      if (label) label.textContent = 'Music: On 🎵';
    } else {
      musicToggleBtn.classList.remove('active');
      if (label) label.textContent = 'Music: Off';
    }
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', () => {
      if (!sound.bgmPlaying && !sound.isMuted) {
        // Autoplay was waiting for a gesture; clicking Music button starts it rather than muting
        sound.isMuted = true;
      }
      const isPlaying = sound.toggleBgm();
      userManuallyPaused = !isPlaying;
      syncMusicButtonUI(isPlaying);
      showToast(isPlaying ? 'Playing birthday music 🎶' : 'Music paused 🔇');
    });
  }

  // Turn music ON by default on page load, and keep retrying cleanly on first user activation if browser blocked autoplay
  let userManuallyPaused = false;
  sound.isMuted = false;
  syncMusicButtonUI(true);

  const activationEvents = ['click', 'touchend', 'keydown'];

  function detachActivationListeners() {
    activationEvents.forEach(evt => {
      window.removeEventListener(evt, unlockAudioOnFirstGesture, true);
    });
  }

  function attemptPlayCustomOrFallback() {
    if (userManuallyPaused || sound.bgmPlaying) return;
    sound.init();

    if (sound.customAudio && sound.customAudio.getAttribute('src')) {
      sound.customAudio.muted = false;
      sound.customAudio.volume = 0.25;
      const playPromise = sound.customAudio.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          sound.bgmPlaying = true;
          sound.fadeInCustomAudio(0.55);
          syncMusicButtonUI(true);
          detachActivationListeners();
        }).catch((err) => {
          if (!err || err.name !== 'NotAllowedError') {
            sound.startSoothingLullaby();
            syncMusicButtonUI(true);
            detachActivationListeners();
          }
        });
      }
    } else {
      sound.startSoothingLullaby();
      syncMusicButtonUI(true);
      detachActivationListeners();
    }
  }

  function unlockAudioOnFirstGesture(e) {
    if (e.target && e.target.closest && e.target.closest('#musicToggleBtn')) return;
    if (!userManuallyPaused && !sound.bgmPlaying) {
      sound.isMuted = false;
      attemptPlayCustomOrFallback();
    }
  }

  // Try immediate autoplay on load
  attemptPlayCustomOrFallback();

  // If browser blocked cold autoplay, capture first click/tap/key anywhere on the page
  activationEvents.forEach(evt => {
    window.addEventListener(evt, unlockAudioOnFirstGesture, true);
  });

  if (sparkleToggleBtn) {
    sparkleToggleBtn.addEventListener('click', () => {
      sparkleEnabled = !sparkleEnabled;
      sparkleToggleBtn.style.opacity = sparkleEnabled ? '1' : '0.5';
      showToast(sparkleEnabled ? 'Sparkles on ✨' : 'Sparkles off');
    });
  }

  let lastSparkleTime = 0;
  window.addEventListener('mousemove', (e) => {
    if (magicCursor) {
      magicCursor.style.left = `${e.clientX}px`;
      magicCursor.style.top = `${e.clientY}px`;
    }
    if (!sparkleEnabled) return;
    const now = Date.now();
    if (now - lastSparkleTime > 75) {
      lastSparkleTime = now;
      spawnSparkleAt(e.clientX, e.clientY);
    }
  });

  function spawnSparkleAt(x, y, symbols = ['✨', '💖', '⭐', '🌸', '✦']) {
    const p = document.createElement('div');
    p.className = 'sparkle-particle';
    p.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.random() * 32 + 14;
    p.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
    p.style.setProperty('--ty', `${Math.sin(angle) * dist}px`);
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 900);
  }

  // --------------------------------------------------------
  // Step Navigation
  // --------------------------------------------------------
  let currentStep = 0;
  const totalSteps = 7;
  const sections = {};
  for (let i = 0; i <= totalSteps; i++) {
    sections[i] = document.getElementById(`step${i}`);
  }
  const dots = document.querySelectorAll('.chapter-dots .dot');
  const askNoBtn = document.getElementById('askNoBtn');
  const askButtonsRow = document.getElementById('askButtonsRow');

  function dockNoButtonBack() {
    if (!askNoBtn || !askButtonsRow) return;
    askNoBtn.classList.remove('is-floating');
    askNoBtn.style.left = '';
    askNoBtn.style.top = '';
    if (askNoBtn.parentElement !== askButtonsRow) {
      askButtonsRow.appendChild(askNoBtn);
    }
  }

  function goToStep(stepNum) {
    if (stepNum < 0 || stepNum > totalSteps) return;
    const prevSec = sections[currentStep];
    const nextSec = sections[stepNum];
    currentStep = stepNum;

    if (stepNum !== 0) {
      dockNoButtonBack();
    }

    // Ensure sky canvas resizes cleanly when Step 7 opens
    if (stepNum === 7 && skyConstellation) {
      setTimeout(() => skyConstellation.resize(), 480);
    }

    if (stepNum === 2) {
      document.body.classList.add('theme-dark-room');
    } else {
      document.body.classList.remove('theme-dark-room');
    }

    if (prevSec && prevSec !== nextSec) {
      prevSec.style.opacity = '0';
      prevSec.style.filter = 'blur(8px)';
      prevSec.style.transform = 'translate3d(0, -18px, 0) scale(0.98)';

      setTimeout(() => {
        prevSec.classList.remove('active');
        prevSec.style.opacity = '';
        prevSec.style.filter = '';
        prevSec.style.transform = '';

        if (nextSec) nextSec.classList.add('active');
      }, 420);
    } else if (nextSec) {
      nextSec.classList.add('active');
    }

    dots.forEach(d => {
      const s = parseInt(d.getAttribute('data-step'), 10);
      d.classList.toggle('active', s === stepNum);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
    sound.playChime();
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const s = parseInt(dot.getAttribute('data-step'), 10);
      goToStep(s);
    });
  });

  // --------------------------------------------------------
  // PAGE 0: YES / NO GATE (NO NEVER DISAPPEARS — MOVES EVERY CLICK)
  // --------------------------------------------------------
  const askYesBtn = document.getElementById('askYesBtn');
  const duduSpeech = document.getElementById('duduSpeech');
  const duduCharacter = document.getElementById('duduCharacter');
  const duduEyesNormal = document.getElementById('duduEyesNormal');
  const duduEyesPleading = document.getElementById('duduEyesPleading');
  const duduEyesExcited = document.getElementById('duduEyesExcited');
  const duduMouth = document.getElementById('duduMouth');
  const askTitle = document.getElementById('askTitle');
  const askSubtitle = document.getElementById('askSubtitle');

  const duduPleas = [
    "Pls don't say no 🥺",
    "Hey! Why are you pressing no 😭",
    "Come on, I actually worked hard on this!",
    "Just click yes already!! 🐾",
    "Nice try, now click yes pls 😂💖"
  ];
  let noAttempts = 0;
  let yesClicked = false;

  function setDuduExpression(mode) {
    if (!duduEyesNormal || !duduEyesPleading || !duduEyesExcited) return;
    duduEyesNormal.classList.toggle('hidden', mode !== 'normal');
    duduEyesPleading.classList.toggle('hidden', mode !== 'pleading');
    duduEyesExcited.classList.toggle('hidden', mode !== 'excited');

    if (duduMouth) {
      if (mode === 'pleading') {
        duduMouth.setAttribute('d', 'M93 101 Q100 95 107 101');
      } else if (mode === 'excited') {
        duduMouth.setAttribute('d', 'M91 96 Q100 107 109 96');
      } else {
        duduMouth.setAttribute('d', 'M93 97 Q100 103 107 97');
      }
    }
  }

  function moveNoButtonAcrossPage(e) {
    if (yesClicked || !askNoBtn || currentStep !== 0) return;
    if (e) e.preventDefault();

    noAttempts++;
    sound.playClick();

    setDuduExpression('pleading');
    if (duduCharacter) {
      duduCharacter.classList.remove('sad-wiggle');
      void duduCharacter.offsetWidth;
      duduCharacter.classList.add('sad-wiggle');
    }

    if (duduSpeech) {
      duduSpeech.textContent = duduPleas[(noAttempts - 1) % duduPleas.length];
    }

    const rect = askNoBtn.getBoundingClientRect();
    const btnWidth = rect.width || 105;
    const btnHeight = rect.height || 50;

    // Reparent onto document.body so it NEVER gets clipped by card overflow or transform!
    if (askNoBtn.parentElement !== document.body) {
      askNoBtn.style.left = `${rect.left}px`;
      askNoBtn.style.top = `${rect.top}px`;
      askNoBtn.classList.add('is-floating');
      document.body.appendChild(askNoBtn);
      void askNoBtn.offsetWidth;
    }

    const padX = 24;
    const minTop = 105;
    const padBottom = 28;
    const maxX = Math.max(padX + 10, window.innerWidth - btnWidth - padX);
    const maxY = Math.max(minTop + 10, window.innerHeight - btnHeight - padBottom);

    // Pick a spot noticeably different from its current position so it clearly hops!
    let nextX = padX + Math.random() * (maxX - padX);
    let nextY = minTop + Math.random() * (maxY - minTop);
    for (let attempt = 0; attempt < 5; attempt++) {
      const dx = nextX - rect.left;
      const dy = nextY - rect.top;
      if (Math.hypot(dx, dy) > 120) break;
      nextX = padX + Math.random() * (maxX - padX);
      nextY = minTop + Math.random() * (maxY - minTop);
    }

    askNoBtn.style.left = `${Math.round(nextX)}px`;
    askNoBtn.style.top = `${Math.round(nextY)}px`;
  }

  if (askNoBtn) {
    askNoBtn.addEventListener('click', moveNoButtonAcrossPage);
  }

  if (askYesBtn) {
    askYesBtn.addEventListener('click', () => {
      if (yesClicked) return;
      yesClicked = true;

      const playing = sound.startBgmIfMuted();
      syncMusicButtonUI(playing);
      sound.playFanfare();
      particleEngine.spawnConfetti(65);

      if (askNoBtn) askNoBtn.classList.add('hidden');
      dockNoButtonBack();
      if (askButtonsRow) askButtonsRow.style.opacity = '0';

      setDuduExpression('excited');
      if (duduCharacter) {
        duduCharacter.classList.remove('sad-wiggle');
        duduCharacter.classList.add('happy-jump');
      }
      if (duduSpeech) {
        duduSpeech.textContent = "Hehe, I knew you wanted to see it! 🥰";
      }
      if (askTitle) {
        askTitle.innerHTML = `Yes! I knew you are <span class="highlight-pink">excited!</span> 🥰✨`;
      }
      if (askSubtitle) {
        askSubtitle.textContent = "Okay wait, opening it for you right now...";
      }

      setTimeout(() => {
        goToStep(1);
      }, 1750);
    });
  }

  // --------------------------------------------------------
  // PAGE 1: DESIGNER ENVELOPE
  // --------------------------------------------------------
  const designerEnvelope = document.getElementById('designerEnvelope');
  const waxSeal = document.getElementById('waxSeal');
  const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
  const proceedToDarkBtn = document.getElementById('proceedToDarkBtn');
  let envelopeOpened = false;

  function triggerOpenEnvelope() {
    if (envelopeOpened) return;
    envelopeOpened = true;
    sound.init();
    sound.playPop();

    if (designerEnvelope) designerEnvelope.classList.add('opened');
    particleEngine.spawnConfetti(50);
    showToast('Envelope opened! 💌');

    setTimeout(() => {
      sound.playFanfare();
      if (openEnvelopeBtn) openEnvelopeBtn.classList.add('hidden');
      if (proceedToDarkBtn) proceedToDarkBtn.classList.remove('hidden');
    }, 800);
  }

  if (waxSeal) waxSeal.addEventListener('click', (e) => { e.stopPropagation(); triggerOpenEnvelope(); });
  if (openEnvelopeBtn) openEnvelopeBtn.addEventListener('click', triggerOpenEnvelope);
  if (designerEnvelope) {
    designerEnvelope.addEventListener('click', () => {
      if (!envelopeOpened) triggerOpenEnvelope();
    });
  }
  if (proceedToDarkBtn) {
    proceedToDarkBtn.addEventListener('click', () => goToStep(2));
  }

  // --------------------------------------------------------
  // PAGE 2: DARK ROOM -> DAWN BLOOM
  // --------------------------------------------------------
  const lightSwitchBtn = document.getElementById('lightSwitchBtn');
  const cuteBulb = document.getElementById('cuteBulb');
  const dawnBloomOverlay = document.getElementById('dawnBloomOverlay');

  function turnOnTheLights() {
    sound.init();
    sound.playSwitch();
    if (dawnBloomOverlay) dawnBloomOverlay.classList.add('bloom');

    setTimeout(() => {
      sound.playFanfare();
      particleEngine.spawnConfetti(85);
      goToStep(3);
      setTimeout(() => {
        if (dawnBloomOverlay) dawnBloomOverlay.classList.remove('bloom');
      }, 350);
      showToast('Happy Birthday Sobi! 🎉');
    }, 550);
  }

  if (lightSwitchBtn) lightSwitchBtn.addEventListener('click', turnOnTheLights);
  if (cuteBulb) cuteBulb.addEventListener('click', turnOnTheLights);

  // --------------------------------------------------------
  // PAGE 3: PARTY REVEAL -> CAKE
  // --------------------------------------------------------
  const goToCakeBtn = document.getElementById('goToCakeBtn');
  if (goToCakeBtn) {
    goToCakeBtn.addEventListener('click', () => goToStep(4));
  }

  // --------------------------------------------------------
  // PAGE 4: CANDLES -> PICK UP KNIFE ANYWHERE ON PAGE & CUT CAKE
  // --------------------------------------------------------
  const candles = document.querySelectorAll('.candle');
  const blowCandlesBtn = document.getElementById('blowCandlesBtn');
  const makeWishBtn = document.getElementById('makeWishBtn');
  const cakeInstruction = document.getElementById('cakeInstruction');
  const birthdayCake = document.getElementById('birthdayCake');

  const knifeDock = document.getElementById('knifeDock');
  const draggableKnife = document.getElementById('draggableKnife');
  const knifeGrabLabel = document.getElementById('knifeGrabLabel');
  const cutGuideOverlay = document.getElementById('cutGuideOverlay');
  const cutLiveSeam = document.getElementById('cutLiveSeam');
  const cutProgressPill = document.getElementById('cutProgressPill');
  const cutBarFill = document.getElementById('cutBarFill');
  const servedSlice = document.getElementById('servedSlice');

  let candlesBlownCount = 0;
  let cakeIsCut = false;
  let knifeHeld = false;
  let maxCutPercent = 0;
  let dragStartPos = { x: 0, y: 0 };

  function blowCandle(candleElem) {
    if (candleElem.classList.contains('blown-out')) return;
    candleElem.classList.add('blown-out');
    candlesBlownCount++;
    sound.playBlow();

    if (candlesBlownCount >= candles.length) {
      onAllCandlesBlown();
    }
  }

  candles.forEach(candle => {
    candle.addEventListener('click', () => blowCandle(candle));
  });

  if (blowCandlesBtn) {
    blowCandlesBtn.addEventListener('click', () => {
      candles.forEach((c, idx) => {
        setTimeout(() => blowCandle(c), idx * 140);
      });
    });
  }

  function onAllCandlesBlown() {
    sound.playChime();
    if (cakeInstruction) {
      cakeInstruction.textContent = 'Now click & pick up the knife with your cursor, carry it over the cake, and drag down to cut!';
    }
    if (blowCandlesBtn) blowCandlesBtn.classList.add('hidden');
    if (knifeDock) knifeDock.classList.remove('hidden');
    if (cutGuideOverlay) cutGuideOverlay.classList.remove('hidden');
    showToast('Pick up the knife and drag down across the cake! 🔪');
  }

  function dockKnifeBack() {
    knifeHeld = false;
    if (!draggableKnife || !knifeDock) return;
    draggableKnife.classList.remove('dragging');
    draggableKnife.style.left = '';
    draggableKnife.style.top = '';
    if (draggableKnife.parentElement !== knifeDock) {
      knifeDock.appendChild(draggableKnife);
    }
    if (knifeGrabLabel) knifeGrabLabel.classList.remove('hidden');
  }

  function moveKnifeToCursor(clientX, clientY) {
    if (!draggableKnife) return;
    draggableKnife.style.left = `${clientX - 36}px`;
    draggableKnife.style.top = `${clientY - 14}px`;
  }

  function pickUpKnife(e) {
    if (cakeIsCut || candlesBlownCount < candles.length) return;
    e.preventDefault();
    e.stopPropagation();

    knifeHeld = true;
    dragStartPos = { x: e.clientX, y: e.clientY };
    sound.playClick();

    // Reparent onto document.body so cursor carries the knife smoothly ANYWHERE on the page!
    if (draggableKnife && draggableKnife.parentElement !== document.body) {
      document.body.appendChild(draggableKnife);
    }
    if (draggableKnife) {
      draggableKnife.classList.add('dragging');
      moveKnifeToCursor(e.clientX, e.clientY);
    }
    if (knifeGrabLabel) knifeGrabLabel.classList.add('hidden');
    if (cutProgressPill) cutProgressPill.classList.remove('hidden');
  }

  function handleCursorKnifeMove(e) {
    if (!knifeHeld || cakeIsCut) return;
    moveKnifeToCursor(e.clientX, e.clientY);

    if (!birthdayCake) return;
    const cakeRect = birthdayCake.getBoundingClientRect();

    // Slicing zone on the right side of the cake
    const withinX = e.clientX >= cakeRect.left + 15 && e.clientX <= cakeRect.right + 25;
    const topY = cakeRect.top + 8;
    const bottomY = cakeRect.bottom - 18;

    if (withinX && e.clientY >= topY - 15 && e.clientY <= bottomY + 35) {
      const progress = Math.min(100, Math.max(0, ((e.clientY - topY) / (bottomY - topY)) * 100));
      if (progress > maxCutPercent) {
        maxCutPercent = progress;
        if (cutLiveSeam) cutLiveSeam.style.height = `${maxCutPercent}%`;
        if (cutBarFill) cutBarFill.style.width = `${maxCutPercent}%`;

        if (Math.random() > 0.55) {
          spawnSparkleAt(e.clientX, e.clientY, ['🍓', '✨', '🍰']);
        }
      }

      if (maxCutPercent >= 95) {
        completeCakeCut();
      }
    }
  }

  function handleCursorKnifeRelease(e) {
    if (!knifeHeld || cakeIsCut) return;
    const movedDist = Math.hypot(e.clientX - dragStartPos.x, e.clientY - dragStartPos.y);

    // If he just clicked once to pick up the knife (tiny movement), keep it attached to cursor so he can freely bring it over the cake!
    if (movedDist < 16) {
      showToast('Knife in hand! Move down through the cake to cut it 🔪');
      return;
    }

    // If he dragged & released mid-air without finishing the cut, keep it held or dock cleanly if away from cake
    if (maxCutPercent < 95) {
      showToast('Keep dragging all the way down through the cake to slice! 🍰');
    }
  }

  function completeCakeCut() {
    if (cakeIsCut) return;
    cakeIsCut = true;
    knifeHeld = false;

    sound.playPop();
    dockKnifeBack();
    if (knifeDock) knifeDock.classList.add('hidden');
    if (cutProgressPill) cutProgressPill.classList.add('hidden');
    if (cutGuideOverlay) cutGuideOverlay.classList.add('hidden');

    // Trigger visible split cake with inner sponge/cream layers + separated wedge slice!
    if (birthdayCake) birthdayCake.classList.add('cake-sliced');

    setTimeout(() => {
      sound.playFanfare();
      particleEngine.spawnConfetti(75);
      if (servedSlice) servedSlice.classList.remove('hidden');
      if (makeWishBtn) makeWishBtn.classList.remove('hidden');
      if (cakeInstruction) {
        cakeInstruction.textContent = 'Look at that slice! Now close your eyes and make a birthday wish. 🌟';
      }
      showToast('Cake cut! First slice is yours, Sobi 🍰🍓');
    }, 550);
  }

  if (draggableKnife) {
    draggableKnife.addEventListener('pointerdown', pickUpKnife);
  }
  window.addEventListener('pointermove', handleCursorKnifeMove);
  window.addEventListener('pointerup', handleCursorKnifeRelease);

  // Wish Modal
  const wishModal = document.getElementById('wishModal');
  const wishInputBox = document.getElementById('wishInputBox');
  const sobiWishInput = document.getElementById('sobiWishInput');
  const releaseLanternBtn = document.getElementById('releaseLanternBtn');
  const wishRitualStage = document.getElementById('wishRitualStage');
  const risingLantern = document.getElementById('risingLantern');
  const wishTimer = document.getElementById('wishTimer');
  const wishStatus = document.getElementById('wishStatus');
  const finishWishBtn = document.getElementById('finishWishBtn');
  const savedWishDisplay = document.getElementById('savedWishDisplay');
  let savedWishText = '';

  if (makeWishBtn) {
    makeWishBtn.addEventListener('click', () => {
      if (wishModal) wishModal.classList.remove('hidden');
      sound.playChime();
    });
  }

  if (releaseLanternBtn) {
    releaseLanternBtn.addEventListener('click', () => {
      savedWishText = sobiWishInput ? sobiWishInput.value.trim() : '';
      if (savedWishDisplay) {
        savedWishDisplay.textContent = savedWishText ? `"${savedWishText}"` : `"safe in your heart"`;
      }

      if (wishInputBox) wishInputBox.classList.add('hidden');
      if (wishRitualStage) wishRitualStage.classList.remove('hidden');

      let secondsLeft = 4;
      if (wishTimer) wishTimer.textContent = secondsLeft;
      if (wishStatus) wishStatus.textContent = 'Keep your eyes closed for a few seconds...';

      sound.playChime();

      const interval = setInterval(() => {
        secondsLeft--;
        if (wishTimer) wishTimer.textContent = secondsLeft > 0 ? secondsLeft : '🏮';
        sound.playMusicBoxNote(480 + (4 - secondsLeft) * 90, 0.5, 0.11);

        if (secondsLeft <= 0) {
          clearInterval(interval);
          if (risingLantern) risingLantern.classList.add('launched');
          if (wishStatus) {
            wishStatus.textContent = 'Done. I really hope it comes true for you 💖';
          }
          sound.playFanfare();
          particleEngine.spawnLanternLights(3);
          if (finishWishBtn) finishWishBtn.classList.remove('hidden');
        }
      }, 1000);
    });
  }

  if (finishWishBtn) {
    finishWishBtn.addEventListener('click', () => {
      if (wishModal) wishModal.classList.add('hidden');
      goToStep(5);
    });
  }

  // --------------------------------------------------------
  // PAGE 5: REVERSIBLE FEELINGS CARD
  // --------------------------------------------------------
  const feelingsFlipCard = document.getElementById('feelingsFlipCard');
  const flipToBackBtn = document.getElementById('flipToBackBtn');
  const flipToFrontBtn = document.getElementById('flipToFrontBtn');
  const goToMemoriesBtn = document.getElementById('goToMemoriesBtn');

  if (flipToBackBtn && feelingsFlipCard) {
    flipToBackBtn.addEventListener('click', () => {
      sound.playPop();
      feelingsFlipCard.classList.add('is-flipped');
    });
  }

  if (flipToFrontBtn && feelingsFlipCard) {
    flipToFrontBtn.addEventListener('click', () => {
      sound.playPop();
      feelingsFlipCard.classList.remove('is-flipped');
    });
  }

  if (goToMemoriesBtn) {
    goToMemoriesBtn.addEventListener('click', () => goToStep(6));
  }

  // --------------------------------------------------------
  // PAGE 6: MEMORIES POLAROID LIGHTBOX
  // --------------------------------------------------------
  const polaroidItems = document.querySelectorAll('.polaroid-item');
  const polaroidModal = document.getElementById('polaroidModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalImgContainer = document.getElementById('modalImgContainer');
  const modalTitle = document.getElementById('modalTitle');
  const modalNote = document.getElementById('modalNote');
  const goToGiftsBtn = document.getElementById('goToGiftsBtn');

  polaroidItems.forEach(item => {
    item.addEventListener('click', () => {
      const title = item.getAttribute('data-title');
      const note = item.getAttribute('data-note');
      const realImg = item.querySelector('.polaroid-real-img');

      if (modalTitle) modalTitle.textContent = title;
      if (modalNote) modalNote.textContent = note;
      if (modalImgContainer && realImg) {
        modalImgContainer.innerHTML = `<img src="${realImg.src}" alt="${title}">`;
      }
      if (polaroidModal) polaroidModal.classList.remove('hidden');
      sound.playChime();
    });
  });

  function closePolaroidModal() {
    if (polaroidModal) polaroidModal.classList.add('hidden');
  }
  if (modalBackdrop) modalBackdrop.addEventListener('click', closePolaroidModal);
  if (closeModalBtn) closeModalBtn.addEventListener('click', closePolaroidModal);

  if (goToGiftsBtn) {
    goToGiftsBtn.addEventListener('click', () => goToStep(7));
  }

  // --------------------------------------------------------
  // PAGE 7: 3 COUPONS + OPEN WHEN + JAR + DOWNLOAD KEEPSAKE
  // --------------------------------------------------------
  document.querySelectorAll('.golden-coupon').forEach(coupon => {
    coupon.addEventListener('click', () => {
      if (coupon.classList.contains('unsealed')) return;
      coupon.classList.add('unsealed');
      sound.playFanfare();
      particleEngine.spawnConfetti(35);
      showToast('Coupon unlocked! Ask me anytime 🎟️');
    });
  });

  const openWhenModal = document.getElementById('openWhenModal');
  const owBackdrop = document.getElementById('owBackdrop');
  const closeOwBtn = document.getElementById('closeOwBtn');
  const owTitle = document.getElementById('owTitle');
  const owBody = document.getElementById('owBody');

  document.querySelectorAll('.open-when-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      sound.playChime();
      if (owTitle) owTitle.textContent = btn.getAttribute('data-ow-title');
      if (owBody) owBody.textContent = btn.getAttribute('data-ow-msg');
      if (openWhenModal) openWhenModal.classList.remove('hidden');
    });
  });

  function closeOwModal() {
    if (openWhenModal) openWhenModal.classList.add('hidden');
  }
  if (owBackdrop) owBackdrop.addEventListener('click', closeOwModal);
  if (closeOwBtn) closeOwBtn.addEventListener('click', closeOwModal);

  const drawReasonBtn = document.getElementById('drawReasonBtn');
  const reasonText = document.getElementById('reasonText');
  const clayGlassJar = document.getElementById('clayGlassJar');

  const simpleReminders = [
    "Your smile genuinely makes my whole day better. ☀️",
    "You're one of the kindest people I know, even when you don't realize it. 🧸",
    "2nd December will always be a special day to me because of you. ✨",
    "I never have to pretend around you—being with you just feels easy. 💖",
    "The way you notice little things and actually care means so much. 🌸",
    "Late-night talks with you are honestly my favorite part of the day. 🌙",
    "No matter what's going on, you always handle things with so much strength. 👑",
    "You deserve every bit of happiness and peace coming your way. 💫",
    "Thank you for always staying by my side without making it a big deal. 💕",
    "Life is just way funnier and warmer with you around, Sobi. 🍯"
  ];

  let lastReasonIdx = -1;
  function drawStarReason() {
    sound.playChime();
    if (clayGlassJar) {
      clayGlassJar.style.transform = 'scale(1.07) rotate(-4deg)';
      setTimeout(() => { clayGlassJar.style.transform = 'scale(1) rotate(0deg)'; }, 320);
    }

    let nextIdx = Math.floor(Math.random() * simpleReminders.length);
    while (nextIdx === lastReasonIdx && simpleReminders.length > 1) {
      nextIdx = Math.floor(Math.random() * simpleReminders.length);
    }
    lastReasonIdx = nextIdx;

    if (reasonText) {
      reasonText.style.opacity = '0';
      setTimeout(() => {
        reasonText.textContent = `“${simpleReminders[nextIdx]}”`;
        reasonText.style.opacity = '1';
      }, 180);
    }
  }

  if (drawReasonBtn) drawReasonBtn.addEventListener('click', drawStarReason);
  if (clayGlassJar) clayGlassJar.addEventListener('click', drawStarReason);

  // Download Personalized Birthday Keepsake PNG Card
  const downloadKeepsakeBtn = document.getElementById('downloadKeepsakeBtn');
  if (downloadKeepsakeBtn) {
    downloadKeepsakeBtn.addEventListener('click', () => {
      sound.playFanfare();
      particleEngine.spawnConfetti(50);

      const c = document.createElement('canvas');
      c.width = 900;
      c.height = 620;
      const ctx = c.getContext('2d');

      // Soft pastel gradient background
      const grad = ctx.createLinearGradient(0, 0, 900, 620);
      grad.addColorStop(0, '#fff0f5');
      grad.addColorStop(0.5, '#f6e9ff');
      grad.addColorStop(1, '#fff3e0');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 900, 620);

      // Inner white rounded card
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.beginPath();
      ctx.roundRect(44, 44, 812, 532, 32);
      ctx.fill();

      ctx.strokeStyle = '#ffb7c5';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Header text
      ctx.textAlign = 'center';
      ctx.fillStyle = '#f0567d';
      ctx.font = 'bold 42px Outfit, sans-serif';
      ctx.fillText('Happy Birthday Sobi! 💖', 450, 125);

      ctx.fillStyle = '#8b556b';
      ctx.font = '600 22px Fredoka, sans-serif';
      ctx.fillText('2nd December  •  Your Birthday Keepsake', 450, 166);

      // Wish line
      ctx.fillStyle = '#523845';
      ctx.font = 'italic 22px Georgia, serif';
      const wishLine = savedWishText ? `Your wish: "${savedWishText}"` : 'Your birthday wish is saved safely in your heart.';
      ctx.fillText(wishLine, 450, 222);

      // Coupons summary box
      ctx.fillStyle = '#fff5f8';
      ctx.beginPath();
      ctx.roundRect(90, 260, 720, 220, 22);
      ctx.fill();

      ctx.fillStyle = '#f0567d';
      ctx.font = 'bold 22px Fredoka, sans-serif';
      ctx.fillText('Your 3 Lifetime Coupons (No Expiry):', 450, 304);

      ctx.fillStyle = '#523845';
      ctx.font = '500 20px Fredoka, sans-serif';
      ctx.fillText('1. Ask Me For Anything — Food, treat, or favor, no excuses', 450, 352);
      ctx.fillText('2. Your Day, Your Rules — You pick everything for the whole day', 450, 394);
      ctx.fillText('3. Late Night Call Pass — Whenever you need to talk, I am picking up', 450, 436);

      // Footer
      ctx.fillStyle = '#f0567d';
      ctx.font = 'bold 24px Caveat, cursive, sans-serif';
      ctx.fillText('Always here for you — Always yours 💕', 450, 535);

      const link = document.createElement('a');
      link.download = 'Sobi_2Dec_Birthday_Keepsake.png';
      link.href = c.toDataURL('image/png');
      link.click();

      showToast('Keepsake card saved! 📸💖');
    });
  }

  // Replay Journey
  const restartJourneyBtn = document.getElementById('restartJourneyBtn');
  if (restartJourneyBtn) {
    restartJourneyBtn.addEventListener('click', () => {
      yesClicked = false;
      noAttempts = 0;
      setDuduExpression('normal');
      if (duduCharacter) duduCharacter.classList.remove('happy-jump', 'sad-wiggle');
      if (duduSpeech) duduSpeech.textContent = 'I made something for you... 🥺';
      if (askTitle) askTitle.innerHTML = 'I have made a surprise for you... <br><span class="highlight-pink">Do you wanna see it?</span>';
      if (askSubtitle) askSubtitle.textContent = "Just a little something I put together for your birthday. Promise it's worth a look!";
      if (askButtonsRow) askButtonsRow.style.opacity = '1';
      if (askNoBtn) askNoBtn.classList.remove('hidden');
      dockNoButtonBack();

      envelopeOpened = false;
      if (designerEnvelope) designerEnvelope.classList.remove('opened');
      if (openEnvelopeBtn) openEnvelopeBtn.classList.remove('hidden');
      if (proceedToDarkBtn) proceedToDarkBtn.classList.add('hidden');

      candlesBlownCount = 0;
      cakeIsCut = false;
      knifeHeld = false;
      maxCutPercent = 0;
      candles.forEach(c => c.classList.remove('blown-out'));
      dockKnifeBack();
      if (blowCandlesBtn) blowCandlesBtn.classList.remove('hidden');
      if (makeWishBtn) makeWishBtn.classList.add('hidden');
      if (knifeDock) knifeDock.classList.add('hidden');
      if (cutGuideOverlay) cutGuideOverlay.classList.add('hidden');
      if (cutLiveSeam) cutLiveSeam.style.height = '0%';
      if (cutProgressPill) cutProgressPill.classList.add('hidden');
      if (cutBarFill) cutBarFill.style.width = '0%';
      if (birthdayCake) birthdayCake.classList.remove('cake-sliced');
      if (servedSlice) servedSlice.classList.add('hidden');
      if (cakeInstruction) cakeInstruction.textContent = 'First, tap the candles (or click the button) to blow them out.';

      if (wishInputBox) wishInputBox.classList.remove('hidden');
      if (wishRitualStage) wishRitualStage.classList.add('hidden');
      if (finishWishBtn) finishWishBtn.classList.add('hidden');
      if (risingLantern) risingLantern.classList.remove('launched');
      if (feelingsFlipCard) feelingsFlipCard.classList.remove('is-flipped');

      if (skyConstellation) skyConstellation.reset();

      goToStep(0);
      showToast('Starting again from the beginning 💌');
    });
  }

  // --------------------------------------------------------
  // Sweet Toast Helper
  // --------------------------------------------------------
  const toast = document.getElementById('sweetToast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }
});
