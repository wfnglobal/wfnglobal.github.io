// WFN daily study video, Dec 25: "Though He Was Rich". A ray-marched wooden manger in a night barn.
// At the word it turns to gold from the feet up, lights from within, and rises.
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define W 1080
#define H 1920
typedef struct{float x,y,z;}v3;
static inline v3 V(float x,float y,float z){v3 r={x,y,z};return r;}
static inline v3 ad(v3 a,v3 b){return V(a.x+b.x,a.y+b.y,a.z+b.z);} static inline v3 sb(v3 a,v3 b){return V(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline v3 ml(v3 a,float s){return V(a.x*s,a.y*s,a.z*s);} static inline v3 mm(v3 a,v3 b){return V(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline float dt(v3 a,v3 b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline float ln(v3 a){return sqrtf(dt(a,a));}
static inline v3 nr(v3 a){return ml(a,1/sqrtf(dt(a,a)+1e-12f));}
static inline v3 cr(v3 a,v3 b){return V(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline float cl(float x){return x<0?0:x>1?1:x;}
static inline float sm(float t,float a,float b){float u=cl((t-a)/(b-a));return u*u*(3-2*u);}
static inline v3 mx(v3 a,v3 b,float u){return ad(a,ml(sb(b,a),u));}
static inline float mxf(float a,float b,float u){return a+(b-a)*u;}
static float hsh(int x,int y){unsigned h=x*374761393u+y*668265263u;h=(h^(h>>13))*1103515245u;return (h^(h>>16))/4294967295.0f;}
static float vn(float x,float y){int X=floorf(x),Y=floorf(y);float fx=x-X,fy=y-Y;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);
 return (hsh(X,Y)*(1-fx)+hsh(X+1,Y)*fx)*(1-fy)+(hsh(X,Y+1)*(1-fx)+hsh(X+1,Y+1)*fx)*fy;}
static float fbm(float x,float y){float s=0,a=.5f;for(int i=0;i<5;i++){s+=a*vn(x,y);x*=2.03f;y*=2.03f;a*=.5f;}return s;}
static float fbm3(float x,float y){float s=0,a=.5f;for(int i=0;i<3;i++){s+=a*vn(x,y);x*=2.03f;y*=2.03f;a*=.5f;}return s;}

typedef struct{float t,yaw,cy,sy,lift,front,dawn,ig;}St; static St S;
static v3 E,FW,RT,UP; static float F;
static v3 LK,LC,AMB,PP; static float ZW=1.7f;
static const v3 PC={1.0f,.80f,.45f};

static St state(float t){St s;s.t=t;
 s.dawn=.04f+.10f*sm(t,0,9)+.86f*sm(t,10.0f,17.0f);
 s.front=-.12f+1.20f*sm(t,10.0f,15.0f);
 s.yaw=.55f+.72f*sm(t,10.8f,23.5f);
 s.cy=cosf(s.yaw); s.sy=sinf(s.yaw);
 s.lift=.24f*sm(t,12.8f,21.0f)+.010f*sinf(t*1.4f)*sm(t,14,17);
 s.ig=sm(t,10.4f,15.5f); return s;}

static inline v3 toLocal(v3 p){p.y-=S.lift;return V(S.cy*p.x-S.sy*p.z,p.y,S.sy*p.x+S.cy*p.z);}
static inline v3 toWorldDir(v3 q){return V(S.cy*q.x+S.sy*q.z,q.y,-S.sy*q.x+S.cy*q.z);}
static float sdBox(v3 p,v3 b){v3 q=V(fabsf(p.x)-b.x,fabsf(p.y)-b.y,fabsf(p.z)-b.z);v3 m=V(fmaxf(q.x,0),fmaxf(q.y,0),fmaxf(q.z,0));return ln(m)+fminf(fmaxf(q.x,fmaxf(q.y,q.z)),0);}
static float sdSeg(v3 p,v3 a,v3 b,float r){v3 pa=sb(p,a),ba=sb(b,a);float h=cl(dt(pa,ba)/dt(ba,ba));v3 d=sb(pa,ml(ba,h));return ln(d)-r;}
static float strand(v3 q);
/* object in local coords; mat 0 legs, 1 trough, 2 straw */
static float mapl(v3 q,int*mat){
 float tp=1+.26f*cl((q.y-.50f)/.32f);
 float outer=(sdBox(V(q.x/tp,q.y-.66f,q.z/tp),V(.72f,.15f,.26f))-.02f)*tp*.85f;
 float inner=sdBox(V(q.x/tp,q.y-.80f,q.z/tp),V(.63f,.19f,.18f))*tp*.85f;
 float tr=fmaxf(outer,-inner);
 float lg=1e9f; for(int s=-1;s<=1;s+=2){float zf=.16f*s;
  lg=fminf(lg,sdSeg(q,V(-.58f,.045f,zf),V(.58f,.58f,zf),.040f)); lg=fminf(lg,sdSeg(q,V(-.58f,.58f,zf),V(.58f,.045f,zf),.040f));}
 lg=fminf(lg,sdSeg(q,V(0,.31f,-.16f),V(0,.31f,.16f),.03f));
 v3 e=V(q.x/.62f,(q.y-.74f)/.21f,q.z/.175f); float k0=ln(e); v3 e2=V(e.x/.62f,e.y/.21f,e.z/.175f); float k1=ln(e2)+1e-6f;
 float st=k0*(k0-1)/k1;
 st-= (.0012f*strand(q)+.016f*sinf(q.x*11+1)*sinf(q.z*23+q.x*4))*cl((q.y-.62f)*8);
 st*=.75f;
 float d=tr; int m=1; if(lg<d){d=lg;m=0;} if(st<d){d=st;m=2;}
 if(mat)*mat=m; return d;}
static inline float mapw(v3 p,int*mat){return mapl(toLocal(p),mat);}
static v3 BC; static const float BR=1.25f;
static int sph(v3 ro,v3 rd,float*t0,float*t1){v3 oc=sb(ro,BC);float b=dt(oc,rd),c=dt(oc,oc)-BR*BR,h=b*b-c;if(h<0)return 0;h=sqrtf(h);*t0=-b-h;*t1=-b+h;if(*t1<0)return 0;if(*t0<.001f)*t0=.001f;return 1;}
static int march(v3 ro,v3 rd,float tmax,float*th){float t0,t1;if(!sph(ro,rd,&t0,&t1))return 0;float t=t0;if(t1>tmax)t1=tmax;
 for(int i=0;i<120;i++){float d=mapw(ad(ro,ml(rd,t)),0);if(d<.0006f*(1+t*.3f)){*th=t;return 1;}t+=d;if(t>t1)return 0;}return 0;}
static float shadow(v3 ro,v3 rd,float tmax,float k){float t0,t1;if(!sph(ro,rd,&t0,&t1))return 1;float t=t0;if(t1>tmax)t1=tmax;float res=1;
 for(int i=0;i<48;i++){float h=mapw(ad(ro,ml(rd,t)),0);if(h<.0005f)return 0;res=fminf(res,k*h/t);t+=fminf(fmaxf(h,.012f),.25f);if(t>t1)break;}
 res=cl(res);return res*res*(3-2*res);}
static v3 nrm(v3 p){const float e=.0008f;v3 a=V(1,-1,-1),b=V(-1,-1,1),c=V(-1,1,-1),d=V(1,1,1);
 v3 n=ad(ad(ml(a,mapw(ad(p,ml(a,e)),0)),ml(b,mapw(ad(p,ml(b,e)),0))),ad(ml(c,mapw(ad(p,ml(c,e)),0)),ml(d,mapw(ad(p,ml(d,e)),0))));return nr(n);}
static v3 env(v3 d){
 float dw=S.dawn,ig=S.ig; float h=d.y;
 v3 top=mx(V(.020f,.035f,.060f),V(.50f,.38f,.22f),dw), hor=mx(V(.05f,.08f,.11f),V(.85f,.62f,.34f),dw), flo=mx(V(.012f,.018f,.026f),V(.30f,.20f,.10f),dw);
 v3 c= h>0? mx(hor,top,powf(cl(h),.6f)) : mx(hor,flo,powf(cl(-h*2),.7f));
 c=ml(c,1+.35f*d.z); if(d.z>0){ float bars=.35f+.65f*powf(.5f+.5f*sinf(atan2f(d.x,d.z)*13),2); c=ml(c,mxf(1,bars,cl(d.z*2))); }
 if(d.y>0){ c=ml(c,.5f+.5f*cl((vn(d.x*5+7,d.z*5)-.35f)*3)); }
 float kl=powf(cl(dt(d,LK)),28); c=ad(c,ml(LC,kl*2.2f));
 c=ad(c,ml(V(1.0f,.90f,.70f),powf(cl(d.y),3)*1.1f*ig));
 c=ad(c,ml(PC,powf(cl(-d.y),2)*.35f*ig));
 return c;}
/* wood on the manger */
static float sprof(v3 q,float*tone){float cx=floorf(q.x/.16f),cz=floorf(q.z/.11f); float a=(hsh((int)cx,(int)cz)-.5f)*1.9f+.08f*sinf(q.z*30);
 float ca=cosf(a),sa=sinf(a); float u=(q.z*ca-q.x*sa)*170.f+hsh((int)cx,(int)cz+9)*50, v=(q.x*ca+q.z*sa)*8.f;
 float id=floorf(u); float fr=u-id; *tone=hsh((int)id,(int)floorf(v+hsh((int)id,3)*5)); return sinf(3.14159f*fr);}
static float strand(v3 q){float t;float p=sprof(q,&t);return p;}
static float grain(v3 q){return vn(q.x*1.6f+q.z*.8f+2.5f*vn(q.y*3,q.z*3),q.y*46+q.z*19);}
static v3 objcol(v3 p,v3 n,v3 rd,int depth,int mat){
 v3 q=toLocal(p); float ig=S.ig;
 v3 nl_=V(S.cy*n.x-S.sy*n.z,n.y,S.sy*n.x+S.cy*n.z);
 /* bump from grain, wood only */
 float g=grain(q);
 if(mat!=2){ float e=.004f; float gx=grain(V(q.x+e,q.y,q.z))-g,gy=grain(V(q.x,q.y+e,q.z))-g,gz=grain(V(q.x,q.y,q.z+e))-g;
   v3 gr=V(gx,gy,gz); gr=sb(gr,ml(nl_,dt(gr,nl_))); v3 nb=nr(sb(nl_,ml(gr,.55f))); n=nr(toWorldDir(nb)); }
 else { float e=.0015f; float h0=strand(q),hx=strand(V(q.x+e,q.y,q.z))-h0,hy=strand(V(q.x,q.y+e,q.z))-h0,hz=strand(V(q.x,q.y,q.z+e))-h0;
   v3 gr=V(hx,hy,hz); gr=sb(gr,ml(nl_,dt(gr,nl_))); v3 nb=nr(sb(nl_,ml(gr,.05f))); n=nr(toWorldDir(nb)); }
 float hw=q.y+.045f*(vn(q.x*5,q.z*5+q.y*3)-.5f);
 float gm=sm(S.front-hw,0,.035f);
 float edge=expf(-powf((S.front-hw-.012f)/.030f,2))*(S.front>-.1f&&S.front<1.1f?1:0);
 /* wood albedo */
 v3 wood;
 { float groove=1; if(mat==1){ float fy=fabsf(fmodf(q.y-.51f+.5f,.105f)-.0525f); groove=.55f+.45f*sm(fy,0,.012f); }
   v3 w0=V(.30f,.185f,.100f),w1=V(.47f,.31f,.17f); wood=mx(w0,w1,cl(g*1.3f)); wood=ml(wood,groove*(.8f+.4f*vn(q.x*9,q.y*7))); }
 v3 straw; { float tn; float r=sprof(q,&tn); straw=mx(V(.10f,.055f,.018f),mx(V(.62f,.40f,.12f),V(.95f,.72f,.28f),tn),cl(r*1.6f-.25f)); }
 v3 base= mat==2? straw: wood;
 /* lighting */
 float sh=shadow(ad(p,ml(n,.004f)),LK,4,9); float nlk=cl(dt(n,LK));
 /* ambient occlusion */
 float ao=1; for(int i=1;i<=4;i++){float dd=.07f*i; ao-=(dd-mapw(ad(p,ml(n,dd)),0))*(.6f/ i);} ao=cl(ao);
 v3 lamb=ad(ml(LC,nlk*sh),ml(AMB,(.55f+.45f*n.y)*ao));
 /* inner light from the straw */
 v3 pl=sb(PP,p); float d2=dt(pl,pl); v3 pd=ml(pl,1/sqrtf(d2)); float att=ig*2.6f/(.35f+d2);
 lamb=ad(lamb,ml(PC,cl(dt(n,pd))*att*(.4f+.6f*ao)));
 v3 woodc=mm(base,lamb);
 { v3 hh=nr(sb(LK,rd)); woodc=ad(woodc,ml(LC,powf(cl(dt(n,hh)),24)*.10f*sh*(mat==2?.5f:1))); }
 if(mat==2){ /* straw: ignites last, from within */
   float em=sm(S.front-q.y,.0f,.25f)*ig; v3 gs=mx(V(1.0f,.74f,.30f),V(1.0f,.88f,.60f),cl(q.y-.8f)*4);
   v3 gold=ad(mm(V(.95f,.72f,.30f),lamb), ml(gs,em*.62f*(.45f+.55f*strand(q))));
   v3 out=mx(woodc,gold,gm); return ad(out,ml(V(1,.85f,.5f),edge*.8f)); }
 /* polished gold */
 v3 R=nr(sb(rd,ml(n,2*dt(rd,n)))); v3 rc; float th;
 if(depth==0 && march(ad(p,ml(n,.01f)),R,3.0f,&th)){ v3 pp=ad(ad(p,ml(n,.01f)),ml(R,th)); v3 nn=nrm(pp); int m2; mapw(pp,&m2);
    float nl2=cl(dt(nn,LK)); v3 gl=mm(V(.9f,.65f,.26f),ad(ml(LC,nl2*.7f),ml(AMB,.8f)));
    v3 pd2=sb(PP,pp); float dd2=dt(pd2,pd2); gl=ad(gl,ml(mm(PC,V(.9f,.7f,.3f)),cl(dt(nn,nr(pd2)))*S.ig*2.6f/(.35f+dd2)));
    if(m2==2) gl=ad(gl,ml(V(1,.85f,.5f),S.ig*1.3f));
    rc=gl; } else rc=env(R);
 float fr=powf(1-cl(-dt(rd,n)),4);
 v3 F0=V(1.0f,.74f,.32f); v3 gold=mm(rc,mx(F0,V(1,.95f,.85f),fr*.5f)); gold=ml(gold,.45f+.55f*ao);
 gold=ad(gold,ml(LC,powf(cl(dt(n,nr(sb(LK,rd)))),90)*1.5f*sh));
 gold=ad(gold,mm(V(.12f,.08f,.03f),lamb));
 v3 out=mx(woodc,gold,gm); return ad(out,ml(V(1,.8f,.4f),edge*1.3f));}

static void floortex(v3 p,v3*alb,float*rough,float*bump){
 float row=floorf(p.z/.85f); float off=((int)row&1)*.5f; float u=(p.x/1.2f)+off; float col=floorf(u); float fx=u-col, fz=p.z/.85f-row;
 float m=fminf(fminf(fx*1.2f,(1-fx)*1.2f),fminf(fz*.85f,(1-fz)*.85f));
 float line=sm(m,.004f,.020f);
 float h=hsh((int)col,(int)row); float f=fbm(p.x*2.5f,p.z*2.5f);
 v3 a=mx(V(.075f,.085f,.095f),V(.150f,.150f,.150f),f); a=ml(a,.8f+.35f*h); a=mx(a,V(.12f,.10f,.085f),cl((fbm(p.x*1.1f+9,p.z*1.1f)-.5f)*2)*.5f);
 *alb=ml(a,(.25f+.75f*line)*1.7f); *rough=.25f+.5f*(1-f); *bump=line;}
static void walltex(v3 p,v3*alb,v3*nn){
 float u=p.x/.26f+.31f; float id=floorf(u); float fx=u-id;
 float seam=sm(fx,.0f,.055f)*sm(1-fx,.0f,.055f);
 float tint=hsh((int)id,7); float gr=fbm3(p.x*14+id*13.7f,p.y*.9f+id*3);
 float fine=vn(p.x*160+id*31,p.y*3.2f);
 v3 a=mx(V(.075f,.058f,.048f),V(.185f,.130f,.092f),cl(gr*1.3f)); a=ml(a,(.7f+.5f*tint)*(.82f+.3f*fine));
 float nailD=1e9f; for(int k=0;k<3;k++){float yn=.40f+k*.78f;float dx=(fx-.5f)*.26f,dy=p.y-yn; nailD=fminf(nailD,sqrtf(dx*dx+dy*dy));}
 a=mx(a,V(.03f,.03f,.035f),1-sm(nailD,.008f,.016f));
 a=ml(a,.18f+.82f*seam);
 float e=.01f; float gx=fbm3((p.x+e)*14+id*13.7f,p.y*.9f+id*3)-gr, gy=fbm3(p.x*14+id*13.7f,(p.y+e)*.9f+id*3)-gr;
 *nn=nr(V(-gx*2.2f - (seam<.9f?(fx<.5f?-1:1)*.6f*(1-seam):0),-gy*2.2f,-1)); *alb=a;}
static v3 trace(v3 ro,v3 rd,int depth);
static v3 lightPlane(v3 p,v3 n,v3 alb,float spec,float pw,v3 rd,int pl,int depth,float rough){
 float poolr= pl==0? (p.x*p.x+p.z*p.z)/(2*2.1f*2.1f) : (p.x*p.x+(p.y-.55f)*(p.y-.55f)*.8f)/(2*2.6f*2.6f);
 float pool=.20f+.80f*expf(-poolr);
 float sh=shadow(ad(p,ml(n,.004f)),LK,9,7);
 float nl=cl(dt(n,LK));
 v3 c=mm(alb,ad(ml(LC,nl*sh*pool),ml(AMB,.8f)));
 if(S.ig>.01f){ v3 pv=sb(PP,p);float d2=dt(pv,pv);v3 pd=ml(pv,1/sqrtf(d2)); float ndl=cl(dt(n,pd));
   if(ndl>0){ float ps=shadow(ad(p,ml(n,.004f)),pd,sqrtf(d2)-.05f,6); c=ad(c,mm(alb,ml(PC,ndl*S.ig*3.0f*ps/(.6f+d2)))); } }
 v3 hh=nr(sb(LK,rd)); float sp=powf(cl(dt(n,hh)),pw)*spec*sh*pool; c=ad(c,ml(LC,sp));
 if(pl==0 && depth==0){ /* wet stone: the room is mirrored in it */
   v3 R=nr(sb(rd,ml(n,2*dt(rd,n)))); float fr=.05f+.95f*powf(1-cl(-dt(rd,n)),5); float k=(.10f+.9f*fr)*(1-rough)*.9f; float th; v3 rc;
   if(march(ad(p,V(0,.004f,0)),R,6,&th)){ v3 pp=ad(ad(p,V(0,.004f,0)),ml(R,th)); v3 nn=nrm(pp);int m2; mapw(pp,&m2); rc=objcol(pp,nn,R,1,m2);} else rc=env(R);
   c=mx(c,rc,cl(k)); }
 return c;}
static v3 trace(v3 ro,v3 rd,int depth){
 float th;
 float tw= rd.z>1e-4f? (ZW-ro.z)/rd.z : 1e9f; float tf= rd.y<-1e-4f? -ro.y/rd.y : 1e9f;
 float tp=fminf(tw,tf);
 if(march(ro,rd,tp,&th)){ v3 p=ad(ro,ml(rd,th)); int m; mapw(p,&m); v3 n=nrm(p); return objcol(p,n,rd,depth,m); }
 if(tp>1e8f) return env(rd);
 v3 p=ad(ro,ml(rd,tp)); v3 c;
 if(tw<tf){ v3 alb,n; walltex(p,&alb,&n); c=lightPlane(p,n,alb,.10f,12,rd,1,depth,.8f); }
 else { v3 alb;float rg,bp; floortex(p,&alb,&rg,&bp); c=lightPlane(p,V(0,1,0),alb,.35f*bp,40,rd,0,depth,rg); }
 float dist=tp; float fog=1-expf(-dist*.045f); c=mx(c,mx(V(.02f,.03f,.045f),V(.30f,.22f,.12f),S.dawn),fog*.35f);
 return c;}

int main(int argc,char**argv){
 int first=atoi(argv[1]),n=atoi(argv[2]); float fps=atof(argv[3]);
 static unsigned char out[W*H*3]; static v3 img[W*H];
 for(int fr=first;fr<first+n;fr++){
  S=state(fr/fps); float t=S.t;
  F=2380+130*sm(t,0,23.5f);
  E=V(0,1.30f,-4.7f); v3 T=V(0,.60f+.10f*sm(t,12,22),0); FW=nr(sb(T,E)); RT=nr(cr(V(0,1,0),FW)); UP=cr(FW,RT);
  float d=S.dawn; v3 kc0=V(.55f,.72f,1.0f),kc1=V(1.35f,1.05f,.72f);
  LC=ml(mx(kc0,kc1,d),mxf(1.35f,1.2f,d)); LK=nr(mx(V(-.75f,.46f,-.40f),V(-.82f,.30f,-.46f),d));
  AMB=mx(V(.035f,.058f,.095f),V(.20f,.15f,.10f),d);
  BC=V(0,.5f+S.lift,0); PP=V(0,.98f+S.lift,0);
  float pcx,pcy,ptx,pty; { v3 v=sb(V(0,.55f+S.lift,0),E);float z=dt(v,FW);pcx=540+F*dt(v,RT)/z;pcy=960-F*dt(v,UP)/z; v=sb(V(0,.95f+S.lift,0),E);z=dt(v,FW);ptx=540+F*dt(v,RT)/z;pty=960-F*dt(v,UP)/z; }
  float srad=F*1.45f/ln(sb(BC,E));
  #pragma omp parallel for schedule(dynamic,4)
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){
   float dx=x-pcx,dy=y-pcy; int near=(dx*dx+dy*dy)<srad*srad; v3 acc=V(0,0,0); int ns=near?4:1;
   for(int s=0;s<ns;s++){ float ox=near?((s&1)?.25f:-.25f):0, oy=near?((s&2)?.25f:-.25f):0;
    v3 rd=nr(ad(ad(ml(FW,F),ml(RT,x+.5f+ox-540)),ml(UP,960-(y+.5f+oy)))); acc=ad(acc,trace(E,rd,0)); }
   acc=ml(acc,1.0f/ns);
   /* light from the straw: a soft column and slow rays */
   float ig=S.ig; if(ig>.001f){
     float gx=x-ptx,gy=pty-y; v3 c=acc;
     if(gy>0){ float u=gy/1150.f; float w=60+330*u; float col=expf(-(gx*gx)/(w*w))*powf(cl(1-u),1.6f)*ig*.62f; c=ad(c,ml(V(1.0f,.86f,.55f),col)); }
     float r=sqrtf(gx*gx+(gy+90)*(gy+90)); float an=atan2f(gx,gy+90);
     float ry=.5f+.5f*sinf(an*9+t*.18f)*sinf(an*4-t*.11f+1); ry=ry*ry; c=ad(c,ml(V(1.0f,.84f,.52f),ry*expf(-r/820.f)*ig*.22f*cl((r-140)/200)));
     c=ad(c,ml(V(1.0f,.80f,.45f),expf(-r/190.f)*ig*.24f*(gy>-60?1:expf((gy+60)/120.f))));
     acc=c; }
   img[y*W+x]=acc; }
  #pragma omp parallel for
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){
   v3 c=img[y*W+x]; float vx=(x-540)/780.f,vy=(y-960)/1350.f; c=ml(c,1-.55f*cl(vx*vx+vy*vy-.12f));
   float gr=(hsh(x+(int)(t*30)*13,y)-.5f)*.016f;
   c=V(1-expf(-c.x*1.5f),1-expf(-c.y*1.5f),1-expf(-c.z*1.5f));
   unsigned char*o=out+(y*W+x)*3; o[0]=255*cl(powf(cl(c.z),.92f)+gr);o[1]=255*cl(powf(cl(c.y),.92f)+gr);o[2]=255*cl(powf(cl(c.x),.92f)+gr); }
  fwrite(out,1,sizeof(out),stdout); fflush(stdout);
 }
 return 0;}
