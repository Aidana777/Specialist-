import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  BoundedBufferCache,
  NARRATION_SCRIPTS,
  SlidingWindowRateLimiter,
  normalizeWavBuffer,
  parseByteRange,
  validateVoiceoverQuery,
} from '../serverUtils.ts';

test('validateVoiceoverQuery validates lang, mode, and chapter bounds', () => {
  assert.deepEqual(validateVoiceoverQuery({}), {
    ok: true,
    lang: 'ru',
    mode: 'chapter',
    chapter: 0,
  });

  assert.deepEqual(
    validateVoiceoverQuery({ lang: 'en', mode: 'reel' }),
    { ok: true, lang: 'en', mode: 'reel', chapter: 0 },
  );

  const invalidLang = validateVoiceoverQuery({ lang: 'fr' });
  assert.equal(invalidLang.ok, false);

  const invalidMode = validateVoiceoverQuery({ mode: 'stream' });
  assert.equal(invalidMode.ok, false);

  const outOfRangeChapter = validateVoiceoverQuery({
    lang: 'ru',
    mode: 'chapter',
    chapter: String(NARRATION_SCRIPTS.ru.length),
  });
  assert.equal(outOfRangeChapter.ok, false);

  const negativeChapter = validateVoiceoverQuery({
    lang: 'en',
    mode: 'chapter',
    chapter: '-1',
  });
  assert.equal(negativeChapter.ok, false);
});

test('parseByteRange handles full, partial, suffix, and invalid ranges', () => {
  assert.deepEqual(parseByteRange(undefined, 1000), { kind: 'full' });
  assert.deepEqual(parseByteRange('bytes=0-499', 1000), {
    kind: 'partial',
    start: 0,
    end: 499,
  });
  assert.deepEqual(parseByteRange('bytes=500-', 1000), {
    kind: 'partial',
    start: 500,
    end: 999,
  });
  assert.deepEqual(parseByteRange('bytes=-100', 1000), {
    kind: 'partial',
    start: 900,
    end: 999,
  });
  assert.deepEqual(parseByteRange('bytes=1200-1300', 1000), {
    kind: 'invalid',
  });
  assert.deepEqual(parseByteRange('items=0-5', 1000), { kind: 'invalid' });
});

test('normalizeWavBuffer strips trailing metadata chunks like c2pa', () => {
  // Construct minimal valid 44-byte RIFF WAV header + 4 bytes PCM + 12 bytes c2pa trailing chunk
  const pcm = Buffer.from([1, 2, 3, 4]);
  const c2paChunk = Buffer.from('c2pa\x04\x00\x00\x00ABCD', 'latin1');
  const wav = Buffer.alloc(44 + pcm.length + c2paChunk.length);

  wav.write('RIFF', 0, 'ascii');
  wav.writeUInt32LE(wav.length - 8, 4);
  wav.write('WAVE', 8, 'ascii');
  wav.write('fmt ', 12, 'ascii');
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(24000, 24);
  wav.writeUInt32LE(48000, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write('data', 36, 'ascii');
  wav.writeUInt32LE(pcm.length, 40);
  pcm.copy(wav, 44);
  c2paChunk.copy(wav, 44 + pcm.length);

  const normalized = normalizeWavBuffer(wav);
  assert.equal(normalized.length, 48);
  assert.equal(normalized.readUInt32LE(4), 40);
  assert.equal(normalized.readUInt32LE(40), 4);
  assert.deepEqual(normalized.subarray(44), pcm);
});

test('SlidingWindowRateLimiter enforces request limit within time window', () => {
  const limiter = new SlidingWindowRateLimiter(2, 10_000);

  assert.equal(limiter.check('1.2.3.4', 1000).allowed, true);
  assert.equal(limiter.check('1.2.3.4', 2000).allowed, true);
  const blocked = limiter.check('1.2.3.4', 3000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSec >= 1);

  // Separate IP still allowed
  assert.equal(limiter.check('5.6.7.8', 3000).allowed, true);

  // Window expires cleanly
  assert.equal(limiter.check('1.2.3.4', 12000).allowed, true);
});

test('BoundedBufferCache evicts oldest entry when max capacity reached', () => {
  const cache = new BoundedBufferCache(2);
  cache.set('a', Buffer.from('1'));
  cache.set('b', Buffer.from('2'));
  assert.equal(cache.size, 2);

  // Access 'a' to promote it, then add 'c' -> 'b' gets evicted
  assert.ok(cache.get('a'));
  cache.set('c', Buffer.from('3'));

  assert.equal(cache.size, 2);
  assert.equal(cache.has('a'), true);
  assert.equal(cache.has('b'), false);
  assert.equal(cache.has('c'), true);
});
