/* ==========================================================================
   THIỆP CƯỚI ONLINE - CHUYỂN ĐỘNG CHẬM RÃI & NHẠC NỀN "LỄ ĐƯỜNG" (KAI ĐINH)
   ========================================================================== */

const defaultWeddingData = {
  groomName: 'Thành Luân',
  brideName: 'Huyền Trang',
  weddingDateISO: '2026-12-20T10:00:00',
  weddingDayOfWeek: 'THỨ HAI • 10:00 SÁNG',
  weddingDateDisplay: '20 . 12 . 2026',
  lunarDate: 'Tức ngày 12 tháng 11 năm Bính Ngọ',
  groomFather: 'Ông Nguyễn Văn Dưỡng',
  groomMother: 'Bà Nguyễn Thị Vân',
  groomAddress: 'Thôn 22, xã Hiền Lương, tỉnh Phú Thọ',
  brideFather: 'Ông Trần Thi',
  brideMother: 'Bà Đinh Thị Năng',
  brideAddress: 'Thôn 7, xã Hiền Lương, tỉnh Phú Thọ',
  brideEventTime: '09:00 Sáng • Thứ Hai, 20/12/2026',
  brideVenue: 'Tư Gia Nhà Gái',
  brideVenueAddr: 'Thôn 7, xã Hiền Lương, tỉnh Phú Thọ',
  groomEventTime: '10:00 Sáng • Thứ Hai, 20/12/2026',
  groomVenue: 'Tư Gia Nhà Trai',
  groomVenueAddr: 'Thôn 22, xã Hiền Lương, tỉnh Phú Thọ',
  groomBank: 'Vietcombank - 0011001234567 - NGUYEN THANH LUAN',
  brideBank: 'Techcombank - 1903123456789 - TRAN HUYEN TRANG',
  sched1Time: '08:30 Sáng',
  sched1Title: 'Đón Dâu',
  sched1Desc: 'Đoàn nhà trai khởi hành đi đón dâu trong không khí rộn ràng, ấm áp lời chúc phúc.',
  sched2Time: '08:30 – 09:30 Sáng',
  sched2Title: 'Làm Thủ Tục Nhà Gái',
  sched2Desc: 'Cử hành nghi thức và thủ tục đón dâu trang trọng tại gia đình nhà gái.',
  sched3Time: '10:00 Sáng',
  sched3Title: 'Về Nhà Trai • Thắp Hương & Cắt Bánh',
  sched3Desc: 'Đoàn về tới nhà trai, làm lễ thắp hương gia tiên và cắt bánh chúc mừng hạnh phúc đôi uyên ương.',
  sched4Time: '10:30 Sáng',
  sched4Title: 'Ăn Tiệc & Chung Vui',
  sched4Desc: 'Khai tiệc, nâng ly chúc mừng và cùng gia đình, bạn bè lưu giữ những khoảnh khắc đáng nhớ.'
};

let weddingData = { ...defaultWeddingData };
try {
  const savedV4 = JSON.parse(localStorage.getItem('olive_wedding_data_v4'));
  const savedV3 = JSON.parse(localStorage.getItem('olive_wedding_data_v3'));
  weddingData = { ...weddingData, ...(savedV3 || {}), ...(savedV4 || {}) };
} catch (e) {}

function applyWeddingData() {
  document.querySelectorAll('[data-field]').forEach((el) => {
    const key = el.getAttribute('data-field');
    if (weddingData[key] !== undefined) {
      el.innerHTML = weddingData[key];
    }
  });
}

/* ==========================================================================
1. NHẠC NỀN "LỄ ĐƯỜNG" - KAI ĐINH
   ========================================================================== */
class LeDuongWeddingMusic {
  constructor(audioSrc = 'audio/le-duong.mp3') {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.step = 0;
    this.audioSrc = audioSrc;
    this.audioEl = document.getElementById('bg-audio');
    this.useAudioFile = false;

    if (this.audioEl) {
      this.audioEl.preload = 'auto';
      if (!this.audioEl.getAttribute('src')) {
        this.audioEl.src = this.audioSrc;
      }
      this.audioEl.addEventListener('error', () => {
        this.useAudioFile = false;
        if (this.isPlaying) {
          this.startSynth();
        }
      });
    }

    this.progression = [
      [523.25, 329.63, 130.81, 680],
      [493.88, 392.00, 130.81, 680],
      [392.00, 329.63, 130.81, 680],
      [440.00, 392.00, 130.81, 820],

      [523.25, 349.23, 174.61, 680],
      [440.00, 329.63, 174.61, 680],
      [392.00, 349.23, 174.61, 680],
      [440.00, 329.63, 174.61, 820],

      [440.00, 349.23, 146.83, 680],
      [392.00, 329.63, 146.83, 680],
      [349.23, 293.66, 146.83, 680],
      [392.00, 349.23, 146.83, 820],

      [415.30, 349.23, 174.61, 680],
      [392.00, 293.66, 174.61, 680],
      [392.00, 329.63, 196.00, 680],
      [392.00, 293.66, 196.00, 960]
    ];
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playPianoNote(freq, duration = 2.6, volume = 0.045) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(freq * 2.8, now);
    filter.frequency.exponentialRampToValueAtTime(freq * 1.05, now + duration);

    const mix2 = this.ctx.createGain();
    mix2.gain.setValueAtTime(0.24, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(filter);
    osc2.connect(mix2);
    mix2.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.06);
    osc2.stop(now + duration + 0.06);
  }

