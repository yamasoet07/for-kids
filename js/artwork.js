/**
 * artwork.js
 * 內建可愛 SVG 插畫與粒子特效系統（零外部資源依賴）
 */

export function getLobbyPrincessSVG() {
  return `
    <svg viewBox="0 0 220 165" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- 夢幻夜空光暈與雲朵 -->
      <ellipse cx="110" cy="95" rx="92" ry="58" fill="#fdf2f8" opacity="0.75"/>
      <path d="M22 142 Q40 124 62 134 Q82 122 104 138 L104 148 L22 148 Z" fill="#ffffff" opacity="0.85"/>
      <path d="M118 140 Q142 122 164 134 Q186 124 202 142 L202 148 L118 148 Z" fill="#ffffff" opacity="0.85"/>
      <!-- 城堡主體與左右塔樓 -->
      <rect x="44" y="82" width="26" height="62" rx="3" fill="#f3e8ff" stroke="#c084fc" stroke-width="2.5"/>
      <rect x="150" y="82" width="26" height="62" rx="3" fill="#f3e8ff" stroke="#c084fc" stroke-width="2.5"/>
      <rect x="66" y="72" width="88" height="72" rx="4" fill="#fce7f3" stroke="#f472b6" stroke-width="2.5"/>
      <!-- 中央高塔 -->
      <rect x="92" y="42" width="36" height="52" rx="3" fill="#fdf4ff" stroke="#c084fc" stroke-width="2.5"/>
      <!-- 尖塔屋頂與旗幟 -->
      <polygon points="40,82 57,46 74,82" fill="#60a5fa" stroke="#2563eb" stroke-width="2"/>
      <polygon points="146,82 163,46 180,82" fill="#60a5fa" stroke="#2563eb" stroke-width="2"/>
      <polygon points="88,44 110,10 132,44" fill="#ec4899" stroke="#be185d" stroke-width="2"/>
      <polygon points="74,72 86,52 98,72" fill="#a855f7" stroke="#7e22ce" stroke-width="2"/>
      <polygon points="122,72 134,52 146,72" fill="#a855f7" stroke="#7e22ce" stroke-width="2"/>
      <!-- 旗幟 -->
      <line x1="110" y1="10" x2="110" y2="2" stroke="#f59e0b" stroke-width="2"/>
      <polygon points="110,2 123,6 110,10" fill="#ffd166"/>
      <!-- 發光拱門與窗戶 -->
      <path d="M94 144 L94 114 A16 16 0 0 1 126 114 L126 144 Z" fill="#7e22ce" stroke="#ffd166" stroke-width="2.5"/>
      <path d="M104 72 L104 60 A6 6 0 0 1 116 60 L116 72 Z" fill="#fde047"/>
      <path d="M52 108 L52 98 A5 5 0 0 1 62 98 L62 108 Z" fill="#fde047"/>
      <path d="M158 108 L158 98 A5 5 0 0 1 168 98 L168 108 Z" fill="#fde047"/>
      <!-- 星光點綴 -->
      <polygon points="32,34 35,41 42,42 37,47 38,54 32,50 26,54 27,47 22,42 29,41" fill="#ffd166"/>
      <polygon points="186,28 189,35 196,36 191,41 192,48 186,44 180,48 181,41 176,36 183,35" fill="#ffd166"/>
      <circle cx="72" cy="24" r="3" fill="#f472b6"/>
      <circle cx="150" cy="22" r="3.5" fill="#60a5fa"/>
    </svg>
  `;
}

export function getLobbyTruckSVG() {
  return getExcavatorSVG(false);
}

export function getLobbyBaseballSVG() {
  return getBearPitcherSVG();
}

