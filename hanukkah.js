/* Hanukkah (Dec 12 2026, Rj: "we should play homage to hannuka somehow").
   During the eight nights of Hanukkah:
   - a silver hanukkiah (the nine-branched Hanukkah menorah) stands on the bottom rail of the frame, left of the plaque. Each evening
     one more candle is added and lit: the candles stand from the right, the newest is lit first, and the shamash (the helper candle,
     raised in the middle) is always lit with them. A new night begins at local sunset, as the Jewish day does; on Friday it is lit a
     little before sunset (before Shabbat begins) and on Saturday after nightfall (after Shabbat ends). It stays lit until the holiday
     ends at nightfall after the eighth day. On the silver frame it turns to brass so it still stands out.
   - the plaque takes turns with "HAPPY HANUKKAH" and the night, alongside the Christmas countdown (never over a live game)
   - paintings by Jewish painters join the rotation: Levitan's March (art1102) and Camille Pissarro's three winter scenes already in the set
   Dates (first candle, evening), from hebcal.com: 2026 Dec 4, 2027 Dec 24, 2028 Dec 12, 2029 Dec 1, 2030 Dec 20, 2031 Dec 9, 2032 Nov 27.
   Sunset comes from the page's own sun times for the frame's place (North Carolina unless #lat=..&lon=.. was set).
   Test on a computer: #hanukkah=5 shows the fifth night now (1 to 8), #hanukkah=off hides it on this TV (not kept). #set=hk shows the set. */
