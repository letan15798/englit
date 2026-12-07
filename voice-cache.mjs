import { createHash } from 'node:crypto';

export const voiceCacheDirectory = new URL('./.englit/voice-v2/', import.meta.url);
export const voiceCatalogFile = new URL('catalog.json', voiceCacheDirectory);

export function voiceId(name) {
  return createHash('sha256').update(name).digest('hex').slice(0, 16);
}

export function voiceFilename(text) {
  return createHash('sha256').update(text).digest('hex') + '.wav';
}

export function voicePath(id, text) {
  return new URL(id + '/' + voiceFilename(text), voiceCacheDirectory);
}
