import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { BgSymbols } from '../components/TopNav.jsx';
import { AUDIO_MAP } from '../audioMap.js';
import { narrate, cheer, instruct, stopNarration } from '../audio.js';

/* =========================================================================
   STATION DATA: SAVE THE CANDY KINGDOM (3 STATIONS × 3 TASKS × 3 SEQUENCES)
   ========================================================================= */
const STATIONS = [
  {
    id: 'A',
    num: 1,
    title: "Station A: Missing Candy Mystery",
    shortTitle: "Missing Candy Mystery",
    subtitle: "Candy Kingdom · Easy",
    difficulty: "Easy",
    icon: "🍭",
    themeBg: "from-[#4a1259]/95 via-[#681966]/90 to-[#310a42]/95",
    borderColor: "border-pink-400/50",
    accentColor: "text-pink-300",
    audioKey: "sim_1",
    tasks: [
      {
        id: "A1",
        title: "Task 1: Find the Missing Candy",
        instruction: "Look at the candy row. Tap the missing number candy from the three choices below!",
        mode: "select",
        rows: [
          { seq: [1, 2, null, 4, 5], answers: [3], choices: [2, 3, 4] },
          { seq: [2, 3, null, 5, 6], answers: [4], choices: [3, 4, 5] },
          { seq: [3, 4, null, 6, 7], answers: [5], choices: [4, 5, 6] }
        ]
      },
      {
        id: "A2",
        title: "Task 2: Candy Box Puzzle",
        instruction: "Drag the right numbered candy into each empty candy box (or tap a candy, then tap the box)!",
        mode: "drag",
        rows: [
          { seq: [1, null, 3, 4], answers: [2], choices: [1, 2, 5] },
          { seq: [2, 3, null, 5], answers: [4], choices: [3, 4, 6] },
          { seq: [4, 5, 6, null], answers: [7], choices: [5, 7, 8] }
        ]
      },
      {
        id: "A3",
        title: "Task 3: Rescue the Missing Number",
        instruction: "The Candy Keeper needs your help! Select the missing candy to rescue each number row!",
        mode: "select",
        rows: [
          { seq: [5, 6, null, 8, 9], answers: [7], choices: [6, 7, 8] },
          { seq: [6, 7, 8, null, 10], answers: [9], choices: [7, 9, 11] },
          { seq: [1, null, 3, 4, 5], answers: [2], choices: [2, 3, 4] }
        ]
      }
    ]
  },
  {
    id: 'B',
    num: 2,
    title: "Station B: Robot Number Factory",
    shortTitle: "Robot Number Factory",
    subtitle: "Conveyor Belt · Medium",
    difficulty: "Medium",
    icon: "🤖",
    themeBg: "from-[#0f172a]/95 via-[#162a45]/95 to-[#0b132b]/95",
    borderColor: "border-cyan-400/50",
    accentColor: "text-cyan-300",
    audioKey: "sim_2",
    tasks: [
      {
        id: "B1",
        title: "Task 1: Repair the Conveyor Belt",
        instruction: "Drag the missing metal number block onto the moving conveyor belt (or tap to place)!",
        mode: "drag",
        rows: [
          { seq: [1, 2, 3, null, 5], answers: [4], choices: [2, 4, 6] },
          { seq: [3, 4, null, 6, 7], answers: [5], choices: [4, 5, 8] },
          { seq: [5, null, 7, 8, 9], answers: [6], choices: [4, 6, 7] }
        ]
      },
      {
        id: "B2",
        title: "Task 2: Fix the Double Missing Blocks",
        instruction: "Fill BOTH empty robot slots in the correct left-to-right order! Drag or tap blocks into the slots.",
        mode: "drag-ordered",
        rows: [
          { seq: [1, null, 3, null, 5], answers: [2, 4], choices: [2, 3, 4, 6] },
          { seq: [2, 3, null, 5, null], answers: [4, 6], choices: [1, 4, 6, 7] },
          { seq: [4, null, 6, null, 8], answers: [5, 7], choices: [3, 5, 7, 9] }
        ]
      },
      {
        id: "B3",
        title: "Task 3: Robot Number Challenge",
        instruction: "Look closely at where the gap is hiding—beginning or middle—and insert the right number block!",
        mode: "drag",
        rows: [
          { seq: [2, 3, 4, null, 6], answers: [5], choices: [3, 5, 7] },
          { seq: [null, 4, 5, 6, 7], answers: [3], choices: [2, 3, 8] },
          { seq: [5, 6, null, 8, 9], answers: [7], choices: [4, 7, 10] }
        ]
      }
    ]
  },
  {
    id: 'C',
    num: 3,
    title: "Station C: Space Number Rescue",
    shortTitle: "Space Number Rescue",
    subtitle: "Star Pathway · Challenge",
    difficulty: "Challenge",
    icon: "🚀",
    themeBg: "from-[#060926]/95 via-[#0c1b4d]/95 to-[#05081a]/95",
    borderColor: "border-amber-400/50",
    accentColor: "text-amber-300",
    audioKey: "sim_3",
    tasks: [
      {
        id: "C1",
        title: "Task 1: Complete the Planet Path",
        instruction: "Drag the missing numbered planet stone onto the glowing space pathway (or tap to place)!",
        mode: "drag",
        rows: [
          { seq: [1, null, 3, 4, 5], answers: [2], choices: [2, 3, 6] },
          { seq: [2, 3, 4, null, 6], answers: [5], choices: [3, 5, 7] },
          { seq: [3, 4, null, 6, 7], answers: [5], choices: [4, 5, 8] }
        ]
      },
      {
        id: "C2",
        title: "Task 2: Two Missing Planets",
        instruction: "Complete all missing planet stones along the star path to guide the spaceship!",
        mode: "drag-ordered",
        rows: [
          { seq: [1, null, 3, null, 5], answers: [2, 4], choices: [2, 4, 6, 7] },
          { seq: [2, 3, null, 5, 6], answers: [4], choices: [1, 4, 7, 8] },
          { seq: [null, 4, 5, null, 7], answers: [3, 6], choices: [2, 3, 6, 8] }
        ]
      },
      {
        id: "C3",
        title: "Task 3: Master Number Rescuer",
        instruction: "Observe the numbers, place cards in the empty spaces, and click Check Order to launch the spaceship!",
        mode: "master-verify",
        rows: [
          { seq: [1, null, 3, 4, null, 6], answers: [2, 5], choices: [2, 5, 7, 8] },
          { seq: [2, 3, null, 5, 6, null], answers: [4, 7], choices: [1, 4, 7, 9] },
          { seq: [null, 4, 5, null, 7, 8], answers: [3, 6], choices: [2, 3, 6, 9] }
        ]
      }
    ]
  }
];

