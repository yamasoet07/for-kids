/**
 * soundEngine.js
 * 1. Web Audio API 即時合成可愛音效（點擊、答對、答錯、工程車引擎/喇叭/警報、全壘打歡呼）
 * 2. Web Speech API 中文 (zh-TW) 與英文 (en-US) 語音朗讀，含跨裝置解鎖與優雅降級
 */

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.unlocked = false;
    this.speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    this.voices = [];
    this.onUnlockCallbacks = [];

    if (this.speechSupported) {
      this._loadVoices();
      if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
        window.speechSynthesis.onvoiceschanged = () => this._loadVoices();
      }
    }
  }

  _loadVoices() {
    try {
      this.voices = window.speechSynthesis.getVoices() || [];
    } catch {
      this.voices = [];
    }
  }

  unlock() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.unlocked) {
      this.unlocked = true;
      this.onUnlockCallbacks.forEach((cb) => {
        try { cb(); } catch { /* ignore */ }
      });
    }
  }

  onUnlock(cb) {
    if (this.unlocked) {
      cb();
    } else {
      this.onUnlockCallbacks.push(cb);
    }
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.muted && this.speechSupported) {
      try { window.speechSynthesis.cancel(); } catch { /* ignore */ }
    }
  }

  isMuted() {
    return this.muted;
  }

  hasVoiceFor(langPrefix) {
    if (!this.speechSupported) return false;
    return this.voices.some((v) => v.lang && v.lang.toLowerCase().startsWith(langPrefix.toLowerCase()));
  }

  speak(text, lang = 'zh-TW', rate = 0.85) {
    if (this.muted || !text) return;
    this.unlock();

    if (!this.speechSupported) return;

    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang;
      utter.rate = rate;
      utter.pitch = 1.08;

      const prefix = lang.split('-')[0].toLowerCase();
      const matchedVoice =
        this.voices.find((v) => v.lang && v.lang.toLowerCase() === lang.toLowerCase()) ||
        this.voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
      if (matchedVoice) {
        utter.voice = matchedVoice;
      }

      window.speechSynthesis.speak(utter);
    } catch {
      // 優雅降級：若瀏覽器不支援或阻擋語音，保持靜默不報錯
    }
  }

  _playTone(freq, duration = 0.14, type = 'sine', volume = 0.18, delay = 0) {
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this._playTone(540, 0.07, 'triangle', 0.14);
  }

  playGemTap(stepIndex = 0) {
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    const freq = scale[stepIndex % scale.length];
    this._playTone(freq, 0.15, 'sine', 0.18);
  }

  playWrongGentle() {
    this._playTone(320, 0.12, 'triangle', 0.15, 0);
    this._playTone(260, 0.18, 'triangle', 0.14, 0.1);
  }

  playSuccess() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this._playTone(n, 0.18, 'triangle', 0.18, idx * 0.09);
    });
  }

  playTruckHorn() {
    this._playTone(220, 0.18, 'sawtooth', 0.12, 0);
    this._playTone(277.18, 0.24, 'sawtooth', 0.12, 0.16);
  }

  playTruckEngine() {
    for (let i = 0; i < 4; i++) {
      this._playTone(110 + (i % 2) * 18, 0.11, 'sawtooth', 0.09, i * 0.11);
    }
  }

  playFireSiren() {
    if (this.muted) return;
    this.unlock();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.linearRampToValueAtTime(920, now + 0.22);
    osc.frequency.linearRampToValueAtTime(620, now + 0.44);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.5);
  }

  playBatHit() {
    this._playTone(190, 0.06, 'square', 0.22, 0);
    this._playTone(760, 0.12, 'triangle', 0.16, 0.03);
  }

  playHomeRunFanfare() {
    const melody = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
    const times = [0, 0.1, 0.2, 0.32, 0.46, 0.58, 0.72];
    melody.forEach((f, i) => {
      this._playTone(f, 0.22, 'triangle', 0.2, times[i]);
    });
  }
}

export const soundEngine = new SoundEngine();
