# Vietnamese male narrator for love & family letters

**Goal:** a free or cheap male Vietnamese voice that reads short love-and-family letters warmly, slowly enough to
feel confiding, and that works for every future letter, not one script.

**Reference:** a popular Vietnamese podcast-style TikTok voice (male, mid-low, brisk and flowing, short breaths):
https://www.tiktok.com/@thanhkhonganthitcho/video/7707311903386668306 .
Its voice, separated from the music with Demucs, is `reference-voice-only.mp3`, here for side-by-side comparison
only: all rights stay with its owner, and it is never used to clone or imitate the voice. Its measurements:
pitch 149 Hz, range 11.8 st, motion 2.63, contrast 17.0 dB, about 4.5 syllables a second.

**Text:** every sample reads the reference's first five sentences (141 syllables). Open item: voice the best samples
again on a text of our own and retire the ones that read the reference's words.

## What was tried (2026-12-07)

| Round | Engines | Result |
| --- | --- | --- |
| Free presets | edge-tts, Gemini 3.1/3.8, VietTTS, ZeroTTS ×4 | none close; ZeroTTS tiendat nearest in timbre |
| VieNeu v3 presets | 12 male voices | Hải Đăng the only one in the reference's range on every measure |
| Hải Đăng tuning | whole, phrased, studio chain, lower pitch | studio compressor and pitch drops made it flatter and duller |
| Expert recipe (fable-5.2) | best-of-3 takes, directed pauses, slow opening, sigh | best-of-3 takes with punctuation pauses is the closest on paper |

## Learned

1. Lowering pitch (resampling or pitch shift) dulls the voice; the reference is warmer, not deeper.
2. A strong compressor cuts the soft-to-loud contrast that carries emotion (17.5 → 14.7 dB).
3. Keeping the liveliest of three takes per breath group is the one change that raised pitch motion toward the
   reference, and it needs no knowledge of the script.
4. Free presets top out around a B. Cloning the reference with VieNeu v3 Turbo and the best-of-N recipe gave the voice
   closest by ear; more audio for the clone (v2) did not help.

## Outcome

The owner picked `vieneu3 · ref-clone` (clone v1) for the love channel on 2026-12-07; atake reads with it as voice
pack `love-host`, with Grace frozen as the alternative.

On 2026-12-10 the owner switched to `vieneu3 · hai-dang` after hearing it beside `love-host`, both voiced by atake's
production recipe at the channel's tempo (`*--atake-recipe--opus-5.5`). atake reads with voice pack `hai-dang`;
`love-host` and Grace stay as alternatives.

## Licences

VietTTS weights are CC BY-NC (no commercial use). VieNeu v3 Turbo is Apache-2.0, commercial use of weights and generated audio allowed (its model card's FAQ).
