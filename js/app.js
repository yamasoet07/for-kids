import { soundEngine } from './soundEngine.js';
import {
  getLobbyPrincessSVG,
  getLobbyTruckSVG,
  getLobbyBaseballSVG,
  getPrincessCharacterSVG,
  getPrincessAccessoryIconSVG,
  getCastleStickerBookSVG,
  particleFX
} from './artwork.js';
import {
  getLastActivePlayer,
  loadPlayerSave,
  savePlayerState,
  resetPlayerProgress,
  getPlayerList,
  normalizePlayerId
} from './saveManager.js';
import { mountPrincessGame } from './games/princessGame.js';
import { mountTruckGame } from './games/truckGame.js';
import { mountBaseballGame } from './games/baseballGame.js';

const initialPlayerId = getLastActivePlayer();
const initialSave = loadPlayerSave(initialPlayerId);

const state = {
  currentView: 'lobby', // 'lobby' | 'princess' | 'truck' | 'baseball'
  mode: initialSave.progress.mode || 'zhuyin', // 'zhuyin' | 'english' | 'mixed'
  playerId: initialSave.playerId,
  saveData: initialSave,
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
  btnResetSave: document.getElementById('btn-reset-save'),
  currentPlayerName: document.getElementById('current-player-name'),
  lastSavedAt: document.getElementById('last-saved-at'),
  playerIdInput: document.getElementById('player-id-input'),
  btnPlayerLogin: document.getElementById('btn-player-login'),
  playerHistorySelect: document.getElementById('player-history-select')
};

const REWARD_THRESHOLDS = [
  { id: 'princess_crown_royal', theme: 'princess', req: 3 },
  { id: 'princess_dress_lavender', theme: 'princess', req: 3 },
  { id: 'princess_crown_diamond', theme: 'princess', req: 6 },
  { id: 'princess_dress_sky', theme: 'princess', req: 6 },
  { id: 'princess_wand_heart', theme: 'princess', req: 9 },
  { id: 'truck_badge_rookie', theme: 'truck', req: 1 },
  { id: 'truck_golden_bucket', theme: 'truck', req: 3 },
  { id: 'truck_rainbow_ladder', theme: 'truck', req: 6 },
  { id: 'truck_turbo_wheel', theme: 'truck', req: 9 },
  { id: 'baseball_rookie', theme: 'baseball', req: 1 },
  { id: 'baseball_family_board', theme: 'baseball', req: 4 },
  { id: 'baseball_mvp_trophy', theme: 'baseball', req: 8 }
];

function syncClaimedRewards(saveData) {
  const vs = saveData.vault.vaultStars;
  const claimed = new Set(saveData.vault.claimedRewards || []);
  for (const r of REWARD_THRESHOLDS) {
    if ((vs[r.theme] || 0) >= r.req) {
      claimed.add(r.id);
    }
  }
  saveData.vault.claimedRewards = Array.from(claimed);
}

function commitSave() {
  syncClaimedRewards(state.saveData);
  state.saveData = savePlayerState(state.saveData);
  updatePlayerBarUI();
  updateStatsUI();
}

function totalProgressStars() {
  const s = state.saveData.progress.stars;
  return (s.princess || 0) + (s.truck || 0) + (s.baseball || 0);
}

function updatePlayerBarUI() {
  if (els.currentPlayerName) {
    els.currentPlayerName.textContent = state.saveData.playerId;
  }
  if (els.lastSavedAt) {
    els.lastSavedAt.textContent = state.saveData.updatedAt || '--';
  }
  if (els.playerHistorySelect) {
    const players = getPlayerList();
    els.playerHistorySelect.innerHTML = '';
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = '切換已存玩家...';
    els.playerHistorySelect.appendChild(placeholder);

    for (const pid of players) {
      const opt = document.createElement('option');
      opt.value = pid;
      opt.textContent = pid === state.playerId ? `${pid}（目前）` : pid;
      if (pid === state.playerId) opt.selected = true;
      els.playerHistorySelect.appendChild(opt);
    }
  }
}

function updateStatsUI() {
  const s = state.saveData.progress.stars;
  els.totalStarsBadge.textContent = `⭐ ${totalProgressStars()}`;
  const lp = document.getElementById('lobby-stars-princess');
  const lt = document.getElementById('lobby-stars-truck');
  const lb = document.getElementById('lobby-stars-baseball');
  if (lp) lp.textContent = `⭐ ${s.princess} 顆星`;
  if (lt) lt.textContent = `⭐ ${s.truck} 顆星`;
  if (lb) lb.textContent = `⭐ ${s.baseball} 顆星`;
}

