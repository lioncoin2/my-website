import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, Easing} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {slide} from '@remotion/transitions/slide';
import {fade} from '@remotion/transitions/fade';
import '@fontsource/cairo/arabic-700.css';
import '@fontsource/cairo/latin-700.css';
import '@fontsource/cairo/latin-900.css';
import '@fontsource/lalezar/arabic-400.css';
import '@fontsource/lalezar/latin-400.css';
import {BRAND, C} from './brand';

type Tone = 'wine' | 'beige';
const LIGHT = 'Cairo, sans-serif';
const DISPLAY = 'Lalezar, Cairo, sans-serif';
const OUT = Easing.out(Easing.cubic);
const ramp = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: OUT});
const fg = (t: Tone) => (t === 'wine' ? C.cream : C.ink);

// ---------- background: vignette + tiled watermark ----------
const Bg: React.FC<{tone: Tone}> = ({tone}) => {
  const wine = tone === 'wine';
  const mark = `\u2066${BRAND.handle}\u2069  •  ${BRAND.name}  •  `;
  return (
    <AbsoluteFill style={{background: wine ? C.wine : C.beige, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: wine
        ? `radial-gradient(ellipse 70% 55% at 50% 42%, ${C.wineLight} 0%, ${C.wine} 55%, ${C.wineDark} 100%)`
        : 'radial-gradient(ellipse 70% 55% at 50% 40%, #f4ece0 0%, #e2d5c2 60%, #bfae96 100%)'}} />
      <div style={{position: 'absolute', left: -600, top: -600, width: 2400, height: 3200, transform: 'rotate(-30deg)', opacity: wine ? 0.04 : 0.045, fontFamily: LIGHT, fontWeight: 400, fontSize: 24, color: wine ? '#fff' : C.wine, lineHeight: '220px', whiteSpace: 'pre', overflow: 'hidden', direction: 'rtl'}}>
        {Array.from({length: 16}).map((_, i) => <div key={i} style={{marginRight: (i % 2) * 120}}>{mark.repeat(10)}</div>)}
      </div>
      <div style={{position: 'absolute', top: 70, width: '100%', textAlign: 'center', fontFamily: LIGHT, fontWeight: 700, fontSize: 28, color: wine ? 'rgba(239,229,214,.6)' : 'rgba(90,15,34,.55)'}}>
        <bdi dir="ltr">{BRAND.handle}</bdi> &nbsp;|&nbsp; {BRAND.name}
      </div>
    </AbsoluteFill>
  );
};

// whole line slides in horizontally with motion blur
const Line: React.FC<{text: string; tone: Tone; size?: number; at?: number; from?: 'left' | 'right' | 'snap'; light?: boolean}> = ({text, tone, size = 110, at = 0, from = 'right', light = false}) => {
  const f = useCurrentFrame();
  const p = ramp(f, at, at + (from === 'snap' ? 2 : 6));
  const dx = from === 'snap' ? 0 : (1 - p) * (from === 'right' ? 110 : -110);
  return (
    <div style={{direction: /[\u0600-\u06FF]/.test(text) ? 'rtl' : 'ltr', textAlign: 'center', fontFamily: light ? LIGHT : DISPLAY, fontWeight: light ? 700 : 400, fontSize: size, lineHeight: 1.25, color: fg(tone), opacity: p, transform: `translateX(${dx}px)`, filter: p >= 1 ? 'none' : `blur(${(1 - p) * 14}px)`}}>{text}</div>
  );
};

// highlight box opening from a thin centre line
const Box: React.FC<{text: string; tone: Tone; size?: number; at?: number}> = ({text, tone, size = 110, at = 0}) => {
  const f = useCurrentFrame();
  const p = ramp(f, at, at + 6);
  const x = (1 - p) * 50;
  return (
    <div style={{display: 'inline-block', clipPath: `inset(0 ${x}% 0 ${x}%)`, direction: /[\u0600-\u06FF]/.test(text) ? 'rtl' : 'ltr', fontFamily: DISPLAY, fontSize: size, lineHeight: 1.25, padding: `${size * 0.04}px ${size * 0.32}px 0`, background: tone === 'wine' ? C.cream : C.wine, color: tone === 'wine' ? C.wine : C.cream}}>{text}</div>
  );
};

