import { test } from 'node:test';
import assert from 'node:assert/strict';
import { currentLevel, playbackFor, QUICK, WINDOW, type Attempt, type Level } from './level.ts';

const docs = (level: Level, n: number, score: number, total = 2): Attempt[] => Array.from({ length: n }, () => ({ level, score, total }));

test('a new learner starts at A2', () => {
  assert.equal(currentLevel([]).level, 'A2');
});

test('80 % over the last five documents moves up one level', () => {
  // 8 of 10 is exactly 80 %, with no three perfect documents in a row
  const mixed = [2, 1, 2, 1, 2].flatMap((n) => docs('A2', 1, n));
  assert.equal(currentLevel(mixed.slice(0, WINDOW - 1)).level, 'A2'); // not enough documents yet
  const up = currentLevel(mixed);
  assert.equal(up.level, 'B1');
  assert.deepEqual(up.recent, []); // B1 starts with a fresh count
  assert.equal(currentLevel([...docs('A2', 2, 2), ...docs('A2', 3, 1)]).level, 'A2');
});

test('three perfect documents in a row move up at once', () => {
  assert.equal(currentLevel(docs('A2', QUICK - 1, 2)).level, 'A2');
  assert.equal(currentLevel(docs('A2', QUICK, 2)).level, 'B1');
  assert.equal(currentLevel(docs('A2', 1, 1).concat(docs('A2', QUICK, 2))).level, 'B1');
  assert.equal(currentLevel([...docs('A2', QUICK, 2), ...docs('B1', QUICK, 2)]).level, 'B2');
  assert.equal(currentLevel([...docs('A2', QUICK, 2), ...docs('B1', QUICK, 2), ...docs('B2', 9, 2)]).level, 'B2');
});

test('only the five most recent documents count', () => {
  const state = currentLevel([...docs('A2', 4, 0), ...[2, 1, 2, 1, 2].flatMap((n) => docs('A2', 1, n))]);
  assert.equal(state.level, 'B1');
});

test('below 50 % moves down, but never below A2', () => {
  assert.equal(currentLevel(docs('A2', 20, 0)).level, 'A2');
  assert.equal(currentLevel([...docs('A2', QUICK, 2), ...docs('B1', 5, 0)]).level, 'A2');
  assert.equal(currentLevel([...docs('A2', QUICK, 2), ...docs('B1', QUICK, 2), ...docs('B2', 5, 0)]).level, 'B1');
});

test('documents of another level are ignored', () => {
  // Old history from when levels were mixed: the B2 failures don't hold back A2.
  const state = currentLevel([...docs('B2', 3, 0), ...docs('A2', 2, 2)]);
  assert.equal(state.level, 'A2');
  assert.equal(state.recent.length, 2);
  assert.equal(state.accuracy, 1);
});

test('help fades as the level goes up', () => {
  assert.equal(playbackFor('A2').maxPlays, Infinity);
  assert.equal(playbackFor('A2').defaultRate, 0.75);
  assert.equal(playbackFor('B1').maxPlays, 2);
  assert.equal(playbackFor('B2').maxPlays, 1);
  assert.equal(playbackFor('B2').slowOption, false);
});
