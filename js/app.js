import { soundEngine } from './soundEngine.js';
import {
  getLobbyPrincessSVG,
  getLobbyTruckSVG,
  getLobbyBaseballSVG,
  getPrincessCharacterSVG,
  particleFX
} from './artwork.js';
import { mountPrincessGame } from './games/princessGame.js';
import { mountTruckGame } from './games/truckGame.js';
import { mountBaseballGame } from './games/baseballGame.js';

const SAVE_KEY = 'forkids_game_save_v1';

const DEFAULT_SAVE = {
  stars: {
    princess: 0,
    truck: 0,
    baseball: 0
  },
  princessEquipped: {
    crown: 'classic',
    dress: 'pink',
    wand: 'star'
  }
};

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return structuredClone(DEFAULT_SAVE);
    const parsed = JSON.parse(raw);
    return {
      stars: { ...DEFAULT_SAVE.stars, ...(parsed.stars || {}) },
      princessEquipped: { ...DEFAULT_SAVE.princessEquipped, ...(parsed.princessEquipped || {}) }
    };
  } catch {
    return structuredClone(DEFAULT_SAVE);
  }
}

function persistSave(data) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {
    // 忽略隱私模式或儲存空間限制錯誤
  }
}

const state = {
  currentView: 'lobby', // 'lobby' | 'princess' | 'truck' | 'baseball'
  mode: 'zhuyin', // 'zhuyin' | 'english' | 'mixed'
  saveData: loadSave(),
  activeGameHandle: null
};

const els = {
  viewLobby: document.getElementById('view-lobby'),
  viewGame: document.getElementById('view-game'),
  btnHome: document.getElementById('btn-home'),
  brandTitle: document.getElementById('brand-title'),
  btnSoundToggle: document.getElementById('btn-sound-toggle'),
  btnRewards: document.getElementById('btn-rewards'),
  totalStarsBadge: document.getElementById('total-stars-badge'),
  btnModeMixed: document.getElementById('btn-mode-mixed'),
  ttsStatusPill: document.getElementById('tts-status-pill'),
  rewardsModal: document.getElementById('rewards-modal'),
  rewardsBody: document.getElementById('rewards-body'),
  btnCloseRewards: document.getElementById('btn-close-rewards'),
  btnResetSave: document.getElementById('btn-reset-save')
};

function totalStars() {
  const s = state.saveData.stars;
  return (s.princess || 0) + (s.truck || 0) + (s.baseball || 0);
}

function updateStatsUI() {
  els.totalStarsBadge.textContent = `⭐ ${totalStars()}`;
  const lp = document.getElementById('lobby-stars-princess');
  const lt = document.getElementById('lobby-stars-truck');
  const lb = document.getElementById('lobby-stars-baseball');
  if (lp) lp.textContent = `⭐ ${state.saveData.stars.princess} 顆星`;
  if (lt) lt.textContent = `⭐ ${state.saveData.stars.truck} 顆星`;
  if (lb) lb.textContent = `⭐ ${state.saveData.stars.baseball} 顆星`;
}

function addStars(theme, count = 1) {
  state.saveData.stars[theme] = (state.saveData.stars[theme] || 0) + count;
  persistSave(state.saveData);
  updateStatsUI();
}

function updateModeButtons() {
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === state.mode);
  });
  // 雙語混合僅在全壘打大賽顯示
  if (state.currentView === 'baseball') {
    els.btnModeMixed.classList.remove('hidden');
  } else {
    els.btnModeMixed.classList.add('hidden');
    if (state.mode === 'mixed') {
      state.mode = 'zhuyin';
      document.querySelector('.mode-btn[data-mode="zhuyin"]')?.classList.add('active');
    }
  }
}

function goLobby() {
  if (state.activeGameHandle) {
    state.activeGameHandle.destroy();
    state.activeGameHandle = null;
  }
  state.currentView = 'lobby';
  els.viewGame.classList.add('hidden');
  els.viewGame.innerHTML = '';
  els.viewLobby.classList.remove('hidden');
  els.btnHome.classList.add('hidden');
  els.brandTitle.classList.remove('hidden');
  updateModeButtons();
  updateStatsUI();
}

