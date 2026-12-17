import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Load .env.local
const envPath = path.join(rootDir, '.env.local');
let apiKey = process.env.VITE_ELEVENLABS_API_KEY || '';
let voiceId = process.env.VITE_ELEVENLABS_VOICE_ID || 'Xb7hH8MSUJpSbSDYk0k2';

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf-8');
  for (const line of envContent.split(/\r?\n/)) {
    const mKey = line.match(/^VITE_ELEVENLABS_API_KEY=(.+)$/);
    if (mKey) apiKey = mKey[1].trim();
    const mVoice = line.match(/^VITE_ELEVENLABS_VOICE_ID=(.+)$/);
    if (mVoice) voiceId = mVoice[1].trim();
  }
}

const MODEL_ID = 'eleven_multilingual_v2';

const VOICE_SETTINGS_BY_STYLE = {
  celebration:   { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question:      { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis:      { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking:      { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement:     { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction:   { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true }
};

// Paragraphs & Questions ONLY — never titles/headings
const phrases = [
  { key: "wonder_1", text: "Choo-Choo! Welcome to Number Land! Our number train has lost one of its carriages. Can you help us find the missing number?", style: "encouragement" },
  { key: "wonder_q", text: "Which number is hiding between 2 and 4?", style: "question" },
  { key: "story_1", text: "Look around! Stripes on a zebra, claps in a song, and numbers on doors all follow patterns. A number pattern is a list of numbers that follows a secret rule!", style: "statement" },
  { key: "story_2", text: "When numbers go up by 1 each time, we are counting on! Look at 4, 5, 6, 7. Each hop adds 1 more. So after 7 comes 8!", style: "emphasis" },
  { key: "story_3", text: "Patterns can also go down! Just like a rocket countdown: 10, 9, 8, 7. Each step takes away 1. What comes after 7? That's right, 6!", style: "statement" },
  { key: "story_4", text: "Sometimes numbers jump by 2! Think of pairs of shoes: 2, 4, 6, 8. We skip one number in between and add 2 every single hop!", style: "celebration" },
  { key: "story_5", text: "Count the fingers on each hand: 5, 10, 15, 20! Every time we add another hand, the number grows by 5. Next comes 25!", style: "emphasis" },
  { key: "story_6", text: "Need to count tall towers of blocks fast? Jump by tens! 10, 20, 30, 40, 50. The tens digit goes up by 1 while the ones digit stays 0!", style: "emphasis" },
  { key: "story_7", text: "What if a number is missing in the middle, like 12, 14, ?, 18? Check two neighbors side by side: 12 to 14 is plus 2! So 14 plus 2 equals 16!", style: "encouragement" },
  { key: "story_8", text: "Awesome job! You learned how to count on, count back, skip count, and find missing numbers. Now enter the lab to hop lily pads, build number necklaces, and solve pattern mysteries!", style: "celebration" },
  { key: "sim_1", text: "Welcome to the Candy Kingdom! Look at the numbers before and after each gap to find the missing candy!", style: "encouragement" },
  { key: "sim_2", text: "Welcome to the Robot Number Factory! Drag the missing number blocks onto the conveyor belt to repair each sequence!", style: "statement" },
  { key: "sim_3", text: "Space Number Rescue! Complete the missing planet stones to guide the spaceship to the final planet!", style: "question" },
  { key: "reflect_1", text: "Great work completing the module! What did you learn about number patterns? Explain it to Robo with an example!", style: "thinking" },
  { key: "fb_correct", text: "Correct! Awesome pattern skills!", style: "celebration" },
  { key: "fb_incorrect", text: "Not quite!", style: "encouragement" },
  { key: "fb_hop_done", text: "Awesome! You completed the whole pattern!", style: "celebration" },
  { key: "fb_reveal", text: "Pattern revealed! Every jump uses the exact same rule!", style: "celebration" },
  { key: "fb_build_done", text: "Woohoo! You built the complete pattern!", style: "celebration" },
  { key: "fb_train_done", text: "Awesome! That train car fits right in!", style: "celebration" },
  { key: "fb_solve_done", text: "Brilliant! You solved the pattern yourself!", style: "celebration" },
  { key: "fb_reflect_done", text: "Outstanding reflection! Lesson complete!", style: "celebration" },
  { key: "fb_try_rule", text: "Look closely at the jump between the first two numbers!", style: "encouragement" },
  { key: "fb_try_tile", text: "Try another cargo tile!", style: "encouragement" },
  { key: "fb_try_detective", text: "Not quite! Check the pattern rule and try again!", style: "encouragement" },
  { key: "fb_task_done", text: "Task complete! You earned a star!", style: "celebration" },
  { key: "fb_awesome_missing", text: "Awesome! Correct missing number!", style: "celebration" },
  { key: "fb_candy_done", text: "Sweet victory! Robot Number Factory is now unlocked!", style: "celebration" },
  { key: "fb_robot_done", text: "Awesome engineering! Space Number Rescue is now unlocked!", style: "celebration" },
  { key: "fb_space_done", text: "Spaceship launched! You saved the Candy Kingdom!", style: "celebration" },
  { key: "fb_try_again_nums", text: "Try again! Look closely at the numbers.", style: "encouragement" }
];

const audioDir = path.join(rootDir, 'public', 'assets', 'audio');
fs.mkdirSync(audioDir, { recursive: true });

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

async function generate() {
  const mapEntries = {};
  let generatedCount = 0;

  for (const item of phrases) {
    const fileName = `${item.key}.mp3`;
    const filePath = path.join(audioDir, fileName);
    const publicPath = `/assets/audio/${fileName}`;

    mapEntries[item.key] = {
      text: item.text,
      style: item.style,
      file: publicPath
    };

    if (fs.existsSync(filePath) && fs.statSync(filePath).size > 1024) {
      console.log(`Cached: ${fileName}`);
      continue;
    }

    const voiceSettings = VOICE_SETTINGS_BY_STYLE[item.style] || VOICE_SETTINGS_BY_STYLE.statement;
    console.log(`Generating ${fileName} [${item.style}]...`);

    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: {
        'Accept': 'audio/mpeg',
        'Content-Type': 'application/json',
        'xi-api-key': apiKey
      },
      body: JSON.stringify({
        text: item.text,
        model_id: MODEL_ID,
        voice_settings: voiceSettings
      })
    });

    if (!res.ok) {
      const errBody = await res.text();
      console.error(`Failed ${fileName}: ${res.status} ${errBody}`);
      continue;
    }

    const buffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(filePath, buffer);
    generatedCount++;
    console.log(`Saved ${fileName} (${buffer.length} bytes)`);

    // 500ms rate limit
    await sleep(500);
  }

  const audioMapCode = `/* =========================================================================\n   AUDIO MAP — Auto-generated by scripts/generate_audio.js\n   ========================================================================= */\nexport const AUDIO_MAP = ${JSON.stringify(mapEntries, null, 2)};\n`;
  fs.writeFileSync(path.join(rootDir, 'src', 'audioMap.js'), audioMapCode, 'utf-8');
  console.log(`Done! Generated ${generatedCount} new audio files and updated src/audioMap.js.`);
}

generate().catch(err => {
  console.error(err);
  process.exit(1);
});
