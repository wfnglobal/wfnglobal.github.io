import sys,subprocess,os,math,numpy as np,cv2,cairocffi as cairo
W,H,FPS=1080,1920,30; D=23.5
R='/home/claude/wfnglobal.github.io/'
def seg(t,a,b): u=max(0,min(1,(t-a)/(b-a))); return u*u*(3-2*u)
def text(c,s,y,size,a,it=False,space=0,gold=False):
    if a<=0: return
    c.select_font_face("Lora",1 if it else 0,0); c.set_font_size(size)
    ws=[c.text_extents(ch)[4] for ch in s] if space else None
    w=sum(ws)+space*(len(s)-1) if space else c.text_extents(s)[4]
    assert w<1000,(s,w)
    x=(W-w)/2
    def put(dx,dy,col):
        c.set_source_rgba(*col)
        if space:
            xx=x+dx
            for ch,cw in zip(s,ws): c.move_to(xx,y+dy); c.show_text(ch); xx+=cw+space
        else: c.move_to(x+dx,y+dy); c.show_text(s)
    for dx,dy in ((-3,0),(3,0),(0,-3),(0,3),(0,5),(0,8)): put(dx,dy,(0,0,0,.26*a))
    put(0,0,(1,.84,.55,a) if gold else (1,.96,.88,a))
LOGO=cairo.ImageSurface.create_from_png(R+'app/icons/icon-512.png')
def mark(c):
    c.save(); c.translate(44,52); c.arc(33,33,33,0,6.29); c.clip(); s=66/LOGO.get_width(); c.scale(s,s); c.set_source_surface(LOGO,0,0); c.paint(); c.restore()
    c.select_font_face("Lora",0,1); c.set_font_size(30); c.move_to(124,96); c.set_source_rgba(.97,.93,.84,.95); c.show_text("WFN")
rng=np.random.default_rng(11); M=[(rng.uniform(180,900),rng.uniform(0,1000),rng.uniform(1.2,3.4),rng.uniform(28,80),rng.uniform(0,6.3)) for _ in range(110)]
def compose(t,raw):
    a=np.frombuffer(raw,np.uint8).reshape(H,W,3)
    f=seg(t,0,1.0)
    if f<1: a=cv2.convertScaleAbs(a,alpha=f)
    a=cv2.cvtColor(a,cv2.COLOR_BGR2BGRA)
    im=cairo.ImageSurface.create_for_data(a,cairo.FORMAT_ARGB32,W,H); c=cairo.Context(im)
    m=seg(t,11.5,15.5)
    if m>0:
        for x,y0,s,v,ph in M:
            u=((y0+t*v)%1000)/1000; y=1250-u*850; xx=540+(x-540)*(.35+.65*u)+26*math.sin(t*.8+ph)
            al=m*math.sin(math.pi*u)*(.45+.35*math.sin(t*2+ph))
            if al<=0: continue
            c.arc(xx,y,s*2.8,0,6.29); c.set_source_rgba(1,.75,.35,al*.16); c.fill()
            c.arc(xx,y,s,0,6.29); c.set_source_rgba(1,.90,.62,al); c.fill()
    o=1-seg(t,4.5,5.0)
    text(c,"He owned all of Heaven.",285,74,seg(t,1.0,1.7)*o)
    text(c,"Then He chose a manger.",385,74,seg(t,2.5,3.2)*o,True)
    o=1-seg(t,9.2,9.7)
    text(c,"“…though he was rich,",285,58,seg(t,5.1,5.8)*o,True)
    text(c,"yet for your sakes",361,58,seg(t,6.1,6.8)*o,True)
    text(c,"he became poor…”",437,58,seg(t,6.9,7.6)*o,True,gold=True)
    text(c,"2 CORINTHIANS 8:9",520,30,seg(t,7.6,8.2)*o,space=7,gold=True)
    o=1-seg(t,14.3,14.8)
    text(c,"“Wherefore God also",250,60,seg(t,10.1,10.9)*o,True)
    text(c,"hath highly exalted him,",327,60,seg(t,10.5,11.3)*o,True)
    text(c,"and given him a name",404,60,seg(t,11.9,12.7)*o,True)
    text(c,"which is above every name.”",481,60,seg(t,13.0,13.8)*o,True,gold=True)
    text(c,"PHILIPPIANS 2:9",555,30,seg(t,13.6,14.2)*o,space=7,gold=True)
    o=1-seg(t,19.0,19.4)
    text(c,"“…that ye through his poverty",295,56,seg(t,15.1,15.9)*o,True)
    text(c,"might be rich.”",375,66,seg(t,16.3,17.1)*o,True,gold=True)
    text(c,"2 CORINTHIANS 8:9",455,30,seg(t,17.0,17.6)*o,space=7,gold=True)
    text(c,"Where is He asking you",270,66,seg(t,19.6,20.3))
    text(c,"to go lower first?",362,66,seg(t,19.6,20.3),gold=True)
    text(c,"Today’s study: Though He Was Rich",462,38,seg(t,20.5,21.1),True)
    text(c,"wfnglobal.org",525,34,seg(t,20.8,21.4),space=3)
    mark(c); im.flush(); return a