(function(){
function hk(){
"use strict";
if(typeof ART==="undefined"||typeof ALL==="undefined"||typeof now!=="function"||typeof sunTimes!=="function")return;
var MIN=6e4;
var FIRST=[[2026,11,4],[2027,11,24],[2028,11,12],[2029,11,1],[2030,11,20],[2031,11,9],[2032,10,27]];
var NAMES=["FIRST","SECOND","THIRD","FOURTH","FIFTH","SIXTH","SEVENTH","EIGHTH"];

/* the paintings */
var NEW=[{n:1102,title:"March",by:"I. Levitan, 1895",set:"hk"}];
NEW.forEach(function(a){if(ALL.some(function(b){return b.n===a.n;}))return;a.src="art"+a.n+".jpg";a.alt=a.title+", "+a.by;ALL.push(a);});
var HKN=[1102,29,53,30];

/* the test hash */
var FORCE=0,OFF=false;
function readHash(){var m=String(location.hash||"").match(/hanukkah=(\d|off)/i);OFF=!!(m&&/off/i.test(m[1]));FORCE=m&&!OFF?Math.max(1,Math.min(8,+m[1])):0;}
readHash();

/* when each night is lit, and when the holiday ends; worked out once a minute */
function noon(y,m,d){return new Date(y,m,d,12).getTime();}
function lightAt(y,m,d){var t=noon(y,m,d),s=sunTimes(t).set,w=new Date(t).getDay();return w===5?s-18*MIN:w===6?s+42*MIN:s;}
var cache={at:-1e15,v:null};
function state(t){if(FORCE)return {n:FORCE,night:true,on:true};if(OFF)return {n:0,on:false};
  if(Math.abs(t-cache.at)<MIN&&cache.v)return cache.v;var v={n:0,on:false};
  for(var i=0;i<FIRST.length;i++){var F=FIRST[i],end=sunTimes(noon(F[0],F[1],F[2]+8)).set+42*MIN;if(t>=end||t<noon(F[0],F[1],F[2])-864e5)continue;
    for(var k=7;k>=0;k--){if(t>=lightAt(F[0],F[1],F[2]+k)){var s=sunTimes(t);v={n:k+1,on:true,night:t>=s.set-20*MIN||t<s.rise};break;}}
    break;}
  cache={at:t,v:v};return v;}

/* season: the Hanukkah paintings join whatever set is up (Christmas, New Year's), one after every four paintings */
var S1=seasonOf;seasonOf=function(d){var s=S1(d);if(s!=="nye"&&s.indexOf("hk-")!==0&&state(d.getTime()).on)return "hk-"+s;return s;};
var L1=setList;setList=function(k){k=String(k);if(k.indexOf("hk-")!==0)return L1(k);
  var base=L1(k.slice(3)),hl=[];HKN.forEach(function(n){ALL.forEach(function(a){if(a.n===n)hl.push(a);});});if(!hl.length)return base;
  base=base.filter(function(a){return hl.indexOf(a)<0;});var out=[],j=0;
  base.forEach(function(a,i){out.push(a);if(i%4===3)out.push(hl[(j++)%hl.length]);});return out;};
if(/set=hk\b/i.test(String(location.hash||""))){SET_FORCED="hk-xmas";SEASON="hk-xmas";ART=setList(SEASON);artIx=-1;}

/* plaque: every other turn of the holiday line */
function gameOn(){try{return pick(Date.now()).some(function(g){return g.mode==="in"||g.mode==="now";});}catch(e){return false;}}
var C1=countdown;countdown=function(t){var s=state(now()),base=C1(t);if(!s.on)return base;
  if(!base||Math.floor(now()/30000)%2===0)return "<span>HAPPY HANUKKAH</span>"+DOT+"<span>"+NAMES[s.n-1]+(s.night?" NIGHT":" DAY")+"</span>";
  return base;};

/* ---- the hanukkiah ---- */
var stageEl=document.getElementById("stage"),fc=document.getElementById("fc"),mc=null,mx=null,BODY={},FL=null,GEO=null,shown=false;
function build(){if(mc)return;mc=document.createElement("canvas");mc.id="hkMen";mc.setAttribute("aria-hidden","true");
  var st=document.createElement("style");st.textContent="#hkMen{position:absolute;pointer-events:none;z-index:4;opacity:0;transition:opacity 4s ease}#hkMen.on{opacity:1}body.video #hkMen{display:none}";
  document.head.appendChild(st);stageEl.insertBefore(mc,fc);mx=mc.getContext("2d");place();}
/* size and place: 9 stage-hundredths wide, standing on the bottom rail, its centre 30.5 hundredths left of the plaque's centre */
function place(){if(!mc)return;var W=stageEl.clientWidth,H=stageEl.clientHeight;if(!(W>0))return;
  var u=Math.min(W,H*16/9)/100,f=u*7.6,w=u*9,h=f*.98,key=W+"x"+H;if(GEO&&GEO.key===key)return;
  var d=Math.min(2,window.devicePixelRatio||1),pw=Math.round(w*d),ph=Math.round(h*d);
  GEO={key:key,w:pw,h:ph};BODY={};
  mc.width=pw;mc.height=ph;var s=mc.style;s.width=w+"px";s.height=h+"px";s.left=(W/2-u*30.5-w/2)+"px";s.top=(H-f*.08-h)+"px";}
window.addEventListener("resize",function(){GEO=null;setTimeout(place,60);});

/* layout in the canvas (fractions of its width w and height h): 8 cups in a row, shamash raised in the middle */
function cupX(i){var gap=.105;return i<4?.5-(4-i)*gap-.035:.5+(i-3)*gap+.035;}   /* i 0..7, left to right as seen */
var CUP_Y=.50,SH_Y=.36,CW=.072;
/* the body, drawn once per size and metal */
function body(metal){var key=metal+GEO.w;if(BODY[key])return BODY[key];var w=GEO.w,h=GEO.h,c=document.createElement("canvas");c.width=w;c.height=h;var k=c.getContext("2d");
  var g=k.createLinearGradient(0,0,w*.12,h*.06),M=metal==="brass"?["#fff1c2","#d9b25a","#8a6420","#4a3410"]:["#ffffff","#d6dbe0","#8c949c","#3c4248"];
  function fillM(x0,x1){var gr=k.createLinearGradient(x0*w,0,x1*w,0);gr.addColorStop(0,M[2]);gr.addColorStop(.35,M[0]);gr.addColorStop(.6,M[1]);gr.addColorStop(1,M[3]);return gr;}
  k.lineJoin="round";k.lineCap="round";var ol="rgba(15,12,8,.55)",lw=Math.max(1,w*.006);
  /* soft shadow where it stands */
  var sh=k.createRadialGradient(w*.5,h*.975,0,w*.5,h*.975,w*.24);sh.addColorStop(0,"rgba(0,0,0,.45)");sh.addColorStop(1,"rgba(0,0,0,0)");k.fillStyle=sh;k.fillRect(0,h*.9,w,h*.1);
  /* foot: a stepped round base */
  k.fillStyle=fillM(.3,.7);k.strokeStyle=ol;k.lineWidth=lw;
  k.beginPath();k.ellipse(w*.5,h*.955,w*.17,h*.03,0,0,6.2832);k.fill();k.stroke();
  k.beginPath();k.moveTo(w*.36,h*.95);k.bezierCurveTo(w*.43,h*.93,w*.46,h*.88,w*.47,h*.84);k.lineTo(w*.53,h*.84);k.bezierCurveTo(w*.54,h*.88,w*.57,h*.93,w*.64,h*.95);k.closePath();k.fill();k.stroke();
  /* stem with two knops */
  k.fillStyle=fillM(.47,.53);k.beginPath();k.rect(w*.482,h*(SH_Y+.03),w*.036,h*(.84-SH_Y-.03));k.fill();k.stroke();
  [.74,.62].forEach(function(y){k.beginPath();k.ellipse(w*.5,h*y,w*.03,h*.022,0,0,6.2832);k.fill();k.stroke();});
  /* arms: a bar under the cups and two pairs of curved arms meeting the stem */
  k.strokeStyle=ol;k.lineWidth=lw*4.2;
  function arm(path){k.beginPath();path();k.strokeStyle=ol;k.lineWidth=lw*4.6;k.stroke();k.strokeStyle=fillM(.1,.9);k.lineWidth=lw*3;k.stroke();}
  arm(function(){k.moveTo(w*cupX(0),h*(CUP_Y+.045));k.lineTo(w*cupX(7),h*(CUP_Y+.045));});
  arm(function(){k.moveTo(w*cupX(0),h*(CUP_Y+.045));k.bezierCurveTo(w*cupX(0),h*.70,w*.40,h*.70,w*.5,h*.66);k.bezierCurveTo(w*.60,h*.70,w*cupX(7),h*.70,w*cupX(7),h*(CUP_Y+.045));});
  arm(function(){k.moveTo(w*cupX(2),h*(CUP_Y+.045));k.bezierCurveTo(w*cupX(2),h*.62,w*.45,h*.62,w*.5,h*.60);k.bezierCurveTo(w*.55,h*.62,w*cupX(5),h*.62,w*cupX(5),h*(CUP_Y+.045));});
  /* cups */
  function cup(x,y){k.fillStyle=fillM(x-CW/2,x+CW/2);k.strokeStyle=ol;k.lineWidth=lw;k.beginPath();
    k.moveTo(w*(x-CW/2),h*y);k.lineTo(w*(x+CW/2),h*y);k.lineTo(w*(x+CW*.28),h*(y+.05));k.lineTo(w*(x-CW*.28),h*(y+.05));k.closePath();k.fill();k.stroke();}
  for(var i=0;i<8;i++)cup(cupX(i),CUP_Y);cup(.5,SH_Y);
  /* a fine highlight down the stem */
  k.strokeStyle="rgba(255,255,255,.35)";k.lineWidth=lw*.8;k.beginPath();k.moveTo(w*.493,h*(SH_Y+.06));k.lineTo(w*.493,h*.82);k.stroke();
  BODY[key]=c;return c;}
/* a candle: blue and white, the shamash cream */
function candle(k,x,y,col){var w=GEO.w,h=GEO.h,cw=w*.022,chh=h*.15,g=k.createLinearGradient(w*x-cw/2,0,w*x+cw/2,0);
  var C=col==="b"?["#2c4f8c","#6f9be0","#203b6b"]:col==="s"?["#c9b88a","#fff6dc","#a8976a"]:["#bfc3c9","#ffffff","#9ea3aa"];
  g.addColorStop(0,C[0]);g.addColorStop(.45,C[1]);g.addColorStop(1,C[2]);k.fillStyle=g;k.fillRect(w*x-cw/2,h*y-chh,cw,chh);
  k.strokeStyle="rgba(20,15,10,.35)";k.lineWidth=Math.max(.6,w*.002);k.strokeRect(w*x-cw/2,h*y-chh,cw,chh);
  k.strokeStyle="#2a2018";k.lineWidth=Math.max(.8,w*.003);k.beginPath();k.moveTo(w*x,h*y-chh);k.lineTo(w*x,h*y-chh-h*.012);k.stroke();}
/* a flame: white-gold core, orange edge, drawn once */
function flameSprite(){var c=document.createElement("canvas");c.width=32;c.height=64;var k=c.getContext("2d");
  var g=k.createRadialGradient(16,44,1,16,40,26);g.addColorStop(0,"rgba(255,255,240,1)");g.addColorStop(.35,"rgba(255,226,140,.95)");g.addColorStop(.7,"rgba(255,150,40,.6)");g.addColorStop(1,"rgba(255,110,20,0)");
  k.fillStyle=g;k.beginPath();k.moveTo(16,2);k.bezierCurveTo(23,22,29,36,27,46);k.bezierCurveTo(25,58,7,58,5,46);k.bezierCurveTo(3,36,9,22,16,2);k.fill();
  k.globalCompositeOperation="source-atop";k.fillStyle="rgba(120,160,255,.35)";k.fillRect(0,52,32,12);return c;}
function flick(t,k){return .5+.25*Math.sin(t*7.3+k*2.1)+.15*Math.sin(t*13.7+k*5.3)+.1*Math.sin(t*23.1+k);}
function metal(){try{return rmStyle()==="silver"?"brass":"silver";}catch(e){return "silver";}}
var lastN=-1,lastMetal="",still=null;
/* the candles change only once a night: candles and body go on a still canvas, the flames on top each effect frame */
function paintStill(n){var w=GEO.w,h=GEO.h;if(!still)still=document.createElement("canvas");still.width=w;still.height=h;var k=still.getContext("2d");
  k.drawImage(body(lastMetal),0,0);candle(k,.5,SH_Y,"s");for(var i=8-n;i<8;i++)candle(k,cupX(i),CUP_Y,i%2?"w":"b");}
function drawMen(t){var s=state(now());
  if(!s.on){if(shown){shown=false;mc.classList.remove("on");}return;}
  build();place();if(!GEO)return;
  if(!shown){shown=true;mc.classList.add("on");}
  var m=metal();if(s.n!==lastN||m!==lastMetal||!still||still.width!==GEO.w){lastN=s.n;lastMetal=m;paintStill(s.n);}
  if(!FL)FL=flameSprite();
  var w=GEO.w,h=GEO.h,k=mx,lit=.55+.45*(typeof EVE==="number"?EVE:1);k.clearRect(0,0,w,h);k.drawImage(still,0,0);
  var pos=[[.5,SH_Y]];for(var i=8-s.n;i<8;i++)pos.push([cupX(i),CUP_Y]);
  k.globalCompositeOperation="lighter";
  pos.forEach(function(p,j){var f=flick(t*.6,j+3),x=w*p[0],y=h*p[1]-h*.162,fw=w*.03*(1+.06*f),fh=h*.11*(1+.1*f);
    k.globalAlpha=Math.min(1,(.18+.1*f)*lit);var r=w*.05;k.drawImage(SPG,x-r,y-r*1.1,r*2,r*2);
    k.globalAlpha=Math.min(1,.75+.25*f);k.save();k.translate(x,y);k.rotate(.06*Math.sin(t*1.7+j*1.9));k.drawImage(FL,-fw/2,-fh*.86,fw,fh);k.restore();});
  k.globalAlpha=1;k.globalCompositeOperation="source-over";}
var SPG=(function(){var c=document.createElement("canvas");c.width=c.height=64;var k=c.getContext("2d"),g=k.createRadialGradient(32,32,0,32,32,32);
  g.addColorStop(0,"rgba(255,200,110,.9)");g.addColorStop(.4,"rgba(255,170,70,.35)");g.addColorStop(1,"rgba(255,150,50,0)");k.fillStyle=g;k.fillRect(0,0,64,64);return c;})();
/* drawn with the other effects (about 20 times a second); still drawn when effects are off, just without the flicker loop */
var RO1=room;room=function(dt,tt){RO1(dt,tt);try{drawMen(tt);}catch(e){}};
setInterval(function(){if(typeof FX_OFF!=="undefined"&&FX_OFF){try{drawMen(performance.now()/1000);}catch(e){}}},2000);
window.addEventListener("hashchange",function(){var f=FORCE,o=OFF;readHash();if(f!==FORCE||o!==OFF){cache.at=-1e15;lastN=-1;try{checkSeason(now());if(artIx<0)showArt(artAt(now()),true);render(true);}catch(e){}}});

/* start */
try{if(!SET_FORCED||SET_FORCED.indexOf("hk-")===0){checkSeason(now());if(artIx<0)showArt(artAt(now()),true);}}catch(e){}
window.gafHk={state:state,light:lightAt};   /* for checking on a computer */
}
if(typeof window.gafScope==="function")window.gafScope("("+hk+")()");
})();
