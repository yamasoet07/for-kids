import { QUESTION_BANK, shuffleArray } from '../questionBank.js';
import { soundEngine } from '../soundEngine.js';
import { getPrincessCharacterSVG, getItemIllustrationSVG, particleFX } from '../artwork.js';

export function mountPrincessGame({ container, mode, saveData, onAddStars, onOpenRewards }) {
  const activeMode = mode === 'english' ? 'english' : 'zhuyin';
  const pool = shuffleArray(QUESTION_BANK.princess[activeMode] || QUESTION_BANK.princess.zhuyin);

  let questionIdx = 0;
  let stepIdx = 0;
  let gems = [];
  let locked = false;
  let timerId = null;

  function currentQ() {
    return pool[questionIdx % pool.length];
  }

  function speakPrompt() {
    const q = currentQ();
    const lang = activeMode === 'english' ? 'en-US' : 'zh-TW';
    const text = activeMode === 'english' ? q.promptText : `請拼出：${q.promptText}`;
    soundEngine.speak(text, lang, 0.85);
  }

  function setupQuestion() {
    const q = currentQ();
    stepIdx = 0;
    locked = false;

    const rawGems = [
      ...q.answer.map((val, idx) => ({ id: `ans-${idx}-${val}`, value: val, used: false })),
      ...q.distractors.map((val, idx) => ({ id: `dis-${idx}-${val}`, value: val, used: false }))
    ];
    gems = shuffleArray(rawGems);
    render();
    speakPrompt();
  }

  function render() {
    const q = currentQ();
    const stars = saveData.progress.stars.princess || 0;

    container.innerHTML = `
      <div class="game-panel princess-panel">
        <div class="game-hud">
          <div class="hud-title">🏰 公主魔法舞會｜${activeMode === 'english' ? '英文拼字' : '注音拼音'}</div>
          <div class="hud-stats">
            <span class="hud-badge">⭐ 公主星星：${stars}</span>
            <button id="princess-speak-btn" class="btn-speak-big" type="button">🔊 再聽一次</button>
          </div>
        </div>

        <div class="princess-stage">
          <div class="princess-avatar-box">
            <div id="princess-avatar-svg">${getPrincessCharacterSVG(saveData.vault.princessEquipped)}</div>
            <button id="btn-princess-wardrobe" class="btn-wardrobe" type="button">👗 公主換裝＆貼紙簿</button>
          </div>

          <div class="princess-puzzle-area">
            <div class="target-showcase">
              <div class="target-art">${getItemIllustrationSVG(q.displayHint)}</div>
              <div class="target-info">
                <div class="target-word-label">${activeMode === 'english' ? q.promptText.toUpperCase() : q.label}</div>
                <div class="target-hint-sub">${activeMode === 'english' ? `中文意思：${q.label}` : '請依序點擊魔法寶石拼出注音'}</div>
              </div>
            </div>

            <div class="spell-slots" aria-label="拼字進度">
              ${q.answer.map((char, idx) => {
                const filled = idx < stepIdx;
                const current = idx === stepIdx;
                return `<div class="spell-slot ${filled ? 'filled' : ''} ${current ? 'current' : ''}">${filled ? char : '?'}</div>`;
              }).join('')}
            </div>

            <div class="gem-pool" id="princess-gem-pool">
              ${gems.map((g, i) => `
                <button
                  class="gem-btn ${g.used ? 'used' : ''}"
                  data-gem-index="${i}"
                  type="button"
                  ${g.used ? 'disabled' : ''}
                >${g.value}</button>
              `).join('')}
            </div>

            <div id="princess-feedback" class="feedback-banner">
              ✨ 依序點擊下方寶石，把魔法鑲嵌到皇冠上吧！
            </div>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#princess-speak-btn')?.addEventListener('click', () => {
      soundEngine.playClick();
      speakPrompt();
    });

    container.querySelector('#btn-princess-wardrobe')?.addEventListener('click', () => {
      soundEngine.playClick();
      onOpenRewards('princess');
    });

    container.querySelectorAll('.gem-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked) return;
        const idx = Number(btn.dataset.gemIndex);
        handleGemClick(idx, btn);
      });
    });
  }

  function handleGemClick(gemIdx, btnEl) {
    const q = currentQ();
    const gem = gems[gemIdx];
    if (!gem || gem.used) return;

    const expected = q.answer[stepIdx];
    const feedbackEl = container.querySelector('#princess-feedback');

    if (gem.value === expected) {
      gem.used = true;
      soundEngine.playGemTap(stepIdx);
      stepIdx += 1;

      if (stepIdx >= q.answer.length) {
        locked = true;
        onAddStars('princess', 1);
        soundEngine.playSuccess();
        particleFX.burst(['#ff6fa5', '#ffd166', '#a855f7', '#f472b6'], 52);

        render();
        const fb = container.querySelector('#princess-feedback');
        if (fb) {
          fb.className = 'feedback-banner good';
          fb.textContent = `💖 太棒了！成功拼出「${q.promptText}」，獲得 1 顆魔法星星！`;
        }

        timerId = setTimeout(() => {
          questionIdx += 1;
          setupQuestion();
        }, 1600);
      } else {
        render();
      }
    } else {
      soundEngine.playWrongGentle();
      btnEl.classList.remove('shake');
      void btnEl.offsetWidth;
      btnEl.classList.add('shake');
      if (feedbackEl) {
        feedbackEl.className = 'feedback-banner warn';
        feedbackEl.textContent = '💫 差一點點喔！已經拼好的寶石還在，再試另一顆看看！';
      }
    }
  }

  setupQuestion();

  return {
    destroy() {
      if (timerId) clearTimeout(timerId);
    }
  };
}
