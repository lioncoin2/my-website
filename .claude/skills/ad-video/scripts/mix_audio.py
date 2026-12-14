#!/usr/bin/env python3
"""Royalty-free procedural music + SFX bed, ducked under the voice, mixed to mono WAV.
Usage: python3 -I mix_audio.py <project_dir> <voice.mp3|none> <out.wav>
Reads window.AD.duration and window.AD.audio from <project_dir>/ad.config.js:
  audio: {bpm:128, music:0.16, sfx:0.35, fadeAt:17.1,
          whoosh:[cut times], boom:[big hits], pop:[text pops], ding:[[t,freq],...], tick:[strike times]}
Place whooshes ~0.2s BEFORE a cut (the function offsets it), booms on reveals/price, pops on caption pops.
Music is generated here, so there is no copyright risk (Meta/TikTok mute or reject unlicensed tracks)."""
import numpy as np, wave, subprocess, sys, json, re, os
proj, voice, outp = sys.argv[1], sys.argv[2], sys.argv[3]
cfg = json.loads(re.search(r'window\.AD\s*=\s*(\{.*\})\s*;?\s*$', open(os.path.join(proj,'ad.config.js'),encoding='utf-8').read(), re.S).group(1))
AU = cfg.get('audio', {})
SR=44100; DUR=cfg['duration']; N=int(SR*DUR)
rng=np.random.default_rng(7)
def env(n,a,d):  # attack/decay envelope
    t=np.arange(n)/SR; return np.minimum(1,t/max(a,1e-4))*np.exp(-t/d)
def add(buf,sig,t0,g=1.0):
    i=int(t0*SR); j=min(N,i+len(sig)); 
    if i<N: buf[i:j]+=sig[:j-i]*g
def lp(x,a):  # one-pole lowpass, a in (0,1)
    y=np.zeros_like(x); s=0.0
    for i in range(len(x)): s+=a*(x[i]-s); y[i]=s
    return y
# ---------- music ----------
bpm=AU.get('bpm',128); beat=60/bpm
mus=np.zeros(N)
def kick():
    n=int(.35*SR); t=np.arange(n)/SR; f=45+110*np.exp(-t*28)
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*9)
def clap():
    n=int(.2*SR); x=rng.standard_normal(n); x=x-lp(x,.25); return x*env(n,.001,.05)*.6
def hat():
    n=int(.06*SR); x=rng.standard_normal(n); x=x-lp(x,.6); return x*env(n,.0005,.012)*.35
K,C,H=kick(),clap(),hat()
roots=[57,53,60,55]  # A F C G (midi) per bar
def m2f(m): return 440*2**((m-69)/12)
t=0.0; b=0
while t<DUR:
    add(mus,K,t,0.9)
    if b%2==1: add(mus,C,t,0.7)
    add(mus,H,t+beat/2,1.0)
    bar=(b//4)%4; f=m2f(roots[bar]-24)
    n=int(beat*SR); tt=np.arange(n)/SR
    bass=np.sign(np.sin(2*np.pi*f*tt))*0.25+np.sin(2*np.pi*f*tt)*0.6
    add(mus,bass*np.minimum(1,tt/.01)*np.exp(-tt*5)*np.clip((tt-0.02)/0.06,0,1),t,0.45)
    t+=beat; b+=1
# pad chords
pad=np.zeros(N); bar_len=beat*4
for k in range(int(DUR/bar_len)+1):
    r=roots[k%4]; n=int(bar_len*SR); tt=np.arange(n)/SR
    ch=sum(np.sin(2*np.pi*m2f(r+iv)*tt+ph) for iv,ph in [(0,0),(4 if r in(60,53) else 3,1),(7,2),(12,3)])
    e=np.minimum(1,tt/.3)*np.minimum(1,(bar_len-tt)/.3)
    add(pad,ch*e*0.06,k*bar_len)
mus+=lp(pad,.08)
# ---------- sfx ----------
sfx=np.zeros(N)
def whoosh(d=0.4,up=True):
    n=int(d*SR); x=rng.standard_normal(n); tt=np.arange(n)/SR
    cut=np.linspace(.02,.5,n) if up else np.linspace(.5,.02,n)
    y=np.zeros(n); s=0
    for i in range(n): s+=cut[i]*(x[i]-s); y[i]=s
    e=np.sin(np.pi*tt/d)**2; return y*e*1.4
def boom():
    n=int(.9*SR); tt=np.arange(n)/SR; f=30+140*np.exp(-tt*14)
    s=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*3.5)
    c=rng.standard_normal(n)*np.exp(-tt*60)*.5
    return (s+c)*0.9
def pop():
    n=int(.08*SR); tt=np.arange(n)/SR; f=900*np.exp(-tt*30)+300
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*45)*.5
def ding(f0=1318):
    n=int(1.2*SR); tt=np.arange(n)/SR
    return (np.sin(2*np.pi*f0*tt)+.5*np.sin(2*np.pi*f0*2.01*tt)+.25*np.sin(2*np.pi*f0*3.02*tt))*np.exp(-tt*3.2)*.35
def tick():
    n=int(.02*SR); tt=np.arange(n)/SR; return np.sin(2*np.pi*2500*tt)*np.exp(-tt*300)*.4
for t in AU.get('whoosh',[]): add(sfx,whoosh(.35),t-0.2,0.6)
for t in AU.get('boom',[]): add(sfx,boom(),t,0.8)
for t in AU.get('pop',[]): add(sfx,pop(),t,0.7)
for d in AU.get('ding',[]):
    t,f=(d if isinstance(d,list) else [d,1318]); add(sfx,ding(f),t,0.7)
for t in AU.get('tick',[]):
    for k in range(8): add(sfx,tick(),t+k*0.021,1)
# ---------- voice + ducking ----------
vo=np.zeros(N)
if voice!='none':
    v=subprocess.run(['ffmpeg','-v','error','-i',voice,'-f','s16le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout
    x=np.frombuffer(v,np.int16).astype(np.float64)/32768; vo[:min(N,len(x))]=x[:N]
lvl=np.sqrt(np.convolve(vo**2,np.ones(2205)/2205,'same')); act=np.convolve(np.clip(lvl/0.02,0,1),np.ones(8820)/8820,'same')
duck=1-0.55*act
mus_n=mus/np.max(np.abs(mus))
fo=np.ones(N); i0=int(AU.get('fadeAt',DUR-0.7)*SR); fo[i0:]=np.linspace(1,0,N-i0)
mix=vo+mus_n*AU.get('music',0.16)*duck*fo+sfx*AU.get('sfx',0.35)
mix=mix/max(1,np.max(np.abs(mix))/0.97)
w=wave.open(outp,'w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
print('peak',round(float(np.max(np.abs(mix))),3))
