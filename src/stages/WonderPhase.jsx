import React, { useState, useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { AUDIO_MAP } from '../audioMap.js';
import { narrate, stopNarration } from '../audio.js';

export function WonderPhase({ muted, onNext }) {
  const [peeked, setPeeked] = useState(false);
  const [thinkReady, setThinkReady] = useState(false);

  useEffect(() => {
    narrate([AUDIO_MAP.wonder_1, AUDIO_MAP.wonder_q], !muted);
    const timer = setTimeout(() => setThinkReady(true), 4500);
    return () => {
      clearTimeout(timer);
      stopNarration();
    };
  }, [muted]);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-4 relative overflow-hidden select-none z-10">
      <BgSymbols />

      <div className="w-full max-w-4xl max-h-[94vh] glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-4 px-4 sm:py-5 sm:px-7 overflow-y-auto md:overflow-hidden">
        {/* Glowing Phase Band */}
        <div className="phase-band phase-band--wonder mb-2 shrink-0" />

        {/* Phase Label */}
        <div className="flex items-center gap-2 mb-1 shrink-0">
          <span className="text-2xl sm:text-3xl">🔍</span>
          <span className="text-purple-300 font-display font-800 text-xs sm:text-sm tracking-wider uppercase">
            Phase 1: Wonder & Curiosity
          </span>
        </div>

        {/* Concept Title */}
        <h2 className="font-display font-900 text-2xl sm:text-4xl text-amber-300 mb-2 leading-tight drop-shadow-[0_0_18px_rgba(250,204,21,0.45)] shrink-0">
          Who Took the Missing Number?
        </h2>

        {/* Animated Colourful Number Train Scene (Warm cheerful backdrop inside cosmic frame) */}
        <div className="w-full bg-gradient-to-b from-[#2b1a5c]/95 via-[#3b216b]/90 to-[#1a1040]/95 border-2 border-amber-300/35 rounded-3xl p-3 sm:p-4 mb-3 flex flex-col items-center shadow-xl relative overflow-hidden shrink-0">
          {/* Cheerful Warm Sunrise Glow + Number Land Sign */}
          <div className="w-full flex items-center justify-between px-2 sm:px-4 mb-1">
            <span className="text-[11px] sm:text-xs font-900 text-amber-200 bg-amber-500/20 border border-amber-400/40 px-3 py-0.5 rounded-full">
              🚂 Express to Number Land
            </span>
            <span className="text-[11px] sm:text-xs font-900 text-cyan-200 bg-cyan-500/15 border border-cyan-400/35 px-3 py-0.5 rounded-full">
              👆 Tap the ? carriage to look closer!
            </span>
          </div>

          {/* Responsive SVG Animated Train */}
          <div className="w-full max-w-2xl">
            <svg
              viewBox="0 0 680 185"
              className="w-full h-auto drop-shadow-[0_8px_22px_rgba(0,0,0,0.45)]"
              role="img"
              aria-label="Colourful number train with carriages 1, 2, ?, 4, 5 travelling to Number Land"
            >
              <defs>
                <radialGradient id="sunGlow" cx="85%" cy="22%" r="45%">
                  <stop offset="0%" stopColor="#fde047" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#fde047" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="trackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#fef08a" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.3" />
                </linearGradient>
              </defs>

              {/* Warm Horizon Glow & Twinkling Stars */}
              <rect x="0" y="0" width="680" height="185" rx="20" fill="url(#sunGlow)" />
              <circle cx="52" cy="34" r="2.5" fill="#fde047" opacity="0.8" />
              <circle cx="240" cy="22" r="2" fill="#ffffff" opacity="0.65" />
              <circle cx="430" cy="28" r="2.5" fill="#7dd3fc" opacity="0.75" />
              <circle cx="620" cy="40" r="18" fill="#fbbf24" opacity="0.25" />

              {/* Rolling Cheerful Hills */}
              <path d="M0 155 Q120 120 260 152 T540 148 T680 150 L680 185 L0 185 Z" fill="#1e1648" opacity="0.75" />

              {/* Number Land Destination Signpost on the Right */}
              <g transform="translate(612, 62)">
                <rect x="20" y="28" width="6" height="62" rx="3" fill="#d97706" />
                <rect x="-12" y="4" width="68" height="30" rx="10" fill="#facc15" stroke="#ffffff" strokeWidth="2" />
                <text x="22" y="18" fill="#0f172a" fontSize="8.5" fontWeight="900" textAnchor="middle">NUMBER</text>
                <text x="22" y="28" fill="#0f172a" fontSize="8.5" fontWeight="900" textAnchor="middle">LAND ★</text>
              </g>

              {/* Railway Track & Sleepers */}
              <line x1="20" y1="154" x2="660" y2="154" stroke="url(#trackGrad)" strokeWidth="5" strokeLinecap="round" />
              {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440, 480, 520, 560, 600, 640].map((tx) => (
                <rect key={tx} x={tx} y="156" width="14" height="6" rx="2" fill="#92400e" opacity="0.85" />
              ))}

              {/* Animated Train Group (chugs gently, facing right toward Number Land) */}
              <g className="animate-train-bob">
                {/* Coupler Bars Between Carriages */}
                <line x1="115" y1="130" x2="565" y2="130" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />

                {/* 5 Number Carriages (ordered 5 -> 4 -> ? -> 2 -> 1 behind engine? Wait: let's display 1 -> 2 -> ? -> 4 -> 5 LEFT TO RIGHT clearly!) */}
                {/* To display 1 -> 2 -> ? -> 4 -> 5 naturally left-to-right, put Engine on the right pulling, OR Engine on left! Wait: if Engine is on the LEFT pulling right-to-left? No, kids read 1 -> 2 -> ? -> 4 -> 5 left-to-right! Putting Engine at the RIGHT front pulling carriages 1, 2, ?, 4, 5 OR putting Engine at the LEFT heading to a sign on left — wait: if Engine is on the RIGHT (x=545) facing right, then carriages from left to right are 1, 2, ?, 4, 5! Let's check: 1 (x=55), 2 (x=145), ? (x=235), 4 (x=325), 5 (x=415), Engine (x=505)! That way kids read 1 → 2 → ? → 4 → 5 left-to-right AND the train drives forward toward Number Land on the right! */}
                {[
                  { label: '1', bg: '#f43f5e', border: '#fda4af', x: 45 },
                  { label: '2', bg: '#0ea5e9', border: '#7dd3fc', x: 138 },
                  { label: '?', bg: '#f59e0b', border: '#fef08a', x: 231, isMissing: true },
                  { label: '4', bg: '#10b981', border: '#6ee7b7', x: 324 },
                  { label: '5', bg: '#8b5cf6', border: '#c4b5fd', x: 417 }
                ].map((car) => (
                  <g
                    key={car.label}
                    onClick={car.isMissing ? () => setPeeked(p => !p) : undefined}
                    className={car.isMissing ? 'cursor-pointer animate-mystery-float' : ''}
                  >
                    {/* Carriage Body */}
                    {car.isMissing ? (
                      <>
                        {/* Empty / Mystery Glowing Dotted Carriage */}
                        <rect
                          x={car.x}
                          y="72"
                          width="76"
                          height="58"
                          rx="14"
                          fill="#fef08a"
                          fillOpacity="0.18"
                          stroke="#facc15"
                          strokeWidth="3.5"
                          strokeDasharray="7 5"
                        />
                        <circle cx={car.x + 38} cy="101" r="22" fill="#facc15" opacity="0.25" />
                        <text
                          x={car.x + 38}
                          y="114"
                          fill="#fde047"
                          fontSize="38"
                          fontWeight="900"
                          textAnchor="middle"
                          fontFamily="Fredoka One, Nunito, sans-serif"
                        >
                          ?
                        </text>
                        <text
                          x={car.x + 38}
                          y="62"
                          fill="#fde047"
                          fontSize="14"
                          textAnchor="middle"
                        >
                          ✨
                        </text>
                      </>
                    ) : (
                      <>
                        <rect
                          x={car.x}
                          y="74"
                          width="76"
                          height="56"
                          rx="14"
                          fill={car.bg}
                          stroke={car.border}
                          strokeWidth="3"
                        />
                        {/* Cute Carriage Roof Strip */}
                        <rect
                          x={car.x + 6}
                          y="68"
                          width="64"
                          height="9"
                          rx="4.5"
                          fill={car.border}
                        />
                        <text
                          x={car.x + 38}
                          y="113"
                          fill="#ffffff"
                          fontSize="32"
                          fontWeight="900"
                          textAnchor="middle"
                          fontFamily="Fredoka One, Nunito, sans-serif"
                        >
                          {car.label}
                        </text>
                      </>
                    )}

                    {/* Two Spinning Wheels per Carriage */}
                    {[car.x + 19, car.x + 57].map((wx, wi) => (
                      <g key={wi} className="animate-wheel-spin">
                        <circle cx={wx} cy="142" r="11" fill="#1e293b" stroke="#facc15" strokeWidth="3" />
                        <line x1={wx - 6} y1="142" x2={wx + 6} y2="142" stroke="#cbd5e1" strokeWidth="2" />
                        <line x1={wx} y1="136" x2={wx} y2="148" stroke="#cbd5e1" strokeWidth="2" />
                        <circle cx={wx} cy="142" r="3" fill="#facc15" />
                      </g>
                    ))}
                  </g>
                ))}

                {/* Cheerful Locomotive Engine at the Front (Right, x=512) */}
                <g transform="translate(512, 46)">
                  {/* Steam Puffs from Smokestack */}
                  <circle cx="62" cy="-2" r="8" fill="#ffffff" className="animate-steam-1" />
                  <circle cx="56" cy="-6" r="10" fill="#fef08a" className="animate-steam-2" />
                  <circle cx="64" cy="-4" r="7" fill="#e0f2fe" className="animate-steam-3" />

                  {/* Smokestack */}
                  <path d="M54 22 L50 4 L72 4 L68 22 Z" fill="#facc15" stroke="#ffffff" strokeWidth="2" />
                  {/* Engine Boiler */}
                  <rect x="30" y="22" width="52" height="58" rx="14" fill="#ef4444" stroke="#fca5a5" strokeWidth="3" />
                  {/* Engine Cabin */}
                  <rect x="0" y="8" width="38" height="72" rx="10" fill="#f97316" stroke="#fed7aa" strokeWidth="3" />
                  {/* Cabin Window */}
                  <rect x="7" y="18" width="24" height="22" rx="6" fill="#e0f2fe" stroke="#ffffff" strokeWidth="2" />
                  {/* Smiling Train Face / Headlight */}
                  <circle cx="82" cy="48" r="9" fill="#fef08a" stroke="#f59e0b" strokeWidth="2.5" />
                  {/* Front Cowcatcher Bumper */}
                  <polygon points="82,66 98,84 82,84" fill="#facc15" stroke="#ffffff" strokeWidth="2" />

                  {/* Engine Wheels */}
                  {[16, 46, 70].map((wx, wi) => (
                    <g key={wi} className="animate-wheel-spin">
                      <circle cx={wx} cy="96" r={wi === 0 ? 13 : 11} fill="#1e293b" stroke="#facc15" strokeWidth="3" />
                      <line x1={wx - 7} y1="96" x2={wx + 7} y2="96" stroke="#cbd5e1" strokeWidth="2" />
                      <line x1={wx} y1="89" x2={wx} y2="103" stroke="#cbd5e1" strokeWidth="2" />
                      <circle cx={wx} cy="96" r="3" fill="#facc15" />
                    </g>
                  ))}
                </g>
              </g>
            </svg>
          </div>

          {/* Highlighted Number Sequence Pill: 1 → 2 → ? → 4 → 5 */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 mt-1 flex-wrap">
            {['1', '2', '?', '4', '5'].map((num, idx) => (
              <React.Fragment key={idx}>
                <span
                  onClick={num === '?' ? () => setPeeked(p => !p) : undefined}
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-2xl font-display font-900 text-xl sm:text-2xl flex items-center justify-center border-2 transition-all ${
                    num === '?'
                      ? 'bg-gradient-to-b from-amber-400 to-yellow-300 text-slate-950 border-white shadow-[0_0_20px_rgba(250,204,21,0.85)] scale-110 cursor-pointer animate-pulse'
                      : 'bg-[#14082c] text-white border-purple-300/40'
                  }`}
                >
                  {num}
                </span>
                {idx < 4 && (
                  <span className="text-amber-300 font-black text-base sm:text-xl">→</span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Interactive Curiosity Hint on Tapping ? (Never reveals the answer!) */}
          {peeked && (
            <div className="mt-2 px-4 py-1.5 rounded-full bg-amber-400/20 border border-amber-300/60 text-amber-200 text-xs sm:text-sm font-extrabold fade-in-up">
              🔎 Look closely between <span className="text-white font-black">2</span> and <span className="text-white font-black">4</span>... keep your guess ready!
            </div>
          )}
        </div>

        {/* Short Narration Text */}
        <p className="text-slate-100 text-sm sm:text-lg max-w-2xl font-extrabold leading-snug mb-2.5 shrink-0">
          Choo-Choo! Welcome to Number Land! Our number train has lost one of its carriages. Can you help us find the missing number?
        </p>

        {/* ONE Curiosity Question Bubble (with Mascot) */}
        <div className="flex items-center gap-3 bg-[#14082c]/90 border-2 border-purple-400/45 rounded-2xl px-5 py-2.5 mb-3 shadow-lg max-w-xl w-full justify-center shrink-0">
          <div className="w-9 h-9 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-bold text-lg shrink-0 shadow">
            🦁
          </div>
          <p className="font-display font-900 text-amber-300 text-base sm:text-xl leading-snug text-left">
            Which number is hiding between 2 and 4?
          </p>
        </div>

        {/* Observe & Think Pause + Continue Button */}
        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          {!thinkReady ? (
            <span className="text-xs sm:text-sm font-extrabold text-purple-200 bg-purple-900/50 border border-purple-400/35 px-4 py-2 rounded-full animate-pulse">
              💭 Take a few seconds to observe and think...
            </span>
          ) : null}

          <button
            onClick={onNext}
            className={`btn-gold text-sm sm:text-base py-3 px-8 flex items-center gap-2 transition-all ${
              thinkReady ? 'shadow-[0_0_28px_rgba(250,204,21,0.75)] scale-105' : 'opacity-85'
            }`}
          >
            <span>Explore the Story</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
}
