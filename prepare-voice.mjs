import { mkdirSync, existsSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { sampleTexts } from './dist/lessons.mjs';
import { courseVoiceTexts } from './course-web/course.mjs';
import { voiceCacheDirectory, voiceCatalogFile, voiceId, voicePath } from './voice-cache.mjs';

const script = fileURLToPath(new URL('./synthesize-samples.ps1', import.meta.url));
function synthesize(executable, args, input = '') {
  const result = spawnSync(executable, ['-NoProfile', '-File', script, ...args], {
    input, encoding: 'utf8', windowsHide: true
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(result.stderr || 'Could not prepare voice samples.');
  return result.stdout;
}

function discover(executable) {
  return JSON.parse(synthesize(executable, ['-ListVoices']).replace(/^\uFEFF/, ''));
}
let catalog;
try { catalog = discover(process.env.ENGLIT_VOICE_ENGINE || 'pwsh.exe'); }
catch (error) {
  if (process.env.ENGLIT_VOICE_ENGINE) throw error;
  catalog = discover('powershell.exe');
}
const texts = new Set([...sampleTexts, ...courseVoiceTexts]);
const voices = catalog.voices.map(voice => ({ ...voice, id: voiceId(voice.name) }));
if (!voices.length) throw new Error('No installed Windows voices were found.');
for (const voice of voices) {
  mkdirSync(new URL(voice.id + '/', voiceCacheDirectory), { recursive: true });
  const missing = [...texts].map(text => ({
    text, path: fileURLToPath(voicePath(voice.id, text))
  })).filter(sample => !existsSync(sample.path));
  if (missing.length) synthesize(catalog.engine, ['-VoiceName', voice.name], JSON.stringify(missing));
  console.log(voice.name + ': ' + texts.size + ' samples ready.');
}
const fallback = voices.find(voice => voice.language === 'en-US') || voices[0];
writeFileSync(voiceCatalogFile, JSON.stringify({ voices, defaultId: fallback.id, engine: catalog.engine }));