// generic entrance: out of focus -> sharp, small rise + scale
const Enter: React.FC<{at?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at = 0, children, style}) => {
  const f = useCurrentFrame();
  const p = ramp(f, at, at + 10);
  return <div style={{position: 'absolute', opacity: p, filter: p >= 1 ? 'none' : `blur(${(1 - p) * 20}px)`, transform: `translateY(${(1 - p) * 60}px) scale(${0.9 + 0.1 * p})`, ...style}}>{children}</div>;
};

// frameless screenshot card with 3D tilt
const Card: React.FC<{src: string; w: number; x: number; y: number; rot?: number; ry?: number; rx?: number; at?: number; z?: number}> = ({src, w, x, y, rot = 0, ry = 0, rx = 0, at = 0, z = 1}) => (
  <Enter at={at} style={{left: x - w / 2, top: y, width: w, zIndex: z}}>
    <div style={{transform: `rotate(${rot}deg)`, borderRadius: w * 0.07, overflow: 'hidden', boxShadow: '0 50px 90px rgba(0,0,0,.45), 0 10px 24px rgba(0,0,0,.3)'}}>
      <Img src={staticFile(`screens/${src}.png`)} style={{display: 'block', width: '100%'}} />
    </div>
  </Enter>
);

// device used where the reference shows a hand-held phone
const Phone: React.FC<{src: string; w?: number; x?: number; y: number; at?: number}> = ({src, w = 560, x = 540, y, at = 0}) => {
  const f = useCurrentFrame();
  const p = ramp(f, at, at + 9);
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y + (1 - p) * 220, width: w, opacity: p, filter: p >= 1 ? 'none' : `blur(${(1 - p) * 16}px)`, transform: `rotate(${(1 - p) * -15}deg)`, borderRadius: w * 0.13, overflow: 'hidden', border: `${w * 0.03}px solid #0b0b0e`, boxShadow: '0 50px 90px rgba(0,0,0,.45)', background: '#000'}}>
      <Img src={staticFile(`screens/${src}.png`)} style={{display: 'block', width: '100%'}} />
    </div>
  );
};

const Prop: React.FC<{src: string; w: number; x: number; y: number; rot?: number; at?: number; sway?: number; z?: number}> = ({src, w, x, y, rot = 0, at = 0, sway = 0, z = 3}) => {
  const f = useCurrentFrame();
  return (
    <Enter at={at} style={{left: x - w / 2, top: y, width: w, zIndex: z}}>
      <Img src={staticFile(`props/${src}.png`)} style={{width: '100%', transform: `rotate(${rot + Math.sin(f / 10) * sway}deg)`, filter: 'drop-shadow(0 40px 40px rgba(0,0,0,.45))'}} />
    </Enter>
  );
};

const Stack: React.FC<{top: number; children: React.ReactNode; gap?: number}> = ({top, children, gap = 14}) => (
  <div style={{position: 'absolute', top, left: 50, right: 50, display: 'flex', flexDirection: 'column', alignItems: 'center', gap, zIndex: 10}}>{children}</div>
);

// slow push-in on the whole scene so nothing sits dead
const Scene: React.FC<{tone: Tone; d: number; children: React.ReactNode; push?: number}> = ({tone, d, children, push = 0.06}) => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, d], [1, 1 + push], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill>
      <Bg tone={tone} />
      <AbsoluteFill style={{transform: `scale(${s})`}}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};

