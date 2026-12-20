"""Local speech-to-text with a time for every word (no audio leaves the machine).

Setup once:  python3 -m venv VENV && VENV/bin/pip install faster-whisper
Usage:       VENV/bin/python -I transcribe.py AUDIO.f32 [model] [lang]
  AUDIO.f32  16 kHz mono float32 (analyze.py writes it). Raw floats are used on
             purpose: some faster-whisper/PyAV version pairs fail to open mp3/mp4.
  model      default large-v3-turbo (good on Arabic dialects; ~1.6 GB download once)
  lang       default ar
Output lines:  [start-end] text   then   word@start ...
Word starts at a segment boundary are often early; for scene cuts trust the
silence ends from analyze.py, and use word times for moments inside a line.
"""
import sys
import numpy as np
from faster_whisper import WhisperModel

audio = np.fromfile(sys.argv[1], dtype=np.float32)
model = sys.argv[2] if len(sys.argv) > 2 else 'large-v3-turbo'
lang = sys.argv[3] if len(sys.argv) > 3 else 'ar'
m = WhisperModel(model, device='cpu', compute_type='int8')
segs, _ = m.transcribe(audio, language=lang, word_timestamps=True, beam_size=5)
for s in segs:
    print(f'[{s.start:5.2f}-{s.end:5.2f}] {s.text.strip()}')
    print('   ' + ' '.join(f'{w.word.strip()}@{w.start:.2f}' for w in s.words))
