/* 걸어 들어가는 첫 화면: 스크롤 위치 하나(t, 0~1)가 사진·글·단추를 모두 움직입니다. */
(function(){
var root=document.querySelector(".walk");if(!root)return;
var view=root.querySelector(".walk-view"),L={};root.querySelectorAll(".walk-layer").forEach(function(e){L[e.dataset.l]=e});
var says=[].slice.call(root.querySelectorAll(".walk-say")),btns=[].slice.call(root.querySelectorAll(".walk-stops button"));
var JUMP=[0,.42,.7,1],FROM=[0,.2,.56,.86],HOLE={x:.4845,y:.8385,w:.179,h:.323},LOGO_C=[.265,.457],LOGO_D=[.375,.493];
var calm=matchMedia("(prefers-reduced-motion: reduce)"),W=0,H=0,bw=0,bh=0,small=false,cur=-1,p=0,raf=0,len=1;
function cl(x){return x<0?0:x>1?1:x}
function seg(t,a,b){return cl((t-a)/(b-a))}
function io(x){return x*x*(3-2*x)}
function mix(a,b,k){return a+(b-a)*k}
function zoom(a,b,k){return a*Math.pow(b/a,k)}              /* 일정한 속도로 걷는 느낌 */
/* 사진의 점(px,py)을 화면의 점(sx,sy)에 놓는다. 빈틈이 생기지 않게 가장자리를 막는다 */
function at(z,px,py,sx,sy,free){var w=bw*z,h=bh*z,x=sx*W-px*w,y=sy*H-py*h;
 if(!free){x=Math.min(0,Math.max(W-w,x));y=Math.min(0,Math.max(H-h,y))}return{x:x,y:y,z:z}}
function put(e,q,o){e.style.opacity=o;e.style.visibility=o>0?"visible":"hidden";if(o>0)e.style.transform="translate3d("+q.x+"px,"+q.y+"px,0) scale("+q.z+")"}
function draw(t){
 var still=calm.matches;
 /* 1 매장 앞 → 열린 문 통과 */
 var ka=still?0:seg(t,.05,.36),a=at(zoom(1,6.4,ka),mix(small?.47:.5,HOLE.x,io(cl(ka*2.2))),mix(.5,HOLE.y,io(cl(ka*2.2))),.5,.5);
 var gone=still?seg(t,.2,.26):seg(t,.35,.37);
 put(L.frame,a,1-gone);put(L.a,a,still?1-gone:1-io(seg(t,.1,.22)));
 /* 2 매장 안: 처음에는 문 크기만큼 작게, 문을 지나면 화면 가득 */
 var hx=(a.x+HOLE.x*bw*a.z)/W,hy=(a.y+HOLE.y*bh*a.z)/H,s=still?1:Math.min(1,Math.max(HOLE.w,HOLE.h)*a.z*1.25),k=still?1:io(seg(s,.68,1)),kb=still?0:io(seg(t,.47,.66));
 var b=s<1?at(s,.5,.5,mix(hx,.5,k),mix(hy,.5,k),true):at(zoom(1,2.1,kb)*(still?1:1+.05*seg(t,.36,.5)),mix(.5,.63,kb),mix(.5,.5,kb),.5,.5);
 var c1=io(seg(t,.56,.64));put(L.b,b,t>.08&&c1<1?1:0);
 /* 3 관리실 앞 → 4 의자: 의자의 로고끼리 맞춰 이어 붙인다 */
 var d=at(still?1:1+.06*(1-seg(t,.84,1)),small?.43:.5,.5,.5,.5),c0=at(1,small?.36:.5,.5,.5,.5),kc=still?0:io(seg(t,.74,.92));
 var x0=(c0.x+LOGO_C[0]*bw)/W,y0=(c0.y+LOGO_C[1]*bh)/H,x1=(d.x+LOGO_D[0]*bw*d.z)/W,y1=(d.y+LOGO_D[1]*bh*d.z)/H;
 var c=at(zoom(still?1:1+.06*seg(t,.56,.74),2.85,kc),LOGO_C[0],LOGO_C[1],mix(x0,x1,kc),mix(y0,y1,kc));
 var d1=io(seg(t,.85,.92));put(L.c,c,d1<1?c1:0);put(L.d,d,d1);
 var n=0;FROM.forEach(function(f,i){if(t>=f)n=i});
 if(n!==cur){cur=n;says.forEach(function(e,i){e.classList.toggle("is-now",i===n);e.inert=i!==n});btns.forEach(function(e,i){e.setAttribute("aria-current",i===n)})}
}
function goal(){return cl((scrollY-(root.offsetTop-hd()))/len)}
function hd(){var h=document.querySelector(".site-header");return h?h.offsetHeight:0}
function tick(){raf=0;var g=goal();p=calm.matches?g:p+(g-p)*.14;if(Math.abs(g-p)<.0004)p=g;draw(p);if(p!==g)raf=requestAnimationFrame(tick)}
function wake(){if(!raf)raf=requestAnimationFrame(tick)}
function size(){root.style.setProperty("--hd",hd()+"px");small=innerWidth<=820;root.style.setProperty("--len",small?"260vh":"340vh");
 W=view.clientWidth;H=view.clientHeight;var r=Math.max(W/1920,H/1080);bw=1920*r;bh=1080*r;
 for(var k in L){L[k].style.width=bw+"px";L[k].style.height=bh+"px"}
 len=Math.max(1,root.offsetHeight-root.querySelector(".walk-stage").offsetHeight);draw(p)}
root.classList.add("is-on");size();p=goal();draw(p);
addEventListener("scroll",wake,{passive:true});new ResizeObserver(function(){size();wake()}).observe(view);calm.addEventListener("change",wake);
btns.forEach(function(b,i){b.onclick=function(){scrollTo({top:root.offsetTop-hd()+JUMP[i]*len,behavior:calm.matches?"auto":"smooth"})}});
})();