function startTheme(theme) {
  soundEngine.unlock();
  soundEngine.playClick();

  if (state.activeGameHandle) {
    state.activeGameHandle.destroy();
    state.activeGameHandle = null;
  }

  state.currentView = theme;
  updateModeButtons();

  els.viewLobby.classList.add('hidden');
  els.viewGame.classList.remove('hidden');
  els.btnHome.classList.remove('hidden');
  els.brandTitle.classList.add('hidden');

  const mountMap = {
    princess: mountPrincessGame,
    truck: mountTruckGame,
    baseball: mountBaseballGame
  };

  const mountFn = mountMap[theme];
  if (mountFn) {
    state.activeGameHandle = mountFn({
      container: els.viewGame,
      mode: state.mode,
      saveData: state.saveData,
      onAddStars: addStars,
      onOpenRewards: openRewardsModal
    });
  }
}

function openRewardsModal() {
  const s = state.saveData.stars;
  const eq = state.saveData.princessEquipped;

  const princessItems = [
    { cat: 'crown', id: 'classic', name: '🌟 經典金皇冠', req: 0 },
    { cat: 'crown', id: 'royal', name: '👑 粉鑽皇冠', req: 3 },
    { cat: 'crown', id: 'diamond', name: '💎 冰雪鑽石冠', req: 6 },
    { cat: 'dress', id: 'pink', name: '🩷 甜心粉禮服', req: 0 },
    { cat: 'dress', id: 'lavender', name: '💜 夢幻紫禮服', req: 3 },
    { cat: 'dress', id: 'sky', name: '🩵 天空藍禮服', req: 6 },
    { cat: 'wand', id: 'star', name: '🪄 星光魔法棒', req: 0 },
    { cat: 'wand', id: 'heart', name: '💖 愛心魔法棒', req: 9 }
  ];

  const truckUpgrades = [
    { name: '🚜 新手駕駛徽章', req: 1 },
    { name: '✨ 黃金挖斗升級', req: 3 },
    { name: '🌈 彩虹噴水雲梯', req: 6 },
    { name: '⚡ 渦輪極速輪胎', req: 9 }
  ];

  const baseballAwards = [
    { name: '⚾ 新秀打擊手', req: 1 },
    { name: '🏅 全家福應援看板', req: 4 },
    { name: '🏆 MVP 冠軍金獎盃', req: 8 }
  ];

  els.rewardsBody.innerHTML = `
    <div class="rewards-section">
      <h3>🏰 公主換裝與城堡貼紙簿（目前 ${s.princess} 顆星）</h3>
      <div style="display:flex; gap:16px; align-items:center; flex-wrap:wrap; margin-bottom:12px;">
        <div style="width:130px; flex-shrink:0;" id="modal-princess-preview">
          ${getPrincessCharacterSVG(eq)}
        </div>
        <div class="unlock-grid" style="flex:1;">
          ${princessItems.map((item) => {
            const unlocked = s.princess >= item.req;
            const equipped = eq[item.cat] === item.id;
            return `
              <button
                type="button"
                class="unlock-item ${unlocked ? 'unlocked' : 'locked'} ${equipped ? 'equipped' : ''}"
                data-equip-cat="${item.cat}"
                data-equip-id="${item.id}"
                ${unlocked ? '' : 'disabled'}
              >
                <div>${item.name}</div>
                <div style="font-size:0.8rem; color:#6e6a85; margin-top:4px;">
                  ${unlocked ? (equipped ? '✅ 穿戴中' : '點擊換裝') : `需 ${item.req} 顆星`}
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </div>

    <div class="rewards-section">
      <h3>🚜 工程車圖鑑徽章與升級（目前 ${s.truck} 顆星）</h3>
      <div class="unlock-grid">
        ${truckUpgrades.map((u) => {
          const ok = s.truck >= u.req;
          return `
            <div class="unlock-item ${ok ? 'unlocked' : 'locked'}">
              <div>${u.name}</div>
              <div style="font-size:0.8rem; color:#6e6a85; margin-top:4px;">
                ${ok ? '✅ 已解鎖裝備' : `需 ${u.req} 顆星`}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <div class="rewards-section">
      <h3>⚾ 全壘打 MVP 獎盃與應援看板（目前 ${s.baseball} 顆星）</h3>
      <div class="unlock-grid">
        ${baseballAwards.map((a) => {
          const ok = s.baseball >= a.req;
          return `
            <div class="unlock-item ${ok ? 'unlocked' : 'locked'}">
              <div>${a.name}</div>
              <div style="font-size:0.8rem; color:#6e6a85; margin-top:4px;">
                ${ok ? '✅ 榮耀展示中' : `需 ${a.req} 顆星`}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;

  els.rewardsBody.querySelectorAll('[data-equip-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.equipCat;
      const id = btn.dataset.equipId;
      state.saveData.princessEquipped[cat] = id;
      persistSave(state.saveData);
      soundEngine.playGemTap(2);
      openRewardsModal();
      const avatarSvg = document.getElementById('princess-avatar-svg');
      if (avatarSvg) {
        avatarSvg.innerHTML = getPrincessCharacterSVG(state.saveData.princessEquipped);
      }
    });
  });

  els.rewardsModal.classList.remove('hidden');
}