  startSynth() {
    clearTimeout(this.timer);
    this.init();
    const tick = () => {
      if (!this.isPlaying || this.useAudioFile) return;
      const [lead, chord, bass, delay] = this.progression[this.step % this.progression.length];
      this.playPianoNote(lead, 2.7, 0.048);
      this.playPianoNote(bass, 3.0, 0.03);
      setTimeout(() => {
        if (this.isPlaying && !this.useAudioFile) {
          this.playPianoNote(chord, 2.2, 0.024);
        }
      }, 240);

      this.step++;
      this.timer = setTimeout(tick, delay);
    };
    tick();
  }

  start() {
    if (this.isPlaying) return;
    this.isPlaying = true;
    clearTimeout(this.timer);
    this.updateUI();

    if (this.audioEl) {
      this.audioEl.loop = true;
      this.audioEl.volume = 0.72;
      const playPromise = this.audioEl.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            this.useAudioFile = true;
            clearTimeout(this.timer);
            this.updateUI();
          })
          .catch(() => {
            this.useAudioFile = false;
            this.startSynth();
          });
        return;
      }
    }

    this.useAudioFile = false;
    this.startSynth();
  }

  stop() {
    this.isPlaying = false;
    clearTimeout(this.timer);
    if (this.audioEl && !this.audioEl.paused) {
      this.audioEl.pause();
    }
    this.updateUI();
  }

  toggle() {
    if (this.isPlaying) this.stop();
    else this.start();
  }

  updateUI() {
    const widget = document.getElementById('music-widget');
    const label = document.getElementById('music-status-text');
    if (!widget || !label) return;
    if (this.isPlaying) {
      widget.classList.add('playing');
      label.textContent = this.useAudioFile ? 'Lễ Đường • Đang hát' : 'Lễ Đường • Kai Đinh';
    } else {
      widget.classList.remove('playing');
      label.textContent = 'Lễ Đường • Bật nhạc';
    }
  }
}

const weddingMusic = new LeDuongWeddingMusic('audio/le-duong.mp3');

/* ==========================================================================
2. HIỆU ỨNG CÁNH HOA & HẠT ÁNH SÁNG RƠI CHẬM + LERP SCROLL MƯỢT 60FPS
   ========================================================================== */
const canvas = document.getElementById('fx-canvas');
const ctx = canvas ? canvas.getContext('2d') : null;
let particles = [];
let scrollVelocity = 0;

let targetScrollY = window.scrollY;
let smoothScrollY = window.scrollY;
let smoothHeroParallax = 0;
let smoothTiltX = 0;
let smoothTiltY = 0;
let targetTiltX = 0;
let targetTiltY = 0;
let smoothStoryFill = 0;

const progressBar = document.getElementById('scroll-progress-bar');
const storyLineFill = document.getElementById('story-line-fill');
const storyWrapper = document.querySelector('.story-timeline-wrapper');
const heroArch = document.querySelector('.hero-arch-frame');
const heroImg = heroArch ? heroArch.querySelector('img') : null;

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function spawnBurst(x, y, count = 32) {
  const colors = ['#D4AF63', '#E6CFA0', '#768B7A', '#FFFFFF', '#A9BC8E'];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 0.45 + Math.random() * 1.65;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.55,
      size: 2.0 + Math.random() * 3.4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.92,
      decay: 0.005 + Math.random() * 0.005,
      type: 'sparkle',
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.025
    });
  }
}

function initAmbientPetals() {
  if (!canvas) return;
  const petalColors = ['rgba(255,255,255,0.82)', 'rgba(220,227,208,0.72)', 'rgba(230,207,160,0.62)'];
  for (let i = 0; i < 20; i++) {
    const depth = 0.45 + Math.random() * 0.8;
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.22 * depth,
      vy: (0.12 + Math.random() * 0.22) * depth,
      depth,
      size: (4.2 + Math.random() * 4.5) * depth,
      color: petalColors[i % petalColors.length],
      alpha: 0.42 + depth * 0.3,
      decay: 0,
      type: 'petal',
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.009
    });
  }
}

