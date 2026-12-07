// Case data for review.html (a script, not JSON, so the page works opened as a file)
voiceLab.addCase({
  "case": "261208-grace-love-narrator",
  "title": "Grace: confiding male narrator bred from Hải Đăng",
  "text": "Every sample reads our own letter 'Lá thư cho bố' (99 syllables): letter.txt for round 1, letter-ear.txt (the same letter written for the ear) for v2.",
  "reference": {
    "label": "Grace target (the persona in numbers; no audio, no outside voice)",
    "range_st": 11.5,
    "motion": 2.6,
    "contrast_db": 17.0,
    "pace_syl_s": 4.0
  },
  "metrics_help": {
    "pitch_hz": "median pitch",
    "range_st": "pitch range p5-p95, semitones",
    "motion": "how fast pitch moves, semitones per 100 ms",
    "contrast_db": "soft-to-loud gap p10-p90; higher reads more emotional",
    "pace_syl_s": "syllables a second, pauses included"
  },
  "tabs": [],
  "samples": [
    {
      "file": "samples/vieneu3-hai-dang--recipe-best3--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "hai-dang",
      "approach": "recipe-best3",
      "author": "opus-5.5",
      "description": "Control: Hải Đăng's own prompt, best of 3 takes per breath group, pauses from punctuation, close-mic chain. Reads letter.txt.",
      "metrics": {
        "pitch_hz": 160,
        "range_st": 10.8,
        "motion": 2.41,
        "contrast_db": 17.7,
        "pace_syl_s": 3.58
      },
      "opus_grade": "B-",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "The close rises at the end (end slope +4.3 st): sounds unfinished."
    },
    {
      "file": "samples/vieneu3-grace-g1--bred-prompt-best3--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "grace-g1",
      "approach": "bred-prompt-best3",
      "author": "opus-5.5",
      "description": "Hải Đăng's timbre with a new prompt: his best confiding take of generation 1. Same recipe as the control. Reads letter.txt.",
      "metrics": {
        "pitch_hz": 160,
        "range_st": 11.4,
        "motion": 2.49,
        "contrast_db": 18.1,
        "pace_syl_s": 3.55
      },
      "opus_grade": "B",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": ""
    },
    {
      "file": "samples/vieneu3-grace-g2a--bred-prompt-best3--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "grace-g2a",
      "approach": "bred-prompt-best3",
      "author": "opus-5.5",
      "description": "Generation 2, bred from the confiding line. Same recipe as the control. Reads letter.txt.",
      "metrics": {
        "pitch_hz": 161,
        "range_st": 11.3,
        "motion": 2.62,
        "contrast_db": 18.1,
        "pace_syl_s": 3.62
      },
      "opus_grade": "B",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "Liveliest of round 1 on paper (motion 2.62); the close still rises."
    },
    {
      "file": "samples/vieneu3-grace-g2b--bred-prompt-best3--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "grace-g2b",
      "approach": "bred-prompt-best3",
      "author": "opus-5.5",
      "description": "Generation 2, bred from the comforting line ('Nếu bạn đang mệt…'). Same recipe. Reads letter.txt.",
      "metrics": {
        "pitch_hz": 155,
        "range_st": 10.9,
        "motion": 2.41,
        "contrast_db": 17.0,
        "pace_syl_s": 3.57
      },
      "opus_grade": "B-",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "Lower and flatter: the prompt's mood carried over."
    },
    {
      "file": "samples/vieneu3-hai-dang--ear-text-best5--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "hai-dang",
      "approach": "ear-text-best5",
      "author": "opus-5.5",
      "description": "Control v2: Hải Đăng's own prompt on letter-ear.txt, best of 5 takes, pauses 20% shorter.",
      "metrics": {
        "pitch_hz": 163,
        "range_st": 11.7,
        "motion": 2.58,
        "contrast_db": 18.1,
        "pace_syl_s": 3.75
      },
      "opus_grade": "B",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "Fair control for the v2 rows: as lively on paper as Grace v2."
    },
    {
      "file": "samples/vieneu3-grace-g2a--ear-text-best5--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "grace-g2a",
      "approach": "ear-text-best5",
      "author": "opus-5.5",
      "description": "Grace g2a on letter-ear.txt (short phrases joined so they are not slurred), best of 5 takes, pauses 20% shorter.",
      "metrics": {
        "pitch_hz": 160,
        "range_st": 11.4,
        "motion": 2.6,
        "contrast_db": 17.1,
        "pace_syl_s": 3.72
      },
      "opus_grade": "B",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "One breath group left misheard by Whisper; the close rises (end slope +6.6 st)."
    },
    {
      "file": "samples/vieneu3-grace-g2a--ear-text-best5-sigh--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "grace-g2a",
      "approach": "ear-text-best5-sigh",
      "author": "opus-5.5",
      "description": "As grace-g2a v2, plus a soft breath ([thở dài], the model's own sigh token, 13 dB under the voice) before the turn 'Thế nhưng'.",
      "metrics": {
        "pitch_hz": 161,
        "range_st": 11.6,
        "motion": 2.58,
        "contrast_db": 17.8,
        "pace_syl_s": 3.66
      },
      "opus_grade": "B+",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "The close lands flat (end slope 0.1 st). Opus's pick."
    },
    {
      "file": "samples/vieneu3-grace-g2a--ear-text-best5-sigh-pad--opus-5.5.mp3",
      "engine": "vieneu3",
      "voice": "grace-g2a",
      "approach": "ear-text-best5-sigh-pad",
      "author": "opus-5.5",
      "description": "As above over a soft synthetic pad 17 dB under the voice, to hear it the way the channel will post it (real music is added in TikTok).",
      "metrics": {
        "pitch_hz": 161,
        "range_st": 11.6,
        "motion": 2.58,
        "contrast_db": 17.8,
        "pace_syl_s": 3.66
      },
      "opus_grade": "B+",
      "owner": {
        "grade": "",
        "note": ""
      },
      "notes": "Metrics are of the dry voice."
    }
  ]
});
