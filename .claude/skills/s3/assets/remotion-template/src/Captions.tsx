// Word-by-word "karaoke" captions for Arabic (RTL) voiceovers.
// Input: the Caption[] JSON that scripts/transcribe.py --json writes (same shape as
// @remotion/captions' Caption type). Words are grouped into short pages; the word
// being spoken is highlighted. Place it inside the safe zone (see production-rules).
import React from 'react';
import {useCurrentFrame, useVideoConfig} from 'remotion';

export type Caption = {text: string; startMs: number; endMs: number; timestampMs: number | null; confidence: number | null};

type Page = {startMs: number; endMs: number; words: Caption[]};

// New page after a pause, after sentence punctuation, or when a page is full,
// so each page reads as one phrase.
export const paginate = (caps: Caption[], maxWords = 4, gapMs = 450): Page[] => {
  const pages: Page[] = [];
  for (const c of caps) {
    const last = pages[pages.length - 1];
    const prev = last?.words[last.words.length - 1];
    const endsSentence = prev && /[.!?؟،,]$/.test(prev.text.trim());
    if (!last || last.words.length >= maxWords || endsSentence || (prev && c.startMs - prev.endMs > gapMs)) {
      pages.push({startMs: c.startMs, endMs: c.endMs, words: [c]});
    } else {
      last.words.push(c);
      last.endMs = c.endMs;
    }
  }
  return pages;
};

export const Captions: React.FC<{
  captions: Caption[];
  top?: number;            // px from top of the 1920 frame; keep inside the safe zone
  size?: number;
  color?: string;
  active?: string;         // colour of the word being spoken
  font?: string;
  maxWords?: number;
}> = ({captions, top = 1080, size = 78, color = '#ffffff', active = '#ffd54a', font = 'Lalezar', maxWords = 4}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const pages = React.useMemo(() => paginate(captions, maxWords), [captions, maxWords]);
  // Keep a page on screen until the next one starts, so text doesn't flicker off between words.
  const idx = pages.findIndex((p, i) => ms >= p.startMs && ms < (pages[i + 1]?.startMs ?? p.endMs + 400));
  if (idx < 0) return null;
  const page = pages[idx];
  return (
    <div style={{position: 'absolute', top, left: 80, right: 80, display: 'flex', justifyContent: 'center'}}>
      <div dir="rtl" style={{fontFamily: font, fontSize: size, lineHeight: 1.3, textAlign: 'center', color,
        textShadow: '0 4px 18px rgba(0,0,0,.45)'}}>
        {page.words.map((w, i) => {
          // Active until the next word starts (no two words lit at once).
          const next = page.words[i + 1];
          const on = ms >= w.startMs && ms < (next ? next.startMs : w.endMs + 80);
          return (
            <span key={i} style={{color: on ? active : color, display: 'inline-block',
              transform: `scale(${on ? 1.08 : 1})`, margin: '0 10px'}}>
              {w.text.trim()}
            </span>
          );
        })}
      </div>
    </div>
  );
};
