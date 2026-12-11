/**
 * Vyapar Copilot - Chatbot Client Layer
 * Clean, lightweight conversational AI interface for rural business advisory.
 * Communicates directly with the backend proxy at /api/copilot-chat.
 */

(function() {
  'use strict';

  const DEFAULTS = {
    title: 'Vyapar Copilot',
    badge: 'AI Business Advisory',
    greeting: "Namaste! I'm Vyapar Copilot, your AI business advisor. I can explain your loan terms, review your feasibility numbers, and answer questions grounded in your report data. How can I help you?",
    micBlocked: "Microphone permission is blocked. Please enable it in browser settings.",
    offlineFallback: "I am unable to reach the advisory backend. Please refer to your report data."
  };

  const DEFAULT_PLACEHOLDER = 'Ask about your report, loan terms, or what-if...';
  const DEFAULT_CHIPS = [
    "⏱️ What is Moratorium?",
    "💰 Explain Project Cost",
    "🏷️ What is Margin Money?",
    "⚠️ What are my market risks?"
  ];

  // Language metadata only - all translations are generated dynamically by the LLM
  const LANG_CONFIG = {
    en: { name: 'English', speechCode: 'en-IN' },
    hi: { name: 'हिन्दी', speechCode: 'hi-IN' },
    bn: { name: 'বাংলা', speechCode: 'bn-IN' },
    ta: { name: 'தமிழ்', speechCode: 'ta-IN' },
    te: { name: 'తెలుగు', speechCode: 'te-IN' },
    kn: { name: 'ಕನ್ನಡ', speechCode: 'kn-IN' },
    ml: { name: 'മലയാളം', speechCode: 'ml-IN' },
    mr: { name: 'मराठी', speechCode: 'mr-IN' },
    gu: { name: 'ગુજરાતી', speechCode: 'gu-IN' },
    as: { name: 'অসমীয়া', speechCode: 'bn-IN' }
  };

  const MASCOT_SVG = `<svg class="vyapar-mascot-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="vyapar-m-bg">
        <stop offset="0%" stop-color="#F8F7EF"/>
        <stop offset="75%" stop-color="#EAF2E5"/>
        <stop offset="100%" stop-color="#DCE8D7"/>
      </radialGradient>
      <linearGradient id="vyapar-m-face" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#164C3B"/>
        <stop offset="100%" stop-color="#0D3329"/>
      </linearGradient>
      <filter id="vyapar-m-shadow">
        <feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#164C3B" flood-opacity=".18"/>
      </filter>
    </defs>
    <circle cx="100" cy="100" r="96" fill="url(#vyapar-m-bg)"/>
    <circle cx="100" cy="100" r="92" fill="none" stroke="#C9D8C2" stroke-width="2"/>
    <circle cx="100" cy="92" r="65" fill="#CBE8C9" opacity=".28"/>
    <g filter="url(#vyapar-m-shadow)">
      <rect x="28" y="78" width="22" height="44" rx="11" fill="#164C3B"/>
      <rect x="32" y="84" width="12" height="32" rx="6" fill="#A8C79A"/>
      <rect x="150" y="78" width="22" height="44" rx="11" fill="#164C3B"/>
      <rect x="156" y="84" width="12" height="32" rx="6" fill="#A8C79A"/>
      <rect x="42" y="45" width="116" height="110" rx="38" fill="#F8F7EF" stroke="#D9DFD1" stroke-width="2"/>
      <rect x="52" y="60" width="96" height="72" rx="27" fill="url(#vyapar-m-face)"/>
      <path d="M65 70 Q72 64 82 64" stroke="#FFFFFF" stroke-opacity=".12" stroke-width="5" stroke-linecap="round"/>
      <path d="M72 91 Q78 84 84 91" fill="none" stroke="#B9E8C5" stroke-width="5" stroke-linecap="round"/>
      <path d="M116 91 Q122 84 128 91" fill="none" stroke="#B9E8C5" stroke-width="5" stroke-linecap="round"/>
      <path d="M88 104 Q100 116 112 104" fill="none" stroke="#B9E8C5" stroke-width="5" stroke-linecap="round"/>
      <path d="M151 108 Q165 108 165 124 Q165 138 151 138" fill="none" stroke="#164C3B" stroke-width="5" stroke-linecap="round"/>
      <rect x="145" y="133" width="17" height="9" rx="4.5" fill="#164C3B"/>
    </g>
  </svg>`;

  const getApiUrl = (path) => {
    if (window.VYAPAR_API_URL !== undefined && window.VYAPAR_API_URL !== null) return `${window.VYAPAR_API_URL}${path}`;
    return path;
  };

  function downsampleBuffer(buffer, inputSampleRate, outputSampleRate = 16000) {
    if (inputSampleRate === outputSampleRate) return buffer;
    const ratio = inputSampleRate / outputSampleRate;
    const newLength = Math.round(buffer.length / ratio);
    const result = new Float32Array(newLength);
    let offsetResult = 0;
    let offsetBuffer = 0;
    while (offsetResult < result.length) {
      const nextOffsetBuffer = Math.round((offsetResult + 1) * ratio);
      let accum = 0, count = 0;
      for (let i = offsetBuffer; i < nextOffsetBuffer && i < buffer.length; i++) {
        accum += buffer[i];
        count++;
      }
      result[offsetResult] = count ? accum / count : 0;
      offsetResult++;
      offsetBuffer = nextOffsetBuffer;
    }
    return result;
  }

  function encodeWav(samples, sampleRate = 16000) {
    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);

    function writeString(offset, string) {
      for (let i = 0; i < string.length; i++) {
        view.setUint8(offset + i, string.charCodeAt(i));
      }
    }

    writeString(0, 'RIFF');
    view.setUint32(4, 36 + samples.length * 2, true);
    writeString(8, 'WAVE');
    writeString(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // Mono
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true); // Block align
    view.setUint16(34, 16, true); // 16-bit
    writeString(36, 'data');
    view.setUint32(40, samples.length * 2, true);

    let offset = 44;
    for (let i = 0; i < samples.length; i++, offset += 2) {
      const s = Math.max(-1, Math.min(1, samples[i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
    }

    return new Blob([view], { type: 'audio/wav' });
  }

  class VyaparCopilot {
    constructor() {
      this.isOpen = false;
      this.isListening = false;
      this.recognition = null;
      this.messages = [];
      this.toastTimer = null;
      this.currentLanguage = 'en';
      this.explicitLanguage = false;
      this.uiCache = {
        en: {
          greeting: DEFAULTS.greeting,
          placeholder: DEFAULT_PLACEHOLDER,
          switchedNotice: "Switched to English",
          chips: DEFAULT_CHIPS
        }
      };
      this.init();
    }

    init() {
      this.readHostData();
      if (window.VYAPAR_CONTEXT?.language && LANG_CONFIG[window.VYAPAR_CONTEXT.language]) {
        this.currentLanguage = window.VYAPAR_CONTEXT.language;
      }
      this.setupSpeech();
      this.injectUI();
      this.bindEvents();
      this.setLanguage(this.currentLanguage, false);
      this.fetchConfig();
    }

    async fetchConfig(langToApply = null) {
      try {
        const url = langToApply ? getApiUrl(`/api/copilot-config?lang=${langToApply}`) : getApiUrl('/api/copilot-config');
        const res = await fetch(url);
        if (res.ok) {
          const data = await res.json();
          Object.assign(this.uiCache, data);
          if (this.currentLanguage !== 'en') {
            this.applyLanguageUI(this.currentLanguage, false);
          }
        }
      } catch (e) {
        console.warn("Copilot config fetch note:", e);
      }
    }

    readHostData() {
      if (!window.VYAPAR_CONTEXT) window.VYAPAR_CONTEXT = {};

      if (window.VYAPAR_CONTEXT.language && !this.explicitLanguage && window.VYAPAR_CONTEXT.language !== this.currentLanguage) {
        this.setLanguage(window.VYAPAR_CONTEXT.language, false);
      }

      const hints = document.querySelectorAll('[data-vyapar-sector], [data-vyapar-location], [data-vyapar-avg-cost], [data-vyapar-capital]');
      hints.forEach(el => {
        if (el.dataset.vyaparSector) window.VYAPAR_CONTEXT.sector = el.dataset.vyaparSector;
        if (el.dataset.vyaparLocation) window.VYAPAR_CONTEXT.location = el.dataset.vyaparLocation;
        if (el.dataset.vyaparAvgCost) window.VYAPAR_CONTEXT.avgCost = el.dataset.vyaparAvgCost;
        if (el.dataset.vyaparCapital) window.VYAPAR_CONTEXT.availableCapital = el.dataset.vyaparCapital;
      });

      const capitalInput = document.getElementById('available-capital') || document.querySelector('input[name="capital"], input[name="availableCapital"]');
      if (capitalInput && capitalInput.value) {
        window.VYAPAR_CONTEXT.availableCapital = capitalInput.value;
      }

      const sectorInput = document.getElementById('sector-select') || document.querySelector('select[name="sector"], input[name="sector"]');
      if (sectorInput && sectorInput.value) {
        window.VYAPAR_CONTEXT.sector = sectorInput.value;
      }

      const locationInput = document.getElementById('location-name') || document.getElementById('location-tier') || document.querySelector('input[name="location"], select[name="locationTier"]');
      if (locationInput && locationInput.value) {
        window.VYAPAR_CONTEXT.location = locationInput.value;
      }
    }

    getContextData() {
      this.readHostData();
      const ctx = window.VYAPAR_CONTEXT || {};
      return {
        language: this.currentLanguage,
        sector: ctx.sector || (ctx.report && (ctx.report.sector || ctx.report.business || ctx.report.sectorId)) || null,
        location: ctx.location || (ctx.report && ctx.report.location) || null,
        availableCapital: ctx.availableCapital || (ctx.report && ctx.report.financials && (ctx.report.financials.availableCapital || ctx.report.financials.actualMargin)) || null,
        report: ctx.report || null
      };
    }

    setLanguage(lang, userExplicit = false) {
      if (!lang || !LANG_CONFIG[lang]) return;
      this.currentLanguage = lang;
      if (userExplicit) {
        this.explicitLanguage = true;
      }
      if (!window.VYAPAR_CONTEXT) window.VYAPAR_CONTEXT = {};
      window.VYAPAR_CONTEXT.language = lang;

      const sel = document.getElementById('vyapar-widget-lang');
      if (sel && sel.value !== lang) sel.value = lang;

      if (this.recognition) {
        this.recognition.lang = LANG_CONFIG[lang].speechCode;
      }

      this.applyLanguageUI(lang, userExplicit);
    }

    applyLanguageUI(lang, userExplicit = false) {
      const bundle = this.uiCache[lang];
      const welcomeBubble = document.getElementById('vyapar-welcome-msg');
      const input = document.getElementById('vyapar-chat-input');

      if (bundle) {
        if (welcomeBubble && bundle.greeting) {
          welcomeBubble.innerHTML = this.renderMarkdown(bundle.greeting);
        }
        if (input && !this.isListening) {
          input.placeholder = bundle.placeholder || DEFAULT_PLACEHOLDER;
        }
        this.renderChips(bundle.chips);
        if (userExplicit) {
          this.showToast(bundle.switchedNotice || `Switched to ${LANG_CONFIG[lang].name}`);
        }
      } else {
        if (input && !this.isListening) {
          input.placeholder = `Ask in ${LANG_CONFIG[lang].name}...`;
        }
        if (userExplicit) {
          this.showToast(`Switched to ${LANG_CONFIG[lang].name}`);
        }
        this.fetchConfig(lang);
      }
    }

    renderChips(customChips = null) {
      const el = document.getElementById('vyapar-chips');
      if (!el) return;
      const chips = customChips || (this.uiCache[this.currentLanguage]?.chips) || DEFAULT_CHIPS;
      el.innerHTML = chips.map(c => `<button class="vyapar-chip" data-query="${c}">${c}</button>`).join('');
    }

    detectScript(text) {
      if (!text) return null;
      if (/[\u0C80-\u0CFF]/.test(text)) return 'kn'; // Kannada
      if (/[\u0B80-\u0BFF]/.test(text)) return 'ta'; // Tamil
      if (/[\u0C00-\u0C7F]/.test(text)) return 'te'; // Telugu
      if (/[\u0D00-\u0D7F]/.test(text)) return 'ml'; // Malayalam
      if (/[\u0A80-\u0AFF]/.test(text)) return 'gu'; // Gujarati
      if (/[\u0980-\u09FF]/.test(text)) {
        return this.currentLanguage === 'as' ? 'as' : 'bn'; // Bengali / Assamese
      }
      if (/[\u0900-\u097F]/.test(text)) {
        return (this.currentLanguage === 'mr' || /(आहे|नाही|काय|कसे|कसा|मिळेल|नफा|भांडवल|माझ्या|होईल|साठी|किती|कोणते|करायचे)/.test(text)) ? 'mr' : 'hi';
      }
      if (!this.explicitLanguage && /[a-zA-Z]/.test(text) && !/[\u0900-\u0D7F]/.test(text)) {
        return 'en';
      }
      return null;
    }

    async ask(userQuestion) {
      if (!userQuestion || !userQuestion.trim()) return;
      const text = userQuestion.trim();

      // If user typed in a specific Indic script, adapt to that language
      const detected = this.detectScript(text);
      if (detected && detected !== this.currentLanguage) {
        this.setLanguage(detected, false);
      }

      this.appendMessage('user', text);
      this.showTyping();

      const context = this.getContextData();
      let reply = "";
      let isFallback = false;

      try {
        const res = await fetch(getApiUrl('/api/copilot-chat'), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: typeof AbortSignal !== 'undefined' && AbortSignal.timeout ? AbortSignal.timeout(60000) : undefined,
          body: JSON.stringify({
            userMessage: text,
            language: this.currentLanguage,
            sector: context.sector,
            locationTier: context.location,
            availableCapital: context.availableCapital,
            report: context.report
          })
        });
        const data = await res.json();
        reply = data.reply || DEFAULTS.offlineFallback;
        if (data.language && data.language !== this.currentLanguage) {
          this.setLanguage(data.language, false);
        }
        isFallback = !res.ok || !!data.offlineFallback;
      } catch (err) {
        reply = DEFAULTS.offlineFallback;
        isFallback = true;
      }

      this.removeTyping();
      this.appendMessage('assistant', reply, isFallback);
    }

    injectUI() {
      if (document.getElementById('vyapar-copilot-container')) return;

      const container = document.createElement('div');
      container.id = 'vyapar-copilot-container';
      container.innerHTML = `
        <button id="vyapar-floating-badge" class="vyapar-copilot" aria-label="Open Vyapar Copilot" title="Open AI Copilot">
          <svg class="copilot-curved-text-svg" viewBox="0 0 120 120">
            <path id="copilotTextArc" d="M 12,60 A 48,48 0 0,1 108,60" fill="none" />
            <text class="copilot-curved-text">
              <textPath href="#copilotTextArc" startOffset="50%" text-anchor="middle">VYAPAR COPILOT</textPath>
            </text>
          </svg>
          <div class="vyapar-mascot-wrapper">${MASCOT_SVG}</div>
        </button>

        <div id="vyapar-chat-panel" class="vyapar-panel vyapar-hidden" role="dialog" aria-modal="true">
          <div id="vyapar-toast" class="vyapar-toast vyapar-hidden"></div>
          <div class="vyapar-panel-header">
            <div class="vyapar-panel-title-group">
              <div class="vyapar-avatar">${MASCOT_SVG}</div>
              <div>
                <h3 class="vyapar-title">${DEFAULTS.title}</h3>
                <span class="vyapar-status">${DEFAULTS.badge}</span>
              </div>
            </div>
            <div class="vyapar-header-actions">
              <select id="vyapar-widget-lang" class="vyapar-lang-select" aria-label="Copilot Language">
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
                <option value="bn">বাংলা</option>
                <option value="ta">தமிழ்</option>
                <option value="te">తెలుగు</option>
                <option value="kn">ಕನ್ನಡ</option>
                <option value="ml">മലയാളം</option>
                <option value="mr">मराठी</option>
                <option value="gu">ગુજરાતી</option>
                <option value="as">অসমীয়া</option>
              </select>
              <button id="vyapar-close-btn" class="vyapar-icon-btn" title="Close">✕</button>
            </div>
          </div>

          <div class="vyapar-chips-container" id="vyapar-chips"></div>
          <div class="vyapar-messages" id="vyapar-messages"></div>

          <div class="vyapar-input-bar">
            <button id="vyapar-mic-btn" class="vyapar-mic-btn" title="Voice Input (Click to speak)" aria-label="Voice Input">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>
            </button>
            <input type="text" id="vyapar-chat-input" placeholder="${DEFAULT_PLACEHOLDER}" />
            <button id="vyapar-send-btn" class="vyapar-send-btn" title="Send Message">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            </button>
          </div>
        </div>
      `;

      document.body.appendChild(container);
      this.renderChips();
      this.appendMessage('assistant', DEFAULTS.greeting, false, 'vyapar-welcome-msg');
    }

    appendMessage(role, text, isFallback = false, customId = null) {
      this.messages.push({ role, text, isFallback });
      const el = document.getElementById('vyapar-messages');
      if (!el) return;
      const row = document.createElement('div');
      row.className = `vyapar-msg-row ${role === 'user' ? 'vyapar-user-row' : 'vyapar-bot-row'}`;
      row.innerHTML = `
        <div class="vyapar-msg-bubble ${role === 'user' ? 'vyapar-user-bubble' : 'vyapar-bot-bubble'} ${isFallback ? 'vyapar-fallback-bubble' : ''}">
          ${isFallback ? '<div class="vyapar-fallback-tag">OFFLINE FALLBACK</div>' : ''}
          <div class="vyapar-msg-content" ${customId ? `id="${customId}"` : ''}>${this.renderMarkdown(text)}</div>
        </div>
      `;
      el.appendChild(row);
      el.scrollTop = el.scrollHeight;
    }

    showTyping() {
      const el = document.getElementById('vyapar-messages');
      if (!el || document.getElementById('vyapar-typing-indicator')) return;
      const tip = document.createElement('div');
      tip.id = 'vyapar-typing-indicator';
      tip.className = 'vyapar-msg-row vyapar-bot-row';
      tip.innerHTML = `<div class="vyapar-msg-bubble vyapar-bot-bubble vyapar-typing"><span></span><span></span><span></span></div>`;
      el.appendChild(tip);
      el.scrollTop = el.scrollHeight;
    }

    removeTyping() {
      const tip = document.getElementById('vyapar-typing-indicator');
      if (tip) tip.remove();
    }

    renderMarkdown(text) {
      if (!text) return '';
      let s = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      s = s.replace(/^###\s+(.+)$/gm, '<h5 class="vyapar-md-h">$1</h5>');
      s = s.replace(/^##\s+(.+)$/gm, '<h4 class="vyapar-md-h">$1</h4>');
      s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
      s = s.replace(/\*([^\*\n]+)\*/g, '<em>$1</em>');
      s = s.replace(/`([^`]+)`/g, '<code class="vyapar-md-code">$1</code>');
      s = s.replace(/^[\*\-]\s+(.+)$/gm, '<li class="vyapar-md-li">$1</li>');
      s = s.replace(/((?:<li class="vyapar-md-li">.*?<\/li>\s*)+)/gs, '<ul class="vyapar-md-ul">$1</ul>');
      s = s.replace(/\n/g, '<br />');
      return s;
    }

    showToast(msg, type = 'info') {
      const t = document.getElementById('vyapar-toast');
      if (!t) return;
      t.className = `vyapar-toast vyapar-toast-${type}`;
      t.innerText = msg;
      t.classList.remove('vyapar-hidden');
      if (this.toastTimer) clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => t.classList.add('vyapar-hidden'), 3500);
    }

    setupSpeech() {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) return;
      try {
        this.recognition = new SR();
        this.recognition.continuous = true;
        this.recognition.interimResults = true;
        this.recognition.maxAlternatives = 1;
        this.transcriptBuffer = '';

        this.recognition.onstart = () => {
          this.transcriptBuffer = '';
        };

        this.recognition.onresult = (e) => {
          let full = '';
          for (let i = 0; i < e.results.length; ++i) {
            full += e.results[i][0].transcript;
          }
          this.transcriptBuffer = full.trim();
          const input = document.getElementById('vyapar-chat-input');
          if (input && this.transcriptBuffer) {
            input.value = this.transcriptBuffer;
          }
        };

        this.recognition.onerror = (e) => {
          if (e.error === 'not-allowed') {
            this.showToast(DEFAULTS.micBlocked, 'error');
            this.isListening = false;
            this.updateMic(false);
          } else if (e.error === 'network') {
            console.warn("Web Speech API network note, continuing with audio context recording");
          } else if (e.error !== 'no-speech' && e.error !== 'aborted') {
            console.warn("Speech recognition note:", e.error);
          }
        };

        this.recognition.onend = () => {
          if (this.isListening) {
            try {
              this.recognition.start();
            } catch (err) {}
          }
        };
      } catch (e) {
        console.warn("Speech setup error:", e);
      }
    }

    async startVoice() {
      this.isListening = true;
      this.transcriptBuffer = '';
      this.recordedPcmSamples = [];
      this.audioStream = null;
      this.audioContext = null;

      const langCfg = LANG_CONFIG[this.currentLanguage] || LANG_CONFIG.en;
      const input = document.getElementById('vyapar-chat-input');
      if (input) input.value = '';
      this.updateMic(true);

      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          this.audioStream = stream;
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (AudioCtx) {
            this.audioContext = new AudioCtx();
            const source = this.audioContext.createMediaStreamSource(stream);
            const processor = this.audioContext.createScriptProcessor(4096, 1, 1);
            processor.onaudioprocess = (e) => {
              if (!this.isListening) return;
              const inputData = e.inputBuffer.getChannelData(0);
              this.recordedPcmSamples.push(new Float32Array(inputData));
            };
            source.connect(processor);
            processor.connect(this.audioContext.destination);
            this.audioProcessor = processor;
          }
        }
      } catch (micErr) {
        console.warn("Microphone access note:", micErr);
        if (micErr.name === 'NotAllowedError') {
          this.showToast(DEFAULTS.micBlocked, 'error');
          this.isListening = false;
          this.updateMic(false);
          return;
        }
      }

      if (this.recognition) {
        this.recognition.lang = langCfg.speechCode;
        try {
          this.recognition.start();
        } catch (e) {}
      }
    }

    async stopVoice() {
      if (!this.isListening) return;
      this.isListening = false;
      this.updateMic(false);

      if (this.recognition) {
        try { this.recognition.stop(); } catch (e) {}
      }

      if (this.audioProcessor) {
        try { this.audioProcessor.disconnect(); } catch (e) {}
        this.audioProcessor = null;
      }
      if (this.audioStream) {
        this.audioStream.getTracks().forEach(t => t.stop());
        this.audioStream = null;
      }

      const input = document.getElementById('vyapar-chat-input');
      const webSpeechText = (this.transcriptBuffer || (input ? input.value : '')).trim();

      if (webSpeechText) {
        this.transcriptBuffer = '';
        if (input) input.value = '';
        this.ask(webSpeechText);
        return;
      }

      if (this.recordedPcmSamples && this.recordedPcmSamples.length > 0) {
        try {
          if (input) input.placeholder = "Transcribing with Sarvam AI...";

          let totalLen = 0;
          for (const chunk of this.recordedPcmSamples) totalLen += chunk.length;
          const merged = new Float32Array(totalLen);
          let offset = 0;
          for (const chunk of this.recordedPcmSamples) {
            merged.set(chunk, offset);
            offset += chunk.length;
          }

          const inRate = (this.audioContext && this.audioContext.sampleRate) || 44100;
          const downsampled = downsampleBuffer(merged, inRate, 16000);
          const wavBlob = encodeWav(downsampled, 16000);

          const reader = new FileReader();
          const base64Promise = new Promise(resolve => {
            reader.onloadend = () => resolve(reader.result.split(',')[1]);
          });
          reader.readAsDataURL(wavBlob);
          const audioBase64 = await base64Promise;

          const res = await fetch(getApiUrl('/api/stt'), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              audioBase64,
              mimeType: 'audio/wav',
              language: this.currentLanguage
            })
          });

          if (res.ok) {
            const data = await res.json();
            if (data.detectedLanguage && data.detectedLanguage !== this.currentLanguage) {
              this.setLanguage(data.detectedLanguage, false);
            }
            const transcript = data.transcript ? data.transcript.trim() : '';
            if (transcript) {
              if (input) input.value = '';
              this.ask(transcript);
              return;
            }
          }
        } catch (sttErr) {
          console.warn("Sarvam STT fallback error:", sttErr);
        } finally {
          const defaultTxt = this.currentLanguage === 'en' ? DEFAULT_PLACEHOLDER : `Ask in ${langCfg.name}...`;
          if (input) input.placeholder = this.uiCache[this.currentLanguage]?.placeholder || defaultTxt;
        }
      }

      this.showToast("No speech heard. Please speak clearly into the mic.", "info");
    }

    toggleVoice() {
      if (this.isListening) {
        this.stopVoice();
      } else {
        this.startVoice();
      }
    }

    updateMic(listening) {
      const btn = document.getElementById('vyapar-mic-btn');
      const input = document.getElementById('vyapar-chat-input');
      const langCfg = LANG_CONFIG[this.currentLanguage] || LANG_CONFIG.en;

      if (btn) {
        btn.classList.toggle('vyapar-mic-recording', !!listening);
        if (listening) {
          btn.title = "Stop Recording and Send (Click to stop)";
          btn.innerHTML = `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="5" width="14" height="14" rx="2"></rect></svg>`;
        } else {
          btn.title = "Voice Input (Click to speak)";
          btn.innerHTML = `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>`;
        }
      }

      if (input) {
        const defaultTxt = this.currentLanguage === 'en' ? DEFAULT_PLACEHOLDER : `Ask in ${langCfg.name}...`;
        input.placeholder = listening ? `Listening in ${langCfg.name}... Click Stop (⏹) when done` : (this.uiCache[this.currentLanguage]?.placeholder || defaultTxt);
      }
    }

    toggleOpen(state) {
      this.isOpen = (state !== undefined) ? state : !this.isOpen;
      const panel = document.getElementById('vyapar-chat-panel');
      const badge = document.getElementById('vyapar-floating-badge');
      if (panel) panel.classList.toggle('vyapar-hidden', !this.isOpen);
      if (badge) badge.classList.toggle('vyapar-badge-active', this.isOpen);
      if (this.isOpen) {
        const input = document.getElementById('vyapar-chat-input');
        if (input && typeof input.focus === 'function') input.focus();
      }
    }

    bindEvents() {
      const badge = document.getElementById('vyapar-floating-badge');
      const closeBtn = document.getElementById('vyapar-close-btn');
      const sendBtn = document.getElementById('vyapar-send-btn');
      const input = document.getElementById('vyapar-chat-input');
      const micBtn = document.getElementById('vyapar-mic-btn');
      const chips = document.getElementById('vyapar-chips');
      const langSel = document.getElementById('vyapar-widget-lang');

      if (badge) badge.onclick = () => this.toggleOpen();
      if (closeBtn) closeBtn.onclick = () => this.toggleOpen(false);
      if (langSel) {
        langSel.onchange = (e) => {
          this.setLanguage(e.target.value, true);
        };
      }

      const send = () => {
        if (this.isListening) {
          this.stopVoice();
          return;
        }
        if (!input) return;
        const text = input.value.trim();
        if (text) {
          input.value = '';
          this.ask(text);
        }
      };

      if (sendBtn) sendBtn.onclick = send;
      if (input) input.onkeydown = (e) => { if (e.key === 'Enter') send(); };
      if (micBtn) micBtn.onclick = () => this.toggleVoice();

      if (chips) {
        chips.onclick = (e) => {
          const chip = e.target.closest('.vyapar-chip');
          if (chip && chip.dataset.query) this.ask(chip.dataset.query);
        };
      }
    }
  }

  // Auto-instantiate and export
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      window.VYAPAR_COPILOT_WIDGET = new VyaparCopilot();
    });
  } else {
    window.VYAPAR_COPILOT_WIDGET = new VyaparCopilot();
  }
})();
