/* ===== Blessing Web - Upgraded Main Script ===== */
(function () {
  'use strict';

  // ===== Blessing Data =====
  const BLESSINGS = [
    // 中文
    '天天开心', '永远快乐', '好运常在', '平安喜乐',
    '所愿皆成', '愿你被世界温柔以待', '万事胜意', '心想事成',
    '岁岁平安', '前程似锦', '未来可期', '温柔且坚定',
    '星光不问赶路人', '时光不负有心人', '人间值得',
    '愿所有美好如期而至', '愿你永远拥有快乐',
    '今天也要闪闪发光', '好运正在靠近',
    '所有温柔都属于你', '愿你眼里有光',
    '心之所向皆如愿', '生活明朗万物可爱',
    // English
    'Stay Happy', 'Good Luck', 'You Are Amazing',
    'Have A Wonderful Day', 'Dream Big', 'You Matter',
    'Believe in beautiful things', 'Happiness is coming',
    'You deserve all the love', 'Shine bright',
    // 日本語
    'お幸せに', '幸運を祈る', 'いつも笑顔で', '頑張ってください',
    // 한국어
    '행복하세요', '행운이 가득하길', '사랑해요', '힘내세요',
    // Deutsch
    'Alles Gute', 'Viel Glück', 'Traum groß',
  ];

  const SPECIAL_BLESSINGS = [
    { emoji: '🌸', text: '愿你今天的每一刻\n都被温柔以待' },
    { emoji: '✨', text: '你是这个世界\n最美好的存在' },
    { emoji: '🌙', text: '今晚的星星\n都为你而闪烁' },
    { emoji: '💜', text: '所有的美好\n都在向你奔来' },
    { emoji: '🍀', text: '好运已经悄悄\n来到你身边' },
    { emoji: '🌷', text: '愿你眼里有光\n心中有暖' },
    { emoji: '🦋', text: '你的善良终将被\n世界温柔回应' },
    { emoji: '🌈', text: '雨后会遇见\n属于你的彩虹' },
    { emoji: '⭐', text: '你值得\n世间所有的美好' },
    { emoji: '🎀', text: '今天也是\n被爱包围的一天' },
  ];

  const PARTICLE_CHARS = ['✨', '⭐', '💫', '🌟', '💜', '🌸', '🦋', '💗', '✦', '✧'];
  const HEART_CHARS = ['💗', '💜', '💙', '🤍', '🩷'];

  // ===== Performance Detection =====
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  const screenArea = window.innerWidth * window.innerHeight;
  const perfTier = isMobile ? (screenArea < 400000 ? 'low' : 'mid') : 'high';

  const PERF = {
    low:  { stars: 80,  fogOrbs: 3,  meteors: 0.003, blessings: 3500, trailRate: 100 },
    mid:  { stars: 150, fogOrbs: 5,  meteors: 0.006, blessings: 2500, trailRate: 60 },
    high: { stars: 250, fogOrbs: 8,  meteors: 0.01,  blessings: 1800, trailRate: 40 },
  }[perfTier];

  // ===== DOM =====
  const introOverlay = document.getElementById('intro-overlay');
  const introCanvas = document.getElementById('intro-canvas');
  const introCtx = introCanvas.getContext('2d');
  const starCanvas = document.getElementById('star-canvas');
  const starCtx = starCanvas.getContext('2d');
  const fogCanvas = document.getElementById('fog-canvas');
  const fogCtx = fogCanvas.getContext('2d');
  const meteorCanvas = document.getElementById('meteor-canvas');
  const meteorCtx = meteorCanvas.getContext('2d');
  const blessingsContainer = document.getElementById('blessings-container');
  const blessBtn = document.getElementById('bless-btn');
  const musicBtn = document.getElementById('music-btn');
  const bgm = document.getElementById('bgm');

  // ===== Canvas Resize =====
  function resizeAll() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    [introCanvas, starCanvas, fogCanvas, meteorCanvas].forEach(c => {
      c.width = w;
      c.height = h;
    });
  }
  resizeAll();
  window.addEventListener('resize', resizeAll);

  // ==============================
  // 1. INTRO ANIMATION
  // ==============================
  const introStars = [];
  const INTRO_STAR_COUNT = 200;
  let introPhase = 0; // 0=gather, 1=text, 2=burst, 3=done
  let introTimer = 0;

  function initIntroStars() {
    const cx = introCanvas.width / 2;
    const cy = introCanvas.height / 2;
    for (let i = 0; i < INTRO_STAR_COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 300 + Math.random() * 500;
      introStars.push({
        x: cx + Math.cos(angle) * dist,
        y: cy + Math.sin(angle) * dist,
        targetX: cx + (Math.random() - 0.5) * 60,
        targetY: cy + (Math.random() - 0.5) * 60,
        r: Math.random() * 2 + 0.5,
        opacity: 0,
        burstVx: 0,
        burstVy: 0,
        phase: 0,
      });
    }
  }
  initIntroStars();

  function runIntro(timestamp) {
    if (introPhase >= 3) return;
    introTimer++;

    introCtx.clearRect(0, 0, introCanvas.width, introCanvas.height);

    const cx = introCanvas.width / 2;
    const cy = introCanvas.height / 2;

    if (introPhase === 0) {
      // Gather stars toward center
      let allArrived = true;
      for (const s of introStars) {
        const dx = s.targetX - s.x;
        const dy = s.targetY - s.y;
        s.x += dx * 0.03;
        s.y += dy * 0.03;
        s.opacity = Math.min(s.opacity + 0.015, 0.9);

        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) allArrived = false;

        introCtx.beginPath();
        introCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        introCtx.fillStyle = `rgba(220, 210, 255, ${s.opacity})`;
        introCtx.fill();

        // Glow
        const g = introCtx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4);
        g.addColorStop(0, `rgba(196, 181, 253, ${s.opacity * 0.3})`);
        g.addColorStop(1, 'transparent');
        introCtx.beginPath();
        introCtx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2);
        introCtx.fillStyle = g;
        introCtx.fill();
      }

      if (allArrived || introTimer > 180) {
        introPhase = 1;
        introTimer = 0;
      }
    }

    else if (introPhase === 1) {
      // Stars gathered, show text (handled by CSS), wait then burst
      for (const s of introStars) {
        introCtx.beginPath();
        introCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        const pulse = 0.6 + 0.4 * Math.sin(introTimer * 0.05 + s.targetX);
        introCtx.fillStyle = `rgba(220, 210, 255, ${pulse * 0.8})`;
        introCtx.fill();
      }

      if (introTimer > 90) {
        introPhase = 2;
        introTimer = 0;
        // Set burst velocities
        for (const s of introStars) {
          const angle = Math.atan2(s.y - cy, s.x - cx) + (Math.random() - 0.5) * 0.5;
          const speed = 4 + Math.random() * 8;
          s.burstVx = Math.cos(angle) * speed;
          s.burstVy = Math.sin(angle) * speed;
        }
      }
    }

    else if (introPhase === 2) {
      // Stars burst outward
      for (const s of introStars) {
        s.x += s.burstVx;
        s.y += s.burstVy;
        s.burstVx *= 0.98;
        s.burstVy *= 0.98;
        s.opacity = Math.max(s.opacity - 0.02, 0);

        introCtx.beginPath();
        introCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        introCtx.fillStyle = `rgba(220, 210, 255, ${s.opacity})`;
        introCtx.fill();
      }

      if (introTimer > 60) {
        introPhase = 3;
        dismissIntro();
      }
    }

    requestAnimationFrame(runIntro);
  }

  function dismissIntro() {
    introOverlay.classList.add('fade-out');
    setTimeout(() => {
      introOverlay.style.display = 'none';
      startMainScene();
    }, 1200);
  }

  // Start intro
  requestAnimationFrame(runIntro);
  // Auto skip after 5s max, or tap to skip
  const autoSkipTimer = setTimeout(() => {
    if (introPhase < 2) {
      introPhase = 2;
      introTimer = 0;
      const cx = introCanvas.width / 2;
      const cy = introCanvas.height / 2;
      for (const s of introStars) {
        const angle = Math.atan2(s.y - cy, s.x - cx);
        const speed = 5 + Math.random() * 6;
        s.burstVx = Math.cos(angle) * speed;
        s.burstVy = Math.sin(angle) * speed;
      }
    }
  }, 5000);

  introOverlay.addEventListener('click', () => {
    clearTimeout(autoSkipTimer);
    if (introPhase < 2) {
      introPhase = 2;
      introTimer = 0;
      const cx = introCanvas.width / 2;
      const cy = introCanvas.height / 2;
      for (const s of introStars) {
        const angle = Math.atan2(s.y - cy, s.x - cx);
        const speed = 5 + Math.random() * 6;
        s.burstVx = Math.cos(angle) * speed;
        s.burstVy = Math.sin(angle) * speed;
      }
    }
  });

  // ==============================
  // 2. MAIN SCENE
  // ==============================
  let mainStarted = false;

  function startMainScene() {
    if (mainStarted) return;
    mainStarted = true;

    initStarField();
    initFogOrbs();
    animateStars();
    animateFog();
    animateMeteors();
    startBlessings();
  }

  // ----- 2a. Dynamic Star Field -----
  const stars = [];

  function initStarField() {
    for (let i = 0; i < PERF.stars; i++) {
      stars.push({
        x: Math.random() * starCanvas.width,
        y: Math.random() * starCanvas.height,
        r: Math.random() * 1.8 + 0.3,
        baseOpacity: Math.random() * 0.6 + 0.2,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2,
        dx: (Math.random() - 0.5) * 0.08,
        dy: (Math.random() - 0.5) * 0.05,
        hue: Math.random() > 0.7 ? (200 + Math.random() * 60) : 0, // some blue-ish
      });
    }
  }

  function animateStars() {
    starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);

    // Subtle background gradient
    const bgGrad = starCtx.createLinearGradient(0, 0, starCanvas.width * 0.3, starCanvas.height);
    bgGrad.addColorStop(0, '#0a0a1a');
    bgGrad.addColorStop(0.5, '#0d0b20');
    bgGrad.addColorStop(1, '#0a0a1a');
    starCtx.fillStyle = bgGrad;
    starCtx.fillRect(0, 0, starCanvas.width, starCanvas.height);

    const time = Date.now() * 0.001;

    for (const s of stars) {
      s.x += s.dx;
      s.y += s.dy;

      // Wrap
      if (s.x < -5) s.x = starCanvas.width + 5;
      if (s.x > starCanvas.width + 5) s.x = -5;
      if (s.y < -5) s.y = starCanvas.height + 5;
      if (s.y > starCanvas.height + 5) s.y = -5;

      const twinkle = s.baseOpacity * (0.5 + 0.5 * Math.sin(time * s.twinkleSpeed * 60 + s.twinkleOffset));

      if (s.hue > 0) {
        starCtx.fillStyle = `hsla(${s.hue}, 50%, 80%, ${twinkle})`;
      } else {
        starCtx.fillStyle = `rgba(235, 225, 255, ${twinkle})`;
      }

      starCtx.beginPath();
      starCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      starCtx.fill();

      // Glow for larger stars
      if (s.r > 1.2) {
        const glow = starCtx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 5);
        glow.addColorStop(0, `rgba(196, 181, 253, ${twinkle * 0.25})`);
        glow.addColorStop(1, 'transparent');
        starCtx.beginPath();
        starCtx.arc(s.x, s.y, s.r * 5, 0, Math.PI * 2);
        starCtx.fillStyle = glow;
        starCtx.fill();
      }
    }

    requestAnimationFrame(animateStars);
  }

  // ----- 2b. Flowing Fog / Light Orbs -----
  const fogOrbs = [];

  function initFogOrbs() {
    const colors = [
      [196, 181, 253], // lavender
      [249, 168, 212], // pink
      [147, 197, 253], // light blue
      [167, 243, 208], // mint
      [253, 230, 200], // champagne
      [255, 245, 230], // cream
    ];

    for (let i = 0; i < PERF.fogOrbs; i++) {
      const col = colors[i % colors.length];
      fogOrbs.push({
        x: Math.random() * fogCanvas.width,
        y: Math.random() * fogCanvas.height,
        r: 100 + Math.random() * 200,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.2,
        color: col,
        opacity: 0.04 + Math.random() * 0.04,
        pulse: Math.random() * Math.PI * 2,
      });
    }
  }

  function animateFog() {
    fogCtx.clearRect(0, 0, fogCanvas.width, fogCanvas.height);
    const time = Date.now() * 0.001;

    for (const orb of fogOrbs) {
      orb.x += orb.dx;
      orb.y += orb.dy;
      orb.pulse += 0.005;

      // Wrap with margin
      if (orb.x < -orb.r) orb.x = fogCanvas.width + orb.r;
      if (orb.x > fogCanvas.width + orb.r) orb.x = -orb.r;
      if (orb.y < -orb.r) orb.y = fogCanvas.height + orb.r;
      if (orb.y > fogCanvas.height + orb.r) orb.y = -orb.r;

      const currentOpacity = orb.opacity * (0.7 + 0.3 * Math.sin(orb.pulse + time * 0.3));
      const [r, g, b] = orb.color;

      const gradient = fogCtx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
      gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${currentOpacity})`);
      gradient.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${currentOpacity * 0.4})`);
      gradient.addColorStop(1, 'transparent');

      fogCtx.beginPath();
      fogCtx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
      fogCtx.fillStyle = gradient;
      fogCtx.fill();
    }

    requestAnimationFrame(animateFog);
  }

  // ----- 2c. Meteor System -----
  const meteors = [];

  function spawnMeteor() {
    const w = meteorCanvas.width;
    const h = meteorCanvas.height;
    const startX = Math.random() * w * 1.2;
    const startY = -20;
    const angle = Math.PI * 0.15 + Math.random() * 0.3; // mostly downward-right
    const speed = 6 + Math.random() * 6;

    meteors.push({
      x: startX,
      y: startY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      len: 60 + Math.random() * 80,
      opacity: 0.7 + Math.random() * 0.3,
      life: 1,
      decay: 0.008 + Math.random() * 0.005,
      hue: Math.random() > 0.5 ? 270 : 210, // purple or blue
    });
  }

  function animateMeteors() {
    meteorCtx.clearRect(0, 0, meteorCanvas.width, meteorCanvas.height);

    // Random spawn
    if (Math.random() < PERF.meteors) {
      spawnMeteor();
    }

    for (let i = meteors.length - 1; i >= 0; i--) {
      const m = meteors[i];
      m.x += m.vx;
      m.y += m.vy;
      m.life -= m.decay;

      if (m.life <= 0 || m.y > meteorCanvas.height + 50) {
        meteors.splice(i, 1);
        continue;
      }

      const tailX = m.x - m.vx * (m.len / Math.sqrt(m.vx * m.vx + m.vy * m.vy)) * 0.8;
      const tailY = m.y - m.vy * (m.len / Math.sqrt(m.vx * m.vx + m.vy * m.vy)) * 0.8;

      const grad = meteorCtx.createLinearGradient(m.x, m.y, tailX, tailY);
      grad.addColorStop(0, `hsla(${m.hue}, 60%, 85%, ${m.opacity * m.life})`);
      grad.addColorStop(0.3, `hsla(${m.hue}, 50%, 75%, ${m.opacity * m.life * 0.5})`);
      grad.addColorStop(1, 'transparent');

      meteorCtx.beginPath();
      meteorCtx.moveTo(m.x, m.y);
      meteorCtx.lineTo(tailX, tailY);
      meteorCtx.strokeStyle = grad;
      meteorCtx.lineWidth = 1.5;
      meteorCtx.stroke();

      // Head glow
      const headGlow = meteorCtx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 6);
      headGlow.addColorStop(0, `hsla(${m.hue}, 60%, 90%, ${m.life * 0.8})`);
      headGlow.addColorStop(1, 'transparent');
      meteorCtx.beginPath();
      meteorCtx.arc(m.x, m.y, 6, 0, Math.PI * 2);
      meteorCtx.fillStyle = headGlow;
      meteorCtx.fill();
    }

    requestAnimationFrame(animateMeteors);
  }

  // ==============================
  // 3. BLESSING SYSTEM (Multi-layer)
  // ==============================
  let blessingTimer = null;
  let blessingCount = 0;

  function startBlessings() {
    // Initial burst
    for (let i = 0; i < 6; i++) {
      setTimeout(createBlessing, i * 300);
    }
    blessingTimer = setInterval(createBlessing, PERF.blessings);
  }

  function createBlessing() {
    const el = document.createElement('div');
    el.className = 'blessing-vertical';

    // Choose layer
    const roll = Math.random();
    let layer, direction;

    if (roll < 0.45) {
      layer = 'far';
      el.classList.add('far');
      el.style.setProperty('--target-opacity', '0.3');
    } else if (roll < 0.85) {
      layer = 'mid';
      el.classList.add('mid');
      el.style.setProperty('--target-opacity', '0.75');
    } else {
      layer = 'near';
      el.classList.add('near');
      el.style.setProperty('--target-opacity', '0.95');
    }

    // Direction
    direction = Math.random() > 0.45 ? 'rise' : 'fall';
    el.classList.add(direction);

    // Text
    const text = BLESSINGS[Math.floor(Math.random() * BLESSINGS.length)];
    el.textContent = text;

    // Position
    const left = 5 + Math.random() * 88;
    el.style.left = left + '%';

    if (direction === 'rise') {
      el.style.bottom = '-100px';
    } else {
      el.style.top = '-100px';
    }

    // Duration based on layer
    let duration;
    if (layer === 'far') {
      duration = 8 + Math.random() * 4;
    } else if (layer === 'mid') {
      duration = 12 + Math.random() * 5;
    } else {
      duration = 16 + Math.random() * 6;
    }
    el.style.setProperty('--duration', duration + 's');

    // Click handler
    el.addEventListener('click', function (e) {
      e.stopPropagation();
      handleBlessingClick(el, e.clientX, e.clientY);
    });
    el.addEventListener('touchend', function (e) {
      e.preventDefault();
      e.stopPropagation();
      const t = e.changedTouches[0];
      handleBlessingClick(el, t.clientX, t.clientY);
    });

    blessingsContainer.appendChild(el);

    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, duration * 1000 + 200);

    blessingCount++;
  }

  // ===== Click Explosion =====
  function handleBlessingClick(el, cx, cy) {
    el.classList.add('clicked');
    setTimeout(() => {
      if (el.parentNode) el.parentNode.removeChild(el);
    }, 600);

    // Spawn emoji particles
    const count = 10 + Math.floor(Math.random() * 8);
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      const isHeart = Math.random() < 0.3;
      const isDot = !isHeart && Math.random() < 0.3;

      if (isDot) {
        p.className = 'click-particle dot';
        const colors = [
          'rgba(196,181,253,0.9)',
          'rgba(249,168,212,0.9)',
          'rgba(147,197,253,0.9)',
          'rgba(167,243,208,0.9)',
        ];
        p.style.setProperty('--p-color', colors[Math.floor(Math.random() * colors.length)]);
      } else {
        p.className = 'click-particle star';
        const chars = isHeart ? HEART_CHARS : PARTICLE_CHARS;
        p.textContent = chars[Math.floor(Math.random() * chars.length)];
      }

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
      const dist = 50 + Math.random() * 80;
      const px = Math.cos(angle) * dist;
      const py = Math.sin(angle) * dist;
      const pr = (Math.random() - 0.5) * 360;

      p.style.left = cx + 'px';
      p.style.top = cy + 'px';
      p.style.setProperty('--px', px + 'px');
      p.style.setProperty('--py', py + 'px');
      p.style.setProperty('--pr', pr + 'deg');
      p.style.setProperty('--p-duration', (0.6 + Math.random() * 0.5) + 's');

      document.body.appendChild(p);
      setTimeout(() => {
        if (p.parentNode) p.parentNode.removeChild(p);
      }, 1200);
    }

    // Central flash
    const flash = document.createElement('div');
    flash.style.cssText = `
      position: fixed; left: ${cx}px; top: ${cy}px;
      width: 60px; height: 60px; border-radius: 50%;
      transform: translate(-50%, -50%);
      background: radial-gradient(circle, rgba(255,255,255,0.6), transparent);
      pointer-events: none; z-index: 55;
      animation: trailFade 0.4s ease-out forwards;
    `;
    document.body.appendChild(flash);
    setTimeout(() => flash.parentNode && flash.parentNode.removeChild(flash), 500);
  }

  // ===== Special Blessing Popup =====
  function showSpecialBlessing() {
    const item = SPECIAL_BLESSINGS[Math.floor(Math.random() * SPECIAL_BLESSINGS.length)];

    const popup = document.createElement('div');
    popup.className = 'special-blessing';
    popup.innerHTML = `
      <div class="emoji">${item.emoji}</div>
      <div class="text">${item.text.replace(/\n/g, '<br>')}</div>
    `;

    document.body.appendChild(popup);

    setTimeout(() => {
      popup.classList.add('fade-out');
      setTimeout(() => popup.parentNode && popup.parentNode.removeChild(popup), 400);
    }, 3500);

    popup.addEventListener('click', () => {
      popup.classList.add('fade-out');
      setTimeout(() => popup.parentNode && popup.parentNode.removeChild(popup), 400);
    });
  }

  blessBtn.addEventListener('click', showSpecialBlessing);

  // ===== Mouse / Touch Trail =====
  let trailThrottle = 0;

  function createTrailDot(x, y) {
    const dot = document.createElement('div');
    dot.className = 'trail-dot';
    dot.style.left = (x - 4) + 'px';
    dot.style.top = (y - 4) + 'px';

    const colors = [
      'radial-gradient(circle, rgba(196,181,253,0.8), transparent)',
      'radial-gradient(circle, rgba(249,168,212,0.7), transparent)',
      'radial-gradient(circle, rgba(147,197,253,0.7), transparent)',
      'radial-gradient(circle, rgba(167,243,208,0.6), transparent)',
      'radial-gradient(circle, rgba(255,255,255,0.6), transparent)',
    ];
    dot.style.background = colors[Math.floor(Math.random() * colors.length)];

    const size = 4 + Math.random() * 6;
    dot.style.width = size + 'px';
    dot.style.height = size + 'px';

    document.body.appendChild(dot);
    setTimeout(() => dot.parentNode && dot.parentNode.removeChild(dot), 700);
  }

  document.addEventListener('mousemove', function (e) {
    const now = Date.now();
    if (now - trailThrottle < PERF.trailRate) return;
    trailThrottle = now;
    createTrailDot(e.clientX, e.clientY);
  });

  document.addEventListener('touchmove', function (e) {
    const now = Date.now();
    if (now - trailThrottle < PERF.trailRate + 20) return;
    trailThrottle = now;
    const touch = e.touches[0];
    createTrailDot(touch.clientX, touch.clientY);
  }, { passive: true });

  document.addEventListener('touchstart', function (e) {
    const touch = e.touches[0];
    for (let i = 0; i < 4; i++) {
      setTimeout(() => createTrailDot(
        touch.clientX + (Math.random() - 0.5) * 24,
        touch.clientY + (Math.random() - 0.5) * 24
      ), i * 40);
    }
  }, { passive: true });

  // ===== Click on empty space =====
  document.addEventListener('click', function (e) {
    if (e.target.closest('.bless-btn, .music-btn, .special-blessing, .blessing-vertical')) return;
    // Mini burst on empty click
    for (let i = 0; i < 5; i++) {
      const p = document.createElement('div');
      p.className = 'click-particle star';
      p.textContent = PARTICLE_CHARS[Math.floor(Math.random() * PARTICLE_CHARS.length)];
      const angle = (Math.PI * 2 * i) / 5;
      const dist = 25 + Math.random() * 30;
      p.style.left = e.clientX + 'px';
      p.style.top = e.clientY + 'px';
      p.style.setProperty('--px', (Math.cos(angle) * dist) + 'px');
      p.style.setProperty('--py', (Math.sin(angle) * dist) + 'px');
      p.style.setProperty('--p-duration', '0.6s');
      document.body.appendChild(p);
      setTimeout(() => p.parentNode && p.parentNode.removeChild(p), 700);
    }
  });

  // ===== Music Control (Auto Play) =====
  let isPlaying = false;

  // 尝试自动播放
  function tryAutoPlay() {
    bgm.volume = 0.4;
    bgm.play().then(() => {
      isPlaying = true;
      musicBtn.classList.add('playing');
    }).catch(() => {
      // 浏览器阻止自动播放，等待用户首次交互
      const startOnInteraction = () => {
        bgm.play().then(() => {
          isPlaying = true;
          musicBtn.classList.add('playing');
        }).catch(() => {});
        document.removeEventListener('click', startOnInteraction);
        document.removeEventListener('touchstart', startOnInteraction);
        document.removeEventListener('keydown', startOnInteraction);
      };
      document.addEventListener('click', startOnInteraction, { once: true });
      document.addEventListener('touchstart', startOnInteraction, { once: true });
      document.addEventListener('keydown', startOnInteraction, { once: true });
    });
  }

  // 开场动画结束后自动播放
  function scheduleAutoPlay() {
    // 立即尝试
    tryAutoPlay();
  }

  // 页面加载后立即尝试（配合开场动画）
  scheduleAutoPlay();

  musicBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    if (isPlaying) {
      bgm.pause();
      musicBtn.classList.remove('playing');
    } else {
      bgm.volume = 0.4;
      bgm.play().catch(() => {});
      musicBtn.classList.add('playing');
    }
    isPlaying = !isPlaying;
  });

})();
