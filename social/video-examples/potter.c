#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#define W 1080
#define H 1920
#define S 2
#define NU 560
#define NV 300
#define PI 3.14159265f
typedef struct{float x,y,z;}v3;
static inline v3 V(float x,float y,float z){v3 r={x,y,z};return r;}
static inline v3 ad(v3 a,v3 b){return V(a.x+b.x,a.y+b.y,a.z+b.z);} static inline v3 sb(v3 a,v3 b){return V(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline v3 ml(v3 a,float s){return V(a.x*s,a.y*s,a.z*s);} static inline v3 mm(v3 a,v3 b){return V(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline float dt(v3 a,v3 b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline v3 nr(v3 a){return ml(a,1/sqrtf(dt(a,a)+1e-12f));}
static inline v3 cr(v3 a,v3 b){return V(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline float cl(float x){return x<0?0:x>1?1:x;}
static inline float sm(float t,float a,float b){float u=cl((t-a)/(b-a));return u*u*(3-2*u);}
static inline v3 mx(v3 a,v3 b,float u){return ad(a,ml(sb(b,a),u));}
static float hsh(int x,int y){unsigned h=x*374761393u+y*668265263u;h=(h^(h>>13))*1103515245u;return (h^(h>>16))/4294967295.0f;}
static float vn(float x,float y){int X=floorf(x),Y=floorf(y);float fx=x-X,fy=y-Y;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);
 return (hsh(X,Y)*(1-fx)+hsh(X+1,Y)*fx)*(1-fy)+(hsh(X,Y+1)*(1-fx)+hsh(X+1,Y+1)*fx)*fy;}
static float fbm(float x,float y){float s=0,a=.5f;for(int i=0;i<5;i++){s+=a*vn(x,y);x*=2.03f;y*=2.03f;a*=.5f;}return s;}
/* profiles (radius from foot to lip) */
static const float PA[9]={.52f,.66f,.84f,.93f,.90f,.76f,.58f,.52f,.66f};
static const float PL[9]={.80f,.90f,.92f,.86f,.76f,.64f,.49f,.32f,.12f};
static const float PB[9]={.46f,.56f,.86f,1.02f,.98f,.74f,.38f,.30f,.56f};
static float spl(const float*p,float v){float x=v*8;int i=x;if(i>7)i=7;float u=x-i;
 float a=p[i>0?i-1:0],b=p[i],c=p[i+1],d=p[i<7?i+2:8];
 return b+.5f*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a)));}
typedef struct{float t,m,col,rise,glz,dawn,om,ang;}St;
static St state(float t){St s;s.t=t;
 s.col=sm(t,9.8f,11.8f); s.m=sm(t,4.7f,7.4f)*(1-s.col); s.rise=sm(t,12.0f,16.2f); s.glz=sm(t,15.6f,18.4f);
 s.dawn=.10f+.06f*sm(t,0,9)+.84f*sm(t,9.8f,17.0f); s.ang=2.1f*t-1.2f*sm(t,17,23.5f)*(t-17)*.5f; return s;}
/* surface: outer (k=0) and inner (k=1); ph is angle fixed to the clay */
static v3 surf(const St*s,int k,float ph,float v,float*rad){
 float ra=spl(PA,v),rl=spl(PL,v),rb=spl(PB,v);
 float r=ra+(rl-ra)*s->col, Ht=2.25f+(1.12f-2.25f)*s->col; r=r+(rb-r)*s->rise; Ht=Ht+(2.72f-Ht)*s->rise;
 float m=s->m; float d1=atan2f(sinf(ph-2.0f),cosf(ph-2.0f)), d2=atan2f(sinf(ph+1.0f),cosf(ph+1.0f));
 r*=1+m*(.42f*expf(-d1*d1/.5f-(v-.62f)*(v-.62f)/.04f) - .34f*expf(-d2*d2/.35f-(v-.74f)*(v-.74f)/.05f));
 float sag=m*(.30f*expf(-d2*d2/.6f)+.05f*sinf(3*ph));
 float wet=(1-s->glz);
 r+=wet*.0036f*sinf(v*Ht*62+2.5f*vn(v*9,ph*1.2f))*(1-.5f*s->col) + wet*.012f*(vn(ph*5,v*14)-.5f);
 r+=s->col*(1-s->rise)*.07f*sinf(ph*2+v*11);
 float y=v*Ht*(1-sag*v*v);
 if(k){ r=r-.072f*(1-s->col*(1-s->rise)); if(r<.02f)r=.02f; if(y<.10f) y=.10f; if(v>.999f) y=Ht*(1-sag); }
 if(rad)*rad=r;
 float a=ph+s->ang; float lx=m*.34f*v*v*cosf(s->ang+.6f), lz=m*.20f*v*v*sinf(s->ang+.6f);
 return V(r*cosf(a)+lx,y,r*sinf(a)+lz);
}
static float CP,SP,F,CXS,CYS; static const float DIST=11.0f; static const float TY=1.25f;
static v3 EYE;
static inline void proj(v3 p,float*x,float*y,float*z){v3 q=sb(p,V(0,TY,0)); float yy=CP*q.y-SP*q.z, zz=SP*q.y+CP*q.z; float d=DIST-zz; *x=CXS+F*q.x/d; *y=CYS-F*yy/d; *z=d;}
typedef struct{v3 p,n;float ph,v,sx,sy,z;int k;}Vx;
static Vx G[3][NU+1][NV+1];
static void skycol(float dawn,float yy,v3*o){ /* colours are r,g,b */
 float u=cl(yy/1250.f);
 v3 top0=V(.025f,.030f,.095f), mid0=V(.085f,.070f,.200f), low0=V(.33f,.16f,.27f);
 v3 top1=V(.075f,.105f,.270f), mid1=V(.50f,.27f,.40f), low1=V(1.02f,.66f,.33f);
 v3 top=mx(top0,top1,dawn),mid=mx(mid0,mid1,dawn),low=mx(low0,low1,dawn);
 *o = u<.55f? mx(top,mid,powf(u/.55f,1.4f)) : mx(mid,low,powf((u-.55f)/.45f,1.3f));
}
static unsigned char BG[W*H*3];
static float CB[W*S*H*S]; static v3 *CC; static float *SH;
#define SN 700
static void background(const St*s){
 float d=s->dawn; float sunx=540, suny=1290-470*sm(d,.12f,1.0f);
 #pragma omp parallel for schedule(dynamic,8)
 for(int y=0;y<H;y++)for(int x=0;x<W;x++){
  v3 c; skycol(d,y,&c);
  float dx=x-sunx,dy=y-suny,r=sqrtf(dx*dx+dy*dy),an=atan2f(dy,dx);
  float glow=expf(-r/150.f)*.75f*d+expf(-r/460.f)*.34f*d;
  c=ad(c,ml(V(1.0f,.72f,.36f),glow));
  float n=.5f*sinf(an*13+s->t*.11f)+.35f*sinf(an*23-s->t*.07f+2)+.25f*sinf(an*41+4); if(n>0){c=ad(c,ml(V(1,.78f,.46f),n*n*.34f*sm(d,.3f,1)*expf(-r/560.f)*cl((r-120)/220)));}
  if(r<135){float k=cl((135-r)/3.f)*sm(d,.14f,.4f); c=mx(c,V(1.0f,.93f,.72f),k*.92f);}
  /* clouds */
  if(y<1180){float f=fbm(x*.0028f+s->t*.012f,y*.012f); float k=cl((f-.50f)*3.2f)*cl((y-430)/260.f)*cl((1180-y)/200.f);
    v3 cc=mx(V(.16f,.10f,.24f),V(1.0f,.52f,.34f),d*cl(.35f+expf(-r/420.f))); c=mx(c,cc,k*.55f);}
  if(y<700){ float h=hsh(x/3,y/3); if(h>.9985f){float tw=.6f+.4f*sinf(s->t*2+h*9000); c=ad(c,ml(V(1,.95f,.9f),(h-.9985f)*600*tw*(1-d)*(1-y/700.f)));} }
  /* four ranges of hills, haze between */
  for(int L=0;L<4;L++){
   float base=1185+L*92, amp=58+L*20; float e=base-amp*(fbm(x*(.0042f-.0005f*L)+L*7.3f,L*3.1f)-.45f)*2.2f - L*0;
   if(y>e-1){float k=cl(y-e+.5f);
     v3 far=mx(V(.17f,.10f,.23f),V(.62f,.30f,.30f),d), near=mx(V(.030f,.020f,.050f),V(.085f,.038f,.045f),d);
     v3 h=mx(far,near,L/3.f); h=ad(h,ml(V(.9f,.45f,.2f),d*.22f*expf(-fabsf(x-sunx)/330.f)*expf(-(y-e)/22.f)));
     h=mx(h,mx(far,V(1,.6f,.35f),.3f*d),cl((y-e-20)/150.f)*.45f*(1-L/3.f));
     c=mx(c,h,k);} }
  if(y>1500){float g=fbm(x*.012f,y*.03f); c=ml(c,1-.35f*cl((y-1500)/300.f)+ .18f*(g-.5f));}
  float vx=(x-540)/760.f,vy=(y-960)/1300.f; c=ml(c,1-.45f*cl(vx*vx+vy*vy-.15f));
  float gr=(hsh(x+(int)(s->t*30)*13,y)-.5f)*.012f;
  unsigned char*o=BG+(y*W+x)*3; o[0]=255*cl(c.z+gr);o[1]=255*cl(c.y+gr);o[2]=255*cl(c.x+gr);
 }
}
static void tri(Vx*a,Vx*b,Vx*c,int ymin,int ymax,int kind,int*ib,float*uvb){
 float x0=a->sx,y0=a->sy,x1=b->sx,y1=b->sy,x2=c->sx,y2=c->sy;
 float ar=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0); if(fabsf(ar)<1e-6f)return;
 int xa=floorf(fminf(x0,fminf(x1,x2))),xb=ceilf(fmaxf(x0,fmaxf(x1,x2))),ya=floorf(fminf(y0,fminf(y1,y2))),yb=ceilf(fmaxf(y0,fmaxf(y1,y2)));
 if(xa<0)xa=0;if(xb>W*S-1)xb=W*S-1;if(ya<ymin)ya=ymin;if(yb>ymax)yb=ymax;
 for(int y=ya;y<=yb;y++)for(int x=xa;x<=xb;x++){
  float px=x+.5f,py=y+.5f;
  float w0=((x1-px)*(y2-py)-(x2-px)*(y1-py))/ar, w1=((x2-px)*(y0-py)-(x0-px)*(y2-py))/ar, w2=1-w0-w1;
  if(w0<-1e-5f||w1<-1e-5f||w2<-1e-5f)continue;
  float z=w0*a->z+w1*b->z+w2*c->z; int i=y*W*S+x;
  if(z<CB[i]){CB[i]=z; ib[i]=kind;
    CC[i]=ad(ad(ml(a->n,w0),ml(b->n,w1)),ml(c->n,w2));
    uvb[i*5]=w0*a->ph+w1*b->ph+w2*c->ph; uvb[i*5+1]=w0*a->v+w1*b->v+w2*c->v;
    uvb[i*5+2]=w0*a->p.x+w1*b->p.x+w2*c->p.x; uvb[i*5+3]=w0*a->p.y+w1*b->p.y+w2*c->p.y; uvb[i*5+4]=w0*a->p.z+w1*b->p.z+w2*c->p.z;}
 }
}
static float shadowAt(v3 p){ return 0; }
int main(int argc,char**argv){
 int first=atoi(argv[1]),n=atoi(argv[2]); float fps=atof(argv[3]);
 static int ib[W*S*H*S]; static float uvb[(size_t)W*S*H*S*5]; CC=malloc(sizeof(v3)*(size_t)W*S*H*S); SH=malloc(sizeof(float)*SN*SN);
 static unsigned char out[W*H*3];
 for(int fr=first;fr<first+n;fr++){
  St s=state(fr/fps);
  float tilt=.235f; CP=cosf(tilt); SP=sinf(tilt); F=(3150+110*sm(s.t,0,23.5f))*S; CXS=540*S; CYS=1105*S;
  v3 fwdEye=V(0,TY+SP*DIST,CP*DIST); EYE=fwdEye;
  background(&s);
  /* meshes: 0 outer, 1 inner */
  for(int k=0;k<2;k++){
   #pragma omp parallel for
   for(int i=0;i<=NU;i++)for(int j=0;j<=NV;j++){
    float ph=2*PI*i/NU,v=(float)j/NV; Vx*q=&G[k][i][j];
    q->p=surf(&s,k,ph,v,0); q->ph=ph;q->v=v;
    float e=.004f; v3 du=sb(surf(&s,k,ph+e,v,0),surf(&s,k,ph-e,v,0)), dv=sb(surf(&s,k,ph,fminf(1,v+e),0),surf(&s,k,ph,fmaxf(0,v-e),0));
    q->n=nr(cr(dv,du)); if(k) q->n=ml(q->n,-1);
    proj(q->p,&q->sx,&q->sy,&q->z); }
  }
  /* rim joining the two walls */
  for(int i=0;i<=NU;i++)for(int j=0;j<=1;j++){ Vx*q=&G[2][i][j]; *q=G[j][i][NV]; q->n=V(0,1,0); float e=1; q->v=1; }
  /* wheel: top face and edge */
  static Vx WT[NU+1][3];
  for(int i=0;i<=NU;i++){float ph=2*PI*i/NU,a=ph+s.ang;
   float rr[3]={0,1.58f,1.58f},yy[3]={0,0,-.24f};
   for(int j=0;j<3;j++){Vx*q=&WT[i][j]; q->p=V(rr[j]*cosf(a),yy[j],rr[j]*sinf(a)); q->ph=ph; q->v=j==0?0:j==1?1:2; q->n=V(0,1,0); proj(q->p,&q->sx,&q->sy,&q->z);} }
  for(int i=0;i<W*S*H*S;i++){CB[i]=1e9f;ib[i]=0;}
  #pragma omp parallel for schedule(dynamic,1)
  for(int band=0;band<48;band++){int a=band*H*S/48,b=(band+1)*H*S/48-1;
   for(int i=0;i<NU;i++){ tri(&WT[i][0],&WT[i][1],&WT[i+1][1],a,b,4,ib,uvb);
     Vx e0=WT[i][1],e1=WT[i+1][1]; e0.n=V(cosf(e0.ph+s.ang),0,sinf(e0.ph+s.ang)); e1.n=V(cosf(e1.ph+s.ang),0,sinf(e1.ph+s.ang));
     Vx f0=WT[i][2],f1=WT[i+1][2]; f0.n=e0.n;f1.n=e1.n; tri(&e0,&f0,&f1,a,b,5,ib,uvb); tri(&e0,&f1,&e1,a,b,5,ib,uvb);
     for(int k=0;k<2;k++)for(int j=0;j<NV;j++){ tri(&G[k][i][j],&G[k][i+1][j],&G[k][i+1][j+1],a,b,k+1,ib,uvb); tri(&G[k][i][j],&G[k][i+1][j+1],&G[k][i][j+1],a,b,k+1,ib,uvb);}
     tri(&G[2][i][0],&G[2][i+1][0],&G[2][i+1][1],a,b,3,ib,uvb); tri(&G[2][i][0],&G[2][i+1][1],&G[2][i][1],a,b,3,ib,uvb);
   }
  }
  /* shade */
  float d=s.dawn;
  v3 key=nr(V(-.75f,.55f,.55f)), keyc=mx(V(.80f,.66f,.62f),V(1.12f,.90f,.70f),d);
  v3 rimL=nr(V(.55f,.35f,-.75f)), rimR=nr(V(-.6f,.25f,-.75f)), rimc=mx(V(.45f,.30f,.75f),V(1.45f,.85f,.40f),d);
  v3 amb=mx(V(.11f,.10f,.21f),V(.30f,.20f,.22f),d);
  float Ht=state(s.t).rise; 
  float baser=spl(PA,0)+(spl(PL,0)-spl(PA,0))*s.col; baser+=(spl(PB,0)-baser)*s.rise;
  #pragma omp parallel for schedule(dynamic,8)
  for(int y=0;y<H*S;y++)for(int x=0;x<W*S;x++){
   int i=y*W*S+x,k=ib[i]; if(!k)continue;
   float ph=uvb[i*5],v=uvb[i*5+1]; v3 p=V(uvb[i*5+2],uvb[i*5+3],uvb[i*5+4]);
   v3 N=nr(CC[i]), Vd=nr(sb(EYE,p)); if(dt(N,Vd)<0 && k!=3) N=ml(N,-1);
   v3 alb; float spec,pw,refl;
   float ao=1, em=0;
   if(k<=3){
     float g1=fbm(ph*4.0f,v*7.0f), g2=vn(ph*60,v*150);
     alb=mx(V(.50f,.215f,.105f),V(.67f,.33f,.165f),g1); if(g2>.82f)alb=ml(alb,.72f);
     spec=.55f; pw=38; refl=.20f;
     /* the crack */
     if(s.m>0 && k<=2){ float jag=(vn(v*19,1.3f)-.5f)*.22f+(vn(v*61,4.1f)-.5f)*.07f; float dd=atan2f(sinf(ph-.35f-jag),cosf(ph-.35f-jag));
       float len=1-.78f*sm(s.m,0,1); float wdt=.040f*sm(v,len,1.0f)*s.m;
       float br=atan2f(sinf(ph-.35f-jag-(v-.62f)*1.5f),cosf(ph-.35f-jag-(v-.62f)*1.5f));
       if(fabsf(dd)<wdt || (v<.62f&&v>.62f-.2f*s.m&&fabsf(br)<wdt*.6f+.004f*s.m*(v-.42f)/.2f)) { alb=V(.045f,.015f,.010f); spec=.05f; }
       else if(fabsf(dd)<wdt*1.9f) alb=ml(alb,1.35f); }
     if(s.glz>0){ /* the new vessel: ivory glaze and bands of gold, rising from the foot */
       float g=sm(s.glz*1.25f-v,.0f,.22f);
       if(g>0){ v3 iv=mx(V(.90f,.83f,.70f),V(.97f,.92f,.80f),g1); float gold=0;
         if(v>.955f||v<.055f) gold=1; if(fabsf(v-.60f)<.011f||fabsf(v-.555f)<.0045f||fabsf(v-.20f)<.0055f) gold=1;
         float wv=.485f+.028f*sinf(ph*10); if(fabsf(v-wv)<.0065f) gold=1;
         v3 gc=V(1.0f,.66f,.22f); alb=mx(alb,gold?gc:iv,g); spec=spec+(1.25f-spec)*g; pw=pw+(gold?30:100)*g; refl=refl+((gold?.75f:.30f)-refl)*g; }
       float edge=sm(s.glz*1.25f-v,-.04f,.05f)*(1-sm(s.glz*1.25f-v,.05f,.20f)); em+=edge*(1-sm(s.glz,.9f,1.0f)); }
     if(k==2){ float depth=cl(1-v); ao=.20f+.55f*v*v; em+=0; }
     else ao=.55f+.45f*sm(v,0,.16f);
   } else {
     float r=sqrtf(p.x*p.x+p.z*p.z);
     float g1=fbm(r*9+vn(ph*3,r*2),ph*2.2f), g2=vn(ph*90,r*40);
     alb=mx(V(.165f,.130f,.125f),V(.300f,.240f,.215f),g1); if(g2>.8f)alb=ml(alb,1.25f);
     alb=ml(alb,.93f+.07f*sinf(r*70));
     float slip=cl((fbm(ph*5,r*5)-.52f)*4)*cl(1.5f-r); alb=mx(alb,V(.36f,.17f,.095f),slip*.8f);
     if(k==5){ alb=ml(alb,.8f); if(fabsf(p.y+.12f)<.012f) alb=ml(alb,.45f); }
     else if(fabsf(r-1.50f)<.016f) alb=ml(alb,1.55f);
     spec=.3f; pw=26; refl=.14f;
     if(k==4){ float e=(r-baser)/.55f; ao=.30f+.70f*sm(e,-.1f,1.0f);
       float kx=p.x+.95f*.75f, kz=p.z-.6f*.3f; (void)kx;(void)kz;
       float sx=(p.x-.55f)/1.15f, sz=(p.z+.30f)/.80f; ao*=1-.42f*(1-sm(sx*sx+sz*sz,.35f,1.25f)); }
   }
   float nl=cl((dt(N,key)+.25f)/1.25f);
   v3 c=mm(alb,ad(ml(keyc,nl*ao),ml(amb,(.65f+.35f*N.y)*(.4f+.6f*ao))));
   v3 hh=nr(ad(key,Vd)); float sp=powf(cl(dt(N,hh)),pw)*spec*ao; c=ad(c,ml(keyc,sp));
   float fr=powf(1-cl(dt(N,Vd)),3);
   float rl=cl(dt(N,rimL)+.3f), rr=cl(dt(N,rimR)+.3f); c=ad(c,ml(rimc,fr*(rl*rl+rr*rr*.7f)*(k==2?.15f:.75f)));
   v3 R=sb(ml(N,2*dt(N,Vd)),Vd); v3 env; skycol(d,900-R.y*800,&env);
   float win=powf(cl(dt(R,nr(V(-.5f,.35f,.8f)))),40)*1.1f+powf(cl(dt(R,nr(V(.8f,.25f,.55f)))),120)*.7f;
   c=ad(c,ml(ad(env,ml(keyc,win)),refl*(.35f+1.2f*fr)*ao));
   if(k==2) c=ad(c,ml(V(1.0f,.68f,.28f),sm(s.t,16.2f,18.6f)*(.55f+.75f*(1-v))));
   if(em>0) c=ad(c,ml(V(1.0f,.78f,.38f),em*.9f));
   /* filmic */
   c=V(1-expf(-c.x*1.55f),1-expf(-c.y*1.55f),1-expf(-c.z*1.55f));
   CC[i]=c;
  }
  /* post: stem under the wheel, resolve with antialiasing */
  memcpy(out,BG,sizeof(out));
  float wx,wy,wz; proj(V(0,-.24f,0),&wx,&wy,&wz); wx/=S;wy/=S;
  #pragma omp parallel for
  for(int y=(int)wy;y<H;y++)for(int x=200;x<880;x++){
   float u=(y-wy)/(H-wy); float hw=118+40*u*u+(vn(y*.05f,x<540)-.5f)*8; float e=fabsf(x-540)/hw; if(e>1.02f)continue;
   float k=cl((1.02f-e)*hw*.6f); float lit=cl(.5f-.62f*(x-540)/hw); float g=fbm(x*.02f,y*.02f);
   v3 c=mm(mx(V(.10f,.065f,.060f),V(.19f,.125f,.105f),g),ad(ml(keyc,lit*lit*.9f),amb));
   c=ad(c,ml(rimc,powf(e,6)*.22f)); c=ml(c,sm(y,wy+20,wy+150)*.75f+.25f); c=ml(c,1-.55f*sm(y,1700,1920));
   unsigned char*o=out+(y*W+x)*3; o[0]=o[0]*(1-k)+255*cl(c.z)*k; o[1]=o[1]*(1-k)+255*cl(c.y)*k; o[2]=o[2]*(1-k)+255*cl(c.x)*k; }
  #pragma omp parallel for
  for(int y=0;y<H;y++)for(int x=0;x<W;x++){
   v3 a=V(0,0,0);int m=0;
   for(int q=0;q<S;q++)for(int r=0;r<S;r++){int i=(y*S+q)*W*S+x*S+r; if(ib[i]){a=ad(a,CC[i]);m++;}}
   if(!m)continue; float al=(float)m/(S*S); unsigned char*o=out+(y*W+x)*3;
   o[0]=o[0]*(1-al)+255*cl(a.z/m)*al; o[1]=o[1]*(1-al)+255*cl(a.y/m)*al; o[2]=o[2]*(1-al)+255*cl(a.x/m)*al; }
  fwrite(out,1,sizeof(out),stdout); fflush(stdout);
 }
 return 0;
}
