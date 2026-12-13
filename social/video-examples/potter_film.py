import sys,subprocess,os,math,numpy as np,cv2,cairocffi as cairo
W,H,FPS=1080,1920,30; D=23.5
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))+'/'
def seg(t,a,b): u=max(0,min(1,(t-a)/(b-a))); return u*u*(3-2*u)
def text(c,s,y,size,a,it=False,space=0,gold=False):
    if a<=0: return
    c.select_font_face("Lora",1 if it else 0,0); c.set_font_size(size)
    ws=[c.text_extents(ch)[4] for ch in s] if space else None
    w=sum(ws)+space*(len(s)-1) if space else c.text_extents(s)[4]
    assert w<1010,(s,w)
    x=(W-w)/2
    def put(dx,dy,col):
        c.set_source_rgba(*col)
        if space:
            xx=x+dx
            for ch,cw in zip(s,ws): c.move_to(xx,y+dy); c.show_text(ch); xx+=cw+space
        else: c.move_to(x+dx,y+dy); c.show_text(s)
    for dx,dy in ((-3,0),(3,0),(0,-3),(0,3),(0,5)): put(dx,dy,(0,0,0,.20*a))
    put(0,0,(1,.84,.55,a) if gold else (1,.96,.88,a))
LOGO=cairo.ImageSurface.create_from_png(R+'app/icons/icon-512.png')
def mark(c):
    c.save(); c.translate(44,52); c.arc(33,33,33,0,6.29); c.clip(); s=66/LOGO.get_width(); c.scale(s,s); c.set_source_surface(LOGO,0,0); c.paint(); c.restore()
    c.select_font_face("Lora",0,1); c.set_font_size(30); c.move_to(124,96); c.set_source_rgba(.97,.93,.84,.95); c.show_text("WFN")
rng=np.random.default_rng(5); M=[(rng.uniform(200,880),rng.uniform(0,900),rng.uniform(1.2,3.6),rng.uniform(25,80),rng.uniform(0,6.3)) for _ in range(120)]
def compose(t,raw):
    a=np.frombuffer(raw,np.uint8).reshape(H,W,3)
    f=seg(t,0,1.0)
    if f<1: a=cv2.convertScaleAbs(a,alpha=f)
    a=cv2.cvtColor(a,cv2.COLOR_BGR2BGRA)
    im=cairo.ImageSurface.create_for_data(a,cairo.FORMAT_ARGB32,W,H); c=cairo.Context(im)
    m=seg(t,12,16)
    if m>0:
        for x,y0,s,v,ph in M:
            u=((y0+t*v)%900)/900; y=1500-u*900; xx=x+28*math.sin(t*.8+ph)
            al=m*math.sin(math.pi*u)*(.45+.35*math.sin(t*2+ph))
            if al<=0: continue
            c.arc(xx,y,s*2.8,0,6.29); c.set_source_rgba(1,.75,.35,al*.16); c.fill()
            c.arc(xx,y,s,0,6.29); c.set_source_rgba(1,.90,.62,al); c.fill()
    o=1-seg(t,4.5,5.0)
    text(c,"You thought the crack",285,74,seg(t,1.0,1.7)*o)
    text(c,"was the end of you.",385,74,seg(t,2.5,3.2)*o,True)
    o=1-seg(t,9.2,9.7)
    text(c,"“…the vessel that he made of clay",270,54,seg(t,5.1,5.8)*o,True)
    text(c,"was marred in the hand",346,54,seg(t,6.1,6.8)*o,True)
    text(c,"of the potter:”",422,54,seg(t,6.1,6.8)*o,True)
    text(c,"JEREMIAH 18:4",505,30,seg(t,6.8,7.4)*o,space=7,gold=True)
    o=1-seg(t,13.3,13.8)
    text(c,"“…as the clay is",265,70,seg(t,10.1,10.9)*o,True)
    text(c,"in the potter’s hand,",355,70,seg(t,10.6,11.4)*o,True)
    text(c,"so are ye in mine hand…”",455,70,seg(t,11.8,12.6)*o,True,gold=True)
    text(c,"JEREMIAH 18:6",535,30,seg(t,12.3,12.9)*o,space=7,gold=True)
    o=1-seg(t,19.0,19.5)
    text(c,"“…so he made it again",300,72,seg(t,14.2,15.0)*o,True)
    text(c,"another vessel…”",400,72,seg(t,15.3,16.1)*o,True,gold=True)
    text(c,"JEREMIAH 18:4",485,30,seg(t,16.0,16.6)*o,space=7,gold=True)
    text(c,"Where do you need Him",270,70,seg(t,19.6,20.3))
    text(c,"to make you again?",362,70,seg(t,19.6,20.3),gold=True)
    text(c,"Today’s sermon: He Made It Again",462,40,seg(t,20.5,21.1),True)
    text(c,"wfnglobal.org",525,34,seg(t,20.8,21.4),space=3)
    mark(c); im.flush(); return a
def one(t): return compose(t,subprocess.run(['./potter',str(int(t*FPS)),'1','30'],capture_output=True,check=True).stdout)
if sys.argv[1:]==['preview']:
    ims=[one(t)[...,:3] for t in (3.9,8.0,13.0,17.5,22.0)]
    for n,x in enumerate(ims): cv2.imwrite(f"p{n}.png",x)
    cv2.imwrite("sheet.png",cv2.resize(np.hstack(ims),(2200,782),interpolation=cv2.INTER_AREA))
else:
    NF=int(D*FPS)
    src=subprocess.Popen(['./potter','0',str(NF),'30'],stdout=subprocess.PIPE)
    p=subprocess.Popen(f"ffmpeg -v error -y -f rawvideo -pix_fmt bgra -s {W}x{H} -r {FPS} -i - -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p body.tmp.mp4".split(),stdin=subprocess.PIPE)
    for i in range(NF): p.stdin.write(compose(i/FPS,src.stdout.read(W*H*3)).tobytes())
    p.stdin.close(); assert p.wait()==0
    subprocess.run(['python3',R+'social/sound/wfn_sound.py','30.1','16.6','26.2','snd.wav'],check=True)
    subprocess.run(["ffmpeg","-v","error","-y","-t","6.6","-i",R+"social/posts/preach-to-your-own-soul-film.mp4","-i","body.tmp.mp4","-i","snd.wav","-filter_complex",
      "[0:v]scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:-1:-1,fps=30,fade=t=out:st=6.2:d=0.4,format=yuv420p,setsar=1[i];[1:v]setsar=1[b];[i][b]concat=n=2:v=1:a=0[v];[2:a]loudnorm=I=-14:TP=-1.2:LRA=11,aresample=44100[a]",
      "-map","[v]","-map","[a]","-c:v","libx264","-crf","19","-preset","veryfast","-c:a","aac","-b:a","192k","-t","30.1","out.tmp.mp4"],check=True)
    os.replace("out.tmp.mp4","WFN He Made It Again Reel.mp4")
    cv2.imwrite("WFN He Made It Again cover.png",one(17.8)[...,:3])