function renderSmoothLoop() {
  smoothScrollY += (targetScrollY - smoothScrollY) * 0.045;
  scrollVelocity *= 0.94;

  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  if (docHeight > 0 && progressBar) {
    const pct = Math.min(1, Math.max(0, smoothScrollY / docHeight));
    progressBar.style.transform = `scaleX(${pct})`;
  }

  smoothTiltX += (targetTiltX - smoothTiltX) * 0.05;
  smoothTiltY += (targetTiltY - smoothTiltY) * 0.05;
  if (heroArch) {
    const targetParallax = smoothScrollY < 900 ? smoothScrollY * 0.032 : 28.8;
    smoothHeroParallax += (targetParallax - smoothHeroParallax) * 0.055;
    heroArch.style.transform = `translate3d(0, ${smoothHeroParallax.toFixed(2)}px, 0) perspective(1100px) rotateY(${(smoothTiltX * 3.8).toFixed(2)}deg) rotateX(${(-smoothTiltY * 3.8).toFixed(2)}deg)`;
    if (heroImg) {
      const hoverScale = (Math.abs(smoothTiltX) + Math.abs(smoothTiltY)) > 0.005 ? 1.025 : 1;
      heroImg.style.transform = `scale(${hoverScale}) translate3d(${(-smoothTiltX * 4.5).toFixed(2)}px, ${(-smoothTiltY * 4.5).toFixed(2)}px, 0)`;
    }
  }

  if (storyWrapper && storyLineFill) {
    const rect = storyWrapper.getBoundingClientRect();
    const winH = window.innerHeight;
    const rawProgress = (winH * 0.65 - rect.top) / rect.height;
    const clamped = Math.min(1, Math.max(0, rawProgress));
    smoothStoryFill += (clamped - smoothStoryFill) * 0.055;
    storyLineFill.style.transform = `scaleY(${smoothStoryFill.toFixed(4)})`;
  }

  if (ctx && canvas) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      if (p.type === 'sparkle') {
        p.vx *= 0.982;
        p.vy = p.vy * 0.982 + 0.008;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.shadowBlur = 7;
        ctx.shadowColor = p.color;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        p.phase += 0.009;
        p.x += p.vx + Math.sin(p.phase) * 0.22;
        p.y += p.vy - scrollVelocity * (p.depth || 0.6) * 0.022;
        p.rot += p.vRot;

        if (p.y > canvas.height + 20) {
          p.y = -15;
          p.x = Math.random() * canvas.width;
        } else if (p.y < -25) {
          p.y = canvas.height + 15;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  requestAnimationFrame(renderSmoothLoop);
}

initAmbientPetals();
requestAnimationFrame(renderSmoothLoop);

/* ==========================================================================
3. CHẠM CON DẤU SÁP CÀNH LÁ XANH RÊU ĐỂ MỞ THIỆP
   ========================================================================== */
const envelopeOverlay = document.getElementById('envelope-overlay');
const waxTrigger = document.getElementById('wax-seal-trigger');

if (waxTrigger && envelopeOverlay) {
  waxTrigger.addEventListener('click', () => {
    const rect = waxTrigger.getBoundingClientRect();
    spawnBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 38);
    weddingMusic.start();

    envelopeOverlay.classList.add('opening');
    setTimeout(() => {
      envelopeOverlay.classList.add('opened');
      document.body.classList.remove('envelope-locked');
      document.body.classList.add('invitation-revealed');
      triggerScrollRevealCheck();
    }, 1850);
  });
}

const musicWidget = document.getElementById('music-widget');
if (musicWidget) {
  musicWidget.addEventListener('click', () => {
    weddingMusic.toggle();
  });
}

/* ==========================================================================
4. HỆ THỐNG HIỆU ỨNG KHI LƯỚT THIỆP (SCROLL REVEAL + PARALLAX + TILT 3D)
   ========================================================================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -25px 0px'
  }
);

function initScrollAnimations() {
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    revealObserver.observe(el);
  });
}

function triggerScrollRevealCheck() {
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.classList.add('is-visible');
    }
  });
}

let lastRawScrollY = window.scrollY;
window.addEventListener(
  'scroll',
  () => {
    targetScrollY = window.scrollY;
    scrollVelocity = targetScrollY - lastRawScrollY;
    lastRawScrollY = targetScrollY;
  },
  { passive: true }
);

if (heroArch) {
  heroArch.addEventListener('mousemove', (e) => {
    const r = heroArch.getBoundingClientRect();
    targetTiltX = (e.clientX - r.left) / r.width - 0.5;
    targetTiltY = (e.clientY - r.top) / r.height - 0.5;
  });
  heroArch.addEventListener('mouseleave', () => {
    targetTiltX = 0;
    targetTiltY = 0;
  });
}

/* ==========================================================================
5. ĐỒNG HỒ ĐẾM NGƯỢC
   ========================================================================== */
function updateCountdown() {
  const target = new Date(weddingData.weddingDateISO).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / 1000 / 60) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  const elDays = document.getElementById('cd-days');
  const elHours = document.getElementById('cd-hours');
  const elMins = document.getElementById('cd-mins');
  const elSecs = document.getElementById('cd-secs');

  if (elDays) elDays.textContent = String(days).padStart(2, '0');
  if (elHours) elHours.textContent = String(hours).padStart(2, '0');
  if (elMins) elMins.textContent = String(mins).padStart(2, '0');
  if (elSecs) elSecs.textContent = String(secs).padStart(2, '0');
}
setInterval(updateCountdown, 1000);

