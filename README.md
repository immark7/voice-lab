# voice-lab

Listening results from text-to-speech voice trials: which engine, voice and approach was tried for a job, how it
sounds, and how it was graded. Audio and notes only; the code that made each sample is not part of this repo.

## Listen

Open `review.html` through any static server (the page loads each case's `samples.json`):

```bash
python3 -m http.server 8766 --bind 127.0.0.1
```

then http://127.0.0.1:8766/review.html. Pick a case, press ▶, grade, and press **Copy my review** to share the
grades. Grades are kept in the browser until they are written into the case's `samples.json`.

## Layout

```
cases/index.json                      # the list of cases the page shows
cases/<yymmdd>-<slug>/
  README.md                           # the goal, the reference in words, what was learned
  samples.json                        # one entry per sample: engine, voice, approach, author, description, metrics, grades
  samples/<engine>-<voice>--<approach>--<author>.mp3
```

* **Author** is who designed the approach: a model (`opus-5.5`, `fable-5.2`) or a person (`owner`).
* **Approach** is a short slug; `description` says in one or two plain sentences what was done.
* Every sample in a case reads the same text, at matched loudness, so only the voice and delivery differ.
* **Metrics** (pYIN pitch, loudness): `pitch_hz` median pitch, `range_st` pitch range in semitones (p5–p95),
  `motion` how fast pitch moves (semitones per 100 ms), `contrast_db` the soft-to-loud gap (p10–p90; flat below
  about 15).

## Adding a case

Make `cases/<yymmdd>-<slug>/` with the files above and add it to `cases/index.json`. Name each audio file by engine,
voice, approach and author; never add audio of a real person or of someone else's content.
