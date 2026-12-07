import { QUESTION_BANK, shuffleArray } from '../questionBank.js';
import { soundEngine } from '../soundEngine.js';
import { getExcavatorSVG, getFireTruckSVG, getBoulderSVG, particleFX } from '../artwork.js';

export function mountTruckGame({ container, mode, saveData, onAddStars, onOpenRewards }) {
  const activeMode = mode === 'english' ? 'english' : 'zhuyin';
  const pool = shuffleArray(QUESTION_BANK.truck[activeMode] || QUESTION_BANK.truck.zhuyin);

  let questionIdx = 0;
  let options = [];
  let locked = false;
  let timerId = null;

  function currentQ() {
    return pool[questionIdx % pool.length];
  }

  function speakRadio() {
    const q = currentQ();
    if (activeMode === 'english') {
      const prefix = q.vehicle === 'firetruck' ? '消防雲梯車出動！請找找看：' : '挖土機準備搬運！請找找看：';
      soundEngine.speak(prefix, 'zh-TW', 0.88);
      setTimeout(() => {
        soundEngine.speak(q.promptText, 'en-US', 0.82);
      }, 1150);
    } else {
      const prefix = q.vehicle === 'firetruck' ? '消防雲梯車出動！請前往救援：' : '挖土機出動！請搬運巨石：';
      soundEngine.speak(`${prefix}${q.promptText}`, 'zh-TW', 0.85);
    }
  }

  function setupQuestion() {
    const q = currentQ();
    locked = false;
    options = shuffleArray([q.answer, ...q.distractors]);
    render();
    speakRadio();
  }

  function render() {
    const q = currentQ();
    const stars = saveData.progress.stars.truck || 0;
    const vaultStars = saveData.vault.vaultStars.truck || 0;
    const isFire = q.vehicle === 'firetruck';
    const upgrades = {
      goldenBucket: vaultStars >= 3,
      rainbowLadder: vaultStars >= 6,
      turboWheel: vaultStars >= 9
    };

    const vehicleSVG = isFire
      ? getFireTruckSVG(upgrades.rainbowLadder, upgrades.turboWheel)
      : getExcavatorSVG(upgrades.goldenBucket, upgrades.turboWheel);

    container.innerHTML = `
      <div class="game-panel truck-panel">
        <div class="game-hud">
          <div class="hud-title">🚜 小小工程車救援隊｜${activeMode === 'english' ? '英文聽音辨識' : '注音聽音辨識'}</div>
          <div class="hud-stats">
            <span class="hud-badge">⭐ 救援星星：${stars}</span>
            <button id="btn-truck-garage" class="btn-pill" type="button">🛠️ 工程車圖鑑</button>
            <button id="truck-speak-btn" class="btn-speak-big" type="button">🔊 再聽一次無線電</button>
          </div>
        </div>

        <div class="truck-radio-banner">
          <div class="radio-message">
            <span>📻 無線電任務：</span>
            <span>${isFire ? '消防雲梯車救出' : '挖土機搬運'}</span>
            <span class="radio-bubble">${q.displayHint}</span>
          </div>
          <div style="font-weight:700; color:#64748b;">慢慢選沒關係，答錯不會扣分喔！</div>
        </div>

        <div class="truck-scene">
          <div class="truck-vehicle-wrap" id="truck-vehicle-wrap">
            ${vehicleSVG}
          </div>
          <div class="truck-target-prop" id="truck-target-prop">
            <div style="line-height:1;">${isFire ? '<span style="font-size:3.2rem;">🏢🐱</span>' : getBoulderSVG()}</div>
            <div style="font-weight:900; font-size:1.1rem; color:#475569; margin-top:4px;">
              ${isFire ? '等待救援中' : '目標巨石區'}
            </div>
          </div>
        </div>

        <div class="truck-options-grid">
          ${options.map((opt) => `
            <button class="truck-option-btn" data-opt="${opt}" type="button">
              <span class="truck-option-main">${opt}</span>
              <span class="truck-option-sub">${isFire ? '🚒 前往這層樓' : '🚜 搬這顆石頭'}</span>
            </button>
          `).join('')}
        </div>

        <div id="truck-feedback" class="feedback-banner">
          🎧 點擊上方最大的正確選項，派工程車出動吧！
        </div>
      </div>
    `;

    container.querySelector('#truck-speak-btn')?.addEventListener('click', () => {
      soundEngine.playClick();
      speakRadio();
    });

    container.querySelector('#btn-truck-garage')?.addEventListener('click', () => {
      soundEngine.playClick();
      onOpenRewards('truck');
    });

    container.querySelectorAll('.truck-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked) return;
        handleOptionClick(btn.dataset.opt, btn);
      });
    });
  }

  function handleOptionClick(selected, btnEl) {
    const q = currentQ();
    const isFire = q.vehicle === 'firetruck';
    const feedbackEl = container.querySelector('#truck-feedback');
    const vehicleWrap = container.querySelector('#truck-vehicle-wrap');
    const targetProp = container.querySelector('#truck-target-prop');

    if (selected === q.answer) {
      locked = true;
      btnEl.classList.add('correct-glow');
      vehicleWrap?.classList.add('action-drive');
      targetProp?.classList.add('rescued');

      if (isFire) {
        soundEngine.playFireSiren();
      } else {
        soundEngine.playTruckEngine();
      }
      setTimeout(() => soundEngine.playSuccess(), 280);

      onAddStars('truck', 1);
      particleFX.burst(['#ffb703', '#38bdf8', '#fb7185', '#4ade80'], 44);

      if (feedbackEl) {
        feedbackEl.className = 'feedback-banner good';
        feedbackEl.textContent = isFire
          ? `🚒 嗚～伊～嗚～伊！雲梯車成功救出「${q.answer}」啦！獲得 1 顆星星！`
          : `🚜 轟隆隆！挖土機成功搬起「${q.answer}」巨石啦！獲得 1 顆星星！`;
      }

      timerId = setTimeout(() => {
        questionIdx += 1;
        setupQuestion();
      }, 1750);
    } else {
      soundEngine.playTruckHorn();
      btnEl.classList.remove('wrong-wobble');
      void btnEl.offsetWidth;
      btnEl.classList.add('wrong-wobble');

      if (feedbackEl) {
        feedbackEl.className = 'feedback-banner warn';
        feedbackEl.textContent = '📯 叭叭～再聽一次無線電喔！你可以按上方藍色按鈕重聽！';
      }
      soundEngine.speak('再聽一次無線電喔！', 'zh-TW', 0.9);
    }
  }

  setupQuestion();

  return {
    destroy() {
      if (timerId) clearTimeout(timerId);
    }
  };
}
