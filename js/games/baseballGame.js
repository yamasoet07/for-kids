import { QUESTION_BANK, shuffleArray } from '../questionBank.js';
import { soundEngine } from '../soundEngine.js';
import { getBearPitcherSVG, particleFX } from '../artwork.js';

export function mountBaseballGame({ container, mode, saveData, onAddStars, onOpenRewards }) {
  let speedMode = 'slow'; // 'slow' (9s) | 'fast' (5s)
  let score = 0;
  let strikes = 0;
  let locked = false;
  let questionIdx = 0;
  let timerInterval = null;
  let nextTimeout = null;
  let pitchStartTime = 0;
  let options = [];

  function getPool() {
    if (mode === 'english') return shuffleArray(QUESTION_BANK.baseball.english);
    if (mode === 'zhuyin') return shuffleArray(QUESTION_BANK.baseball.zhuyin);
    return shuffleArray([...QUESTION_BANK.baseball.english, ...QUESTION_BANK.baseball.zhuyin]);
  }

  let pool = getPool();

  function currentQ() {
    return pool[questionIdx % pool.length];
  }

  function getDurationMs() {
    return speedMode === 'fast' ? 5200 : 9500;
  }

  function speakPitch() {
    const q = currentQ();
    soundEngine.speak(q.promptText, q.lang || 'zh-TW', 0.85);
  }

  function clearTimers() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    if (nextTimeout) {
      clearTimeout(nextTimeout);
      nextTimeout = null;
    }
  }

  function startPitch() {
    clearTimers();
    const q = currentQ();
    locked = false;
    options = shuffleArray([q.answer, ...q.distractors]);
    pitchStartTime = performance.now();
    render();
    speakPitch();

    const duration = getDurationMs();
    timerInterval = setInterval(() => {
      const elapsed = performance.now() - pitchStartTime;
      const ratio = Math.max(0, 1 - elapsed / duration);
      const fill = container.querySelector('#pitch-timer-fill');
      if (fill) {
        fill.style.width = `${(ratio * 100).toFixed(1)}%`;
      }
      if (ratio <= 0) {
        clearTimers();
        handleStrike('⏰ 時間到！好球一顆！');
      }
    }, 60);
  }

  function render() {
    const q = currentQ();
    const stars = saveData.progress.stars.baseball || 0;

    container.innerHTML = `
      <div class="game-panel baseball-panel">
        <div class="game-hud">
          <div class="hud-title">⚾ 媽媽的全壘打大賽</div>
          <div class="hud-stats">
            <span class="hud-badge">⭐ 獎盃星星：${stars}</span>
            <button id="btn-baseball-trophy" class="btn-pill" type="button">🏆 MVP 應援看板</button>
            <button id="baseball-speak-btn" class="btn-speak-big" type="button">🔊 再聽一次</button>
          </div>
        </div>

        <div class="baseball-controls-bar">
          <div class="speed-toggle" role="group" aria-label="球速選擇">
            <button class="speed-btn ${speedMode === 'slow' ? 'active' : ''}" data-speed="slow" type="button">🐢 慢速親子同樂</button>
            <button class="speed-btn ${speedMode === 'fast' ? 'active' : ''}" data-speed="fast" type="button">⚡ 快速媽媽挑戰</button>
          </div>

          <div class="scoreboard">
            <span>本局得分：${score}</span>
            <span>|</span>
            <span>好球：
              <span class="strike-dots">
                <span class="strike-dot ${strikes >= 1 ? 'on' : ''}"></span>
                <span class="strike-dot ${strikes >= 2 ? 'on' : ''}"></span>
                <span class="strike-dot ${strikes >= 3 ? 'on' : ''}"></span>
              </span>
            </span>
          </div>
        </div>

        <div class="stadium-field">
          <div class="pitcher-wrap">${getBearPitcherSVG()}</div>
          <div class="pitch-prompt-card">
            <div class="prompt-emoji">${q.displayHint}</div>
            <div class="prompt-main">${q.title}</div>
            <div class="prompt-sub">${q.subtitle}</div>
          </div>
          <div style="font-size:2.4rem; text-align:center;">
            <div>🏟️</div>
            <div style="font-size:0.9rem; font-weight:800; color:#ffffff; text-shadow:0 1px 2px rgba(0,0,0,0.4);">加油！</div>
          </div>
        </div>

        <div class="pitch-timer-track" aria-label="揮棒倒數條">
          <div id="pitch-timer-fill" class="pitch-timer-fill"></div>
        </div>

        <div class="bats-grid">
          ${options.map((opt) => `
            <button class="bat-btn" data-opt="${opt}" type="button">
              <span>🏏</span>
              <span>${opt}</span>
            </button>
          `).join('')}
        </div>

        <div id="baseball-feedback" class="feedback-banner">
          ⚾ 看準題目，點擊正確球棒揮擊！越快揮棒越容易全壘打！
        </div>
      </div>
    `;

    container.querySelector('#baseball-speak-btn')?.addEventListener('click', () => {
      soundEngine.playClick();
      speakPitch();
    });

    container.querySelector('#btn-baseball-trophy')?.addEventListener('click', () => {
      soundEngine.playClick();
      onOpenRewards('baseball');
    });

    container.querySelectorAll('.speed-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        speedMode = btn.dataset.speed;
        soundEngine.playClick();
        startPitch();
      });
    });

    container.querySelectorAll('.bat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (locked) return;
        handleSwing(btn.dataset.opt, btn);
      });
    });
  }

  function handleSwing(selected, btnEl) {
    const q = currentQ();
    if (selected === q.answer) {
      clearTimers();
      locked = true;
      btnEl.classList.add('hit-success');
      soundEngine.playBatHit();

      const elapsed = performance.now() - pitchStartTime;
      const ratio = elapsed / getDurationMs();
      let hitLabel = '一壘安打！';
      let pts = 1;
      let earnedStars = 1;

      if (ratio < 0.35) {
        hitLabel = '🎆 超級全壘打 HOME RUN！';
        pts = 4;
        earnedStars = 2;
        setTimeout(() => soundEngine.playHomeRunFanfare(), 160);
        particleFX.burst(['#ffd166', '#ef476f', '#06d6a0', '#118ab2'], 70);
      } else if (ratio < 0.55) {
        hitLabel = '🔥 三壘安打！超快反應！';
        pts = 3;
        setTimeout(() => soundEngine.playSuccess(), 160);
        particleFX.burst(['#ffd166', '#2a9d8f'], 40);
      } else if (ratio < 0.78) {
        hitLabel = '⚡ 二壘安打！打得漂亮！';
        pts = 2;
        setTimeout(() => soundEngine.playSuccess(), 160);
        particleFX.burst(['#ffd166', '#2a9d8f'], 30);
      } else {
        setTimeout(() => soundEngine.playSuccess(), 160);
      }

      score += pts;
      onAddStars('baseball', earnedStars);

      const fb = container.querySelector('#baseball-feedback');
      if (fb) {
        fb.className = 'feedback-banner good';
        fb.textContent = `${hitLabel} 得分 +${pts}，獲得 ${earnedStars} 顆星星！`;
      }

      nextTimeout = setTimeout(() => {
        questionIdx += 1;
        startPitch();
      }, 1700);
    } else {
      btnEl.classList.add('hit-miss');
      btnEl.disabled = true;
      handleStrike('💨 揮棒落空！好球一顆！');
    }
  }

  function handleStrike(msg) {
    strikes += 1;
    soundEngine.playWrongGentle();

    const dots = container.querySelectorAll('.strike-dot');
    dots.forEach((d, idx) => {
      if (idx < strikes) d.classList.add('on');
    });

    const fb = container.querySelector('#baseball-feedback');

    if (strikes >= 3) {
      clearTimers();
      locked = true;
      if (fb) {
        fb.className = 'feedback-banner warn';
        fb.innerHTML = `⚾ 三好球出局！本局總得分 ${score} 分！ <button id="btn-retry-inning" class="btn-pill" style="margin-left:10px;" type="button">🔄 再來一局</button>`;
        fb.querySelector('#btn-retry-inning')?.addEventListener('click', () => {
          strikes = 0;
          score = 0;
          questionIdx += 1;
          startPitch();
        });
      }
    } else {
      if (fb) {
        fb.className = 'feedback-banner warn';
        fb.textContent = `${msg}（目前 ${strikes} 好球，3 好球才出局）`;
      }
      if (msg.includes('時間到')) {
        nextTimeout = setTimeout(() => {
          questionIdx += 1;
          startPitch();
        }, 1200);
      }
    }
  }

  startPitch();

  return {
    destroy() {
      clearTimers();
    }
  };
}
