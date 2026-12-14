window.AD = {
 "fps": 30, "duration": 17.8,
 "cams": {"poster": [2.05, 299, 600], "ui": [1.5, 294, 640], "mid": [1.75, 294, 560]},
 "segments": [
  {"name": "hook",   "file": "/abs/path/chatgpt-screen-recording.mp4", "a": 22.0, "b": 22.2, "start": 0,    "dur": 0.75, "cam": "poster", "punch": 0.05},
  {"name": "prompt", "file": "/abs/path/chatgpt-screen-recording.mp4", "a": 0.3,  "b": 2.1,  "start": 0.75, "dur": 1.1,  "cam": "ui"},
  {"name": "gen",    "file": "/abs/path/chatgpt-screen-recording.mp4", "a": 2.1,  "b": 20.8, "start": 1.85, "dur": 0.6,  "cam": "ui"},
  {"name": "reveal", "file": "/abs/path/chatgpt-screen-recording.mp4", "a": 20.8, "b": 22.2, "start": 2.45, "dur": 1.6,  "cam": "ui", "zoomTo": {"cam": "poster", "at": 0.7, "dur": 0.5}},
  {"name": "hw",     "file": "/abs/path/chatgpt-screen-recording.mp4", "a": 75.0, "b": 82.5, "start": 4.05, "dur": 2.55, "cam": "mid"},
  {"name": "voice",  "file": "/abs/path/chatgpt-screen-recording.mp4", "a": 47.5, "b": 61.0, "start": 6.6,  "dur": 3.15, "cam": "ui"}
 ],
 "end": {"start": 9.75, "seg": "hook", "cam": "poster", "scale": 1.1},
 "flashes": [3.15],
 "captions": [
  {"start": 0,    "end": 0.75, "pos": "low", "lines": [{"text": "هذا الإعلان سوّاه"}, {"text": "ChatGPT", "style": "y"}]},
  {"start": 0.75, "end": 1.9,  "lines": [{"text": "كتبتله وصف", "style": "y"}]},
  {"start": 1.9,  "end": 4.05, "pos": "low", "lines": [{"text": "وسوّالي إعلان كامل"}, {"text": "بثواني", "style": "y"}]},
  {"start": 4.05, "end": 6.6,  "lines": [{"text": "صوّرت الواجب"}, {"text": "وحلّه خطوة بخطوة", "style": "y"}]},
  {"start": 6.6,  "end": 9.75, "lines": [{"text": "وتحچي وياه"}, {"text": "بالصوت", "style": "y"}]}
 ],
 "cards": [
  {"start": 9.75, "end": 14.3, "items": [
    {"text": "ChatGPT Plus", "cls": "per", "at": 0.05},
    {"text": "بدل 20 دولار", "cls": "old", "at": 1.45, "strikeAt": 2.55},
    {"text": "15 ألف", "cls": "new", "at": 2.72},
    {"text": "بس بالشهر", "cls": "per", "at": 3.55}]},
  {"start": 14.3, "items": [
    {"text": "نفعّله على<br>إيميلك الشخصي", "cls": "sub", "at": 0.1},
    {"text": "راسلنا هسه", "cls": "btn", "at": 2.0, "pulse": true}]}
 ],
 "audio": {"bpm": 128, "fadeAt": 17.1,
  "whoosh": [0.75, 1.85, 2.45, 4.05, 6.6, 9.75, 14.3], "boom": [0.0, 3.15, 12.5, 16.3],
  "pop": [0.8, 4.1, 6.65, 9.8, 11.2, 13.3, 14.4], "ding": [[3.2, 1318], [12.55, 1568]], "tick": [12.3]}
};
