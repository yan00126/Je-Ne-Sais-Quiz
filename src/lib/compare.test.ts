import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compare, SENTENCE_PASS, usesWord, wordsOf } from './compare.ts';

test('capitals, punctuation and apostrophe style do not count', () => {
  const c = compare("l'eau est froide", 'L’eau est froide.');
  assert.equal(c.score, 1);
  assert.ok(c.words.every((w) => w.mark === 'ok'));
});

test('a missing accent is shown but still counts as right', () => {
  const c = compare('Il a mange a midi', 'Il a mangé à midi.');
  assert.equal(c.score, 1);
  assert.deepEqual(c.words.map((w) => w.mark), ['ok', 'ok', 'accent', 'accent', 'ok']);
});

test('a skipped word only costs that word', () => {
  const c = compare('Je cherche appartement calme', 'Je cherche un appartement calme.');
  assert.deepEqual(c.words.map((w) => w.mark), ['ok', 'ok', 'missing', 'ok', 'ok']);
  assert.deepEqual(c.extra, []);
  assert.equal(c.score, 0.8);
  assert.ok(c.score >= SENTENCE_PASS);
});

test('a wrong word is shown next to the right one', () => {
  const c = compare('Je cherche une maison calme', 'Je cherche un appartement calme.');
  assert.deepEqual(c.extra, ['une', 'maison']);
  assert.equal(c.words.filter((w) => w.mark === 'missing').length, 2);
  assert.ok(c.score < SENTENCE_PASS);
});

test('empty answers and answers typed twice do not pass', () => {
  assert.equal(compare('', 'Bonjour à tous.').score, 0);
  assert.ok(compare('Bonjour à tous bonjour à tous', 'Bonjour à tous.').score < SENTENCE_PASS);
});

test('elisions are split so the article can be missed on its own', () => {
  assert.deepEqual(wordsOf('L’eau n’est pas là !').length, 6);
});

test('a free sentence must use the word, in any form', () => {
  assert.ok(usesWord('Mes voisins cherchent des logements moins chers', 'un logement'));
  assert.ok(usesWord('L’hôpital recrute cinq personnes', 'recruter'));
  assert.ok(!usesWord('Mes voisins cherchent une maison', 'un logement'));
  assert.ok(usesWord('Je prends les transports en commun', 'les transports en commun'));
});