/* ==========================================================================
6. RSVP, SỔ LƯU BÚT & HỘP MỪNG CƯỚI
   ========================================================================== */
const rsvpForm = document.getElementById('rsvp-form');
if (rsvpForm) {
  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('rsvp-name').value.trim();
    const attend = document.querySelector('input[name="attend"]:checked').value;
    const guests = document.getElementById('rsvp-guests').value;
    const feedback = document.getElementById('rsvp-feedback');

    if (feedback) {
      feedback.style.display = 'block';
      if (attend === 'yes') {
        feedback.textContent = `Cảm ơn ${name}! Chúng mình đã ghi nhận xác nhận tham dự (${guests}) của bạn.`;
        spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 24);
      } else {
        feedback.textContent = `Cảm ơn ${name} đã phản hồi! Tiếc quá vì bạn bận, hẹn gặp bạn dịp gần nhất nhé.`;
      }
    }
    e.target.reset();
  });
}

const defaultWishes = [
  { name: 'Anh Tuấn & Chị Mai', text: 'Chúc hai em trăm năm hạnh phúc, sớm đón thiên thần nhỏ đáng yêu nhé!' },
  { name: 'Nhóm Bạn Đại Học', text: 'Cuối cùng đôi bạn trẻ cũng về chung một nhà! Chúc Thành Luân & Huyền Trang mãi mặn nồng.' },
  { name: 'Gia Đình Bác Hùng', text: 'Chúc hai con xây dựng tổ ấm bình an, thuận hòa và viên mãn trọn đời.' }
];

function renderWishes() {
  const list = document.getElementById('wishes-list');
  if (!list) return;

  let wishes = defaultWishes;
  try {
    const saved = JSON.parse(localStorage.getItem('olive_wedding_wishes_v2'));
    if (saved && saved.length) wishes = saved;
  } catch (e) {}

  list.innerHTML = wishes
    .map((w) => `<div class="wish-item"><strong>${w.name}</strong><p>${w.text}</p></div>`)
    .join('');
}

const wishForm = document.getElementById('wish-form');
if (wishForm) {
  wishForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('wish-name').value.trim();
    const text = document.getElementById('wish-text').value.trim();
    if (!name || !text) return;

    let wishes = [...defaultWishes];
    try {
      const saved = JSON.parse(localStorage.getItem('olive_wedding_wishes_v2'));
      if (saved && saved.length) wishes = saved;
    } catch (err) {}

    wishes.unshift({ name, text });
    localStorage.setItem('olive_wedding_wishes_v2', JSON.stringify(wishes));
    renderWishes();
    spawnBurst(window.innerWidth / 2, window.innerHeight * 0.6, 20);
    e.target.reset();
  });
}

const giftModal = document.getElementById('gift-modal');
const openGiftBtn = document.getElementById('open-gift-btn');
const closeGiftModal = document.getElementById('close-gift-modal');

if (openGiftBtn && giftModal) {
  openGiftBtn.addEventListener('click', () => giftModal.classList.add('active'));
}
if (closeGiftModal && giftModal) {
  closeGiftModal.addEventListener('click', () => giftModal.classList.remove('active'));
}
if (giftModal) {
  giftModal.addEventListener('click', (e) => {
    if (e.target === giftModal) giftModal.classList.remove('active');
  });
}

function copyText(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    const old = btn.textContent;
    btn.textContent = '✓ Đã sao chép';
    setTimeout(() => (btn.textContent = old), 1800);
  });
}

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
if (lightbox && lightboxImg) {
  document.querySelectorAll('.album-card img').forEach((img) => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightbox.classList.add('active');
    });
  });
  lightbox.addEventListener('click', () => lightbox.classList.remove('active'));
}

applyWeddingData();
updateCountdown();
renderWishes();
initScrollAnimations();