import { test } from 'node:test';
import assert from 'node:assert/strict';
import { answerHistory, articleCheck, clozeReveal, KNOWN, exerciseFor, gradeAnswer, headword, hint, makeCloze, phraseKind, maxHints, phraseWords } from './answer.ts';

const h = (streak: number, missed = false) => ({ streak, missed });

test('new words start as a multiple-choice question, then go from picking to typing', () => {
  assert.equal(exerciseFor(h(0), true), 'choice');
  assert.deepEqual(
    [0, 1, 2, 3, 4, 5, 6, 7].map((s) => exerciseFor(h(s), true)),
    ['choice', 'match', 'clozeChoice', 'dictation', 'meaning', 'cloze', 'listen', 'dictation'],
  );
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6].map((s) => exerciseFor(h(s), false)), ['choice', 'match', 'choice', 'dictation', 'meaning', 'listen', 'dictation']);
});

test('after a wrong answer a word gets four recognition questions before it is typed again', () => {
  assert.deepEqual([0, 1, 2, 3, 4].map((s) => exerciseFor(h(s, true), true)), ['choice', 'listen', 'clozeChoice', 'match', 'dictation']);
  assert.deepEqual([0, 1, 2, 3, 4].map((s) => exerciseFor(h(s, true), false)), ['choice', 'listen', 'choice', 'match', 'dictation']);
});

test('answer history: right answers in a row since the last wrong one', () => {
  const a = (...scores: number[]) => scores.map((score) => ({ score, total: 1 }));
  assert.deepEqual(answerHistory([]), { streak: 0, missed: false });
  assert.deepEqual(answerHistory(a(1, 1)), { streak: 2, missed: false });
  assert.deepEqual(answerHistory(a(1, 0, 1)), { streak: 1, missed: true });
  assert.deepEqual(answerHistory(a(1, 1, 0)), { streak: 0, missed: true });
  // Matched by elimination (a part score): right, but the word stays at the same step.
  assert.deepEqual(answerHistory([...a(0, 1), { score: 1, total: 2 }]), { streak: 1, missed: true });
});

test('phrases are never built from tiles or typed while they are still being recognised', () => {
  for (const phrase of ['long', 'split'] as const) {
    assert.deepEqual([0, 1, 2].map((s) => exerciseFor(h(s), true, phrase)), ['choice', 'match', 'clozeChoice']);
    assert.deepEqual([0, 1, 2, 3].map((s) => exerciseFor(h(s, true), false, phrase)), ['choice', 'listen', 'choice', 'match']);
  }
});

test('answers are accepted with or without the article', () => {
  assert.equal(gradeAnswer('logement', 'un logement'), 'correct');
  assert.equal(gradeAnswer('Un logement ', 'un logement'), 'correct');
  assert.equal(gradeAnswer('citoyenne', 'un citoyen / une citoyenne'), 'correct');
  assert.equal(gradeAnswer('bien que', 'bien que (+ subjonctif)'), 'correct');
  assert.equal(gradeAnswer("s'habituer à", 's’habituer à'), 'correct');
});

test('missing accents are flagged, wrong words are wrong', () => {
  assert.equal(gradeAnswer('diplome', 'un diplôme'), 'accents');
  assert.equal(gradeAnswer('emploi', 'un logement'), 'wrong');
  assert.equal(gradeAnswer('', 'un logement'), 'wrong');
});

test('reflexive pronouns are required in typed answers', () => {
  assert.equal(gradeAnswer('rendre compte', 'se rendre compte (de)'), 'wrong');
  assert.equal(gradeAnswer('habituer à', 's’habituer à'), 'wrong');
  assert.equal(gradeAnswer('se rendre compte', 'se rendre compte (de)'), 'correct');
  assert.equal(gradeAnswer("s'habituer à", 's’habituer à'), 'correct');
  assert.equal(gradeAnswer("s'habituer a", 's’habituer à'), 'accents');
  assert.equal(headword('se rendre compte (de)'), 'se rendre compte');
  assert.equal(headword('s’habituer à'), "s'habituer à");
});

