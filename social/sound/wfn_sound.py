import numpy as np,wave,subprocess
# WFN signature sound for the daily Bible study video (approved Dec 13, 2026).
# usage: python3 wfn_sound.py [duration] [reveal_at] [signoff_at] [out.wav]
#   times are seconds from the very start of the video, including the 6.6 s intro
#   reveal_at  = the transformation (horn rises just before it, deep drum on it)
#   signoff_at = the closing question (the five drum strokes return)
#   keep reveal_at >= 16.5, signoff_at >= reveal_at+9, duration >= signoff_at+3.9
import sys
a=sys.argv[1:]
D=float(a[0]) if a else 30.1; RV=float(a[1]) if len(a)>1 else 16.85; C=float(a[2]) if len(a)>2 else 26.2
OUT=a[3] if len(a)>3 else "wfn_sound.wav"
SR=44100; N=int(SR*D); rng=np.random.default_rng(5)
mix=np.zeros((N,2),np.float32); wet=np.zeros((N,2),np.float32)
def put(sig,at,gain=1,pan=0,rev=.25):
    i=int(at*SR); n=min(len(sig),N-i)
    if n<=0: return
    st=np.stack([sig[:n]*np.sqrt((1-pan)/2),sig[:n]*np.sqrt((1+pan)/2)],1).astype(np.float32)*gain*1.41
    mix[i:i+n]+=st; wet[i:i+n]+=st*rev
def tt(d): return np.arange(int(d*SR))/SR
def band(x,lo,hi):
    f=np.fft.rfftfreq(len(x),1/SR); X=np.fft.rfft(x); w=1/(1+(lo/(f+1e-3))**6)/(1+(f/hi)**6); return np.fft.irfft(X*w,len(x))
# --- talking drum: the squeezed cords bend every stroke, so it "speaks"
def tama(f,d=.55,bend=1.0):
    t=tt(d); pitch=f*(1+.16*bend*np.exp(-t/.045)-.035*np.clip((t-.12)/.3,0,1))
    ph=2*np.pi*np.cumsum(pitch)/SR
    s=np.sin(ph)*np.exp(-t/.21)+.5*np.sin(1.59*ph)*np.exp(-t/.09)+.28*np.sin(2.14*ph)*np.exp(-t/.06)+.14*np.sin(2.92*ph)*np.exp(-t/.04)
    s+=band(rng.standard_normal(len(t)),900,5000)*np.exp(-t/.008)*.5
    return (np.tanh(1.5*s)*np.minimum(1,t/.002)).astype(np.float32)
LOW,HIGH=118,186
def signature(at,g=.55):   # the tones of  Ọ̀rọ̀ Ìgbàgbọ́  (the word of faith): low low, low low HIGH
    for dt,f,a,dur,b in ((0,LOW,.85,.5,1),(.26,LOW,.75,.6,1),(.72,LOW,.85,.45,1),(.96,LOW*1.01,.8,.45,1),(1.22,HIGH,1.0,1.0,1.4)):
        put(tama(f,dur,b),at+dt,g*a,-.12,.3)
# --- deep frame drum
def boom(d=2.2,f=52):
    t=tt(d); ph=2*np.pi*np.cumsum(f*(1+1.4*np.exp(-t/.03)))/SR
    s=np.sin(ph)*np.exp(-t/.55)+band(rng.standard_normal(len(t)),60,420)*np.exp(-t/.09)*1.6
    return (np.tanh(1.3*s)*np.minimum(1,t/.003)).astype(np.float32)
# --- shofar: a rough ram's horn, scooping up into each note
def horn(notes,d):
    t=tt(d); f=np.zeros_like(t)+notes[0][1]
    for at,hz in notes[1:]: f+=(hz-f)*np.clip((t-at)/.09,0,1)*(t>=at)
    f*=1-.07*np.exp(-t/.16); f*=1+.006*np.sin(2*np.pi*5.3*t)*np.clip((t-.6)/.6,0,1)
    f*=1+.0035*band(rng.standard_normal(len(t)),2,30)*8
    ph=2*np.pi*np.cumsum(f)/SR; s=0
    for k in range(1,22):
        fk=k*notes[0][1]
        amp=(.25/k+np.exp(-((fk-900)/420)**2)+.55*np.exp(-((fk-1750)/500)**2)+.18*np.exp(-((fk-2900)/600)**2))/k**.25
        s=s+amp*np.sin(k*ph+k*.7)
    s=s/np.abs(s).max(); s+=band(rng.standard_normal(len(t)),700,3500)*.05
    env=np.minimum(1,t/.14)*np.clip((d-t)/.5,0,1)*(.8+.2*np.clip(t/(d*.7),0,1))
    return (np.tanh(1.6*s)*env).astype(np.float32)
