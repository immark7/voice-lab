# Grace: a confiding male narrator bred from VieNeu Hải Đăng

**Goal:** an A+ voice for the love & family letters channel: a Northern man in his early thirties, like an older
brother talking to one person late at night. Warm, unhurried, alive; never an announcer. No outside voice is used or
imitated.

**Target (the persona in numbers):** pace about 4.0–4.3 syllables a second with pauses, a 0.6–0.9 s pause before the
turn line, soft-to-loud contrast at least 17 dB with no heavy compressor, pitch motion at least 2.6, a softer close.

**Text:** every sample reads the same letter of our own, "Lá thư cho bố" (99 syllables), in `letter.txt`. The v2
samples read `letter-ear.txt`, the same letter written for the ear: short phrases the voice slurred ("nổ máy xe,",
"Mẹ kể,") are joined to their neighbours.

## How Grace is made

VieNeu-TTS v3 Turbo builds a voice from two parts: `speaker_emb` (who speaks: the timbre) and `codes` (a short prompt
clip whose reading style the model follows). Hải Đăng's shipped prompt reads in a neutral, professional style.

1. **Generation 1:** Hải Đăng voiced 8 confiding sentences of our own, 6 takes each (temperature 1.0). Every take was
   scored on pitch motion, pitch span, soft-to-loud contrast and an unhurried pace, with penalties for octave jumps,
   stalls and a rising end; the top 12 were checked by Whisper, and a take that was misheard was not used.
2. **Generation 2:** the best clean take of generation 1 became the new prompt (`codes`), with Hải Đăng's timbre kept,
   and the 48 takes were voiced again. Two lines were bred: g2a from the confiding line ("Có những lời mình chưa từng
   nói ra…"), g2b from the comforting one ("Nếu bạn đang mệt…").
3. **Letter:** each prompt reads the letter with the expert recipe: best of 3 (v2: best of 5) takes per breath group,
   pauses from punctuation, a longer pause before the turn, a light close-mic chain, loudness matched. No pitch shift.

## Learned (2026-12-08)

1. Breeding moved the best takes, not the average: generation means stayed at a score of about 4.5–4.6 while the best
   clean take rose from 5.87 to 6.09.
2. In round 1, g2a (bred from the confiding line) was the liveliest letter: pitch motion 2.62 against the preset's 2.41.
   But with the v2 recipe (text written for the ear, best of 5) the preset's own prompt reached the same numbers
   (2.58 against 2.60): **on paper, the gain comes from the recipe, not from the bred prompt.** The owner's ear decides
   whether the prompt changes the feeling.
5. A rising close (end slope +4 to +7 semitones) makes a letter sound unfinished. v3 scores every sentence end to fall
   (the close most) and takes the best of 8 on the open, turn and close lines: no end rises any more, and contrast
   rose to 19.1 dB.
6. A phrase of two or three syllables alone between commas is where the voice slurs ("Mẹ kể," → "Mẹ kì" in every
   take), and a tone can flip in context ("tối" → "tôi"). Fix the text, not the takes: join the phrase to its
   neighbour, or pick another word. v3 is the first letter with every breath group heard clean.
3. The comforting line (g2b) bred a lower, flatter reading (155 Hz, motion 2.41): the prompt's mood carries over.
4. Short comma phrases are where the voice slurs; writing them into longer phrases fixes it better than more takes.

## Licences

VieNeu-TTS v3 Turbo (pip `vieneu`, Apache-2.0); the model weights' licence for commercial use is still to verify. The
prompts are Hải Đăng's own takes, so no other person's voice is involved.
