/**
 * artwork.js
 * 內建可愛 SVG 插畫與粒子特效系統（零外部資源依賴）
 */

export function getLobbyPrincessSVG() {
  return `
    <div class="pixar-lobby-castle">
      <img src="./assets/pixar/castle-bg.jpg" alt="夢幻公主城堡" />
    </div>
  `;
}

export function getLobbyTruckSVG() {
  return getExcavatorSVG(false);
}

export function getLobbyBaseballSVG() {
  return getBearPitcherSVG();
}

function getAccessoryAssetInfo(cat, id) {
  if (cat === 'crown') {
    if (id === 'diamond') return { src: './assets/pixar/acc-crown-royal.jpg', cls: 'pixar-filter-diamond' };
    if (id === 'royal') return { src: './assets/pixar/acc-crown-royal.jpg', cls: '' };
    return { src: './assets/pixar/acc-crown-classic.jpg', cls: '' };
  }
  if (cat === 'dress') {
    if (id === 'lavender') return { src: './assets/pixar/acc-dress-pink.jpg', cls: 'pixar-filter-lavender' };
    if (id === 'sky') return { src: './assets/pixar/acc-dress-pink.jpg', cls: 'pixar-filter-sky' };
    return { src: './assets/pixar/acc-dress-pink.jpg', cls: '' };
  }
  if (id === 'heart') return { src: './assets/pixar/acc-wand-heart.jpg', cls: '' };
  return { src: './assets/pixar/acc-wand-star.jpg', cls: '' };
}

export function getPrincessCharacterSVG(equipped = { crown: 'classic', dress: 'pink', wand: 'star' }) {
  const dressKey = ['pink', 'lavender', 'sky'].includes(equipped.dress) ? equipped.dress : 'pink';
  const crownAsset = getAccessoryAssetInfo('crown', equipped.crown || 'classic');
  const wandAsset = getAccessoryAssetInfo('wand', equipped.wand || 'star');

  return `
    <div class="pixar-princess-stage" aria-label="皮克斯風格小公主">
      <img
        class="pixar-princess-img"
        src="./assets/pixar/princess-${dressKey}.jpg"
        alt="皮克斯風格小公主"
      />
      <div class="pixar-equipped-badges">
        <span class="pixar-mini-badge" title="目前配戴皇冠">
          <img src="${crownAsset.src}" class="${crownAsset.cls}" alt="皇冠" />
        </span>
        <span class="pixar-mini-badge" title="目前配戴魔法棒">
          <img src="${wandAsset.src}" class="${wandAsset.cls}" alt="魔法棒" />
        </span>
      </div>
    </div>
  `;
}

export function getPrincessAccessoryIconSVG(cat, id) {
  const asset = getAccessoryAssetInfo(cat, id);
  return `<img src="${asset.src}" class="pixar-acc-img ${asset.cls}" alt="${cat}-${id}" />`;
}

export function getCastleStickerBookSVG(princessStars = 0) {
  const stickers = [
    { req: 1, label: '星光棒', src: './assets/pixar/acc-wand-star.jpg', cls: '', pos: 'top:10px; left:12px;' },
    { req: 3, label: '粉鑽冠', src: './assets/pixar/acc-crown-royal.jpg', cls: '', pos: 'bottom:10px; left:18px;' },
    { req: 5, label: '夢幻裙', src: './assets/pixar/acc-dress-pink.jpg', cls: 'pixar-filter-lavender', pos: 'bottom:10px; right:18px;' },
    { req: 7, label: '冰晶冠', src: './assets/pixar/acc-crown-royal.jpg', cls: 'pixar-filter-diamond', pos: 'top:10px; right:12px;' },
    { req: 9, label: '愛心杖', src: './assets/pixar/acc-wand-heart.jpg', cls: '', pos: 'top:10px; left:50%; transform:translateX(-50%);' }
  ];

  return `
    <div class="pixar-castle-book" aria-label="皮克斯城堡貼紙簿">
      <img class="pixar-castle-bg" src="./assets/pixar/castle-bg.jpg" alt="夢幻城堡" />
      ${stickers
        .map((st) => {
          const unlocked = princessStars >= st.req;
          return `
            <div class="pixar-castle-sticker ${unlocked ? 'unlocked' : 'locked'}" style="${st.pos}" title="${st.label}（需 ${st.req} 顆星）">
              <img src="${st.src}" class="${st.cls}" alt="${st.label}" />
            </div>
          `;
        })
        .join('')}
    </div>
  `;
}

