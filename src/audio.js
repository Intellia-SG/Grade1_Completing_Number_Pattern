import { AUDIO_MAP } from './audioMap.js';

/* =========================================================================
   AUDIO ENGINE (ElevenLabs "Alice" pipeline architecture)
   Voice: Alice (Clear, Engaging Educator) — Voice ID: Xb7hH8MSUJpSbSDYk0k2
   Model: eleven_multilingual_v2
   ========================================================================= */
export const VOICE_ID =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_ELEVENLABS_VOICE_ID) ||
  "Xb7hH8MSUJpSbSDYk0k2";
export const ELEVENLABS_MODEL = "eleven_multilingual_v2";
const ELEVENLABS_API_KEY =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_ELEVENLABS_API_KEY) ||
  "";

export const STYLE_SETTINGS = {
  celebration: {
    stability: 0.12,
    similarity_boost: 0.45,
    style: 0.75,
    use_speaker_boost: true,
    rate: 1.06,
    pitch: 1.2
  },
  encouragement: {
    stability: 0.16,
    similarity_boost: 0.50,
    style: 0.65,
    use_speaker_boost: true,
    rate: 1.0,
    pitch: 1.1
  },
  question: {
    stability: 0.20,
    similarity_boost: 0.55,
    style: 0.55,
    use_speaker_boost: true,
    rate: 0.98,
    pitch: 1.08
  },
  emphasis: {
    stability: 0.16,
    similarity_boost: 0.50,
    style: 0.60,
    use_speaker_boost: true,
    rate: 0.95,
    pitch: 1.05
  },
  thinking: {
    stability: 0.24,
    similarity_boost: 0.60,
    style: 0.35,
    use_speaker_boost: true,
    rate: 0.90,
    pitch: 0.95
  },
  statement: {
    stability: 0.20,
    similarity_boost: 0.55,
    style: 0.50,
    use_speaker_boost: true,
    rate: 1.0,
    pitch: 1.0
  }
};

export let audioMuted = false;
let ttsVoice = null;
let currentAudioElement = null;
let currentQueue = 0;
const dynamicAudioCache = new Map();

function pickVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  return (
    voices.find(v => /female|alice|zira|samantha|victoria|google us english/i.test(v.name)) ||
    voices.find(v => v.lang && v.lang.startsWith('en')) ||
    voices[0]
  );
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    ttsVoice = pickVoice();
  };
  ttsVoice = pickVoice();
}

export function setMuted(m) {
  audioMuted = m;
  if (m) stopNarration();
}

function clearCurrentAudio() {
  if (currentAudioElement) {
    try {
      currentAudioElement.onended = null;
      currentAudioElement.onerror = null;
      currentAudioElement.pause();
      currentAudioElement.currentTime = 0;
      currentAudioElement.src = '';
    } catch {}
    currentAudioElement = null;
  }
}

export async function getAudioUrl(seg) {
  if (!seg) return null;
  if (seg.file) return seg.file;

  if (seg.text) {
    const matched = Object.values(AUDIO_MAP).find(entry => entry.text === seg.text && entry.file);
    if (matched) return matched.file;
  }

  const cacheKey = `${seg.style || 'statement'}::${seg.text}`;
  if (dynamicAudioCache.has(cacheKey)) {
    return dynamicAudioCache.get(cacheKey);
  }

  if (!ELEVENLABS_API_KEY || typeof fetch === 'undefined') return null;

  try {
    const cfg = STYLE_SETTINGS[seg.style] || STYLE_SETTINGS.statement;
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: 'POST',
      headers: {
        'Accept': 'audio/mpeg',
        'Content-Type': 'application/json',
        'xi-api-key': ELEVENLABS_API_KEY
      },
      body: JSON.stringify({
        text: seg.text,
        model_id: ELEVENLABS_MODEL,
        voice_settings: {
          stability: cfg.stability,
          similarity_boost: cfg.similarity_boost,
          style: cfg.style,
          use_speaker_boost: cfg.use_speaker_boost
        }
      })
    });

    if (!response.ok) return null;
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    dynamicAudioCache.set(cacheKey, url);
    return url;
  } catch {
    return null;
  }
}

