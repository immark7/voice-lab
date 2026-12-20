// Case data for review.html (a script, not JSON, so the page works opened as a file)
voiceLab.addCase({
  "case": "261220-vi-money-host",
  "title": "Vietnamese host voice for Ủa Sao? (Mập, money explainers)",
  "text": "Every sample reads the same seven lines of our own (82 syllables) in Mập's voice: a money question, a number, a joke-free point and a closing question. Full text in README.md.",
  "metrics_help": {
    "pitch_hz": "median pitch",
    "range_st": "pitch range p5-p95, semitones",
    "pace_syl_s": "syllables per second of speech (gaps removed)"
  },
  "samples": [
    {
      "file": "samples/vieneu3-adam-bua--atake-recipe--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "adam-bua",
      "approach": "atake-recipe",
      "author": "opus-5.5",
      "description": "VieNeu v3 Turbo preset Adam bựa (northern, natural, cheeky), frozen as a pack and voiced line by line by atake's production recipe (services/vieneu/recipe.py: 5-8 takes per breath group, liveliest with a falling end, Whisper check) at +16% tempo; lines joined with 0.3 s gaps, loudness matched.",
      "metrics": {
        "pitch_hz": 161,
        "range_st": 9.4,
        "pace_syl_s": 4.43
      },
      "opus_grade": "",
      "owner": {
        "grade": "",
        "note": ""
      }
    },
    {
      "file": "samples/vieneu3-quoc-tuan--atake-recipe--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "quoc-tuan",
      "approach": "atake-recipe",
      "author": "opus-5.5",
      "description": "VieNeu v3 Turbo preset Quốc Tuấn (northern, natural), frozen as a pack and voiced line by line by atake's production recipe (services/vieneu/recipe.py: 5-8 takes per breath group, liveliest with a falling end, Whisper check) at +16% tempo; lines joined with 0.3 s gaps, loudness matched.",
      "metrics": {
        "pitch_hz": 151,
        "range_st": 11.5,
        "pace_syl_s": 4.66
      },
      "opus_grade": "",
      "owner": {
        "grade": "",
        "note": ""
      }
    },
    {
      "file": "samples/vieneu3-minh-duc--atake-recipe--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "minh-duc",
      "approach": "atake-recipe",
      "author": "opus-5.5",
      "description": "VieNeu v3 Turbo preset Minh Đức (northern, news style), frozen as a pack and voiced line by line by atake's production recipe (services/vieneu/recipe.py: 5-8 takes per breath group, liveliest with a falling end, Whisper check) at +16% tempo; lines joined with 0.3 s gaps, loudness matched.",
      "metrics": {
        "pitch_hz": 157,
        "range_st": 12.4,
        "pace_syl_s": 4.02
      },
      "opus_grade": "",
      "owner": {
        "grade": "",
        "note": ""
      }
    },
    {
      "file": "samples/vieneu3-pham-tuyen--atake-recipe--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "pham-tuyen",
      "approach": "atake-recipe",
      "author": "opus-5.5",
      "description": "VieNeu v3 Turbo preset Phạm Tuyên (northern, natural), frozen as a pack and voiced line by line by atake's production recipe (services/vieneu/recipe.py: 5-8 takes per breath group, liveliest with a falling end, Whisper check) at +16% tempo; lines joined with 0.3 s gaps, loudness matched.",
      "metrics": {
        "pitch_hz": 111,
        "range_st": 10.7,
        "pace_syl_s": 4.53
      },
      "opus_grade": "",
      "owner": {
        "grade": "",
        "note": ""
      }
    },
    {
      "file": "samples/vieneu3-xuan-vinh--atake-recipe--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "xuan-vinh",
      "approach": "atake-recipe",
      "author": "opus-5.5",
      "description": "VieNeu v3 Turbo preset Xuân Vĩnh (northern, natural), frozen as a pack and voiced line by line by atake's production recipe (services/vieneu/recipe.py: 5-8 takes per breath group, liveliest with a falling end, Whisper check) at +16% tempo; lines joined with 0.3 s gaps, loudness matched.",
      "metrics": {
        "pitch_hz": 106,
        "range_st": 6.4,
        "pace_syl_s": 4.94
      },
      "opus_grade": "",
      "owner": {
        "grade": "",
        "note": ""
      }
    },
    {
      "file": "samples/vieneu3-hai-dang--atake-recipe--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "hai-dang",
      "approach": "atake-recipe",
      "author": "opus-5.5",
      "description": "VieNeu v3 Turbo preset Hải Đăng (northern, natural; the love channel's voice), frozen as a pack and voiced line by line by atake's production recipe (services/vieneu/recipe.py: 5-8 takes per breath group, liveliest with a falling end, Whisper check) at +16% tempo; lines joined with 0.3 s gaps, loudness matched.",
      "metrics": {
        "pitch_hz": 155,
        "range_st": 10.3,
        "pace_syl_s": 4.97
      },
      "opus_grade": "",
      "owner": {
        "grade": "",
        "note": ""
      }
    },
    {
      "file": "samples/zerotts-tiendat--atake-baseline--opus-5.5.mp3",
      "engine": "zerotts",
      "voice": "tiendat",
      "approach": "atake-baseline",
      "author": "opus-5.5",
      "description": "Today's money voice, for comparison: ZeroTTS tiendat, one model call per line, +15% tempo as the channel plays it; lines joined with 0.3 s gaps, loudness matched.",
      "metrics": {
        "pitch_hz": 161,
        "range_st": 10.5,
        "pace_syl_s": 5.29
      },
      "opus_grade": "",
      "owner": {
        "grade": "picked",
        "note": "Kept as the money channel's voice on 2026-12-20 after hearing the six VieNeu presets."
      }
    }
  ],
  "tabs": [
    {
      "title": "VieNeu v3",
      "engine": "vieneu3",
      "files": [
        "samples/vieneu3-adam-bua--atake-recipe--opus-5.5.mp3",
        "samples/vieneu3-quoc-tuan--atake-recipe--opus-5.5.mp3",
        "samples/vieneu3-minh-duc--atake-recipe--opus-5.5.mp3",
        "samples/vieneu3-pham-tuyen--atake-recipe--opus-5.5.mp3",
        "samples/vieneu3-xuan-vinh--atake-recipe--opus-5.5.mp3",
        "samples/vieneu3-hai-dang--atake-recipe--opus-5.5.mp3"
      ]
    },
    {
      "title": "Baseline",
      "engine": "zerotts",
      "files": [
        "samples/zerotts-tiendat--atake-baseline--opus-5.5.mp3"
      ]
    }
  ]
});
