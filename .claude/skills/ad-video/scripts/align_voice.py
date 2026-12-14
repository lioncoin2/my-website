#!/usr/bin/env python3
"""Print voice timing: silences (ffmpeg silencedetect -35dB) and word timestamps (faster-whisper small).
Usage: python3 -I align_voice.py <voice.mp3>
Use silence ENDS as line starts (whisper word starts drift); cut picture ~0.05-0.15s before each line.
Whisper often mis-hears Iraqi dialect words; use it for timing, not for judging pronunciation."""
import subprocess, sys, re, tempfile, wave, numpy as np
v = sys.argv[1]
out = subprocess.run(['ffmpeg', '-i', v, '-af', 'silencedetect=noise=-35dB:d=0.15', '-f', 'null', '-'],
                     capture_output=True, text=True).stderr
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', v],
                           capture_output=True, text=True).stdout)
print(f'duration {dur:.2f}s')
print('silences:', ' '.join(f'{a}-{b}' for a, b in zip(re.findall(r'silence_start: ([\d.]+)', out), re.findall(r'silence_end: ([\d.]+)', out))))
try:
    from faster_whisper import WhisperModel
    with tempfile.NamedTemporaryFile(suffix='.wav') as f:
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', v, '-ac', '1', '-ar', '16000', f.name], check=True)
        w = wave.open(f.name); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    segs, _ = WhisperModel('small', device='cpu', compute_type='int8').transcribe(a, language='ar', word_timestamps=True)
    print('words:', ' | '.join(f'{x.start:.2f} {x.word.strip()}' for s in segs for x in s.words))
except ImportError:
    print('faster-whisper not installed: pip install faster-whisper (silences above are enough for cutting)')