function playUrl(url, seg, myQueue, resolve) {
  if (audioMuted || myQueue !== currentQueue) return resolve();
  try {
    clearCurrentAudio();
    const audio = new Audio(url);
    currentAudioElement = audio;
    audio.onended = () => {
      if (currentAudioElement === audio) currentAudioElement = null;
      resolve();
    };
    audio.onerror = () => {
      if (myQueue !== currentQueue || audioMuted) return resolve();
      fallbackSpeech(seg, myQueue).then(resolve);
    };
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise.then(() => {
        if (myQueue !== currentQueue || audioMuted) {
          audio.pause();
          audio.src = '';
          if (currentAudioElement === audio) currentAudioElement = null;
          resolve();
        }
      }).catch(() => {
        if (myQueue !== currentQueue || audioMuted) return resolve();
        fallbackSpeech(seg, myQueue).then(resolve);
      });
    }
  } catch {
    fallbackSpeech(seg, myQueue).then(resolve);
  }
}

export function speakSegment(seg, myQueue = currentQueue) {
  return new Promise((resolve) => {
    if (audioMuted || !seg || !seg.text || myQueue !== currentQueue) return resolve();

    // Check pre-generated static file first (exact text match or explicit seg.file)
    const staticFile =
      seg.file ||
      (Object.values(AUDIO_MAP).find(entry => entry.text === seg.text && entry.file)?.file);

    if (staticFile) {
      playUrl(staticFile, seg, myQueue, resolve);
      return;
    }

    getAudioUrl(seg).then((dynUrl) => {
      if (myQueue !== currentQueue || audioMuted) return resolve();
      if (dynUrl) {
        playUrl(dynUrl, seg, myQueue, resolve);
      } else {
        fallbackSpeech(seg, myQueue).then(resolve);
      }
    });
  });
}

function fallbackSpeech(seg, myQueue = currentQueue) {
  return new Promise((resolve) => {
    if (
      audioMuted ||
      myQueue !== currentQueue ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      !seg.text
    ) {
      return resolve();
    }
    const cfg = STYLE_SETTINGS[seg.style] || STYLE_SETTINGS.statement;
    const utter = new SpeechSynthesisUtterance(seg.text);
    if (ttsVoice) utter.voice = ttsVoice;
    utter.rate = cfg.rate;
    utter.pitch = cfg.pitch;
    utter.volume = 1;
    utter.onend = resolve;
    utter.onerror = resolve;
    window.speechSynthesis.speak(utter);
  });
}

export async function narrate(segments, autoplay = true) {
  if (!autoplay || audioMuted) return;
  stopNarration();
  const myQueue = currentQueue;
  const segList = Array.isArray(segments) ? segments : [segments];
  for (let i = 0; i < segList.length; i++) {
    if (myQueue !== currentQueue || audioMuted) return;
    if (i + 1 < segList.length) {
      getAudioUrl(segList[i + 1]);
    }
    await speakSegment(segList[i], myQueue);
  }
}

export function stopNarration() {
  currentQueue++;
  clearCurrentAudio();
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export const say = text => ({ text, style: 'statement' });
export const ask = text => ({ text, style: 'question' });
export const cheer = (text) => {
  const seg = { text, style: 'celebration' };
  narrate(seg, !audioMuted);
  return seg;
};
export const emphasize = text => ({ text, style: 'emphasis' });
export const think = text => ({ text, style: 'thinking' });
export const celebrate = text => ({ text, style: 'celebration' });
export const instruct = (text) => {
  const seg = { text, style: 'encouragement' };
  narrate(seg, !audioMuted);
  return seg;
};
