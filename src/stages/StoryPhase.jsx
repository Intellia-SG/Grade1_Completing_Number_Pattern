import React, { useState, useEffect } from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { AUDIO_MAP } from '../audioMap.js';
import { narrate, stopNarration } from '../audio.js';

const STORY_SLIDES = [
  {
    id: 1,
    title: "Patterns Are Everywhere!",
    audioKey: "story_1",
    image: "/assets/images/slide1.jpg",
    body: "Look around! Stripes on a zebra, claps in a song, and numbers on doors all follow patterns. A number pattern is a list of numbers that follows a secret rule!",
    quote: "A number pattern follows the same rule from step to step!",
    bubble: "Let's become pattern detectives with Leo!"
  },
  {
    id: 2,
    title: "Counting On by 1 (+1 Rule)",
    audioKey: "story_2",
    image: "/assets/images/slide2.jpg",
    body: "When numbers go up by 1 each time, we are counting on! Look at 4, 5, 6, 7. Each hop adds 1 more. So after 7 comes 8!",
    quote: "Rule: Add 1 (+1) → 4, 5, 6, 7, 8",
    bubble: "Every hop forward adds 1 more block!"
  },
  {
    id: 3,
    title: "Counting Back by 1 (-1 Rule)",
    audioKey: "story_3",
    image: "/assets/images/slide3.jpg",
    body: "Patterns can also go down! Just like a rocket countdown: 10, 9, 8, 7. Each step takes away 1. What comes after 7? That's right, 6!",
    quote: "Rule: Subtract 1 (-1) → 10, 9, 8, 7, 6",
    bubble: "Counting backwards makes numbers smaller by 1 each time!"
  },
  {
    id: 4,
    title: "Hopping by Twos (+2 Rule)",
    audioKey: "story_4",
    image: "/assets/images/slide4.jpg",
    body: "Sometimes numbers jump by 2! Think of pairs of shoes: 2, 4, 6, 8. We skip one number in between and add 2 every single hop!",
    quote: "Rule: Add 2 (+2) → 2, 4, 6, 8, 10",
    bubble: "Skip counting by 2s is twice as fast!"
  },
  {
    id: 5,
    title: "High-Five Counting by Fives (+5 Rule)",
    audioKey: "story_5",
    image: "/assets/images/slide5.jpg",
    body: "Count the fingers on each hand: 5, 10, 15, 20! Every time we add another hand, the number grows by 5. Next comes 25!",
    quote: "Rule: Add 5 (+5) → 5, 10, 15, 20, 25",
    bubble: "Look at the last digits: 5, 0, 5, 0!"
  },
  {
    id: 6,
    title: "Super Jumps by Tens (+10 Rule)",
    audioKey: "story_6",
    image: "/assets/images/slide6.jpg",
    body: "Need to count tall towers of blocks fast? Jump by tens! 10, 20, 30, 40, 50. The tens digit goes up by 1 while the ones digit stays 0!",
    quote: "Rule: Add 10 (+10) → 10, 20, 30, 40, 50",
    bubble: "Counting by 10s takes us to 100 in just 10 jumps!"
  },
  {
    id: 7,
    title: "Finding a Missing Middle Number",
    audioKey: "story_7",
    image: "/assets/images/slide7.jpg",
    body: "What if a number is missing in the middle, like 12, 14, ?, 18? Check two neighbors side by side: 12 to 14 is +2! So 14 + 2 = 16!",
    quote: "Check two neighbors first to crack the secret rule!",
    bubble: "Always check the next tile too: 16 + 2 = 18!"
  },
  {
    id: 8,
    title: "Step Into the Simulation Lab!",
    audioKey: "story_8",
    image: "/assets/images/slide8.jpg",
    body: "Awesome job! You learned how to count on, count back, skip count, and find missing numbers. Now enter the lab to hop lily pads, build number necklaces, and solve pattern mysteries!",
    quote: "Ready to test your hands-on pattern skills?",
    bubble: "Click below to enter the interactive lab!"
  }
];