export function getItemIllustrationSVG(type) {
  const map = {
    crown: `<svg viewBox="0 0 100 100"><polygon points="15,75 22,30 40,54 50,20 60,54 78,30 85,75" fill="#ffd166" stroke="#e09f00" stroke-width="4"/><circle cx="50" cy="52" r="7" fill="#ff4d6d"/></svg>`,
    tiara: `<svg viewBox="0 0 100 100"><path d="M15 70 Q50 30 85 70 Z" fill="#fbcfe8" stroke="#db2777" stroke-width="4"/><circle cx="50" cy="40" r="8" fill="#60a5fa"/><circle cx="32" cy="54" r="5" fill="#ffd166"/><circle cx="68" cy="54" r="5" fill="#ffd166"/></svg>`,
    wand: `<svg viewBox="0 0 100 100"><line x1="20" y1="84" x2="62" y2="42" stroke="#b45309" stroke-width="8" stroke-linecap="round"/><polygon points="68,14 75,30 92,32 79,44 83,61 68,52 53,61 57,44 44,32 61,30" fill="#ffd166" stroke="#f59e0b" stroke-width="3"/></svg>`,
    castle: `<svg viewBox="0 0 100 100"><rect x="20" y="42" width="60" height="46" fill="#e9d5ff" stroke="#9333ea" stroke-width="3"/><polygon points="16,42 28,18 40,42" fill="#f472b6"/><polygon points="60,42 72,18 84,42" fill="#f472b6"/><polygon points="38,42 50,12 62,42" fill="#a855f7"/><path d="M41 88 L41 64 A9 9 0 0 1 59 64 L59 88 Z" fill="#7e22ce"/></svg>`,
    star: `<svg viewBox="0 0 100 100"><polygon points="50,10 61,36 89,38 67,56 74,84 50,69 26,84 33,56 11,38 39,36" fill="#ffd166" stroke="#f59e0b" stroke-width="4"/></svg>`,
    butterfly: `<svg viewBox="0 0 100 100"><ellipse cx="32" cy="40" rx="20" ry="18" fill="#f472b6"/><ellipse cx="68" cy="40" rx="20" ry="18" fill="#f472b6"/><ellipse cx="35" cy="64" rx="15" ry="14" fill="#c084fc"/><ellipse cx="65" cy="64" rx="15" ry="14" fill="#c084fc"/><rect x="47" y="26" width="6" height="50" rx="3" fill="#4b3b6b"/></svg>`,
    moon: `<svg viewBox="0 0 100 100"><path d="M62 16 A34 34 0 1 0 84 74 A26 26 0 1 1 62 16 Z" fill="#fde047" stroke="#eab308" stroke-width="3"/></svg>`,
    flower: `<svg viewBox="0 0 100 100"><circle cx="50" cy="26" r="14" fill="#ff7eb3"/><circle cx="72" cy="44" r="14" fill="#ff7eb3"/><circle cx="64" cy="68" r="14" fill="#ff7eb3"/><circle cx="36" cy="68" r="14" fill="#ff7eb3"/><circle cx="28" cy="44" r="14" fill="#ff7eb3"/><circle cx="50" cy="48" r="13" fill="#ffd166"/></svg>`,
    heart: `<svg viewBox="0 0 100 100"><path d="M50 84 C20 62 12 42 22 26 C32 14 46 20 50 30 C54 20 68 14 78 26 C88 42 80 62 50 84 Z" fill="#ff4d6d" stroke="#c9184a" stroke-width="3"/></svg>`,
    dress: `<svg viewBox="0 0 100 100"><path d="M36 18 L64 18 L58 42 L80 86 Q50 94 20 86 L42 42 Z" fill="#ff7eb3" stroke="#db2777" stroke-width="3"/></svg>`
  };
  return map[type] || map.star;
}

export function getExcavatorSVG(goldenBucket = false, turboWheel = false) {
  const bucketColor = goldenBucket ? '#fde047' : '#fb8500';
  const wheelColor = turboWheel ? '#38bdf8' : '#334155';
  return `
    <svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg" aria-label="挖土機">
      <!-- 機械手臂 -->
      <path d="M125 78 L162 34 L192 66" fill="none" stroke="#f59e0b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- 挖斗 -->
      <path d="M180 66 L206 72 L198 96 Q182 94 176 80 Z" fill="${bucketColor}" stroke="#b45309" stroke-width="3"/>
      <!-- 車身 -->
      <rect x="44" y="64" width="88" height="44" rx="10" fill="#ffb703" stroke="#d97706" stroke-width="3"/>
      <rect x="64" y="34" width="52" height="34" rx="8" fill="#ffd166" stroke="#d97706" stroke-width="3"/>
      <rect x="74" y="42" width="32" height="20" rx="4" fill="#bae6fd"/>
      <!-- 履帶 -->
      <rect x="36" y="106" width="106" height="26" rx="13" fill="${wheelColor}"/>
      <circle cx="52" cy="119" r="8" fill="#cbd5e1"/>
      <circle cx="89" cy="119" r="8" fill="#cbd5e1"/>
      <circle cx="126" cy="119" r="8" fill="#cbd5e1"/>
    </svg>
  `;
}

