/**
 * saveManager.js
 * 基於 localStorage 的玩家 ID 登入與獨立存檔管理模組
 * - 玩家個人存檔：game_save_v1_${encodeURIComponent(playerId.trim())}
 * - 本機玩家歷史清單：game_players_v1（最多 20 筆）
 * - 上次登入玩家：game_last_active_player_v1
 */

const SAVE_PREFIX = 'game_save_v1_';
const PLAYERS_LIST_KEY = 'game_players_v1';
const LAST_PLAYER_KEY = 'game_last_active_player_v1';
const MAX_PLAYERS = 20;
export const DEFAULT_PLAYER_ID = '訪客';

export function formatTimestamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  const y = date.getFullYear();
  const m = pad(date.getMonth() + 1);
  const d = pad(date.getDate());
  const hh = pad(date.getHours());
  const mm = pad(date.getMinutes());
  const ss = pad(date.getSeconds());
  return `${y}/${m}/${d} ${hh}:${mm}:${ss}`;
}

export function normalizePlayerId(rawId) {
  const trimmed = typeof rawId === 'string' ? rawId.trim() : '';
  return trimmed || DEFAULT_PLAYER_ID;
}

export function getPlayerSaveKey(playerId) {
  return `${SAVE_PREFIX}${encodeURIComponent(normalizePlayerId(playerId))}`;
}

export function createDefaultState(playerId = DEFAULT_PLAYER_ID) {
  const normalized = normalizePlayerId(playerId);
  return {
    version: 1,
    playerId: normalized,
    updatedAt: formatTimestamp(),
    progress: {
      stars: {
        princess: 0,
        truck: 0,
        baseball: 0
      },
      mode: 'zhuyin'
    },
    vault: {
      vaultStars: {
        princess: 0,
        truck: 0,
        baseball: 0
      },
      totalPoints: 0,
      vaultOpenCount: 0,
      claimedRewards: [],
      princessEquipped: {
        crown: 'classic',
        dress: 'pink',
        wand: 'star'
      }
    }
  };
}

function mergeWithDefault(loaded, playerId) {
  const base = createDefaultState(playerId);
  if (!loaded || typeof loaded !== 'object') return base;

  const loadedProgress = loaded.progress && typeof loaded.progress === 'object' ? loaded.progress : {};
  const loadedVault = loaded.vault && typeof loaded.vault === 'object' ? loaded.vault : {};

  return {
    ...base,
    ...loaded,
    version: 1,
    playerId: base.playerId,
    updatedAt: typeof loaded.updatedAt === 'string' ? loaded.updatedAt : base.updatedAt,
    progress: {
      ...base.progress,
      ...loadedProgress,
      stars: {
        ...base.progress.stars,
        ...(loadedProgress.stars && typeof loadedProgress.stars === 'object' ? loadedProgress.stars : {})
      }
    },
    vault: {
      ...base.vault,
      ...loadedVault,
      vaultStars: {
        ...base.vault.vaultStars,
        ...(loadedVault.vaultStars && typeof loadedVault.vaultStars === 'object' ? loadedVault.vaultStars : {})
      },
      princessEquipped: {
        ...base.vault.princessEquipped,
        ...(loadedVault.princessEquipped && typeof loadedVault.princessEquipped === 'object'
          ? loadedVault.princessEquipped
          : {})
      },
      claimedRewards: Array.isArray(loadedVault.claimedRewards) ? [...loadedVault.claimedRewards] : []
    }
  };
}

export function getPlayerList() {
  try {
    const raw = localStorage.getItem(PLAYERS_LIST_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => typeof item === 'string' && item.trim().length > 0).slice(0, MAX_PLAYERS);
  } catch {
    return [];
  }
}

function recordPlayerInList(playerId) {
  const normalized = normalizePlayerId(playerId);
  const current = getPlayerList().filter((id) => id !== normalized);
  const updated = [normalized, ...current].slice(0, MAX_PLAYERS);
  try {
    localStorage.setItem(PLAYERS_LIST_KEY, JSON.stringify(updated));
  } catch {
    // 忽略儲存空間或隱私模式限制
  }
  return updated;
}

export function getLastActivePlayer() {
  try {
    const raw = localStorage.getItem(LAST_PLAYER_KEY);
    return normalizePlayerId(raw);
  } catch {
    return DEFAULT_PLAYER_ID;
  }
}

export function setLastActivePlayer(playerId) {
  const normalized = normalizePlayerId(playerId);
  try {
    localStorage.setItem(LAST_PLAYER_KEY, normalized);
  } catch {
    // 忽略儲存空間或隱私模式限制
  }
  return normalized;
}

export function loadPlayerSave(playerId) {
  const normalized = normalizePlayerId(playerId);
  const key = getPlayerSaveKey(normalized);
  let state = null;

  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = mergeWithDefault(parsed, normalized);
    } else {
      state = createDefaultState(normalized);
      localStorage.setItem(key, JSON.stringify(state));
    }
  } catch {
    state = createDefaultState(normalized);
  }

  recordPlayerInList(normalized);
  setLastActivePlayer(normalized);
  return state;
}

export function savePlayerState(saveState) {
  if (!saveState || typeof saveState !== 'object') return null;
  const normalized = normalizePlayerId(saveState.playerId);
  const merged = mergeWithDefault(saveState, normalized);
  merged.updatedAt = formatTimestamp();

  const key = getPlayerSaveKey(normalized);
  try {
    localStorage.setItem(key, JSON.stringify(merged));
  } catch {
    // 忽略儲存空間或隱私模式限制
  }
  recordPlayerInList(normalized);
  setLastActivePlayer(normalized);
  return merged;
}

/**
 * 進度隔離原則：僅重置 progress 區塊，保留 vault（獎勵寶庫）的累積進度
 */
export function resetPlayerProgress(saveState) {
  const normalized = normalizePlayerId(saveState?.playerId);
  const freshDefault = createDefaultState(normalized);
  const current = mergeWithDefault(saveState, normalized);

  const nextState = {
    ...current,
    progress: freshDefault.progress,
    vault: current.vault
  };

  return savePlayerState(nextState);
}