export function getPrincessCharacterSVG(equipped = { crown: 'classic', dress: 'pink', wand: 'star' }) {
  const dressColors = {
    pink: { main: '#ff85b3', dark: '#db2777', sheer: '#fbcfe8', trim: '#ffd166', gem: '#ff4d6d' },
    lavender: { main: '#b794f4', dark: '#7c3aed', sheer: '#e9d5ff', trim: '#fde68a', gem: '#a855f7' },
    sky: { main: '#60a5fa', dark: '#2563eb', sheer: '#dbeafe', trim: '#fef08a', gem: '#38bdf8' }
  };
  const d = dressColors[equipped.dress] || dressColors.pink;

  const crownSVG =
    equipped.crown === 'diamond'
      ? `
        <!-- 冰雪鑽石皇冠 -->
        <path d="M74 52 L80 28 L91 41 L100 18 L109 41 L120 28 L126 52 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="100,26 105,34 100,42 95,34" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.2"/>
        <circle cx="83" cy="40" r="3" fill="#38bdf8"/>
        <circle cx="117" cy="40" r="3" fill="#38bdf8"/>
      `
      : equipped.crown === 'royal'
      ? `
        <!-- 粉鑽華麗皇冠 -->
        <path d="M73 52 Q82 26 92 40 Q100 16 108 40 Q118 26 127 52 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M100 42 C94 36 93 30 97 28 C99 27 100 29 100 31 C100 29 101 27 103 28 C107 30 106 36 100 42 Z" fill="#ff4d6d"/>
        <circle cx="83" cy="42" r="3" fill="#ffd166"/>
        <circle cx="117" cy="42" r="3" fill="#ffd166"/>
      `
      : `
        <!-- 經典金皇冠 -->
        <polygon points="75,52 81,28 92,42 100,20 108,42 119,28 125,52" fill="#ffd166" stroke="#d97706" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="100" cy="36" r="4" fill="#ff4d6d"/>
        <circle cx="84" cy="43" r="2.6" fill="#38bdf8"/>
        <circle cx="116" cy="43" r="2.6" fill="#38bdf8"/>
      `;

  const wandSVG =
    equipped.wand === 'heart'
      ? `
        <!-- 愛心魔法權杖 -->
        <line x1="146" y1="152" x2="173" y2="96" stroke="#f59e0b" stroke-width="5" stroke-linecap="round"/>
        <path d="M164 102 Q156 90 168 88" fill="none" stroke="#fbcfe8" stroke-width="3" stroke-linecap="round"/>
        <path d="M174 106 Q186 102 184 90" fill="none" stroke="#fbcfe8" stroke-width="3" stroke-linecap="round"/>
        <path d="M174 104 C162 94 160 82 168 78 C172 76 174 80 174 83 C174 80 178 76 182 78 C190 82 188 94 174 104 Z" fill="#ff4d6d" stroke="#be185d" stroke-width="2"/>
        <circle cx="170" cy="84" r="2.2" fill="#ffffff" opacity="0.85"/>
      `
      : `
        <!-- 星光魔法棒 -->
        <line x1="146" y1="152" x2="172" y2="96" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
        <polygon points="172,76 177,88 190,89 180,98 183,110 172,103 161,110 164,98 154,89 167,88" fill="#ffd166" stroke="#f59e0b" stroke-width="2"/>
        <circle cx="172" cy="94" r="4" fill="#ffffff" opacity="0.8"/>
      `;

  return `
    <svg viewBox="0 0 210 230" xmlns="http://www.w3.org/2000/svg" aria-label="迪士尼風格小公主">
      <!-- 背後柔光魔法圈 -->
      <circle cx="100" cy="115" r="88" fill="#fff0f8" opacity="0.65"/>
      <!-- 飄逸長捲髮（背面） -->
      <path d="M56 80 Q44 120 56 158 Q74 172 100 168 Q126 172 144 158 Q156 120 144 80 Q134 42 100 42 Q66 42 56 80 Z" fill="#6b3e26"/>
      <path d="M58 118 Q48 136 60 150" fill="none" stroke="#8d5524" stroke-width="4" stroke-linecap="round"/>
      <path d="M142 118 Q152 136 140 150" fill="none" stroke="#8d5524" stroke-width="4" stroke-linecap="round"/>

      <!-- 澎澎公主袖 -->
      <circle cx="67" cy="126" r="14" fill="${d.sheer}" stroke="${d.dark}" stroke-width="2.5"/>
      <circle cx="133" cy="126" r="14" fill="${d.sheer}" stroke="${d.dark}" stroke-width="2.5"/>
      <!-- 手臂 -->
      <path d="M62 138 Q56 156 66 164" fill="none" stroke="#ffe0bd" stroke-width="8" stroke-linecap="round"/>
      <path d="M138 138 Q144 154 150 150" fill="none" stroke="#ffe0bd" stroke-width="8" stroke-linecap="round"/>

      <!-- 多層夢幻舞會大澎裙 -->
      <path d="M74 142 Q100 134 126 142 L166 212 Q100 226 34 212 Z" fill="${d.main}" stroke="${d.dark}" stroke-width="3"/>
      <!-- 紗裙摺痕與波浪蕾絲下擺 -->
      <path d="M76 145 Q100 176 124 145 Q142 182 152 196 Q100 206 48 196 Q58 182 76 145 Z" fill="${d.sheer}" opacity="0.65"/>
      <path d="M40 206 Q56 218 72 208 Q86 220 100 210 Q114 220 128 208 Q144 218 160 206" fill="none" stroke="${d.trim}" stroke-width="3.5" stroke-linecap="round"/>
      <!-- 裙擺星光點綴 -->
      <circle cx="66" cy="190" r="2.6" fill="#ffffff" opacity="0.85"/>
      <circle cx="132" cy="188" r="2.6" fill="#ffffff" opacity="0.85"/>
      <circle cx="100" cy="198" r="3" fill="${d.trim}" opacity="0.9"/>

      <!-- 公主馬甲上身與心形領口 -->
      <path d="M76 114 Q88 122 100 116 Q112 122 124 114 L126 144 Q100 150 74 144 Z" fill="${d.dark}"/>
      <path d="M84 120 L100 142 L116 120" fill="none" stroke="${d.trim}" stroke-width="2.5"/>
      <circle cx="100" cy="128" r="4.5" fill="${d.gem}" stroke="#ffffff" stroke-width="1.5"/>

      <!-- 脖子與珍珠項鍊 -->
      <rect x="92" y="100" width="16" height="16" rx="6" fill="#ffe0bd"/>
      <circle cx="91" cy="112" r="2.2" fill="#ffffff"/>
      <circle cx="96" cy="114" r="2.2" fill="#ffffff"/>
      <circle cx="100" cy="115" r="2.5" fill="#ffffff"/>
      <circle cx="104" cy="114" r="2.2" fill="#ffffff"/>
      <circle cx="109" cy="112" r="2.2" fill="#ffffff"/>

      <!-- 臉蛋 -->
      <circle cx="100" cy="78" r="30" fill="#ffe0bd"/>
      <!-- 甜美弧形瀏海 -->
      <path d="M69 72 Q82 46 100 56 Q118 46 131 72 Q115 58 100 64 Q85 58 69 72 Z" fill="#6b3e26"/>
      <path d="M74 60 Q88 52 98 58" fill="none" stroke="#9c6644" stroke-width="2.5" stroke-linecap="round"/>

      <!-- 閃亮大眼與睫毛 -->
      <ellipse cx="87" cy="80" rx="5.5" ry="6.5" fill="#1e293b"/>
      <ellipse cx="113" cy="80" rx="5.5" ry="6.5" fill="#1e293b"/>
      <circle cx="85" cy="78" r="2.2" fill="#ffffff"/>
      <circle cx="111" cy="78" r="2.2" fill="#ffffff"/>
      <circle cx="89" cy="83" r="1.1" fill="#ffffff"/>
      <circle cx="115" cy="83" r="1.1" fill="#ffffff"/>
      <path d="M80 75 Q87 71 93 75" fill="none" stroke="#1e293b" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M107 75 Q113 71 120 75" fill="none" stroke="#1e293b" stroke-width="1.8" stroke-linecap="round"/>
      <!-- 腮紅與微笑 -->
      <ellipse cx="77" cy="88" rx="5.5" ry="3.5" fill="#ff8fa3" opacity="0.6"/>
      <ellipse cx="123" cy="88" rx="5.5" ry="3.5" fill="#ff8fa3" opacity="0.6"/>
      <path d="M93 92 Q100 98 107 92" fill="none" stroke="#e11d48" stroke-width="2.3" stroke-linecap="round"/>

      ${crownSVG}
      ${wandSVG}
    </svg>
  `;
}