function closeRewardsModal() {
  els.rewardsModal.classList.add('hidden');
}

function init() {
  particleFX.init(document.getElementById('fx-canvas'));

  // 大廳插畫
  document.getElementById('lobby-art-princess').innerHTML = getLobbyPrincessSVG();
  document.getElementById('lobby-art-truck').innerHTML = getLobbyTruckSVG();
  document.getElementById('lobby-art-baseball').innerHTML = getLobbyBaseballSVG();

  updateStatsUI();
  updateModeButtons();

  soundEngine.onUnlock(() => {
    if (els.ttsStatusPill) {
      const hasZh = soundEngine.hasVoiceFor('zh');
      els.ttsStatusPill.textContent = hasZh
        ? '🔊 語音朗讀與歡樂音效已就緒！'
        : '🔊 合成音效已開啟（本裝置將同步以文字氣泡輔助學習）';
    }
  });

  // 首次點擊解鎖音訊
  document.addEventListener('pointerdown', () => soundEngine.unlock(), { once: true });

  // 主題進入按鈕
  document.querySelectorAll('[data-start-theme]').forEach((btn) => {
    btn.addEventListener('click', () => startTheme(btn.dataset.startTheme));
  });

  // 回大廳
  els.btnHome.addEventListener('click', () => {
    soundEngine.playClick();
    goLobby();
  });

  // 學習模式切換
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      soundEngine.playClick();
      state.mode = btn.dataset.mode;
      updateModeButtons();
      if (state.currentView !== 'lobby') {
        startTheme(state.currentView);
      }
    });
  });

  // 靜音切換
  els.btnSoundToggle.addEventListener('click', () => {
    const nextMuted = !soundEngine.isMuted();
    soundEngine.setMuted(nextMuted);
    els.btnSoundToggle.textContent = nextMuted ? '🔇' : '🔊';
    if (!nextMuted) soundEngine.playClick();
  });

  // 獎勵彈窗
  els.btnRewards.addEventListener('click', () => {
    soundEngine.playClick();
    openRewardsModal();
  });
  els.btnCloseRewards.addEventListener('click', closeRewardsModal);
  els.rewardsModal.addEventListener('click', (e) => {
    if (e.target.dataset.closeModal === 'true') closeRewardsModal();
  });

  // 重置進度
  els.btnResetSave.addEventListener('click', () => {
    if (window.confirm('確定要清除所有星星與解鎖獎勵嗎？')) {
      state.saveData = structuredClone(DEFAULT_SAVE);
      persistSave(state.saveData);
      updateStatsUI();
      soundEngine.playClick();
    }
  });
}

init();