def one(t): return compose(t,subprocess.run(['./manger',str(int(t*FPS)),'1','30'],capture_output=True,check=True).stdout)
if sys.argv[1:2]==['preview']:
    ts=[float(x) for x in sys.argv[2:]]
    ims=[one(t)[...,:3] for t in ts]
    for n,x in enumerate(ims): cv2.imwrite(f"p{n}.png",x)
    cv2.imwrite("psheet.png",cv2.resize(np.hstack(ims),(270*len(ims),480),interpolation=cv2.INTER_AREA))
else:
    NF=int(D*FPS); SPLIT=288
    p1=subprocess.Popen(['./manger','0',str(SPLIT//2),'15'],stdout=subprocess.PIPE)
    p=subprocess.Popen(f"ffmpeg -v error -y -f rawvideo -pix_fmt bgra -s {W}x{H} -r {FPS} -i - -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p body.tmp.mp4".split(),stdin=subprocess.PIPE)
    p2=None; raw=None
    for i in range(NF):
        if i<SPLIT:
            if i%2==0: raw=p1.stdout.read(W*H*3)
        else:
            if p2 is None: p2=subprocess.Popen(['./manger',str(SPLIT),str(NF-SPLIT),'30'],stdout=subprocess.PIPE)
            raw=p2.stdout.read(W*H*3)
        p.stdin.write(compose(i/FPS,raw).tobytes())
        if i%30==0: print(i,flush=True)
    p.stdin.close(); assert p.wait()==0
    subprocess.run(['python3',R+'social/sound/wfn_sound.py','30.1','16.6','26.2','snd.wav'],check=True)
    subprocess.run(["ffmpeg","-v","error","-y","-t","6.6","-i",R+"social/posts/preach-to-your-own-soul-film.mp4","-i","body.tmp.mp4","-i","snd.wav","-filter_complex",
      "[0:v]scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:-1:-1,fps=30,fade=t=out:st=6.2:d=0.4,format=yuv420p,setsar=1[i];[1:v]setsar=1[b];[i][b]concat=n=2:v=1:a=0[v];[2:a]loudnorm=I=-14:TP=-1.2:LRA=11,aresample=44100[a]",
      "-map","[v]","-map","[a]","-c:v","libx264","-crf","19","-preset","veryfast","-c:a","aac","-b:a","192k","-t","30.1","out.tmp.mp4"],check=True)
    os.replace("out.tmp.mp4","WFN Though He Was Rich Reel.mp4")
    cv2.imwrite("WFN Though He Was Rich cover.png",one(17.2)[...,:3])