function addStars(theme, count = 1) {
  state.saveData.progress.stars[theme] = (state.saveData.progress.stars[theme] || 0) + count;
  state.saveData.vault.vaultStars[theme] = (state.saveData.vault.vaultStars[theme] || 0) + count;
  state.saveData.vault.totalPoints = (state.saveData.vault.totalPoints || 0) + count;
  commitSave();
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

function switchPlayer(rawPlayerId) {
  const nextId = normalizePlayerId(rawPlayerId);
  // 切換玩家前先保存目前玩家進度
  savePlayerState(state.saveData);

  const loaded = loadPlayerSave(nextId);
  state.playerId = loaded.playerId;
  state.saveData = loaded;
  state.mode = loaded.progress.mode || 'zhuyin';

  if (els.playerIdInput) {
    els.playerIdInput.value = '';
  }

  updatePlayerBarUI();
  updateModeButtons();
  updateStatsUI();

  if (state.currentView !== 'lobby') {
    startTheme(state.currentView);
  }
  if (!els.rewardsModal.classList.contains('hidden')) {
    renderRewardsModalContent();
  }
}

function renderRewardsModalContent() {
  const s = state.saveData.vault.vaultStars;
  const eq = state.saveData.vault.princessEquipped;
  const vault = state.saveData.vault;

  const princessItems = [
    { cat: 'crown', id: 'classic', name: '經典金皇冠', req: 0 },
    { cat: 'crown', id: 'royal', name: '粉鑽皇冠', req: 3 },
    { cat: 'crown', id: 'diamond', name: '冰雪鑽石冠', req: 6 },
    { cat: 'dress', id: 'pink', name: '甜心粉禮服', req: 0 },
    { cat: 'dress', id: 'lavender', name: '夢幻紫禮服', req: 3 },
    { cat: 'dress', id: 'sky', name: '天空藍禮服', req: 6 },
    { cat: 'wand', id: 'star', name: '星光魔法棒', req: 0 },
    { cat: 'wand', id: 'heart', name: '愛心魔法棒', req: 9 }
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
    <div class="rewards-section" style="background:#fff8eb; border-color:#fde68a;">
      <div style="display:flex; flex-wrap:wrap; gap:12px; justify-content:space-between; font-weight:800; color:#7c4d00;">
        <span>👤 玩家：${state.saveData.playerId}</span>
        <span>✨ 累積寶庫點數：${vault.totalPoints || 0}</span>
        <span>🎁 開啟寶庫次數：${vault.vaultOpenCount || 0}</span>
        <span>🏅 已解鎖獎勵：${(vault.claimedRewards || []).length} 項</span>
      </div>
    </div>

    <div class="rewards-section">
      <h3>🏰 公主換裝與城堡貼紙簿（累積 ${s.princess} 顆星）</h3>
      <div style="display:flex; gap:16px; align-items:center; flex-wrap:wrap; margin-bottom:14px;">
        <div style="width:145px; flex-shrink:0;" id="modal-princess-preview">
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
                <div class="acc-icon-wrap">${getPrincessAccessoryIconSVG(item.cat, item.id)}</div>
                <div>${item.name}</div>
                <div style="font-size:0.8rem; color:#6e6a85; margin-top:4px;">
                  ${unlocked ? (equipped ? '✅ 穿戴中' : '點擊換裝') : `需 ${item.req} 顆星`}
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
      <div class="castle-sticker-box">
        ${getCastleStickerBookSVG(s.princess)}
        <div class="castle-sticker-caption">✨ 城堡貼紙簿：累積 1 / 3 / 5 / 7 / 9 顆星解鎖夢幻貼紙！</div>
      </div>
    </div>

    <div class="rewards-section">
      <h3>🚜 工程車圖鑑徽章與升級（累積 ${s.truck} 顆星）</h3>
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
      <h3>⚾ 全壘打 MVP 獎盃與應援看板（累積 ${s.baseball} 顆星）</h3>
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
      state.saveData.vault.princessEquipped[cat] = id;
      commitSave();
      soundEngine.playGemTap(2);
      renderRewardsModalContent();
      const avatarSvg = document.getElementById('princess-avatar-svg');
      if (avatarSvg) {
        avatarSvg.innerHTML = getPrincessCharacterSVG(state.saveData.vault.princessEquipped);
      }
    });
  });
}

function openRewardsModal() {
  state.saveData.vault.vaultOpenCount = (state.saveData.vault.vaultOpenCount || 0) + 1;
  commitSave();
  renderRewardsModalContent();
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

  updatePlayerBarUI();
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

  // 玩家登入與切換
  els.btnPlayerLogin?.addEventListener('click', () => {
    soundEngine.unlock();
    soundEngine.playClick();
    switchPlayer(els.playerIdInput?.value || '');
  });

  els.playerIdInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      soundEngine.unlock();
      soundEngine.playClick();
      switchPlayer(els.playerIdInput.value);
    }
  });

  els.playerHistorySelect?.addEventListener('change', (e) => {
    const selected = e.target.value;
    if (!selected) return;
    soundEngine.unlock();
    soundEngine.playClick();
    switchPlayer(selected);
  });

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
      state.saveData.progress.mode = state.mode;
      commitSave();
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

  // 重置遊戲進度（僅重置 progress，保留 vault）
  els.btnResetSave.addEventListener('click', () => {
    if (window.confirm(`確定要重置玩家「${state.playerId}」的本輪遊戲進度嗎？（獎勵寶庫的累積成就與換裝配件會完整保留喔！）`)) {
      state.saveData = resetPlayerProgress(state.saveData);
      state.mode = state.saveData.progress.mode || 'zhuyin';
      updatePlayerBarUI();
      updateModeButtons();
      updateStatsUI();
      soundEngine.playClick();
    }
  });
}

init();