function buildNeighborHint(seq, gapIndex) {
  const before = gapIndex > 0 ? seq[gapIndex - 1] : null;
  const after = gapIndex < seq.length - 1 ? seq[gapIndex + 1] : null;
  if (before != null && after != null) {
    return `Hint: Look between ${before} and ${after}. Which number comes right after ${before} and right before ${after}?`;
  }
  if (before != null) {
    return `Hint: Count 1 step forward after ${before}!`;
  }
  if (after != null) {
    return `Hint: Count 1 step backward right before ${after}!`;
  }
  return "Hint: Count carefully in order (+1 each step)!";
}

export function SimulatePhase({ muted, onNext }) {
  const [stationIdx, setStationIdx] = useState(0); // 0 = A, 1 = B, 2 = C
  const [taskIdx, setTaskIdx] = useState(0);       // 0..2
  const [rowIdx, setRowIdx] = useState(0);         // 0..2 inside each task

  // Track completed task IDs (e.g. { A1: true, ... }) and completed rows per task
  const [completedTasks, setCompletedTasks] = useState({});
  const [completedRows, setCompletedRows] = useState({}); // { "A1-0": true, ... }

  // Interactive slot state for current row: array matching gap positions
  const [slotValues, setSlotValues] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);
  const [draggedCard, setDraggedCard] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [spaceshipLaunched, setSpaceshipLaunched] = useState(false);

  const station = STATIONS[stationIdx];
  const task = station.tasks[taskIdx];
  const row = task.rows[rowIdx];

  // Collect indices of empty spaces (`null`) in the active row
  const gapIndices = row.seq
    .map((v, idx) => (v === null ? idx : -1))
    .filter(idx => idx !== -1);

  const stationAComplete = STATIONS[0].tasks.every(t => completedTasks[t.id]);
  const stationBComplete = STATIONS[1].tasks.every(t => completedTasks[t.id]);
  const stationCComplete = STATIONS[2].tasks.every(t => completedTasks[t.id]);
  const totalCompletedCount = Object.keys(completedTasks).filter(k => completedTasks[k]).length;

  const isStationUnlocked = (idx) => {
    if (idx === 0) return true;
    if (idx === 1) return stationAComplete;
    if (idx === 2) return stationBComplete;
    return false;
  };

  // Narrate station intro when switching stations
  useEffect(() => {
    const key = station.audioKey;
    if (AUDIO_MAP[key]) narrate(AUDIO_MAP[key], !muted);
    return () => stopNarration();
  }, [stationIdx, muted]);

  // Reset row interaction state when task/row changes
  useEffect(() => {
    const isAlreadySolved = Boolean(completedRows[`${task.id}-${rowIdx}`]);
    setSlotValues(isAlreadySolved ? [...row.answers] : Array(gapIndices.length).fill(null));
    setSelectedCard(null);
    setDraggedCard(null);
    setFeedback(isAlreadySolved ? { success: true, text: "Great job! This sequence is already completed!" } : null);
    if (!(stationIdx === 2 && taskIdx === 2 && completedTasks["C3"])) {
      setSpaceshipLaunched(false);
    }
  }, [stationIdx, taskIdx, rowIdx]);

  const markRowSolved = () => {
    const rowKey = `${task.id}-${rowIdx}`;
    const updatedRows = { ...completedRows, [rowKey]: true };
    setCompletedRows(updatedRows);

    const allRowsInTaskDone = task.rows.every((_, rI) => updatedRows[`${task.id}-${rI}`]);
    if (allRowsInTaskDone) {
      const updatedTasks = { ...completedTasks, [task.id]: true };
      setCompletedTasks(updatedTasks);

      // Station / Master Celebrations
      if (station.id === 'C' && task.id === 'C3') {
        setSpaceshipLaunched(true);
        try {
          confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
        } catch {}
        cheer("Spaceship launched! You saved the Candy Kingdom!");
      } else if (station.tasks.every(t => updatedTasks[t.id])) {
        try {
          confetti({ particleCount: 80, spread: 65, origin: { y: 0.65 } });
        } catch {}
        if (station.id === 'A') cheer("Sweet victory! Robot Number Factory is now unlocked!");
        else if (station.id === 'B') cheer("Awesome engineering! Space Number Rescue is now unlocked!");
        else cheer("Amazing! You completed the station!");
      } else {
        cheer("Task complete! You earned a star!");
      }
    } else {
      cheer("Awesome! Correct missing number!");
    }
  };

  // Handle placing a value into a specific gap slot (0 or 1)
  const handlePlaceInSlot = (slotPosition, val) => {
    if (completedRows[`${task.id}-${rowIdx}`]) return;

    // Master Verify mode lets students place any cards first, then click Check Sequence Order!
    if (task.mode === 'master-verify') {
      const next = [...slotValues];
      next[slotPosition] = val;
      setSlotValues(next);
      setSelectedCard(null);
      setFeedback(null);
      return;
    }

    // For drag-ordered (Station B Task 2): enforce filling left-to-right if earlier slot is empty
    if (task.mode === 'drag-ordered' && slotPosition > 0 && slotValues[slotPosition - 1] == null) {
      setFeedback({
        success: false,
        text: "Fill the first missing block on the left before the second block!"
      });
      instruct("Try again! Look closely at the numbers.");
      return;
    }

    const expectedVal = row.answers[slotPosition];
    if (val === expectedVal) {
      const next = [...slotValues];
      next[slotPosition] = val;
      setSlotValues(next);
      setSelectedCard(null);

      const allFilled = next.every((v, i) => v === row.answers[i]);
      if (allFilled) {
        setFeedback({
          success: true,
          text: `🎉 Awesome! Complete sequence: ${buildCompletedSeq(row.seq, next).join(', ')}`
        });
        markRowSolved();
      } else {
        setFeedback({
          success: true,
          text: `Nice! ${val} fits! Now find the next missing number!`
        });
      }
    } else {
      const hintText = buildNeighborHint(row.seq, gapIndices[slotPosition]);
      setFeedback({
        success: false,
        text: `Not ${val}! ${hintText}`
      });
      instruct("Try again! Look closely at the numbers.");
    }
  };

  // Mobile/click shortcut: clicking a choice card places it in the next empty slot (or selects it)
  const handleChoiceClick = (val) => {
    if (completedRows[`${task.id}-${rowIdx}`]) return;

    const firstEmptySlot = slotValues.findIndex(v => v === null);
    if (task.mode === 'select' || task.mode === 'drag' || task.mode === 'drag-ordered') {
      if (firstEmptySlot !== -1) {
        handlePlaceInSlot(firstEmptySlot, val);
      }
      return;
    }

    // For master-verify: if user clicks a card, either fill first empty slot or toggle selectedCard
    if (firstEmptySlot !== -1) {
      handlePlaceInSlot(firstEmptySlot, val);
    } else {
      setSelectedCard(val);
    }
  };

  const handleMasterVerify = () => {
    if (slotValues.some(v => v === null)) {
      setFeedback({
        success: false,
        text: "Place a number card in every empty space first, then check!"
      });
      return;
    }
    const isCorrect = slotValues.every((v, i) => v === row.answers[i]);
    if (isCorrect) {
      setFeedback({
        success: true,
        text: `🚀 Sequence verified! ${buildCompletedSeq(row.seq, slotValues).join(' → ')} is in perfect order!`
      });
      markRowSolved();
    } else {
      const wrongIdx = slotValues.findIndex((v, i) => v !== row.answers[i]);
      const hintText = buildNeighborHint(row.seq, gapIndices[wrongIdx]);
      setFeedback({
        success: false,
        text: `Check the order again! ${hintText}`
      });
      instruct("Try again! Look closely at the numbers.");
    }
  };

  const handleRetryRow = () => {
    setSlotValues(Array(gapIndices.length).fill(null));
    setSelectedCard(null);
    setFeedback(null);
  };

  const buildCompletedSeq = (seq, fills) => {
    let fIdx = 0;
    return seq.map(v => (v === null ? fills[fIdx++] : v));
  };

  const canAdvanceNext =
    rowIdx < task.rows.length - 1 ||
    taskIdx < station.tasks.length - 1 ||
    (stationIdx < STATIONS.length - 1 && isStationUnlocked(stationIdx + 1)) ||
    stationCComplete;

  const goNextStep = () => {
    if (!canAdvanceNext) return;
    if (rowIdx < task.rows.length - 1) {
      setRowIdx(r => r + 1);
    } else if (taskIdx < station.tasks.length - 1) {
      setTaskIdx(t => t + 1);
      setRowIdx(0);
    } else if (stationIdx < STATIONS.length - 1 && isStationUnlocked(stationIdx + 1)) {
      setStationIdx(s => s + 1);
      setTaskIdx(0);
      setRowIdx(0);
    } else if (stationCComplete) {
      onNext();
    }
  };

  const goPrevStep = () => {
    if (rowIdx > 0) {
      setRowIdx(r => r - 1);
    } else if (taskIdx > 0) {
      setTaskIdx(t => t - 1);
      setRowIdx(2);
    } else if (stationIdx > 0) {
      setStationIdx(s => s - 1);
      setTaskIdx(2);
      setRowIdx(2);
    }
  };

  const isRowSolved = Boolean(completedRows[`${task.id}-${rowIdx}`]);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2.5 sm:p-4 relative overflow-hidden select-none z-10">
      <BgSymbols />

      {/* Main Simulation Stations Glass Card Container */}
      <div className="w-full max-w-6xl max-h-[94vh] bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-3.5 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-y-auto md:overflow-hidden">
        {/* Top Bar: Cyan Accent + Game Header + Stars/Progress */}
        <div className="w-full flex flex-col items-center shrink-0 mb-2.5">
          <div className="w-24 h-1.5 bg-cyan-400 rounded-full mb-2 shadow-[0_0_18px_rgba(56,189,248,0.85)]" />
          <div className="w-full flex items-center justify-between gap-2 flex-wrap">
            <h2 className="font-display font-900 text-xl sm:text-3xl text-white flex items-center gap-2.5">
              <span className="text-2xl sm:text-3xl">🍭</span>
              <span>Save the Candy Kingdom</span>
            </h2>

            {/* Overall Task & Star Progress Pill */}
            <div className="flex items-center gap-2.5">
              <div className="bg-[#12072b] border border-amber-400/40 rounded-full px-4 py-1 flex items-center gap-2 text-xs sm:text-sm font-display font-900">
                <span className="text-amber-400">⭐</span>
                <span className="text-white">{totalCompletedCount} / 9 Tasks</span>
              </div>
              <div className="w-24 sm:w-32 h-2.5 bg-white/10 rounded-full overflow-hidden border border-white/15">
                <div
                  className="h-full bg-gradient-to-r from-pink-400 via-cyan-400 to-amber-400 transition-all duration-300"
                  style={{ width: `${(totalCompletedCount / 9) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Grid matching Intellia360 Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-5 w-full items-stretch flex-1 min-h-0 md:overflow-hidden">
          {/* LEFT COLUMN: 3 Station Tabs + Task Selector + Practice CTA */}
          <div className="md:col-span-4 flex flex-col justify-between gap-2.5 shrink-0">
            <div className="flex flex-col gap-2.5">
              {STATIONS.map((st, idx) => {
                const unlocked = isStationUnlocked(idx);
                const doneCount = st.tasks.filter(t => completedTasks[t.id]).length;
                const allDone = doneCount === 3;
                const isActive = stationIdx === idx;

                return (
                  <button
                    key={st.id}
                    disabled={!unlocked}
                    onClick={() => {
                      if (!unlocked) return;
                      setStationIdx(idx);
                      setTaskIdx(0);
                      setRowIdx(0);
                    }}
                    className={`p-3 sm:p-3.5 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 ${
                      !unlocked
                        ? 'border-white/10 bg-[#100724]/50 text-slate-400 opacity-55 cursor-not-allowed'
                        : isActive
                        ? 'border-cyan-400 bg-[#1e2852] text-white shadow-[0_0_20px_rgba(56,189,248,0.38)] scale-[1.01] cursor-pointer'
                        : 'border-purple-500/30 bg-[#13082b]/85 text-slate-200 hover:border-cyan-400/50 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-xl sm:text-2xl shrink-0 ${
                        allDone
                          ? 'bg-emerald-500/30 text-emerald-300'
                          : isActive
                          ? 'bg-cyan-500/30 text-cyan-200'
                          : 'bg-white/10'
                      }`}>
                        {st.icon}
                      </div>
                      <div>
                        <p className="font-display font-900 text-sm sm:text-base leading-tight">
                          Station {st.id}: {st.shortTitle}
                        </p>
                        <p className="text-[11px] sm:text-xs font-extrabold text-slate-300 mt-0.5">
                          {st.subtitle} · {doneCount}/3 ★
                        </p>
                      </div>
                    </div>
                    <span className="text-base shrink-0">
                      {!unlocked ? '🔒' : allDone ? '✅' : '🔓'}
                    </span>
                  </button>
                );
              })}

              {/* 3 Task Pills inside Active Station */}
              <div className="bg-[#12072c]/90 border border-white/15 rounded-2xl p-2.5 flex flex-col gap-1.5">
                <span className="text-[11px] font-black text-slate-300 uppercase tracking-wider px-1">
                  Station {station.id} Tasks
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {station.tasks.map((t, tI) => {
                    const tDone = Boolean(completedTasks[t.id]);
                    const tActive = taskIdx === tI;
                    return (
                      <button
                        key={t.id}
                        onClick={() => {
                          setTaskIdx(tI);
                          setRowIdx(0);
                        }}
                        className={`py-2 px-2 rounded-xl font-display font-900 text-xs flex items-center justify-center gap-1 transition cursor-pointer border ${
                          tActive
                            ? 'bg-amber-400 text-slate-950 border-white shadow'
                            : tDone
                            ? 'bg-emerald-500/25 text-emerald-200 border-emerald-400/50'
                            : 'bg-white/10 text-slate-200 border-white/10 hover:bg-white/20'
                        }`}
                      >
                        <span>{tDone ? '★' : '•'}</span>
                        <span>Task {tI + 1}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Left CTA Button */}
            <button
              onClick={onNext}
              className={`btn-gold font-display font-900 text-sm sm:text-base py-3.5 px-5 shadow-[0_0_22px_rgba(250,204,21,0.55)] hover:scale-105 transition w-full flex items-center justify-center gap-2 cursor-pointer shrink-0 ${
                stationCComplete ? 'animate-bounce' : ''
              }`}
            >
              <span>Go to Practice Phase!</span>
              <span>→</span>
            </button>
          </div>

          {/* RIGHT COLUMN: UNIQUE STATION ENVIRONMENT & GAMEPLAY */}
          <div className={`md:col-span-8 bg-gradient-to-br ${station.themeBg} border-2 ${station.borderColor} rounded-3xl p-3.5 sm:p-5 flex flex-col justify-between shadow-inner flex-1 min-h-[340px] md:min-h-0 md:overflow-hidden relative`}>
            {/* Unique Background Decorative Storybook Elements per Station */}
            {station.id === 'A' && (
              <div className="pointer-events-none absolute top-2 right-4 text-3xl sm:text-4xl opacity-25 flex gap-2">
                <span>🍬</span><span>🧁</span><span>🍩</span>
              </div>
            )}
            {station.id === 'B' && (
              <svg className="pointer-events-none absolute top-2 right-3 w-20 h-20 opacity-20" viewBox="0 0 100 100">
                <circle cx="38" cy="38" r="20" fill="none" stroke="#38bdf8" strokeWidth="8" strokeDasharray="8 5" className="animate-gear-cw" />
                <circle cx="72" cy="64" r="14" fill="none" stroke="#facc15" strokeWidth="6" strokeDasharray="6 4" className="animate-gear-ccw" />
              </svg>
            )}
            {station.id === 'C' && (
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <span className="absolute top-4 right-10 text-lg animate-twinkle">✨</span>
                <span className="absolute top-12 right-28 text-sm animate-twinkle">⭐</span>
                <span className="absolute bottom-20 left-8 text-sm animate-twinkle">🪐</span>
              </div>
            )}

            {/* Header Row */}
            <div className="flex items-center justify-between border-b border-white/15 pb-2.5 mb-2 shrink-0 relative z-10">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl sm:text-3xl">{station.icon}</span>
                <div>
                  <h3 className={`font-display font-900 text-lg sm:text-2xl leading-tight ${station.accentColor}`}>
                    {task.title}
                  </h3>
                  <span className="text-[11px] sm:text-xs font-extrabold text-slate-300">
                    {station.title} · Puzzle {rowIdx + 1} of 3
                  </span>
                </div>
              </div>

              {/* 3 Puzzle Dots for Current Task */}
              <div className="flex items-center gap-1.5 bg-black/30 px-3 py-1.5 rounded-full border border-white/15">
                {task.rows.map((_, rI) => {
                  const rDone = Boolean(completedRows[`${task.id}-${rI}`]);
                  const rCur = rI === rowIdx;
                  return (
                    <button
                      key={rI}
                      onClick={() => setRowIdx(rI)}
                      className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center cursor-pointer transition ${
                        rDone
                          ? 'bg-emerald-500 text-white'
                          : rCur
                          ? 'bg-amber-400 text-slate-950 scale-110'
                          : 'bg-white/15 text-slate-300'
                      }`}
                    >
                      {rDone ? '✓' : rI + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Instruction Text */}
            <p className="text-slate-100 text-sm sm:text-base font-extrabold mb-2.5 shrink-0 relative z-10">
              {task.instruction}
            </p>

            {/* ============================================================
                INTERACTIVE VISUAL STAGE (DISTINCT PER STATION!)
                ============================================================ */}
            <div className="flex-1 min-h-0 flex flex-col items-center justify-between bg-black/25 border border-white/15 rounded-2xl p-3 sm:p-4 relative z-10 overflow-y-auto">
              {/* STATION C: Animated Spaceship Banner above Planet Path */}
              {station.id === 'C' && (
                <div className="w-full flex items-center justify-between px-3 py-1.5 mb-1 bg-[#0b153b]/80 rounded-xl border border-cyan-400/25 shrink-0">
                  <div className={`flex items-center gap-2 ${spaceshipLaunched ? 'animate-space-launch' : ''}`}>
                    <span className="text-2xl sm:text-3xl">🚀</span>
                    <span className="text-xs font-extrabold text-cyan-200">
                      {spaceshipLaunched ? "Zooming to the Final Planet!" : "Complete the stones for launch!"}
                    </span>
                  </div>
                  <span className="text-2xl sm:text-3xl">🪐</span>
                </div>
              )}

              {/* NUMBER SEQUENCE ROW (Candy / Conveyor Belt / Planet Path) */}
              <div
                className={`w-full flex items-center justify-center gap-2 sm:gap-3 flex-wrap py-3 px-2 rounded-2xl my-auto ${
                  station.id === 'B'
                    ? 'conveyor-track border-y-4 border-slate-500/70 bg-slate-900/75 shadow-inner'
                    : station.id === 'A'
                    ? 'bg-pink-950/45 border-2 border-pink-300/25'
                    : 'bg-indigo-950/45 border-2 border-amber-300/25'
                }`}
              >
                {row.seq.map((val, idx) => {
                  const isGap = val === null;
                  const gapPos = isGap ? gapIndices.indexOf(idx) : -1;
                  const filledVal = isGap ? slotValues[gapPos] : val;
                  const isFilled = isGap && filledVal !== null;

                  // Distinct Token Shape per Station:
                  // Station A: Glossy round Candy / Gift Box (for Task A2)
                  // Station B: Square metallic Robot Block
                  // Station C: Glowing circular Planet Stone
                  const tokenShape =
                    station.id === 'A'
                      ? task.id === 'A2'
                        ? 'rounded-2xl border-dashed'
                        : 'rounded-full'
                      : station.id === 'B'
                      ? 'rounded-lg'
                      : 'rounded-full';

                  return (
                    <React.Fragment key={idx}>
                      <div
                        onDragOver={(e) => {
                          if (isGap && !isRowSolved) e.preventDefault();
                        }}
                        onDrop={(e) => {
                          if (!isGap || isRowSolved) return;
                          e.preventDefault();
                          const dropped = Number(e.dataTransfer.getData('text/plain') || draggedCard);
                          if (!Number.isNaN(dropped)) handlePlaceInSlot(gapPos, dropped);
                        }}
                        onClick={() => {
                          if (!isGap || isRowSolved) return;
                          if (selectedCard != null) {
                            handlePlaceInSlot(gapPos, selectedCard);
                          } else if (task.mode === 'master-verify' && isFilled) {
                            // Allow clearing a slot in Master mode before checking
                            const next = [...slotValues];
                            next[gapPos] = null;
                            setSlotValues(next);
                          }
                        }}
                        className={`w-12 h-12 sm:w-16 sm:h-16 ${tokenShape} flex items-center justify-center font-display font-900 text-xl sm:text-3xl border-2 transition-all relative ${
                          isGap
                            ? isFilled
                              ? 'bg-emerald-500 border-emerald-200 text-white shadow-[0_0_20px_rgba(52,211,153,0.7)] animate-candy-pop cursor-pointer'
                              : selectedCard != null
                              ? 'bg-amber-400/25 border-amber-300 border-dashed text-amber-200 shadow-[0_0_20px_rgba(250,204,21,0.7)] scale-105 cursor-pointer'
                              : 'bg-black/40 border-amber-400 border-dashed text-amber-300 animate-pulse cursor-pointer'
                            : station.id === 'A'
                            ? 'bg-gradient-to-b from-pink-500 to-rose-600 border-pink-200 text-white shadow-lg'
                            : station.id === 'B'
                            ? 'bg-gradient-to-b from-slate-600 to-slate-800 border-cyan-400/60 text-cyan-100 shadow-lg'
                            : 'bg-gradient-to-b from-indigo-600 to-purple-800 border-amber-300/60 text-white shadow-lg'
                        }`}
                      >
                        {isFilled ? filledVal : isGap ? '?' : val}
                      </div>

                      {idx < row.seq.length - 1 && (
                        <span className="text-amber-300 font-black text-base sm:text-xl">
                          {station.id === 'A' ? '→' : station.id === 'B' ? '▸' : '✦'}
                        </span>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* DRAGGABLE / TAPPABLE NUMBER CARDS */}
              <div className="w-full flex flex-col items-center gap-2 mt-2 shrink-0">
                <span className="text-xs font-extrabold text-slate-200">
                  {task.mode === 'select'
                    ? 'Tap the missing number candy:'
                    : 'Drag a card into the ? space (or tap on mobile):'}
                </span>

                <div className="flex items-center justify-center gap-3 sm:gap-4 flex-wrap">
                  {row.choices.map((choice) => {
                    const isUsed = slotValues.includes(choice);
                    const isSelected = selectedCard === choice;

                    const cardStyle =
                      station.id === 'A'
                        ? 'rounded-full bg-gradient-to-b from-amber-300 to-orange-400 text-slate-950 border-white'
                        : station.id === 'B'
                        ? 'rounded-xl bg-gradient-to-b from-cyan-400 to-sky-600 text-slate-950 border-cyan-100'
                        : 'rounded-2xl bg-gradient-to-b from-yellow-300 to-amber-500 text-slate-950 border-white';

                    return (
                      <button
                        key={choice}
                        draggable={!isRowSolved && !(task.mode === 'master-verify' && isUsed)}
                        onDragStart={(e) => {
                          setDraggedCard(choice);
                          e.dataTransfer.setData('text/plain', String(choice));
                        }}
                        onClick={() => handleChoiceClick(choice)}
                        disabled={isRowSolved || (task.mode === 'master-verify' && isUsed)}
                        className={`w-12 h-12 sm:w-16 sm:h-16 ${cardStyle} border-2 font-display font-900 text-xl sm:text-3xl shadow-lg flex items-center justify-center transition-all cursor-grab active:cursor-grabbing hover:scale-110 disabled:opacity-45 disabled:cursor-not-allowed ${
                          isSelected ? 'ring-4 ring-white scale-110' : ''
                        }`}
                      >
                        {choice}
                      </button>
                    );
                  })}

                  {/* Master Verify & Retry Buttons */}
                  {task.mode === 'master-verify' && !isRowSolved && (
                    <button
                      onClick={handleMasterVerify}
                      className="btn-gold text-xs sm:text-sm py-3 px-5 shadow-lg hover:scale-105 cursor-pointer"
                    >
                      🚀 Check Order!
                    </button>
                  )}

                  {!isRowSolved && slotValues.some(v => v !== null) && (
                    <button
                      onClick={handleRetryRow}
                      className="bg-white/10 hover:bg-white/20 border border-white/25 text-white font-display font-900 text-xs sm:text-sm px-4 py-2.5 rounded-full cursor-pointer transition"
                    >
                      🔄 Retry
                    </button>
                  )}
                </div>
              </div>

              {/* FEEDBACK / HINT BANNER */}
              {feedback && (
                <div
                  className={`w-full mt-2 p-2.5 sm:p-3 rounded-xl text-xs sm:text-sm font-900 text-center fade-in-up shrink-0 ${
                    feedback.success
                      ? 'bg-emerald-950/90 text-emerald-200 border border-emerald-400/60'
                      : 'bg-rose-950/90 text-rose-200 border border-rose-400/60'
                  }`}
                >
                  {feedback.text}
                </div>
              )}
            </div>

            {/* Bottom Step Navigation */}
            <div className="flex items-center justify-between border-t border-white/15 pt-3 mt-2.5 shrink-0 relative z-10">
              <button
                onClick={goPrevStep}
                disabled={stationIdx === 0 && taskIdx === 0 && rowIdx === 0}
                className="bg-[#1c0d3a]/90 hover:bg-[#2c1859] border-2 border-white/25 text-white font-display font-900 text-xs sm:text-sm px-5 py-2 rounded-full cursor-pointer transition disabled:opacity-30 disabled:cursor-not-allowed shadow-md"
              >
                ← Previous
              </button>

              {stationCComplete ? (
                <span className="text-xs sm:text-sm font-display font-900 text-amber-300 bg-amber-500/20 border border-amber-400/50 px-4 py-1.5 rounded-full animate-pulse">
                  🏆 Candy Kingdom Saved! (9/9 Stars)
                </span>
              ) : !isRowSolved ? (
                <span className="text-[11px] sm:text-xs font-extrabold text-slate-300">
                  Solve all 3 puzzles per task to unlock next station!
                </span>
              ) : null}

              <button
                onClick={goNextStep}
                disabled={!canAdvanceNext}
                className="btn-gold text-xs sm:text-sm font-900 px-5 sm:px-6 py-2 rounded-full flex items-center gap-1.5 shadow-lg hover:scale-105 transition cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed shrink-0"
              >
                <span>
                  {stationIdx === 2 && taskIdx === 2 && rowIdx === 2
                    ? (stationCComplete ? 'Go to Practice' : 'Complete All Tasks')
                    : rowIdx < 2
                    ? 'Next Puzzle'
                    : taskIdx < 2
                    ? 'Next Task'
                    : isStationUnlocked(stationIdx + 1)
                    ? 'Next Station'
                    : 'Finish Task First'}
                </span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