const Fan: React.FC<{y: number; at?: number; w?: number; srcs?: [string, string, string]}> = ({y, at = 0, w = 400, srcs = ['dis_en_sheet', 'dis_en_b', 'dis_ar_sheet']}) => (
  <>
    <Card src={srcs[0]} w={w} x={260} y={y + 80} rot={-8} ry={22} at={at + 4} />
    <Card src={srcs[2]} w={w} x={820} y={y + 80} rot={8} ry={-22} at={at + 7} />
    <Card src={srcs[1]} w={w + 50} x={540} y={y} at={at} z={2} />
  </>
);

// ---------- scenes (durations from the reference, +6f overlap per transition) ----------
const T = 6;

const R1: React.FC<{d: number}> = ({d}) => (
  <Scene tone="wine" d={d}>
    <Stack top={200}>
      <Line text="حسابك" tone="wine" size={120} from="snap" />
      <Line text="بالإنستا" tone="wine" size={84} light at={15} />
      <Box text="تعطّل؟" tone="wine" size={120} at={28} />
    </Stack>
    <Fan y={930} at={4} />
  </Scene>
);

const R2: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  const rise = ramp(f, 4, 34);
  return (
    <AbsoluteFill>
      <Bg tone="beige" />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${rise * 55}%`, background: C.wine}} />
      <Stack top={230}>
        <Line text="الطعن مالتك" tone="beige" size={110} from="left" />
        <Line text="انرفض؟" tone="beige" size={130} from="snap" at={26} />
      </Stack>
      <Card src="dis_en_a" w={500} x={540} y={760} rot={-6} ry={10} at={6} z={3} />
    </AbsoluteFill>
  );
};

const R3: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  const s = ramp(f, 4, 14);
  return (
    <Scene tone="beige" d={d}>
      <Card src="sheet_ar2" w={380} x={180} y={260} rot={-16} ry={20} at={0} />
      <Card src="dis_en_b" w={380} x={920} y={300} rot={14} ry={-20} at={3} />
      <Card src="dis_en_sheet" w={360} x={200} y={1260} rot={10} ry={18} at={6} />
      <Card src="dis_ar_sheet" w={360} x={900} y={1240} rot={-10} ry={-18} at={8} />
      <div style={{position: 'absolute', left: 540 - 320, top: 640, width: 640, height: 640, borderRadius: '50%', background: C.wine, zIndex: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', direction: 'rtl', color: C.cream, transform: `scale(${0.6 + 0.4 * s})`, opacity: s, boxShadow: '0 30px 70px rgba(0,0,0,.35)'}}>
        <div style={{fontFamily: LIGHT, fontWeight: 700, fontSize: 60}}>لو حسابك صار</div>
        <div style={{fontFamily: DISPLAY, fontSize: 190, lineHeight: 1.1, opacity: ramp(f, 24, 28), transform: `scale(${1.3 - 0.3 * ramp(f, 24, 30)})`}}>نهائي</div>
      </div>
    </Scene>
  );
};

const R4: React.FC<{d: number}> = ({d}) => (
  <Scene tone="wine" d={d} push={0}>
    <Stack top={200}>
      <Line text="وما تعرف" tone="wine" size={84} light />
      <Line text="شلون ترجّعه؟" tone="wine" size={124} at={15} from="left" />
    </Stack>
    <Phone src="dis_en_b" y={720} at={2} />
  </Scene>
);

const R5: React.FC<{d: number}> = ({d}) => (
  <Scene tone="beige" d={d} push={0}>
    <Stack top={200}>
      <Line text="لا تشيل هم" tone="beige" size={110} />
      <Box text="بعد أكو حل" tone="beige" size={116} at={29} />
    </Stack>
    <Phone src="dis_en_b" y={720} at={-20} />
  </Scene>
);

const R6: React.FC<{d: number}> = ({d}) => (
  <Scene tone="beige" d={d} push={0.08}>
    <Stack top={190}>
      <Line text="إحنا نوفر لك" tone="beige" size={80} light />
      <Line text="خدمات كاملة" tone="beige" size={124} at={25} from="left" />
    </Stack>
    <Fan y={500} at={10} w={330} />
    <Stack top={1360}>
      <Line text="لاسترجاع حسابات" tone="beige" size={80} light at={48} />
      <Box text="الإنستا" tone="beige" size={116} at={82} />
    </Stack>
  </Scene>
);

const Row: React.FC<{label: string; sub: string; at: number}> = ({label, sub, at}) => {
  const f = useCurrentFrame();
  const p = ramp(f, at, at + 8);
  return (
    <div style={{width: 640, height: 116, borderRadius: 22, background: 'rgba(18,16,20,.85)', border: '1px solid rgba(255,255,255,.07)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px', direction: 'rtl', color: '#fff', opacity: p, filter: p >= 1 ? 'none' : `blur(${(1 - p) * 12}px)`, transform: `translateX(${(1 - p) * 120}px)`, boxShadow: '0 16px 40px rgba(0,0,0,.4)'}}>
      <div>
        <div style={{fontFamily: LIGHT, fontWeight: 900, fontSize: 40}}>{label}</div>
        <div style={{fontFamily: LIGHT, fontWeight: 700, fontSize: 24, opacity: 0.55}}>{sub}</div>
      </div>
      <div style={{fontSize: 46, opacity: 0.45}}>‹</div>
    </div>
  );
};
const R7: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  const draw = ramp(f, 10, 34);
  const L = 900;
  return (
    <Scene tone="wine" d={d}>
      <Stack top={230}>
        <Line text="حتى الحسابات" tone="wine" size={90} light />
        <Box text="المرتبطة" tone="wine" size={116} at={29} />
      </Stack>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M 215 808 H 165 V 1112 H 215 M 165 960 H 215" fill="none" stroke={C.cream} strokeOpacity={0.5} strokeWidth={4} strokeDasharray={L} strokeDashoffset={(1 - draw) * L} />
      </svg>
      <Stack top={750} gap={36}>
        <Row label="Instagram" sub="حساب الإنستا" at={14} />
        <Row label="Threads" sub="حساب ثريدز" at={20} />
        <Row label="WhatsApp" sub="حساب الواتساب" at={26} />
      </Stack>
      <Stack top={1480}>
        <Line text="والمشاكل الصعبة." tone="wine" size={96} at={50} from="left" />
      </Stack>
    </Scene>
  );
};

const R8: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  return (
    <Scene tone="beige" d={d} push={0.03}>
      {[0, 1, 2, 5, 6, 7].map((b) => {
        const p = ramp(f, b * 2, b * 2 + 12);
        const side = b % 2 ? 1 : -1;
        const w = 420 + ((b * 137) % 320);
        return <div key={b} style={{position: 'absolute', top: 300 + b * 160, left: (side > 0 ? 1080 - w * p : -w + w * p) + side * f * 1.5, width: w, height: 64, background: C.wine}} />;
      })}
      <Stack top={790}>
        <Line text="عدنا أكثر من طريقة" tone="beige" size={92} light at={10} />
        <Line text="للاسترجاع:" tone="beige" size={140} at={37} from="left" />
      </Stack>
    </Scene>
  );
};

const Rings: React.FC<{cx: number; cy: number; r: number; color: string}> = ({cx, cy, r, color}) => {
  const f = useCurrentFrame();
  return (
    <>
      {[0, 1, 2].map((i) => {
        const t = ((f + i * 14) % 42) / 42;
        return <div key={i} style={{position: 'absolute', left: cx - r, top: cy - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `3px solid ${color}`, opacity: 0.4 * (1 - t), transform: `scale(${1 + 0.6 * t})`}} />;
      })}
    </>
  );
};

const R9: React.FC<{d: number}> = ({d}) => (
  <Scene tone="wine" d={d}>
    <Rings cx={540} cy={640} r={330} color={C.cream} />
    <Prop src="handset" w={780} x={540} y={250} rot={-6} sway={3} at={0} />
    <Stack top={1330}>
      <Box text="استرجاع فوري" tone="wine" size={116} at={4} />
      <Line text="عن طريق موظف،" tone="wine" size={84} light at={28} />
    </Stack>
  </Scene>
);

const R10: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  const cw = 440, cx0 = 540, cy0 = 470;
  const lw = 640, k = lw / 1254;
  const gcx = 440 * k, gcy = 365 * k, gr = 292 * k;
  const cx = 640 + Math.sin(f / 22) * 50, cy = 900 + Math.cos(f / 26) * 40;
  const s = 1.8;
  const p = ramp(f, 8, 18);
  return (
    <Scene tone="beige" d={d} push={0.03}>
      <Stack top={200}>
        <Line text="استرجاع يدوي" tone="beige" size={124} />
      </Stack>
      <Card src="dis_en_a" w={cw} x={cx0} y={cy0} at={2} />
      <div style={{position: 'absolute', left: cx - gr, top: cy - gr, width: gr * 2, height: gr * 2, borderRadius: '50%', overflow: 'hidden', zIndex: 4, opacity: p}}>
        <Img src={staticFile('screens/dis_en_a.png')} style={{position: 'absolute', left: (cx0 - cw / 2 - cx) * s + gr, top: (cy0 - cy) * s + gr, width: cw * s}} />
      </div>
      <Img src={staticFile('props/lens.png')} style={{position: 'absolute', left: cx - gcx, top: cy - gcy, width: lw, zIndex: 5, opacity: p, filter: p >= 1 ? 'drop-shadow(0 30px 30px rgba(0,0,0,.4))' : `blur(${(1 - p) * 16}px) drop-shadow(0 30px 30px rgba(0,0,0,.4))`}} />
      <Stack top={1480}>
        <Line text="حسب حالة الحساب،" tone="beige" size={84} light at={28} />
      </Stack>
    </Scene>
  );
};

const R11: React.FC<{d: number}> = ({d}) => (
  <Scene tone="wine" d={d}>
    <Stack top={200}>
      <Line text="ونتابع وياك" tone="wine" size={84} light />
      <Box text="الطعونات" tone="wine" size={116} at={28} />
    </Stack>
    <Card src="dis_ar_sheet" w={300} x={420} y={540} rot={-6} at={10} z={1} />
    <Card src="dis_en_b" w={300} x={660} y={510} rot={6} at={14} z={1} />
    <Prop src="folder" w={860} x={540} y={660} at={2} />
    <Stack top={1500}>
      <Line text="والحسابات المرتبطة." tone="wine" size={88} at={46} from="left" />
    </Stack>
  </Scene>
);

const R12: React.FC<{d: number}> = ({d}) => {
  const f = useCurrentFrame();
  const n = Math.round(interpolate(f, [14, 56], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: OUT}));
  const p = ramp(f, 10, 20);
  return (
    <Scene tone="wine" d={d}>
      <Stack top={220}>
        <Line text="والأهم،" tone="wine" size={80} light />
        <Line text="أكو ضمان" tone="wine" size={130} at={6} />
      </Stack>
      <Rings cx={540} cy={960} r={260} color={C.cream} />
      <div style={{position: 'absolute', left: 280, top: 700, width: 520, height: 520, borderRadius: '50%', background: C.cream, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: LIGHT, fontWeight: 900, fontSize: 170, color: C.wine, opacity: p, transform: `scale(${0.8 + 0.2 * p})`}}>{n}%</div>
      <Stack top={1330}>
        <Line text="للحسابات النهائية" tone="wine" size={84} light at={40} />
        <Line text="اللي يشملها الضمان." tone="wine" size={84} light at={60} />
      </Stack>
    </Scene>
  );
};

const R13: React.FC<{d: number}> = ({d}) => (
  <Scene tone="beige" d={d} push={0.08}>
    <Stack top={190}>
      <Line text="لا تخسر حسابك" tone="beige" size={124} />
    </Stack>
    <Fan y={440} at={4} w={330} srcs={['sheet_ar2', 'dis_en_a', 'dis_en_sheet']} />
    <Stack top={1380}>
      <Line text="قبل لا تعرف" tone="beige" size={84} light at={39} />
      <Box text="شلون ممكن يرجع!" tone="beige" size={108} at={58} />
    </Stack>
  </Scene>
);

const R14: React.FC<{d: number}> = ({d}) => (
  <Scene tone="wine" d={d}>
    <Stack top={780} gap={20}>
      <Line text="راسلنا هسه،" tone="wine" size={140} from="snap" />
      <Box text={BRAND.handle} tone="wine" size={96} at={12} />
    </Stack>
  </Scene>
);

const R15: React.FC<{d: number}> = ({d}) => (
  <Scene tone="beige" d={d} push={0}>
    <Stack top={200}>
      <Line text="وخلي استرجاع حسابك" tone="beige" size={80} light />
      <Line text="خطوتنا الجاية" tone="beige" size={124} at={40} from="left" />
      <Line text="وارجع لشغلك" tone="beige" size={84} light at={80} />
    </Stack>
    <Phone src="dis_en_b" y={900} at={2} />
  </Scene>
);

const R16: React.FC<{d: number}> = ({d}) => (
  <Scene tone="beige" d={d} push={0}>
    <Stack top={210} gap={10}>
      <Box text="تواصل ويانا على إنستغرام" tone="beige" size={52} at={0} />
      <div style={{fontFamily: LIGHT, fontWeight: 900, fontSize: 170, color: C.ink, lineHeight: 1.15}}><Line text={BRAND.handle} tone="beige" size={170} at={58} /></div>
      <Line text={BRAND.name} tone="beige" size={80} at={112} />
      <div dir="ltr"><Line text={BRAND.phone} tone="beige" size={72} light at={128} /></div>
    </Stack>
    <Phone src="dis_en_b" y={900} at={-20} />
  </Scene>
);

type Sc = {c: React.FC<{d: number}>; d: number; t?: 'up' | 'left' | 'right' | 'dip' | 'cut'};
const ALL: (Sc & {only?: 'guarantee'})[] = [
  {c: R1, d: 54}, {c: R2, d: 50, t: 'up'}, {c: R3, d: 42, t: 'right'}, {c: R4, d: 46, t: 'dip'},
  {c: R5, d: 64, t: 'cut'}, {c: R6, d: 104, t: 'left'}, {c: R7, d: 99, t: 'cut'}, {c: R8, d: 69, t: 'right'},
  {c: R9, d: 67, t: 'right'}, {c: R10, d: 69, t: 'up'}, {c: R11, d: 92, t: 'cut'},
  {c: R12, d: 144, t: 'right', only: 'guarantee'},
  {c: R13, d: 97, t: 'dip'}, {c: R14, d: 32, t: 'right'}, {c: R15, d: 114, t: 'up'}, {c: R16, d: 177, t: 'cut'},
];
const SCENES = ALL.filter((s) => s.only !== 'guarantee' || BRAND.guarantee);
export const TOTAL = SCENES.reduce((a, s) => a + s.d, 0);

const pres = (t: Sc['t']) =>
  t === 'up' ? slide({direction: 'from-bottom'}) : t === 'left' ? slide({direction: 'from-left'}) : t === 'right' ? slide({direction: 'from-right'}) : fade();

export const Ad: React.FC = () => (
  <AbsoluteFill style={{background: C.wine}}>
    <TransitionSeries>
      {SCENES.map((s, i) => {
        const next = SCENES[i + 1];
        const len = s.d + (next && next.t !== 'cut' ? T : 0);
        return [
          i > 0 && s.t !== 'cut' ? <TransitionSeries.Transition key={`t${i}`} presentation={pres(s.t)} timing={linearTiming({durationInFrames: T, easing: OUT})} /> : null,
          <TransitionSeries.Sequence key={`s${i}`} durationInFrames={len}>
            <s.c d={len} />
          </TransitionSeries.Sequence>,
        ];
      })}
    </TransitionSeries>
    <Audio src={staticFile('audio/vo.mp3')} />
  </AbsoluteFill>
);
