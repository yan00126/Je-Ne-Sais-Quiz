# Je Ne Sais Quiz

An iPhone app for preparing the **TCF Canada** in about six months, from early B1 toward B2.
Every day it prepares **one guided lesson of 20 to 30 minutes**: open the app, press one button, and it takes you from
the first review to the summary. The app has three tabs: **Aujourd'hui** (the lesson), **Pratique** (single exercises)
and **Progrès**.

A lesson has five stages, each with a reason to be there:

1. **Réviser**: up to 20 words due today, questions missed before and older grammar rules, answered from memory (retrieval practice, spaced over days)
2. **Découvrir**: up to six new words, taken from the documents of the day, and one grammar rule with questions right after it
3. **Comprendre**: an audio document and a text at your level that contain those words, with questions and a one-sentence dictation
4. **S'exprimer**: repeat, answer an examiner, translate, write a sentence of your own; each time you compare with a model
5. **Bilan**: the new words again, typed this time, and everything missed during the lesson

After a right answer on a word, the next question comes by itself (Progrès → Réglages → « Enchaîner les mots » turns this
off; it is always off with a screen reader). Everything else waits for « Continuer ».

Every answer is saved at once, so a lesson can be left and resumed. Mistakes come back later the same day and on other
days. The lesson is built in `src/lib/lesson.ts` (pure, tested) from what `src/lib/lessonStore.ts` reads in the database;
each kind of step is drawn in `src/components/lesson/`, and `src/app/lesson.tsx` runs it.

**Pratique → Vocabulaire** is free review of the words that are due, with no daily goal: new words only come from the
lesson. **Pratique** also covers the four tested skills outside the lesson, including the exam's own tasks: the three writing tasks with
timer and word counter, and the three speaking tasks recorded with the exam time limits.

Vocabulary is reviewed with spaced repetition (FSRS). A word is first recognised (multiple choice, matching, fill-in-the-blank
choice), then typed (dictation, meaning → French, fill in the blank), all graded automatically. A wrong answer sends it back
to recognition questions before it is typed again. Everything is stored on the phone.

## Run it on your iPhone

### From the cloud in Expo Go (free, no computer needed)

The app is published to Expo's servers with EAS Update and opened in **Expo Go**. Free Expo account, no Apple
Developer account. `runtimeVersion` uses the `sdkVersion` policy (`exposdk:58.0.0`), which is what Expo Go accepts.

One-time setup on the Mac:

```bash
npm install
npx eas-cli@latest login               # Expo account
npx eas-cli@latest init                # links the app to an EAS project (writes projectId to app.json)
npx eas-cli@latest update:configure    # writes the update URL to app.json
git add app.json && git commit -m "Link EAS project" && git push
npm run update -- --message "first version"
```

Then on the iPhone, sign in to Expo Go with the same Expo account. The app shows up under **Projects**; open it
and pick the `production` branch. (Or open expo.dev → the project → Updates → the update → **Preview** and scan
the QR code.) After that, Expo Go lists it under **Recently opened**.

After a code change: `npm run update -- --message "what changed"`. Expo Go loads the new version the next time the
app is opened. Expo Go's own updates can move to a newer Expo SDK; when that happens, the project's SDK has to be
upgraded too.

### As a real app with TestFlight

Needs an Apple Developer account ($99/year). After the setup above:

```bash
npm run build:ios                      # cloud build, asks for your Apple ID the first time
npm run submit:ios                     # uploads the build to TestFlight
```

Install **TestFlight** on the iPhone and open the build from there. The same `npm run update` reaches it too.
A new build is only needed when a native package is added.

### With the dev server (for development)

1. Install **Expo Go** from the App Store.
2. On your computer (Node 20+): `npm install`, then `npm start`.
3. Scan the QR code with the iPhone camera.

Data is stored per app and per project: the dev-server version, the cloud version in Expo Go, and the TestFlight
app each keep their own progress.

## Develop

```bash
npm run typecheck   # TypeScript
npm test            # unit tests (node --test, needs Node 22+)
```

Tests sit next to the code they check (`*.test.ts`). `src/data/content.test.ts` checks the built-in content: unique ids, every question has a valid answer, every tâche is covered. Run `npm test` after adding words or questions. GitHub runs the type check, the tests and `scripts/e2e/fold.cjs` (main buttons visible without scrolling) on every pull request.

Code lives in `src/`: screens in `src/app/` (Expo Router), content in `src/data/`, storage and scheduling in `src/lib/`.