export function getPrincessAccessoryIconSVG(cat, id) {
  if (cat === 'crown') {
    if (id === 'diamond') {
      return `<svg viewBox="0 0 64 48" class="acc-svg"><path d="M8 40 L14 16 L25 29 L32 8 L39 29 L50 16 L56 40 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5" stroke-linejoin="round"/><polygon points="32,15 37,23 32,31 27,23" fill="#ffffff" stroke="#0369a1" stroke-width="1.5"/></svg>`;
    }
    if (id === 'royal') {
      return `<svg viewBox="0 0 64 48" class="acc-svg"><path d="M8 40 Q18 14 26 28 Q32 8 38 28 Q46 14 56 40 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="24" r="4.5" fill="#ff4d6d"/><circle cx="18" cy="31" r="3" fill="#ffd166"/><circle cx="46" cy="31" r="3" fill="#ffd166"/></svg>`;
    }
    return `<svg viewBox="0 0 64 48" class="acc-svg"><polygon points="8,40 15,16 25,29 32,10 39,29 49,16 56,40" fill="#ffd166" stroke="#d97706" stroke-width="2.5" stroke-linejoin="round"/><circle cx="32" cy="26" r="4" fill="#ff4d6d"/><circle cx="18" cy="32" r="2.5" fill="#38bdf8"/><circle cx="46" cy="32" r="2.5" fill="#38bdf8"/></svg>`;
  }

  if (cat === 'dress') {
    const palette =
      id === 'lavender'
        ? { main: '#b794f4', dark: '#7c3aed', sheer: '#e9d5ff' }
        : id === 'sky'
        ? { main: '#60a5fa', dark: '#2563eb', sheer: '#dbeafe' }
        : { main: '#ff85b3', dark: '#db2777', sheer: '#fbcfe8' };
    return `<svg viewBox="0 0 64 56" class="acc-svg"><circle cx="20" cy="14" r="5" fill="${palette.sheer}" stroke="${palette.dark}" stroke-width="1.8"/><circle cx="44" cy="14" r="5" fill="${palette.sheer}" stroke="${palette.dark}" stroke-width="1.8"/><path d="M22 10 L42 10 L39 24 L54 50 Q32 55 10 50 L25 24 Z" fill="${palette.main}" stroke="${palette.dark}" stroke-width="2.2"/><path d="M24 24 Q32 34 40 24 L46 44 Q32 48 18 44 Z" fill="${palette.sheer}" opacity="0.75"/></svg>`;
  }

  if (id === 'heart') {
    return `<svg viewBox="0 0 64 56" class="acc-svg"><line x1="16" y1="50" x2="36" y2="28" stroke="#f59e0b" stroke-width="4.5" stroke-linecap="round"/><path d="M38 30 C26 22 25 12 32 9 C35 8 37 11 38 13 C39 11 41 8 44 9 C51 12 50 22 38 30 Z" fill="#ff4d6d" stroke="#be185d" stroke-width="2"/></svg>`;
  }
  return `<svg viewBox="0 0 64 56" class="acc-svg"><line x1="14" y1="50" x2="34" y2="28" stroke="#d97706" stroke-width="4.5" stroke-linecap="round"/><polygon points="38,8 42,18 53,19 45,26 47,37 38,31 29,37 31,26 23,19 34,18" fill="#ffd166" stroke="#f59e0b" stroke-width="2"/></svg>`;
}

