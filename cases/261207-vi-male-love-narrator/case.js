// Case data for review.html (a script, not JSON, so the page works opened as a file)
voiceLab.addCase({
  "case": "261207-vi-male-love-narrator",
  "title": "Vietnamese male narrator for love & family letters",
  "text": "Every sample reads the same five sentences (141 syllables), taken from the reference video's opening. The text is not in this repo.",
  "reference": {
    "label": "@thanhkhonganthitcho on TikTok (male, mid-low, brisk and flowing)",
    "url": "https://www.tiktok.com/@thanhkhonganthitcho/video/7707311903386668306",
    "pitch_hz": 149,
    "range_st": 11.8,
    "motion": 2.63,
    "contrast_db": 17,
    "pace_syl_s": 4.48
  },
  "metrics_help": {
    "pitch_hz": "median pitch",
    "range_st": "pitch range p5-p95, semitones",
    "motion": "how fast pitch moves, semitones per 100 ms",
    "contrast_db": "soft-to-loud gap p10-p90; higher reads more emotional"
  },
  "samples": [
    {
      "file": "samples/vieneu3-hai-dang--atake-recipe--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "hai-dang",
      "approach": "atake-recipe",
      "author": "opus-5.5",
      "description": "VieNeu preset Hải Đăng. Voiced by atake's production recipe (services/vieneu/recipe.py: 5-8 takes per breath group, liveliest with a falling end, Whisper check), then +16% tempo as the love channel plays it, loudness matched.",
      "metrics": {
        "pitch_hz": 158,
        "range_st": 12.1
      },
      "opus_grade": "",
      "owner": {
        "grade": "picked",
        "note": "Chosen over love-host for the love channel on 2026-12-10."
      },
      "notes": "Motion and contrast left out: measured with a different script, not comparable to the other samples."
    },
    {
      "file": "samples/vieneu3-love-host--atake-recipe--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "love-host",
      "approach": "atake-recipe",
      "author": "opus-5.5",
      "description": "The ref-clone v1 pack (atake's love-host) under the same recipe and tempo, as the A/B partner.",
      "metrics": {
        "pitch_hz": 158,
        "range_st": 12.9
      },
      "opus_grade": "",
      "owner": {
        "grade": "",
        "note": "Lost to hai-dang on 2026-12-10."
      },
      "notes": "Motion and contrast left out: measured with a different script, not comparable to the other samples."
    },
    {
      "file": "samples/edge-namminh--preset--opus-5.5.mp3",
      "engine": "edge",
      "voice": "namminh",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 140,
        "range_st": 11.8,
        "motion": 3.49,
        "contrast_db": 14.6
      },
      "opus_grade": "D",
      "owner": {
        "grade": "",
        "note": "not close"
      },
      "notes": "Unofficial Microsoft Edge read-aloud endpoint."
    },
    {
      "file": "samples/gemini3.1-algenib--director-prompt--opus-5.5.mp3",
      "engine": "gemini3.1",
      "voice": "algenib",
      "approach": "director-prompt",
      "author": "opus-5.5",
      "description": "Gemini TTS with a director's-notes prompt asking for a warm, confiding narrator; sped to the reference's pace.",
      "metrics": {
        "pitch_hz": 104,
        "range_st": 11.8,
        "motion": 3.13,
        "contrast_db": 14.8
      },
      "opus_grade": "D",
      "owner": {
        "grade": "",
        "note": "over the top"
      },
      "notes": "Free tier, about 10 requests a day per model."
    },
    {
      "file": "samples/gemini3.8-charon--director-prompt--opus-5.5.mp3",
      "engine": "gemini3.8",
      "voice": "charon",
      "approach": "director-prompt",
      "author": "opus-5.5",
      "description": "Gemini TTS with a director's-notes prompt asking for a warm, confiding narrator; sped to the reference's pace.",
      "metrics": {
        "pitch_hz": 92,
        "range_st": 12.8,
        "motion": 2.9,
        "contrast_db": 14.7
      },
      "opus_grade": "D",
      "owner": {
        "grade": "",
        "note": "not close"
      },
      "notes": ""
    },
    {
      "file": "samples/viettts-cdteam--preset--opus-5.5.mp3",
      "engine": "viettts",
      "voice": "cdteam",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 108,
        "range_st": 12.4,
        "motion": 2.31,
        "contrast_db": 14.9
      },
      "opus_grade": "F",
      "owner": {
        "grade": "",
        "note": "not close"
      },
      "notes": "VietTTS by dangvansam (github.com/dangvansam/viet-tts); weights CC BY-NC: no commercial use."
    },
    {
      "file": "samples/zerotts-giahuy--preset--opus-5.5.mp3",
      "engine": "zerotts",
      "voice": "giahuy",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 109,
        "range_st": 15.3,
        "motion": 3.52,
        "contrast_db": 16.1
      },
      "opus_grade": "D",
      "owner": {
        "grade": "",
        "note": "flat"
      },
      "notes": "MIT, local CPU."
    },
    {
      "file": "samples/zerotts-huuduc--preset--opus-5.5.mp3",
      "engine": "zerotts",
      "voice": "huuduc",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 103,
        "range_st": 16.1,
        "motion": 3.16,
        "contrast_db": 16.3
      },
      "opus_grade": "D",
      "owner": {
        "grade": "",
        "note": "flat"
      },
      "notes": ""
    },
    {
      "file": "samples/zerotts-quangminh--preset--opus-5.5.mp3",
      "engine": "zerotts",
      "voice": "quangminh",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 139,
        "range_st": 12.5,
        "motion": 2.33,
        "contrast_db": 15.5
      },
      "opus_grade": "D+",
      "owner": {
        "grade": "",
        "note": "flat"
      },
      "notes": ""
    },
    {
      "file": "samples/zerotts-tiendat--preset--opus-5.5.mp3",
      "engine": "zerotts",
      "voice": "tiendat",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 139,
        "range_st": 11.6,
        "motion": 2.38,
        "contrast_db": 16
      },
      "opus_grade": "C",
      "owner": {
        "grade": "",
        "note": "closest timbre, not as good as the reference"
      },
      "notes": ""
    },
    {
      "file": "samples/vieneu3-duc-tri--preset--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "duc-tri",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 107,
        "range_st": 15.5,
        "motion": 3.51,
        "contrast_db": 16.1
      },
      "opus_grade": "D",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "VieNeu-TTS v3 Turbo, local; model licence to verify before commercial use."
    },
    {
      "file": "samples/vieneu3-hai-dang--preset--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "hai-dang",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 158,
        "range_st": 11.6,
        "motion": 2.38,
        "contrast_db": 17.5
      },
      "opus_grade": "B-",
      "owner": {
        "grade": "",
        "note": "quite close"
      },
      "notes": "VieNeu-TTS v3 Turbo, local; model licence to verify before commercial use."
    },
    {
      "file": "samples/vieneu3-minh-duc--preset--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "minh-duc",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 164,
        "range_st": 13.5,
        "motion": 3.74,
        "contrast_db": 14.5
      },
      "opus_grade": "D",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "VieNeu-TTS v3 Turbo, local; model licence to verify before commercial use."
    },
    {
      "file": "samples/vieneu3-minh-triet--preset--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "minh-triet",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 155,
        "range_st": 10,
        "motion": 2.13,
        "contrast_db": 16.3
      },
      "opus_grade": "C-",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "VieNeu-TTS v3 Turbo, local; model licence to verify before commercial use."
    },
    {
      "file": "samples/vieneu3-pham-tuyen--preset--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "pham-tuyen",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 112,
        "range_st": 13.8,
        "motion": 2.77,
        "contrast_db": 15.1
      },
      "opus_grade": "D",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "VieNeu-TTS v3 Turbo, local; model licence to verify before commercial use."
    },
    {
      "file": "samples/vieneu3-quang-son--preset--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "quang-son",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 159,
        "range_st": 14.1,
        "motion": 3.01,
        "contrast_db": 16.3
      },
      "opus_grade": "C-",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "VieNeu-TTS v3 Turbo, local; model licence to verify before commercial use."
    },
    {
      "file": "samples/vieneu3-quoc-tuan--preset--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "quoc-tuan",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 154,
        "range_st": 13.7,
        "motion": 3.47,
        "contrast_db": 15.5
      },
      "opus_grade": "C-",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "VieNeu-TTS v3 Turbo, local; model licence to verify before commercial use."
    },
    {
      "file": "samples/vieneu3-thai-son--preset--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "thai-son",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 130,
        "range_st": 11.6,
        "motion": 3.39,
        "contrast_db": 10.8
      },
      "opus_grade": "F",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "VieNeu-TTS v3 Turbo, local; model licence to verify before commercial use."
    },
    {
      "file": "samples/vieneu3-thanh-binh--preset--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "thanh-binh",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 164,
        "range_st": 14.6,
        "motion": 2.78,
        "contrast_db": 16.2
      },
      "opus_grade": "C-",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "VieNeu-TTS v3 Turbo, local; model licence to verify before commercial use."
    },
    {
      "file": "samples/vieneu3-thien-minh--preset--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "thien-minh",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 115,
        "range_st": 14.8,
        "motion": 3.76,
        "contrast_db": 19.3
      },
      "opus_grade": "D",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "VieNeu-TTS v3 Turbo, local; model licence to verify before commercial use."
    },
    {
      "file": "samples/vieneu3-thien-tam-duc--preset--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "thien-tam-duc",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 108,
        "range_st": 13.2,
        "motion": 3.98,
        "contrast_db": 16.2
      },
      "opus_grade": "D",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "VieNeu-TTS v3 Turbo, local; model licence to verify before commercial use."
    },
    {
      "file": "samples/vieneu3-xuan-vinh--preset--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "xuan-vinh",
      "approach": "preset",
      "author": "opus-5.5",
      "description": "Engine preset as is, sped to the reference's pace (pitch kept), loudness matched.",
      "metrics": {
        "pitch_hz": 109,
        "range_st": 8.4,
        "motion": 2.24,
        "contrast_db": 15.4
      },
      "opus_grade": "F",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "VieNeu-TTS v3 Turbo, local; model licence to verify before commercial use."
    },
    {
      "file": "samples/vieneu3-hai-dang--whole--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "hai-dang",
      "approach": "whole",
      "author": "opus-5.5",
      "description": "The whole passage voiced in one call, no post-processing.",
      "metrics": {
        "pitch_hz": 162,
        "range_st": 11.6,
        "motion": 2.28,
        "contrast_db": 17.5
      },
      "opus_grade": "B-",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": ""
    },
    {
      "file": "samples/vieneu3-hai-dang--phrased--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "hai-dang",
      "approach": "phrased",
      "author": "opus-5.5",
      "description": "Each clause voiced on its own, joined with 0.18 s at commas and 0.42 s at full stops.",
      "metrics": {
        "pitch_hz": 163,
        "range_st": 11.6,
        "motion": 2.32,
        "contrast_db": 17.5
      },
      "opus_grade": "B-",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": ""
    },
    {
      "file": "samples/vieneu3-hai-dang--phrased-podcast--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "hai-dang",
      "approach": "phrased-podcast",
      "author": "opus-5.5",
      "description": "Phrased, then a studio chain: high-pass, +3 dB warmth at 160 Hz, presence at 3 kHz, 3:1 compressor, light room. The compressor cut contrast.",
      "metrics": {
        "pitch_hz": 161,
        "range_st": 11.8,
        "motion": 2.28,
        "contrast_db": 14.7
      },
      "opus_grade": "C+",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": ""
    },
    {
      "file": "samples/vieneu3-hai-dang--phrased-podcast-deeper--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "hai-dang",
      "approach": "phrased-podcast-deeper",
      "author": "opus-5.5",
      "description": "Phrased-podcast lowered one semitone.",
      "metrics": {
        "pitch_hz": 153,
        "range_st": 11.6,
        "motion": 2.17,
        "contrast_db": 15
      },
      "opus_grade": "C",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": ""
    },
    {
      "file": "samples/vieneu3-hai-dang--takes-pauses-deep1st--fable-5.2.mp3",
      "engine": "vieneu3",
      "voice": "hai-dang",
      "approach": "takes-pauses-deep1st",
      "author": "fable-5.2",
      "description": "Three takes per breath group, the liveliest kept; directed pauses; one semitone lower by resampling; close-mic chain. Resampling made it dull.",
      "metrics": {
        "pitch_hz": 147,
        "range_st": 11.4,
        "motion": 2.39,
        "contrast_db": 17.8
      },
      "opus_grade": "C",
      "owner": {
        "grade": "",
        "note": "sounds the same as before, dull"
      },
      "notes": ""
    },
    {
      "file": "samples/vieneu3-hai-dang--takes-pauses--fable-5.2.mp3",
      "engine": "vieneu3",
      "voice": "hai-dang",
      "approach": "takes-pauses",
      "author": "fable-5.2",
      "description": "Fable's recipe without the pitch drop (rerun by opus-5.5): three takes per breath group, the liveliest kept; pauses from punctuation.",
      "metrics": {
        "pitch_hz": 157,
        "range_st": 11.6,
        "motion": 2.5,
        "contrast_db": 17.6
      },
      "opus_grade": "B",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": ""
    },
    {
      "file": "samples/vieneu3-hai-dang--takes-pauses-slowopen-softclose--fable-5.2.mp3",
      "engine": "vieneu3",
      "voice": "hai-dang",
      "approach": "takes-pauses-slowopen-softclose",
      "author": "fable-5.2",
      "description": "Takes-pauses, plus the opening and turn lines 6-7% slower and the closing line 2 dB softer.",
      "metrics": {
        "pitch_hz": 157,
        "range_st": 11.6,
        "motion": 2.44,
        "contrast_db": 17.3
      },
      "opus_grade": "B-",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": ""
    },
    {
      "file": "samples/vieneu3-hai-dang--takes-pauses-slowopen-softclose-sigh--fable-5.2.mp3",
      "engine": "vieneu3",
      "voice": "hai-dang",
      "approach": "takes-pauses-slowopen-softclose-sigh",
      "author": "fable-5.2",
      "description": "As above, plus a soft breath before the turn line.",
      "metrics": {
        "pitch_hz": 157,
        "range_st": 11.5,
        "motion": 2.43,
        "contrast_db": 17.4
      },
      "opus_grade": "B-",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": ""
    },
    {
      "file": "samples/vieneu3-grace--v3-falling-ends-best8--opus-5.5.mp3",
      "voice": "grace",
      "approach": "v3-falling-ends-best8",
      "metrics": {
        "pitch_hz": 161,
        "range_st": 12.3,
        "motion": 2.54,
        "contrast_db": 17.8
      },
      "opus_grade": "B+",
      "description": "Grace: Hải Đăng's timbre with a confiding prompt bred from his own takes (how: the love voice search spike in aweave; frozen as atake voice pack grace). Best of 8 takes on the open, turn and close, best of 5 elsewhere, sentence ends scored to fall, pauses from punctuation; sped 5% to the reference's pace (pitch kept), loudness matched.",
      "notes": "Two phrases misheard in every take ('kiên' as 'kênh', 'day dứt' as 'dây dứt': possibly Whisper's error); the fourth sentence still ends rising (+7.8 st).",
      "engine": "vieneu3",
      "author": "opus-5.5",
      "owner": {
        "grade": "",
        "note": ""
      }
    },
    {
      "file": "samples/vieneu3-hai-dang--v3-falling-ends-best8--opus-5.5.mp3",
      "voice": "hai-dang",
      "approach": "v3-falling-ends-best8",
      "metrics": {
        "pitch_hz": 161,
        "range_st": 12.2,
        "motion": 2.42,
        "contrast_db": 17.2
      },
      "opus_grade": "B",
      "description": "Fair control for Grace: Hải Đăng's own prompt with the same v3 recipe; sped 6% to the reference's pace (pitch kept), loudness matched.",
      "notes": "",
      "engine": "vieneu3",
      "author": "opus-5.5",
      "owner": {
        "grade": "",
        "note": ""
      }
    },
    {
      "file": "samples/vieneu3-tram-a--blend-haidang50-thaison50-v3--opus-5.5.mp3",
      "voice": "tram-a",
      "approach": "blend-haidang50-thaison50-v3",
      "metrics": {
        "pitch_hz": 153,
        "range_st": 13.5,
        "motion": 3.04,
        "contrast_db": 14.4
      },
      "opus_grade": "B",
      "description": "Trầm A: a new timbre, Hải Đăng's and Thái Sơn's speaker embeddings mixed half and half (no real person's voice), aiming at the reference's lower pitch. Grace's v3 recipe (bred confiding prompt, best of 8 on the open, turn and close, sentence ends scored to fall); sped to the reference's pace (pitch kept), loudness matched.",
      "notes": "Pitch closest to the reference; reads slowly, so it needed 15% speed-up; the fourth sentence ends rising (+3.5 st).",
      "engine": "vieneu3",
      "author": "opus-5.5",
      "owner": {
        "grade": "",
        "note": ""
      }
    },
    {
      "file": "samples/vieneu3-tram-b--blend-haidang70-phamtuyen30-v3--opus-5.5.mp3",
      "voice": "tram-b",
      "approach": "blend-haidang70-phamtuyen30-v3",
      "metrics": {
        "pitch_hz": 162,
        "range_st": 13.3,
        "motion": 2.38,
        "contrast_db": 16.5
      },
      "opus_grade": "B-",
      "description": "Trầm B: Hải Đăng 70% and Phạm Tuyên 30% speaker embeddings mixed. Grace's v3 recipe (bred confiding prompt, best of 8 on the open, turn and close, sentence ends scored to fall); sped to the reference's pace (pitch kept), loudness matched.",
      "notes": "On the full text it stayed at Hải Đăng's pitch; flatter than Grace.",
      "engine": "vieneu3",
      "author": "opus-5.5",
      "owner": {
        "grade": "",
        "note": ""
      }
    },
    {
      "file": "samples/vieneu3-ref-clone--clone-v3--opus-5.5.mp3",
      "voice": "ref-clone",
      "approach": "clone-v3",
      "metrics": {
        "pitch_hz": 155,
        "range_st": 12.8,
        "motion": 2.48,
        "contrast_db": 14.4
      },
      "opus_grade": "B",
      "description": "VieNeu v3 cloned from 8 s of the reference voice (a stock voice many channels use; 16 kHz, music removed with Demucs, taken outside the excerpt text). Grace v3 recipe; sped to the reference pace (pitch kept), loudness matched.",
      "notes": "Not closer than Grace: the 16 kHz separated source and the 8 s prompt limit what VieNeu picks up.",
      "engine": "vieneu3",
      "author": "opus-5.5",
      "owner": {
        "grade": "",
        "note": ""
      }
    },
    {
      "file": "samples/vieneu3-ref-clone2--clone-v2-44k-fullemb-win37--opus-5.5.mp3",
      "voice": "ref-clone2",
      "approach": "clone-v2-44k-fullemb-win37",
      "metrics": {
        "pitch_hz": 162,
        "range_st": 13.7,
        "motion": 2.36,
        "contrast_db": 15.9
      },
      "opus_grade": "B",
      "description": "Clone v2 of the reference voice: vocals separated from the 44.1 kHz source (v1 used a 16 kHz copy), timbre (speaker_emb) from all 179 s of clean speech after the excerpt (v1: 8 s), style prompt from the 37-45 s window, picked from 35 windows by test renders. Grace v3 recipe; sped to the reference pace (pitch kept), loudness matched.",
      "notes": "Contrast up from v1 (15.9 vs 14.4) but pitch higher and motion lower; \"kiên nhẫn và chín chắn\" still ends rising.",
      "engine": "vieneu3",
      "author": "opus-5.5",
      "owner": {
        "grade": "",
        "note": ""
      }
    },
    {
      "file": "samples/vieneu3-ref-clone2--clone-v2-44k-fullemb-win102--opus-5.5.mp3",
      "voice": "ref-clone2",
      "approach": "clone-v2-44k-fullemb-win102",
      "metrics": {
        "pitch_hz": 165,
        "range_st": 12.9,
        "motion": 2.45,
        "contrast_db": 14.6
      },
      "opus_grade": "B",
      "description": "Clone v2 of the reference voice: vocals separated from the 44.1 kHz source (v1 used a 16 kHz copy), timbre (speaker_emb) from all 179 s of clean speech after the excerpt (v1: 8 s), style prompt from the 102-110 s window, picked from 35 windows by test renders. Grace v3 recipe; sped to the reference pace (pitch kept), loudness matched.",
      "notes": "Range closest of the clones; contrast like v1; \"day dứt\" heard as \"dây dứt\".",
      "engine": "vieneu3",
      "author": "opus-5.5",
      "owner": {
        "grade": "",
        "note": ""
      }
    }
  ],
  "tabs": [
    {
      "title": "Top",
      "files": [
        "samples/vieneu3-hai-dang--atake-recipe--opus-5.5.mp3",
        "samples/vieneu3-love-host--atake-recipe--opus-5.5.mp3",
        "samples/vieneu3-grace--v3-falling-ends-best8--opus-5.5.mp3",
        "samples/vieneu3-ref-clone--clone-v3--opus-5.5.mp3",
        "samples/vieneu3-ref-clone2--clone-v2-44k-fullemb-win37--opus-5.5.mp3",
        "samples/vieneu3-hai-dang--takes-pauses--fable-5.2.mp3",
        "samples/vieneu3-hai-dang--v3-falling-ends-best8--opus-5.5.mp3",
        "samples/vieneu3-tram-a--blend-haidang50-thaison50-v3--opus-5.5.mp3",
        "samples/vieneu3-hai-dang--preset--opus-5.5.mp3"
      ]
    },
    {
      "title": "VieNeu v3",
      "engines": [
        "vieneu3"
      ]
    },
    {
      "title": "ZeroTTS",
      "engines": [
        "zerotts"
      ]
    },
    {
      "title": "Gemini",
      "engines": [
        "gemini3.1",
        "gemini3.8"
      ]
    },
    {
      "title": "edge-tts",
      "engines": [
        "edge"
      ]
    },
    {
      "title": "VietTTS",
      "engines": [
        "viettts"
      ]
    }
  ],
  "reference_audio": "cases/261207-vi-male-love-narrator/reference-voice-only.mp3"
});