test('clozes skip partial words and keep searching for a whole match', () => {
  assert.equal(makeCloze('un art', 'Les artistes arrivent.'), null);
  assert.equal(makeCloze('une démarche', 'Les démarches prennent du temps.'), null);
  assert.equal(makeCloze('la plupart de', 'La plupart des Canadiens.'), null);
  assert.equal(makeCloze('un art', 'Un artiste aime l’art.')?.sentence, 'Un artiste aime l’____.');
  assert.equal(makeCloze('un art', 'Artiste ou art ?')?.sentence, 'Artiste ou ____ ?');
  assert.equal(makeCloze('', ''), null);
});

test('cloze blanks the word inside its example', () => {
  assert.equal(headword('un logement'), 'logement');
  const c = makeCloze('un logement', 'Trouver un logement à Montréal coûte cher.');
  assert.equal(c?.answer, 'logement');
  assert.match(c!.sentence, /Trouver un _{8} à Montréal/);
  assert.equal(makeCloze('remplir un formulaire', 'Vous devez remplir ce formulaire.'), null);
});

test('hints reveal more letters each time', () => {
  assert.equal(hint('un logement', 1), 'u_ l_______');
  assert.equal(hint('s’habituer à', 2), 's’ha______ à');
  assert.equal(hint('logement', 20), 'logement');
});

test('typing both forms of a word, as shown on the card, is correct', () => {
  assert.equal(gradeAnswer('un citoyen / une citoyenne', 'un citoyen / une citoyenne'), 'correct');
  assert.equal(gradeAnswer('un citoyen/une citoyenne', 'un citoyen / une citoyenne'), 'correct');
});

test('a cloze never asks for an article the sentence already shows', () => {
  const c = makeCloze('les transports en commun', 'Je prends les transports en commun pour aller au travail.')!;
  assert.equal(c.answer, 'transports en commun');
  assert.match(c.sentence, /^Je prends les _+ pour/);
  // Shown after checking: the words from the blank, not "les transports en commun".
  assert.deepEqual(clozeReveal('les transports en commun', c), { word: 'transports en commun', entry: 'les transports en commun' });
  // Typing it with or without the article is fine.
  assert.equal(gradeAnswer('transports en commun', c.answer), 'correct');
  assert.equal(gradeAnswer('les transports en commun', c.answer), 'correct');
  assert.equal(gradeAnswer('Transports en commun', c.answer), 'correct');
});

test('a cloze reveal lists the dictionary form only when it differs', () => {
  const loyer = makeCloze('un loyer', 'Le loyer augmente chaque année en juillet.')!;
  assert.deepEqual(clozeReveal('un loyer', loyer), { word: 'loyer', entry: 'un loyer' });
  const cependant = makeCloze('cependant', 'Le projet est intéressant ; cependant, il manque de financement.')!;
  assert.deepEqual(clozeReveal('cependant', cependant), { word: 'cependant', entry: null });
});

test('a cloze only blanks a whole word, never the middle of one', () => {
  assert.equal(makeCloze('un art', 'Il doit partir, car il aime l’art.')?.sentence, 'Il doit partir, car il aime l’____.');
  assert.equal(makeCloze('un art', 'Il doit partir.'), null);
});

test('the "…" and other punctuation in a phrase do not have to be typed', () => {
  const fr = 'd’une part… d’autre part';
  assert.equal(gradeAnswer("d'une part d'autre part", fr), 'correct');
  assert.equal(gradeAnswer('d’une part d’autre part', fr), 'correct');
  assert.equal(gradeAnswer("d'une part... d'autre part", fr), 'correct');
  assert.equal(gradeAnswer("D'une part, d'autre part.", fr), 'correct');
  assert.equal(gradeAnswer("d'une part…d'autre part", fr), 'correct');
  assert.equal(gradeAnswer("d' une part d' autre part", fr), 'correct');
  assert.equal(gradeAnswer('non seulement mais aussi', 'non seulement… mais aussi'), 'correct');
  assert.equal(gradeAnswer("d'un cote de l'autre", 'd’un côté… de l’autre'), 'accents');
  assert.equal(gradeAnswer("d'une part", fr), 'wrong');
  assert.equal(gradeAnswer('…', fr), 'wrong');
  assert.equal(gradeAnswer("d'une part – d'autre part", fr), 'correct');
  assert.equal(gradeAnswer('d’une part — d’autre part', fr), 'correct');
  assert.equal(gradeAnswer("d'une part - d'autre part", fr), 'correct');
  // Hyphens inside a word and apostrophes still count.
  assert.equal(gradeAnswer('rendez vous', 'un rendez-vous'), 'wrong');
});