export function StoryPhase({ muted, onDone, onSlideChange }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const slide = STORY_SLIDES[slideIdx];

  useEffect(() => {
    if (onSlideChange) {
      onSlideChange(slideIdx + 1, STORY_SLIDES.length);
    }
  }, [slideIdx, onSlideChange]);

  useEffect(() => {
    const audioData = AUDIO_MAP[slide.audioKey];
    if (audioData) {
      narrate(audioData, !muted);
    }
    return () => stopNarration();
  }, [slideIdx, muted]);

  const goNext = () => {
    if (slideIdx < STORY_SLIDES.length - 1) {
      setSlideIdx(i => i + 1);
    } else {
      onDone();
    }
  };

  const goPrev = () => {
    if (slideIdx > 0) setSlideIdx(i => i - 1);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-hidden select-none z-10">
      <BgSymbols />

      {/* Main Story Card */}
      <div className="w-full max-w-5xl max-h-[82vh] md:max-h-[88vh] bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl backdrop-blur-md grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-10 items-center fade-in-up z-20 my-auto overflow-y-auto md:overflow-hidden">
        {/* Left Column: Large Image Illustration */}
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20 h-48 sm:h-72 md:h-[430px] w-full bg-black/40 flex items-center justify-center shrink-0">
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover rounded-2xl sm:rounded-3xl hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Right Column: Typography & Callout Pills */}
        <div className="flex flex-col items-start text-left justify-center gap-3 sm:gap-4 md:overflow-y-auto max-h-full py-1">
          {/* Slide Title */}
          <h2 className="font-display font-900 text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-amber-400 leading-tight drop-shadow-md">
            {slide.title}
          </h2>

          {/* Body Narrative */}
          <p className="text-slate-100 text-base sm:text-xl md:text-2xl leading-relaxed font-extrabold drop-shadow-sm">
            {slide.body}
          </p>

          {/* Pull-Quote Sparkle Pill */}
          <div className="w-full bg-[#1e0e45] border-2 border-amber-400/60 rounded-2xl px-4 sm:px-6 py-2.5 sm:py-3.5 text-center text-amber-300 font-display font-900 text-sm sm:text-lg md:text-xl flex items-center justify-center gap-2 sm:gap-3 shadow-lg">
            <span className="shrink-0 text-lg sm:text-2xl">✨</span>
            <span className="leading-snug">"{slide.quote}"</span>
            <span className="shrink-0 text-lg sm:text-2xl">✨</span>
          </div>

          {/* Mascot Speech Bubble Pill */}
          <div className="flex items-center gap-3 sm:gap-4 w-full mt-0.5">
            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-amber-400 flex items-center justify-center text-2xl sm:text-4xl shadow-lg shrink-0">
              🦁
            </div>
            <div className="bg-white text-[#0c031d] rounded-2xl px-4 sm:px-7 py-2.5 sm:py-3.5 font-display font-900 text-sm sm:text-lg md:text-xl shadow-xl flex-1 text-left leading-snug">
              {slide.bubble}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Row: Back, Dots, Next */}
      <div className="w-full max-w-4xl flex items-center justify-between gap-2 mt-2 sm:mt-3 z-20 shrink-0">
        <button
          onClick={goPrev}
          disabled={slideIdx === 0}
          className="bg-[#1c0d3a]/90 hover:bg-[#2c1859] border-2 border-white/30 text-white font-display font-900 text-sm sm:text-xl md:text-2xl px-5 sm:px-10 py-2.5 sm:py-4 rounded-full cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed shadow-xl hover:scale-105 shrink-0"
        >
          ← Back
        </button>

        {/* Dots Indicator */}
        <div className="flex items-center gap-2 sm:gap-3.5">
          {STORY_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlideIdx(i)}
              className={`rounded-full transition-all cursor-pointer ${
                i === slideIdx
                  ? 'w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 bg-amber-400 shadow-[0_0_18px_rgba(250,204,21,0.9)]'
                  : 'w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

        <button
          onClick={goNext}
          className="btn-gold text-sm sm:text-xl md:text-2xl px-6 sm:px-11 py-2.5 sm:py-4 font-900 flex items-center gap-1.5 sm:gap-2 shadow-[0_0_35px_rgba(250,204,21,0.85)] hover:scale-105 shrink-0"
        >
          <span>{slideIdx === STORY_SLIDES.length - 1 ? 'Enter Lab 🧪' : 'Next'}</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