export function getFireTruckSVG(rainbowLadder = false, turboWheel = false) {
  const ladderColor = rainbowLadder ? '#38bdf8' : '#e2e8f0';
  const wheelColor = turboWheel ? '#fbbf24' : '#1e293b';
  return `
    <svg viewBox="0 0 220 150" xmlns="http://www.w3.org/2000/svg" aria-label="消防雲梯車">
      <!-- 雲梯 -->
      <line x1="42" y1="62" x2="188" y2="28" stroke="${ladderColor}" stroke-width="10" stroke-linecap="round"/>
      <line x1="42" y1="70" x2="188" y2="36" stroke="#94a3b8" stroke-width="3"/>
      <!-- 車身 -->
      <rect x="26" y="66" width="144" height="48" rx="10" fill="#e63946" stroke="#9b1c1c" stroke-width="3"/>
      <rect x="122" y="48" width="46" height="32" rx="6" fill="#bae6fd"/>
      <!-- 警示燈 -->
      <rect x="130" y="34" width="18" height="12" rx="5" fill="#38bdf8"/>
      <!-- 輪子 -->
      <circle cx="62" cy="118" r="16" fill="${wheelColor}"/>
      <circle cx="62" cy="118" r="7" fill="#e2e8f0"/>
      <circle cx="140" cy="118" r="16" fill="${wheelColor}"/>
      <circle cx="140" cy="118" r="7" fill="#e2e8f0"/>
    </svg>
  `;
}

export function getBearPitcherSVG() {
  return `
    <svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-label="小熊投手">
      <!-- 耳朵 -->
      <circle cx="48" cy="40" r="14" fill="#b07d4f"/>
      <circle cx="112" cy="40" r="14" fill="#b07d4f"/>
      <!-- 身體 -->
      <ellipse cx="80" cy="116" rx="34" ry="30" fill="#2a9d8f"/>
      <!-- 頭 -->
      <circle cx="80" cy="64" r="32" fill="#c68b59"/>
      <!-- 棒球帽 -->
      <path d="M50 52 Q80 28 110 52 Z" fill="#e63946"/>
      <rect x="72" y="46" width="48" height="8" rx="4" fill="#b91c1c"/>
      <!-- 臉部 -->
      <ellipse cx="80" cy="72" rx="14" ry="10" fill="#f5deb3"/>
      <circle cx="68" cy="60" r="4" fill="#1e293b"/>
      <circle cx="92" cy="60" r="4" fill="#1e293b"/>
      <circle cx="80" cy="69" r="4" fill="#3b2f2f"/>
      <!-- 棒球 -->
      <circle cx="126" cy="108" r="14" fill="#ffffff" stroke="#e63946" stroke-width="2.5"/>
    </svg>
  `;
}

export function getBoulderSVG() {
  return `
    <svg viewBox="0 0 140 110" xmlns="http://www.w3.org/2000/svg" aria-label="目標大石頭" style="width:110px; height:86px;">
      <!-- 地面陰影 -->
      <ellipse cx="70" cy="98" rx="52" ry="9" fill="#8c6239" opacity="0.35"/>
      <!-- 主巨石 -->
      <path d="M20 92 Q14 58 34 36 Q56 14 88 22 Q118 30 122 66 Q126 92 104 94 Z" fill="#94a3b8" stroke="#475569" stroke-width="4" stroke-linejoin="round"/>
      <!-- 石頭亮面與裂紋細節 -->
      <path d="M36 42 Q56 24 84 28 Q94 34 78 46 Q56 44 40 56 Z" fill="#cbd5e1" opacity="0.75"/>
      <path d="M58 58 L70 68 L64 80" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M88 50 L98 62" fill="none" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
      <!-- 旁邊小石子 -->
      <ellipse cx="26" cy="92" rx="12" ry="8" fill="#64748b" stroke="#475569" stroke-width="2.5"/>
      <ellipse cx="114" cy="93" rx="10" ry="7" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/>
      <!-- 閃亮星星點綴 -->
      <polygon points="108,16 111,22 117,23 112,27 113,33 108,30 103,33 104,27 99,23 105,22" fill="#ffd166" stroke="#f59e0b" stroke-width="1"/>
    </svg>
  `;
}

/**
 * 輕量粒子特效畫布控制器
 */
class ParticleFX {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.rafId = null;
  }

  init(canvas) {
    this.canvas = canvas;
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this._resize();
    window.addEventListener('resize', () => this._resize());
  }

  _resize() {
    if (!this.canvas) return;
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  burst(colors = ['#ff6fa5', '#ffd166', '#7b61ff', '#38bdf8'], count = 42) {
    if (!this.canvas || !this.ctx) return;
    const cx = this.canvas.width / 2;
    const cy = this.canvas.height * 0.42;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
      const speed = 3 + Math.random() * 7;
      this.particles.push({
        x: cx + (Math.random() - 0.5) * 80,
        y: cy + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: 5 + Math.random() * 7,
        color: colors[i % colors.length],
        life: 1,
        decay: 0.014 + Math.random() * 0.012
      });
    }

    if (!this.rafId) {
      this._loop();
    }
  }

  _loop() {
    if (!this.ctx || !this.canvas) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles = this.particles.filter((p) => p.life > 0);
    for (const p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.life -= p.decay;

      this.ctx.globalAlpha = Math.max(0, p.life);
      this.ctx.fillStyle = p.color;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fill();
    }
    this.ctx.globalAlpha = 1;

    if (this.particles.length > 0) {
      this.rafId = requestAnimationFrame(() => this._loop());
    } else {
      this.rafId = null;
    }
  }
}

export const particleFX = new ParticleFX();