test('hints keep the "…" visible and are limited by the longest word', () => {
  assert.equal(hint('d’une part… d’autre part', 1), 'd’u__ p___… d’a____ p___');
  assert.equal(maxHints('d’une part… d’autre part'), 4);
  assert.equal(maxHints('un logement'), 7);
});

test('long phrases are built from tiles instead of typed from their meaning', () => {
  assert.equal(phraseKind('d’une part… d’autre part'), 'split');
  assert.equal(phraseKind('il est indispensable que (+ subj.)'), 'long');
  assert.equal(phraseKind('à cause de'), false);
  assert.equal(phraseKind('le réchauffement climatique'), false);
  assert.equal(phraseKind('un citoyen / une citoyenne'), false);
  assert.deepEqual(phraseWords('d’une part… d’autre part'), ["d'une", 'part', "d'autre", 'part']);
  assert.deepEqual([3, 4, 5, 6].map((s) => exerciseFor(h(s), false, 'long')), ['dictation', 'build', 'listen', 'dictation']);
  // A phrase in two parts is never typed, not even when heard.
  assert.deepEqual([3, 4, 5, 6].map((s) => exerciseFor(h(s), false, 'split')), ['build', 'build', 'listen', 'build']);
  assert.equal(exerciseFor(h(4), true, 'long'), 'build');
  assert.equal(exerciseFor(h(4), false, false), 'meaning');
});

test('« Je connais ce mot » skips the recognition questions: the word is typed next time', () => {
  assert.deepEqual(answerHistory([KNOWN]), { streak: 3, missed: false });
  assert.equal(exerciseFor(answerHistory([KNOWN]), true), 'dictation');
  // Typed right afterwards: on through the typing cycle. Wrong: back to recognition, like any word.
  assert.deepEqual(answerHistory([KNOWN, { score: 1, total: 1 }]), { streak: 4, missed: false });
  assert.deepEqual(answerHistory([KNOWN, { score: 0, total: 1 }]), { streak: 0, missed: true });
});

test('gender: a noun’s article must be typed and of the right gender', () => {
  assert.equal(articleCheck('un logement', 'un logement'), 'ok');
  assert.equal(articleCheck('Un logement', 'un logement'), 'ok');
  assert.equal(articleCheck('logement', 'un logement'), 'missing');
  assert.equal(articleCheck('une logement', 'un logement'), 'wrong');
  assert.equal(articleCheck('le logement', 'un logement'), 'ok');
  assert.equal(articleCheck('une cuisine', 'la cuisine'), 'ok');
  assert.equal(articleCheck('le cuisine', 'la cuisine'), 'wrong');
  assert.equal(articleCheck('un diplome', 'un diplôme'), 'ok');
  // Both forms of a pair: each article goes with its own form.
  assert.equal(articleCheck('une citoyenne', 'un citoyen / une citoyenne'), 'ok');
  assert.equal(articleCheck('un citoyenne', 'un citoyen / une citoyenne'), 'wrong');
  assert.equal(articleCheck('citoyen', 'un citoyen / une citoyenne'), 'missing');
  // An article that doesn't show the gender isn't enough, and « l' » before a consonant is wrong.
  assert.equal(articleCheck('les logement', 'un logement'), 'missing');
  assert.equal(articleCheck('des logements', 'un logement'), 'missing');
  assert.equal(articleCheck("l'emploi", 'un emploi'), 'missing');
  assert.equal(articleCheck("l'logement", 'un logement'), 'wrong');
  // The entry's article hides the gender, or there is none to know.
  assert.equal(articleCheck('électricité', "l'électricité"), 'ok');
  assert.equal(articleCheck('transports en commun', 'les transports en commun'), 'ok');
  assert.equal(articleCheck('remplir un formulaire', 'remplir un formulaire'), 'ok');
  assert.equal(articleCheck('cependant', 'cependant'), 'ok');
  assert.equal(articleCheck('déménager', 'déménager'), 'ok');
});
