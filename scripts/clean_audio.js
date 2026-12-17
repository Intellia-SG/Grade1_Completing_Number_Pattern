import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { AUDIO_MAP } from '../src/audioMap.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const audioDir = path.join(rootDir, 'public', 'assets', 'audio');

const validFiles = new Set(
  Object.values(AUDIO_MAP).map(item => path.basename(item.file))
);

if (!fs.existsSync(audioDir)) {
  console.log('No audio directory found.');
  process.exit(0);
}

let removed = 0;
for (const file of fs.readdirSync(audioDir)) {
  if (file.endsWith('.mp3') && !validFiles.has(file)) {
    fs.unlinkSync(path.join(audioDir, file));
    console.log(`Removed orphaned audio: ${file}`);
    removed++;
  }
}

console.log(`Audio cleanup complete. Removed ${removed} orphaned files.`);
