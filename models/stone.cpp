#include <cstdio>
#include <cmath>
#include <algorithm>
using namespace std;
double hash2(int x,int y){unsigned a=unsigned(x)*1376312589U+unsigned(y)*1597334677U; a^=a>>17;a*=0x2c1b3c6dU;a^=a>>15;return (a&65535)/32767.5-1.;}
double noise(double x,double y){
 int i=floor(x),j=floor(y);x-=i;y-=j;x=x*x*(3-2*x);y=y*y*(3-2*y);
 return (hash2(i,j)*(1-x)+hash2(i+1,j)*x)*(1-y)+(hash2(i,j+1)*(1-x)+hash2(i+1,j+1)*x)*y;
}
double f(double x,double y,int n=6,double h=.5){
 double s=0,a=1;
 for(int i=0;i<n;i++){s+=a*noise(x,y);a*=h;double v=x*1.89-.84*y;y=x*.84+1.89*y;x=v;}return s;
}
int main(){
 const int S=320,N=8*S;
 printf("P6\n%d %d\n255\n",N,N);
 for(int j=0;j<N;j++)for(int i=0;i<N;i++){
  int r=j/S,c=i/S;
  bool light=(r+c)%2==0;
  double x=i*1./S,y=j*1./S,dx=x-4,dy=y-4;
  double k=hash2(r,c)*3,a=cos(k),b=sin(k),u=x*a+y*b+k,v=y*a-x*b;
  double t=f(u*3,v*3,6,.61),q=f(u*1.7,v*4);
  double line=abs(sin(v*7+2.4*f(u*1.9,v*2,6,.57)+u*2));
  double vein=exp(-line*34)*.69+exp(-line*5)*.34;
  double d=.99-.21*(dx*dx+dy*dy)/30-.046*dy+.06*cos(x*.6+y);
  double n=(light?7:9)*t+4*q+3*hash2(i,j)+k*1.32+vein*(light?-28:27)+f(x*26,y*26,3)*2.4;
  double bx=min(i%S,S-1-i%S),by=min(j%S,S-1-j%S),e=min(bx,by);
  if(e<3){double b=bx<by?(i%S<S/2?1:-1):(j%S<S/2?1:-1);n+=b*(3-e)*10;}
  if(e<1){n*=.35;d*=.47;}
  double glitter=max(0.,vein-.74)*32;
  double color[]={d*(light?231:57)+n+glitter,d*(light?218:70)+n+.5*glitter,d*(light?192:79)+n};
  for(auto l:color)putchar(int(clamp(l,0.,255.)));
 }
}
