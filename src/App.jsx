import React, { useState, useCallback } from 'react';
import { setMuted } from './audio.js';
import { TopNav } from './components/TopNav.jsx';
import { IntroModal } from './stages/IntroPhase.jsx';
import { WonderPhase } from './stages/WonderPhase.jsx';
import { StoryPhase } from './stages/StoryPhase.jsx';
import { SimulatePhase } from './stages/SimulatePhase.jsx';
import { PracticeWorldSelect, PracticeQuiz } from './stages/PracticePhase.jsx';
import { ReflectPhase, CelebrationScreen } from './stages/ReflectPhase.jsx';

const INITIAL_COMPLETED = {
  wonder: false,
  story: false,
  simulate: false,
  practice: false,
  reflect: false
};

export function App() {
  const [phase, setPhase] = useState('intro');
  const [muted, setMutedState] = useState(false);
  const [xp, setXp] = useState(0);
  const [worldResults, setWorldResults] = useState(Array(10).fill(null));
  const [activeWorld, setActiveWorld] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [done, setDone] = useState(false);
  const [storySlideInfo, setStorySlideInfo] = useState(null);
  const [completedPhases, setCompletedPhases] = useState(INITIAL_COMPLETED);

  const practiceUnlocked =
    completedPhases.wonder && completedPhases.story && completedPhases.simulate;

  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setMutedState(next);
  };

  const resetProgress = () => {
    setXp(0);
    setWorldResults(Array(10).fill(null));
    setBestStreak(0);
    setDone(false);
    setStorySlideInfo(null);
    setActiveWorld(0);
    setCompletedPhases(INITIAL_COMPLETED);
  };

  const reset = () => {
    resetProgress();
    setPhase('intro');
  };

  const goPhase = (key) => {
    if (key === 'practice' && !practiceUnlocked) return;
    if (key !== 'story') setStorySlideInfo(null);
    if (key === 'practice') {
      setPhase('practice-worlds');
    } else {
      setPhase(key);
    }
  };

  const handleSlideChange = useCallback((current, total) => {
    setStorySlideInfo({ current, total });
  }, []);

  const finishQuiz = (idx, starsEarned) => {
    if (starsEarned != null) {
      setWorldResults(prev => {
        const next = [...prev];
        next[idx] = starsEarned;
        return next;
      });
      if (starsEarned > 0) {
        setCompletedPhases(cp => ({ ...cp, practice: true }));
      }
      setBestStreak(b => Math.max(b, starsEarned));
    }
    setPhase('practice-worlds');
  };

  return (
    <div className="app-container w-screen h-screen">
      {/* Top Navbar (Hidden on Intro Phase) */}
      {phase !== 'intro' && (
        <TopNav
          phase={phase === 'practice-quiz' || phase === 'practice-worlds' ? 'practice' : phase}
          completed={completedPhases}
          practiceUnlocked={practiceUnlocked}
          muted={muted}
          onToggleMute={toggleMute}
          onHome={() => {
            resetProgress();
            setPhase('intro');
          }}
          onGoPhase={goPhase}
          slideInfo={phase === 'story' ? storySlideInfo : null}
        />
      )}

      {/* Main Viewport Content Area */}
      <main className={`flex-1 min-h-0 flex flex-col relative overflow-hidden ${
        phase === 'intro' ? '' : phase === 'story' ? 'pt-20 sm:pt-20' : 'pt-14 sm:pt-12'
      }`}>
        {phase === 'intro' && (
          <IntroModal onBegin={() => {
            resetProgress();
            setPhase('wonder');
          }} />
        )}

        {phase === 'wonder' && (
          <WonderPhase
            muted={muted}
            onNext={() => {
              setCompletedPhases(cp => ({ ...cp, wonder: true }));
              setPhase('story');
            }}
          />
        )}

        {phase === 'story' && (
          <StoryPhase
            muted={muted}
            onSlideChange={handleSlideChange}
            onDone={() => {
              setStorySlideInfo(null);
              setCompletedPhases(cp => ({ ...cp, story: true }));
              setPhase('simulate');
            }}
          />
        )}

        {phase === 'simulate' && (
          <SimulatePhase
            muted={muted}
            onNext={() => {
              setCompletedPhases(cp => ({ ...cp, simulate: true }));
              setPhase('practice-worlds');
            }}
          />
        )}

        {phase === 'practice-worlds' && !done && (
          <PracticeWorldSelect
            worldResults={worldResults}
            onPlay={i => {
              setActiveWorld(i);
              setPhase('practice-quiz');
            }}
            onGoReflect={() => {
              setCompletedPhases(cp => ({ ...cp, practice: true }));
              setPhase('reflect');
            }}
          />
        )}

        {phase === 'practice-quiz' && (
          <PracticeQuiz
            worldIndex={activeWorld}
            muted={muted}
            addXp={n => setXp(x => x + n)}
            onFinish={finishQuiz}
          />
        )}

        {phase === 'reflect' && !done && (
          <ReflectPhase
            xp={xp}
            stars={totalStars}
            bestStreak={bestStreak}
            worldResults={worldResults}
            muted={muted}
            onComplete={() => {
              setCompletedPhases(cp => ({ ...cp, reflect: true }));
              setDone(true);
            }}
          />
        )}

        {done && (
          <CelebrationScreen
            xp={xp}
            stars={totalStars}
            onRestart={reset}
          />
        )}
      </main>
    </div>
  );
}
