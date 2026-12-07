# voice-lab

Listening results from text-to-speech voice trials: which engine, voice and approach was tried for a job, how it
sounds, and how it was graded. Audio and notes only; the code that made each sample is not part of this repo.

## Listen

Online: https://immark7.github.io/voice-lab/ . Offline: open `review.html` in a browser (double-click it; no server needed). Pick a case, press ▶, grade, and press **Copy my review** to share the
grades. Grades are kept in the browser until they are written into the case's `case.js` (JSON wrapped in `voiceLab.addCase(...)`, so the page works from disk).

Samples sit in one tab per engine, the engine's own presets first and our variants after them. A case's reference shows
as a card above the tabs, with a link to the original. A case may also name a `reference_audio` under `private/`: that folder is git-ignored, so a reference (someone else's audio) shows only on a
local copy that has the file, never online.

## Layout

```
cases/index.js                        # the list of cases the page shows
cases/<yymmdd>-<slug>/
  README.md                           # the goal, the reference in words, what was learned
  case.js                             # one entry per sample: engine, voice, approach, author, description, metrics, grades
  samples/<engine>-<voice>--<approach>--<author>.mp3
```

* **Author** is who designed the approach: a model (`opus-5.5`, `fable-5.2`) or a person (`owner`).
* **Approach** is a short slug; `description` says in one or two plain sentences what was done.
* Every sample in a case reads the same text, at matched loudness, so only the voice and delivery differ.
* **Metrics** (pYIN pitch, loudness): `pitch_hz` median pitch, `range_st` pitch range in semitones (p5–p95),
  `motion` how fast pitch moves (semitones per 100 ms), `contrast_db` the soft-to-loud gap (p10–p90; flat below
  about 15).

## Adding a case

Make `cases/<yymmdd>-<slug>/` with the files above and add it to `cases/index.js`. Name each audio file by engine,
voice, approach and author; never add audio of a real person or of someone else's content.