export function getCastleStickerBookSVG(princessStars = 0) {
  const s1 = princessStars >= 1; // 魔法星塵
  const s2 = princessStars >= 3; // 玻璃舞鞋
  const s3 = princessStars >= 5; // 魔法玫瑰
  const s4 = princessStars >= 7; // 仙子蝴蝶
  const s5 = princessStars >= 9; // 皇家南瓜馬車

  return `
    <svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" aria-label="城堡貼紙簿" class="castle-sticker-svg">
      <rect x="4" y="4" width="352" height="142" rx="18" fill="#fdf2f8" stroke="#f9a8d4" stroke-width="3"/>
      <!-- 遠山與草地 -->
      <path d="M4 114 Q90 94 180 110 Q270 94 356 114 L356 146 L4 146 Z" fill="#bbf7d0" opacity="0.65"/>
      <!-- 中央夢幻城堡 -->
      <rect x="135" y="64" width="90" height="58" rx="4" fill="#fce7f3" stroke="#ec4899" stroke-width="2"/>
      <rect x="122" y="72" width="18" height="50" fill="#f3e8ff" stroke="#a855f7" stroke-width="2"/>
      <rect x="220" y="72" width="18" height="50" fill="#f3e8ff" stroke="#a855f7" stroke-width="2"/>
      <rect x="165" y="38" width="30" height="36" fill="#fdf4ff" stroke="#a855f7" stroke-width="2"/>
      <polygon points="118,72 131,48 144,72" fill="#60a5fa" stroke="#2563eb" stroke-width="1.8"/>
      <polygon points="216,72 229,48 242,72" fill="#60a5fa" stroke="#2563eb" stroke-width="1.8"/>
      <polygon points="160,38 180,14 200,38" fill="#ec4899" stroke="#be185d" stroke-width="1.8"/>
      <path d="M168 122 L168 96 A12 12 0 0 1 192 96 L192 122 Z" fill="#7e22ce" stroke="#ffd166" stroke-width="2"/>

      <!-- 貼紙1 (1星): 魔法星塵 -->
      <g opacity="${s1 ? '1' : '0.22'}">
        <circle cx="44" cy="42" r="20" fill="#ffffff" stroke="#fbbf24" stroke-width="2" stroke-dasharray="${s1 ? '0' : '4 3'}"/>
        <polygon points="44,28 48,37 58,38 50,45 52,55 44,50 36,55 38,45 30,38 40,37" fill="#ffd166" stroke="#f59e0b" stroke-width="1.5"/>
      </g>

      <!-- 貼紙2 (3星): 玻璃舞鞋 -->
      <g opacity="${s2 ? '1' : '0.22'}">
        <circle cx="88" cy="102" r="20" fill="#ffffff" stroke="#38bdf8" stroke-width="2" stroke-dasharray="${s2 ? '0' : '4 3'}"/>
        <path d="M74 108 L98 108 Q103 108 102 103 L90 98 L85 90 L76 92 L76 108 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="1.8" stroke-linejoin="round"/>
      </g>

      <!-- 貼紙3 (5星): 魔法玫瑰 -->
      <g opacity="${s3 ? '1' : '0.22'}">
        <circle cx="272" cy="102" r="20" fill="#ffffff" stroke="#fb7185" stroke-width="2" stroke-dasharray="${s3 ? '0' : '4 3'}"/>
        <line x1="272" y1="100" x2="272" y2="116" stroke="#16a34a" stroke-width="2.5"/>
        <circle cx="272" cy="95" r="8" fill="#ff4d6d" stroke="#be185d" stroke-width="1.5"/>
      </g>

      <!-- 貼紙4 (7星): 仙子蝴蝶 -->
      <g opacity="${s4 ? '1' : '0.22'}">
        <circle cx="316" cy="42" r="20" fill="#ffffff" stroke="#c084fc" stroke-width="2" stroke-dasharray="${s4 ? '0' : '4 3'}"/>
        <ellipse cx="309" cy="39" rx="7" ry="6" fill="#f472b6"/>
        <ellipse cx="323" cy="39" rx="7" ry="6" fill="#f472b6"/>
        <ellipse cx="310" cy="47" rx="5" ry="4.5" fill="#c084fc"/>
        <ellipse cx="322" cy="47" rx="5" ry="4.5" fill="#c084fc"/>
      </g>

      <!-- 貼紙5 (9星): 皇家南瓜馬車 -->
      <g opacity="${s5 ? '1' : '0.22'}">
        <circle cx="276" cy="44" r="20" fill="#ffffff" stroke="#f59e0b" stroke-width="2" stroke-dasharray="${s5 ? '0' : '4 3'}"/>
        <ellipse cx="276" cy="42" rx="12" ry="9" fill="#ffd166" stroke="#d97706" stroke-width="1.8"/>
        <circle cx="268" cy="52" r="4" fill="#fde047" stroke="#b45309" stroke-width="1.5"/>
        <circle cx="284" cy="52" r="4" fill="#fde047" stroke="#b45309" stroke-width="1.5"/>
      </g>
    </svg>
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