# --- lyre / harp (plucked string)
def pluck(f,d=3.2):
    n=int(d*SR); P=int(round(SR/f)); buf=band(rng.standard_normal(P*8),80,3800)[:P]; buf/=np.abs(buf).max()
    out=np.empty(n+P,np.float32); out[:P]=buf; dec=np.exp(-P/SR/1.5)
    for i in range(P,n+P,P):
        prev=out[i-P:i]; nxt=dec*.5*(prev+np.roll(prev,1)); out[i:i+P]=nxt[:len(out[i:i+P])]
    return out[:n]*np.clip((d-tt(d))/.3,0,1).astype(np.float32)
D3,A3,D4,E4,Fs4,A4,B4,D5,E5,Fs5,A5=146.83,220,293.66,329.63,369.99,440,493.88,587.33,659.25,739.99,880
def roll(at,notes,step=.11,g=.3):
    for i,f in enumerate(notes): put(pluck(f),at+i*step,g,(i/(len(notes)-1)-.5)*.8 if len(notes)>1 else .1,.45)
# --- choir: voiced "ah", several singers to a note
def choir(at,d,freqs,g,attack=2.0,release=2.5):
    t=tt(d); L=np.zeros_like(t); R=np.zeros_like(t)
    for f in freqs:
        for v in range(4):
            fv=f*(1+rng.uniform(-.004,.004))*(1+.006*np.sin(2*np.pi*rng.uniform(4.6,5.8)*t+rng.uniform(0,6)))
            ph=2*np.pi*np.cumsum(fv)/SR+rng.uniform(0,6); s=0
            for k in range(1,int(3600/f)+1):
                h=k*f; a=(np.exp(-((h-700)/160)**2)+.6*np.exp(-((h-1100)/200)**2)+.22*np.exp(-((h-2700)/300)**2)+.35/k)/k**.5
                s=s+a*np.sin(k*ph)
            p=rng.uniform(-.8,.8); L+=s*(1-p)/2; R+=s*(1+p)/2
    env=np.clip(t/attack,0,1)**1.5*np.clip((d-t)/release,0,1)
    m=max(np.abs(L).max(),np.abs(R).max()); i=int(at*SR); n=min(len(t),N-i)
    st=(np.stack([L,R],1)/m*env[:,None]*g)[:n].astype(np.float32); mix[i:i+n]+=st; wet[i:i+n]+=st*.5
D3,A3,D4,E4,Fs4,A4,B4,D5,E5,Fs5,A5=146.83,220,293.66,329.63,369.99,440,493.88,587.33,659.25,739.99,880
# opening: the WFN signature, on every video (never change it)
signature(.55,.6); roll(2.35,[D3,A3,D4,Fs4,A4,D5],.14,.28); put(boom(2.0),2.35,.22,0,.3); roll(4.5,[A4,D5],.22,.2)
# the build: a steady march, low and far
for i in range(9): put(boom(.7,66 if i%2 else 58),RV-9.65+i*.52,.16+.008*i,0,.2)
put(tama(HIGH,1.0,1.5),RV-7.55,.42,.15,.45)
roll(RV-5.25,[D4,Fs4,A4,E5],.2,.26)
choir(RV-5.25,3.6,[D3],.10,1.5,1.2)
# the breath before the answer, then the horn
t=tt(1.6); put((band(rng.standard_normal(len(t)),500,7000)*(t/1.6)**3).astype(np.float32),RV-2.65,.14,0,.5)
put(horn([(0,293.66),(.75,440.0)],3.0),RV-1.95,.30,.05,.55)
put(boom(3.0,44),RV,.65,0,.4); roll(RV+.05,[D4,A4,D5,Fs5,A5],.07,.3)
choir(RV-.65,D-RV+.65,[D3,A3,D4,Fs4],.21,1.8,3.5)
for at,n in ((1.65,[B4,D5]),(2.65,[A4,Fs5]),(4.35,[D4,A4])): roll(RV+at,n,.16,.24)
roll(RV+6.45,[D4,Fs4,A4,D5],.17,.27); put(tama(LOW,.8),RV+7.05,.3,-.1,.4); roll(RV+7.75,[E5,D5],.3,.2)
# sign-off: the same five strokes
signature(C,.55); roll(C+1.6,[D3,A3,D4,Fs4,A4,D5,Fs5],.12,.24); put(boom(2.6),C+1.6,.3,0,.4)
# a large stone hall
ir_t=tt(2.8); out=mix.copy()
for c in range(2):
    ir=band(rng.standard_normal(len(ir_t)),150,5200)*np.exp(-ir_t/.62); ir[:int(.018*SR)]=0; ir/=np.sqrt((ir**2).sum())
    M=N+len(ir); out[:,c]+=np.fft.irfft(np.fft.rfft(wet[:,c],M)*np.fft.rfft(ir,M),M)[:N].astype(np.float32)*.85
tl=np.arange(N)/SR; out*=(np.clip(tl/.05,0,1)*np.clip((D-tl)/1.6,0,1))[:,None]
out/=np.abs(out).max(); out=np.tanh(1.35*out)/np.tanh(1.35)*.89
w=wave.open(OUT,"w"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
