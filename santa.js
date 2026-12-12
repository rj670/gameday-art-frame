/* Santa on Christmas Eve (Dec 12 2026, Rj: "christmas eve, we should have santa flying around in his sleigh").
   On Dec 24, from sunset until sunrise on Christmas morning, Santa's sleigh and his nine reindeer (Rudolph's nose glowing in front)
   cross the painting's sky every six minutes or so, leaving a little trail of sparkles. Every TV shows the same flight at the same
   moment (shared clock): about 84 seconds into every other painting, between the pop-up facts, for 16 seconds.
   He keeps to the sky: once per painting a small copy is read to find its skyline (the same way the snow finds where to land), and he
   flies above it, smaller and higher when the sky is narrow, and not at all over a painting with almost no sky.
   He keeps clear of the info card in the top left: he either comes in from the right and climbs away out of the top, or dives in from
   the top and leaves to the right, turn about. He never comes near the plaque, the strip or the live score.
   Light on the TV: the team is drawn once into a small picture strip (4 gallop poses); during a flight one element is moved by the
   browser's own animation (no per-frame drawing), and the sparkles are a few dots on the effects canvas. Off with #fx=off.
   Test on a computer: #santa shows a flight every 25 seconds now; #santa=off keeps him away on this TV (not kept). */
(function(){
function santa(){
"use strict";
if(typeof ART==="undefined"||typeof now!=="function"||typeof sunTimes!=="function")return;
var MIN=6e4,PASS=16000,AT=84000;

var TEST=false,OFF=false;
function readHash(){var h=String(location.hash||""),m=h.match(/(?:^|[#&])santa(?:=(on|off))?(?=&|$)/i);TEST=!!(m&&!/off/i.test(m[1]||""));OFF=!!(m&&/off/i.test(m[1]||""));}
readHash();

/* Christmas Eve: Dec 24 from 15 minutes before sunset until sunrise on Dec 25 (the TV's own date and the frame's place) */
function eveWin(t){var d=new Date(t),y=d.getFullYear(),a=sunTimes(new Date(y,11,24,12).getTime()).set-15*MIN,b=sunTimes(new Date(y,11,25,12).getTime()).rise;return t>=a&&t<b;}
/* the flight that covers time t, if any: {start, k} where k numbers the flight (for its variant and size) */
function flightAt(t){if(OFF||(typeof FX_OFF!=="undefined"&&FX_OFF))return null;
  if(TEST){var k=Math.floor(t/25000),s=k*25000;return t-s<PASS?{start:s,k:k}:null;}
  if(!eveWin(t))return null;var slot=Math.floor((t-EPOCH)/ROT_MS);if(slot%2)return null;var s2=EPOCH+slot*ROT_MS+AT;return t>=s2&&t<s2+PASS?{start:s2,k:slot/2}:null;}

/* ---- the team, drawn once: 4 gallop poses side by side, facing right ---- */
var FW=640,FH=128,SHEET=null;
function team(){if(SHEET)return SHEET;var c=document.createElement("canvas");c.width=FW*4;c.height=FH;var k=c.getContext("2d");
  for(var p=0;p<4;p++){k.save();k.translate(p*FW,0);pose(k,p);k.restore();}SHEET=c.toDataURL();return SHEET;}
function pose(k,p){var sil=document.createElement("canvas");sil.width=FW;sil.height=FH;var s=sil.getContext("2d"),ph=p/4*6.2832;
  s.fillStyle="#120d0a";s.strokeStyle="#120d0a";s.lineCap="round";s.lineJoin="round";
  /* reindeer: four pairs and Rudolph in front; the far one of each pair a touch higher and behind */
  var lead=[588,58],pairs=[[490,64],[408,66],[326,68],[244,70]];
  function deer(x,y,sc,off){var a=ph+off,sw=Math.sin(a),sw2=Math.cos(a);s.save();s.translate(x,y);s.scale(sc,sc);
    s.beginPath();s.ellipse(0,0,21,7.5,-.08,0,6.2832);s.fill();                       /* body */
    s.beginPath();s.moveTo(14,-3);s.quadraticCurveTo(22,-12,26,-19);s.lineWidth=7;s.stroke();   /* neck */
    s.beginPath();s.ellipse(30,-20,7,3.6,.25,0,6.2832);s.fill();                      /* head */
    s.lineWidth=1.8;s.beginPath();                                                    /* antlers */
    s.moveTo(26,-22);s.lineTo(21,-33);s.lineTo(15,-38);s.moveTo(21,-33);s.lineTo(25,-38);s.moveTo(18,-30);s.lineTo(13,-31);
    s.moveTo(28,-23);s.lineTo(27,-33);s.lineTo(23,-39);s.moveTo(27,-33);s.lineTo(31,-37);s.stroke();
    s.beginPath();s.moveTo(29,-22);s.lineTo(33,-26);s.lineWidth=2.4;s.stroke();          /* ear */
    s.lineWidth=3;s.beginPath();                                                      /* legs: a flying leap, front reaching, back stretched */
    var fr=9+5*sw,bk=8+5*sw2;
    s.moveTo(13,3);s.lineTo(13+fr,9-2*sw);s.lineTo(19+fr,4-3*sw);
    s.moveTo(10,4);s.lineTo(9+fr*.8,11);s.lineTo(14+fr*.8,7);
    s.moveTo(-14,3);s.lineTo(-14-bk,8+2*sw2);s.lineTo(-22-bk,10+sw2);
    s.moveTo(-11,4);s.lineTo(-12-bk*.8,10);s.lineTo(-19-bk*.8,13);s.stroke();
    s.beginPath();s.moveTo(-20,-3);s.lineTo(-26,-7);s.lineWidth=3;s.stroke();          /* tail */
    s.restore();}
  /* traces from the sleigh to Rudolph */
  s.lineWidth=1.6;s.beginPath();s.moveTo(140,58);s.quadraticCurveTo(200,70+3*Math.sin(ph),250,68);s.lineTo(lead[0]+5,lead[1]+2);s.stroke();
  for(var i=pairs.length-1;i>=0;i--){var P=pairs[i];s.globalAlpha=.82;deer(P[0]-10,P[1]-8,.86,i*.9+1.3);s.globalAlpha=1;deer(P[0],P[1],1,i*.9);}
  deer(lead[0],lead[1],1,4.4);
  /* reins from Santa's hands */
  s.lineWidth=1.3;s.beginPath();s.moveTo(108,40);s.quadraticCurveTo(180,50,lead[0]-60,lead[1]-6);s.stroke();
  /* the sleigh: a curled runner, a high back and a scrolled front */
  s.lineWidth=3;s.beginPath();s.moveTo(14,94);s.quadraticCurveTo(70,104,128,94);s.quadraticCurveTo(150,90,150,78);s.quadraticCurveTo(150,70,142,72);s.stroke();
  s.lineWidth=2.2;[38,96].forEach(function(x){s.beginPath();s.moveTo(x,96);s.lineTo(x+4,80);s.stroke();});
  s.beginPath();s.moveTo(16,46);s.quadraticCurveTo(10,60,22,82);s.lineTo(118,82);s.quadraticCurveTo(140,80,136,62);s.quadraticCurveTo(130,52,120,56);s.quadraticCurveTo(110,62,96,60);s.lineTo(34,60);s.quadraticCurveTo(30,46,16,46);s.fill();
  /* the sack, Santa and his hat */
  s.beginPath();s.ellipse(40,48,20,17,-.3,0,6.2832);s.fill();s.beginPath();s.moveTo(44,32);s.lineTo(52,22);s.lineTo(56,28);s.fill();
  s.beginPath();s.ellipse(86,46,15,17,0,0,6.2832);s.fill();
  s.beginPath();s.arc(90,24,8.5,0,6.2832);s.fill();
  s.beginPath();s.moveTo(81,20);s.quadraticCurveTo(86,6,96,10);s.quadraticCurveTo(88,8,80,14);s.lineTo(99,18);s.closePath();s.fill();
  s.beginPath();s.moveTo(82,17);s.quadraticCurveTo(76,4,66,10);s.lineTo(70,14);s.closePath();s.fill();s.beginPath();s.arc(66,11,3.6,0,6.2832);s.fill();
  s.beginPath();s.moveTo(96,40);s.lineTo(110,40);s.lineWidth=5;s.stroke();             /* arm */
  /* compose: a soft warm glow so the team reads on a dark night sky, then the silhouette */
  k.save();k.shadowColor="rgba(255,226,170,.85)";k.shadowBlur=9;k.drawImage(sil,0,0);k.restore();k.drawImage(sil,0,0);
  /* Rudolph's nose and the sleigh lantern */
  function glow(x,y,r,col){var g=k.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col[0]);g.addColorStop(.35,col[1]);g.addColorStop(1,col[2]);k.fillStyle=g;k.fillRect(x-r,y-r,r*2,r*2);}
  glow(lead[0]+37,lead[1]-21,14,["rgba(255,120,110,1)","rgba(255,40,30,.55)","rgba(255,20,10,0)"]);
  k.fillStyle="#ff3b2e";k.beginPath();k.arc(lead[0]+37,lead[1]-21,2.6,0,6.2832);k.fill();
  glow(144,68,12,["rgba(255,236,170,1)","rgba(255,190,90,.45)","rgba(255,170,60,0)"]);}

/* ---- the sky: once per painting, its skyline (fraction of the picture's height, 128 columns) ---- */
var SKY={},SKY_V="gaf-sky1-";
function skyFor(a){if(!a||SKY[a.n]!==undefined)return SKY[a.n];SKY[a.n]=null;var n=a.n;
  function put(u){var s=new Float32Array(LAND_W);for(var i=0;i<LAND_W;i++)s[i]=u[i*LAND_K]/255;SKY[n]=s;}
  if(LAND[n]){put(LAND[n]);return SKY[n];}
  try{var st=localStorage.getItem(SKY_V+n);if(st&&st.length===LAND_W*LAND_K){var u=new Uint8Array(st.length);for(var i=0;i<st.length;i++)u[i]=st.charCodeAt(i)&255;put(u);return SKY[n];}}catch(e){}
  var im=new Image();im.onload=function(){try{var src=im,w=im.naturalWidth,h=im.naturalHeight;
      while(w>LAND_W*2.5){w=Math.round(w/2);h=Math.round(h/2);var c=document.createElement("canvas");c.width=w;c.height=h;var k=c.getContext("2d");k.imageSmoothingQuality="high";k.drawImage(src,0,0,w,h);src=c;}
      var c2=document.createElement("canvas");c2.width=LAND_W;c2.height=LAND_H;var k2=c2.getContext("2d");k2.imageSmoothingQuality="high";k2.drawImage(src,0,0,LAND_W,LAND_H);
      var u=landMap(k2.getImageData(0,0,LAND_W,LAND_H).data,LAND_W,LAND_H,LAND_K);put(u);
      try{localStorage.setItem(SKY_V+n,String.fromCharCode.apply(null,u));}catch(e){}}catch(e){}};
  im.src=a.src;return null;}

/* ---- a flight ---- */
function rng(s){return function(){s|=0;s=s+0x6D2B79F5|0;var q=Math.imul(s^s>>>15,1|s);q=q+Math.imul(q^q>>>7,61|q)^q;return ((q^q>>>14)>>>0)/4294967296;};}
/* Catmull-Rom through the points, u 0..1 */
function cr(P,u){var n=P.length-1,x=Math.min(n-1e-6,Math.max(0,u*n)),i=Math.floor(x),f=x-i,p0=P[Math.max(0,i-1)],p1=P[i],p2=P[i+1],p3=P[Math.min(n,i+2)];
  function c(a,b,cc,d){return .5*(2*b+(-a+cc)*f+(2*a-5*b+4*cc-d)*f*f+(-a+3*b-3*cc+d)*f*f*f);}
  return [c(p0[0],p1[0],p2[0],p3[0]),c(p0[1],p1[1],p2[1],p3[1])];}
var el=null,anim=null,legs=null,cur=null,BOXR=null;
/* the picture's box inside the painting window (the effects canvas sits exactly on it) */
function box(){var c=document.getElementById("fx");return {l:c.offsetLeft,t:c.offsetTop,w:c.offsetWidth,h:c.offsetHeight};}
function plan(F){var a=ART[artIx],sky=skyFor(a),r=rng(F.k*7919+17),B=box();if(!(B.w>0))return null;
  var sc=.11+.04*r(),wP=sc,hP=sc*B.w*(FH/FW)/B.h,A=.42;
  if(sky){A=1;for(var i=Math.floor(.36*LAND_W);i<LAND_W;i++)A=Math.min(A,sky[i]);}
  var lo=hP/2+.035,hi=Math.min(A-hP/2-.03,.26);
  if(hi<lo){sc=.085;wP=sc;hP=sc*B.w*(FH/FW)/B.h;lo=hP/2+.03;hi=Math.min(A-hP/2-.025,.26);if(hi<lo)return null;}
  var y=lo+(hi-lo)*(.35+.4*r()),P,dir;
  if(F.k%2===0){dir=-1;P=[[1.1,y+.02],[.86,y-.01],[.63,y+.015],[.47,y-.03],[.38,y-.17],[.34,-.22]];}
  else{dir=1;P=[[.39,-.22],[.44,y-.13],[.57,y],[.79,y-.02],[1.12,y-.04]];}
  return {P:P,dir:dir,wP:wP,hP:hP,B:B,F:F};}
function frameOf(pl,u){var p=cr(pl.P,u),q=cr(pl.P,Math.min(1,u+.01)),o=cr(pl.P,Math.max(0,u-.01)),B=pl.B,w=pl.wP*B.w,h=w*FH/FW;
  var dx=(q[0]-o[0])*B.w,dy=(q[1]-o[1])*B.h,ang=dx>=0?Math.atan2(dy,dx):Math.atan2(-dy,-dx);ang=Math.max(-.6,Math.min(.6,ang));
  return {x:B.l+p[0]*B.w-w/2,y:B.t+p[1]*B.h-h/2,ang:ang,flip:dx<0,w:w,h:h,px:p[0],py:p[1]};}
function start(F){var pl=plan(F);if(!pl)return;cur=pl;
  if(!el){el=document.createElement("div");el.id="santa";el.setAttribute("aria-hidden","true");
    var st=document.createElement("style");st.textContent="#santa{position:absolute;left:0;top:0;pointer-events:none;background-repeat:no-repeat;transform-origin:50% 50%;will-change:transform;opacity:0}body.video #santa{display:none}";
    document.head.appendChild(st);var art=document.getElementById("art"),eve=document.getElementById("eve");art.insertBefore(el,eve);}
  var f0=frameOf(pl,0),w=f0.w,h=f0.h,kf=[];
  el.style.width=w+"px";el.style.height=h+"px";el.style.backgroundImage="url("+team()+")";el.style.backgroundSize=(w*4)+"px "+h+"px";
  for(var i=0;i<=40;i++){var u=i/40,f=frameOf(pl,u),fade=Math.min(1,u/.06,(1-u)/.06);
    kf.push({transform:"translate("+f.x.toFixed(1)+"px,"+f.y.toFixed(1)+"px) rotate("+f.ang.toFixed(3)+"rad) scale("+(f.flip?-1:1)+",1)",opacity:Math.max(0,fade).toFixed(2),offset:u});}
  try{if(anim)anim.cancel();if(legs)legs.cancel();
    anim=el.animate(kf,{duration:PASS,fill:"both",easing:"linear"});anim.currentTime=Math.max(0,now()-F.start);
    legs=el.animate([{backgroundPosition:"0px 0px"},{backgroundPosition:(-w*4)+"px 0px"}],{duration:520,iterations:Infinity,easing:"steps(4)"});
    anim.onfinish=function(){if(legs){legs.cancel();legs=null;}cur=null;};}catch(e){cur=null;}}
var lastK=null;
function check(){var t=now(),F=flightAt(t);if(F&&F.k!==lastK){lastK=F.k;start(F);}if(!F){lastK=null;}
  /* warm the sky map for the painting that is up, before Christmas Eve or a test needs it */
  if(TEST||eveWin(t+30*MIN))try{skyFor(ART[artIx]);}catch(e){}}
setInterval(check,500);
/* sparkles behind the sleigh, on the effects canvas */
var SPK=[],emitAcc=0;
var D0=draw;draw=function(dt,t){D0(dt,t);try{sparkle(dt,t);}catch(e){}};
function sparkle(dt,t){if(!cur&&!SPK.length)return;var W=cv.width,H=cv.height;if(!W)return;
  if(cur&&anim){var u=(now()-cur.F.start)/PASS;if(u>=0&&u<=1){var f=frameOf(cur,u),sx=f.flip?-1:1,c=Math.cos(f.ang),s=Math.sin(f.ang),lx=-.477*f.w,ly=.125*f.h;
      /* the back of the sleigh, turned and flipped as the team is */
      var bx=f.px+(c*sx*lx-s*ly)/cur.B.w,by=f.py+(s*sx*lx+c*ly)/cur.B.h;
      emitAcc+=dt*26;while(emitAcc>1){emitAcc--;SPK.push({x:bx+(Math.random()-.5)*.008,y:by+(Math.random()-.5)*.01,vx:(Math.random()-.5)*.004,vy:.006+Math.random()*.01,a:0,l:1.2+Math.random()*1.3,r:.0025+Math.random()*.003});}}}
  cx.globalCompositeOperation="lighter";
  for(var i=SPK.length-1;i>=0;i--){var p=SPK[i];p.a+=dt;if(p.a>p.l){SPK.splice(i,1);continue;}p.x+=p.vx*dt;p.y+=p.vy*dt;
    var k=1-p.a/p.l,r=p.r*W*(1+.6*Math.sin(t*9+i));cx.globalAlpha=Math.min(1,.9*k*(.6+.4*Math.sin(t*11+i*1.7)));cx.drawImage(SP.t,p.x*W-r,p.y*H-r,r*2,r*2);}
  cx.globalAlpha=1;cx.globalCompositeOperation="source-over";}
window.addEventListener("hashchange",function(){readHash();lastK=null;});
window.gafSanta={flight:flightAt,eve:eveWin,sky:function(){return skyFor(ART[artIx]);}};   /* for checking on a computer */
}
if(typeof window.gafScope==="function")window.gafScope("("+santa+")()");
})();
