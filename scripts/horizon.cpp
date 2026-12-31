#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
using namespace std;
const int W=1600,H=900;
unsigned char base[H][W][3],out[H][W][3];
float grid[512][512],puff[H/3+1][W/3+2];
float rnd(){return float(rand())/RAND_MAX;}
float noise(float x,float y){
 int i=int(x)&511,j=int(y)&511;float a=x-int(x),b=y-int(y);
 a=a*a*(3-2*a);b=b*b*(3-2*b);
 return (grid[j][i]*(1-a)+grid[j][(i+1)&511]*a)*(1-b)+(grid[(j+1)&511][i]*(1-a)+grid[(j+1)&511][(i+1)&511]*a)*b;
}
int main(){
 fread(base,1,sizeof base,stdin);
 for(auto &row:grid)for(auto &v:row)v=rnd();
 for(int f=0;f<240;f++){
 float t=f/240.f,A=t*6.2831853f,cs=cos(A),sn=sin(A);
 for(int y=0;y<=H/3;y++)for(int x=0;x<=W/3+1;x++){
 float v=0;
 for(int k=0;k<5;k++){
 float u=x*.011,y0=y*.055+x*.007,sc=1<<k;
 v+=noise(90+u*sc+sn*(1+k*.6),80+y0*sc+cs*.6+k*15)*powf(.61,k);
 }
 puff[y][x]=max(0.f,v-.87f);
 }
 for(int y=0;y<H;y++){
 float fog=expf(-powf((y-565)/135.f,2)),sky=expf(-powf((y-260)/160.f,2));
 for(int x=0;x<W;x++){
 auto b=base[y][x];auto o=out[y][x];float a=x%3/3.f,d=y%3/3.f;
 auto l=puff[y/3]+x/3,m=puff[y/3+1]+x/3;
 float v=((1-a)*l[0]+a*l[1])*(1-d)+((1-a)*m[0]+a*m[1])*d;
 float mask=min(1.f,b[0]/65.f);
 float lum=1+mask*(.098*sn+sky*(v-.35)*.53);
 float light=(fog*67+sky*24)*v*mask;
 for(int c=0;c<3;c++)o[c]=min(255.f,b[c]*lum+light*(c==0?1.f:c==1?.46f:.24f));
 }}
 srand(192);
 for(int i=0;i<465;i++){
 float depth=.4+2.8*rnd(),u=fmod(t+rnd(),1.),w=rnd(),ang=rnd()*6.28;
 float yy=(.55+rnd()*.65)*H-480*u/depth;
 float xx=w*W+(-440*u+24*sin(ang+u*9))/depth;
 float r=.55+1.1/depth,br=sin(u*3.14159)*(.28+.72*rnd())*(.75+.25*sin(ang+6*A));
 if(i<5){u=fmod(t+i*.2,1.);if(u>.25)continue;u*=4;xx=1040+w*620-u*560;yy=40+ang*21+u*185;br=sin(u*3.14159);r=.9;}
 int len=i<5?125:int(4/depth);
 for(int j=-5;j<=len;j++)for(int h=-6;h<7;h++){
 int x=xx+j,y=yy+h-j*(i<5?.33:.91);if(x<0||y<0||x>=W||y>=H)continue;
 float e=expf(-(h*h+min(j,0)*min(j,0))/(r*r))*br*expf(-max(0,j)*3.f/len);
 auto o=out[y][x];o[0]=min(255.f,o[0]+235*e);o[1]=min(255.f,o[1]+138*e);o[2]=min(255.f,o[2]+75*e);
 }}
 fwrite(out,1,sizeof out,stdout);
 }}
