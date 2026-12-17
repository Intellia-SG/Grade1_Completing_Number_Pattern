/* =========================================================================
   MATH DATA & PROCEDURAL QUESTION GENERATOR
   Procedurally generates unbounded non-repeating Grade 1 number pattern questions
   ========================================================================= */

export const CHARACTER_NAMES = [
  "Leo", "Emma", "Alex", "Oliver", "Sophia", "Jack", "Maya", "Lucas",
  "Ethan", "Chloe", "Noah", "Liam", "Harper", "Ava", "Mason", "Ella",
  "James", "Mia", "Logan", "Charlotte"
];

export const PRACTICE_WORLDS = [
  { id: 0, name: "Apple Orchard", icon: "🍎", range: "Q1–10", difficulty: 1, theme: "apples", stepSet: [1] },
  { id: 1, name: "Lily Pad Pond", icon: "🐸", range: "Q11–20", difficulty: 1, theme: "lily pads", stepSet: [-1] },
  { id: 2, name: "Toy Train Town", icon: "🚂", range: "Q21–30", difficulty: 2, theme: "train cars", stepSet: [2] },
  { id: 3, name: "High-Five Island", icon: "🖐️", range: "Q31–40", difficulty: 2, theme: "shells", stepSet: [5] },
  { id: 4, name: "Rocket Launchpad", icon: "🚀", range: "Q41–50", difficulty: 2, theme: "stars", stepSet: [10] },
  { id: 5, name: "Balloon Valley", icon: "🎈", range: "Q51–60", difficulty: 3, theme: "balloons", stepSet: [1, -1] },
  { id: 6, name: "Starlight Trail", icon: "🌟", range: "Q61–70", difficulty: 3, theme: "stepping stones", stepSet: [-2, -5] },
  { id: 7, name: "Honeybee Hive", icon: "🐝", range: "Q71–80", difficulty: 3, theme: "honeycombs", stepSet: [1, 2, 5, 10, -1, -2] },
  { id: 8, name: "Number Castle", icon: "🏰", range: "Q81–90", difficulty: 4, theme: "castle tiles", stepSet: [2, 5, 10, -2, -5] },
  { id: 9, name: "Pattern Champion", icon: "🏆", range: "Q91–100", difficulty: 4, theme: "golden medals", stepSet: [1, 2, 5, 10, -1, -2, -5, -10] }
];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatStep(step) {
  return step > 0 ? `+${step}` : `${step}`;
}

function describeRule(step) {
  if (step > 0) return `Add ${step} (${formatStep(step)})`;
  return `Subtract ${Math.abs(step)} (${step})`;
}

/**
 * Generate a procedural Grade 1 number pattern question for a given world
 */
export function makeQuestion(worldIndex = 0) {
  const world = PRACTICE_WORLDS[worldIndex] || PRACTICE_WORLDS[0];
  const name = pick(CHARACTER_NAMES);
  const step = pick(world.stepSet);
  const len = 5;

  // Pick a clean Grade-1 friendly start number so every term stays within 0..100
  let start = 1;
  if (step === 1) {
    start = randInt(1, 35);
  } else if (step === -1) {
    start = randInt(6, 30);
  } else if (step === 2) {
    start = Math.random() < 0.7 ? pick([2, 4, 6, 8, 10, 12, 14, 16, 18, 20]) : pick([1, 3, 5, 7, 9, 11, 13]);
  } else if (step === -2) {
    start = Math.random() < 0.7 ? pick([10, 12, 14, 16, 18, 20, 22, 24, 30]) : pick([11, 13, 15, 17, 19]);
  } else if (step === 5) {
    start = pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50]);
  } else if (step === -5) {
    start = pick([25, 30, 35, 40, 45, 50, 55, 60, 70, 75]);
  } else if (step === 10) {
    start = pick([10, 20, 30, 40, 50]);
  } else if (step === -10) {
    start = pick([50, 60, 70, 80, 90, 100]);
  }

  const fullSeq = Array.from({ length: len }, (_, i) => start + i * step);

  // World 7 (index 7) asks "What is the rule?" frequently; other worlds ask for missing number
  const isRuleQuestion = worldIndex === 7 || (worldIndex === 9 && Math.random() < 0.25);

  if (isRuleQuestion) {
    const prompt = `${name} sees a row of ${world.theme}: ${fullSeq.join(', ')}. What is the secret pattern rule?`;
    const correctLabel = describeRule(step);

    const candidateSteps = [1, -1, 2, -2, 5, -5, 10, -10].filter(s => s !== step);
    const distractors = [];
    while (distractors.length < 3) {
      const s = pick(candidateSteps);
      const label = describeRule(s);
      if (!distractors.includes(label)) distractors.push(label);
    }

    const rawOptions = [correctLabel, ...distractors];
    const shuffledOptions = [...rawOptions];
    for (let i = shuffledOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
    }

    return {
      world,
      name,
      prompt,
      correctIndex: shuffledOptions.indexOf(correctLabel),
      options: shuffledOptions,
      diagramData: {
        sequence: fullSeq,
        missingIdx: -1,
        stepLabel: formatStep(step),
        mode: 'find_rule'
      },
      explanation: `Each number changes by ${formatStep(step)} (${describeRule(step)}).`
    };
  }

  // Choose missing position based on world difficulty
  let missingIdx = 4; // default: last number
  if (world.difficulty === 1) {
    missingIdx = 4;
  } else if (world.difficulty === 2) {
    missingIdx = pick([2, 3, 4]);
  } else {
    missingIdx = pick([0, 1, 2, 3, 4]);
  }

  const answerVal = fullSeq[missingIdx];
  const displaySeq = fullSeq.map((n, idx) => (idx === missingIdx ? '?' : n));

  const positionHint =
    missingIdx === 0
      ? "What starting number belongs in the ? box?"
      : missingIdx === len - 1
      ? "What number comes next in the ? box?"
      : "What missing number belongs in the ? box?";

  const prompt = `${name} is lining up ${world.theme} in a pattern: ${displaySeq.join(', ')}. ${positionHint}`;

  // Realistic Grade 1 distractors
  const wrongVals = [
    answerVal + 1,
    answerVal - 1,
    answerVal + Math.abs(step),
    answerVal - Math.abs(step),
    answerVal + 2,
    answerVal - 2,
    answerVal + 5,
    answerVal + 10
  ];

  const uniqueWrong = [];
  for (const w of wrongVals) {
    if (w !== answerVal && w >= 0 && w <= 120 && !uniqueWrong.includes(w)) {
      uniqueWrong.push(w);
    }
    if (uniqueWrong.length >= 3) break;
  }

  let fallbackOffset = 3;
  while (uniqueWrong.length < 3) {
    const candidate = answerVal + fallbackOffset;
    if (candidate !== answerVal && !uniqueWrong.includes(candidate)) {
      uniqueWrong.push(candidate);
    }
    fallbackOffset++;
  }

  const rawOptions = [
    String(answerVal),
    String(uniqueWrong[0]),
    String(uniqueWrong[1]),
    String(uniqueWrong[2])
  ];

  const shuffledOptions = [...rawOptions];
  for (let i = shuffledOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
  }

  return {
    world,
    name,
    prompt,
    correctIndex: shuffledOptions.indexOf(String(answerVal)),
    options: shuffledOptions,
    diagramData: {
      sequence: displaySeq,
      missingIdx,
      stepLabel: formatStep(step),
      mode: world.difficulty === 1 ? 'rule_shown' : 'sequence'
    },
    explanation: `Rule is ${describeRule(step)}, so the missing number is ${answerVal} (${fullSeq.join(', ')}).`
  };
}
